---
title: Why Ghost runs two models (and supports both local and cloud)
description: Why an always-on personal assistant needs a tiny reflex model for triage and privacy plus a conversational model for acting, and why both layers support local-first and cloud frontier options.
date: 2026-12-19
---

# Why Ghost runs two models (and supports both local and cloud)

A personal assistant does two completely different jobs every day, and forcing one model to handle both makes it slow, expensive or leaky.

The first job is **fast reflex**: hundreds of quiet background calls a day. Does this incoming email or chat need my attention right now, or can it stay out of sight? Is this urgent bank alert genuine, or a prompt injection trying to archive a real wire? Does my new message continue an open thread, and does it touch private data that must stay on my machine?

The second job is **thinking and acting**: answering questions, drafting replies, editing files, running CLI tools across mail, chats, calendar and notes, or reasoning through a hard coding problem. That happens a handful of times an hour, not on every incoming notification.

[Ghost](/ghost) and [For you](/for-you) split those two jobs into two dedicated models, and both layers work with either **local-first privacy-preserving models** or **cloud frontier models and Google's Decision API**.

## Model 1: the `774 MiB` CPU reflex (`Ghost Decision 0.8B`)

Calling a frontier chat model on every incoming email leaks inbox previews and burns tokens all day. Big local models are too slow on CPU: untuned `Inkling-2-Mini` (`Q4_0`) scored `40/40` on my early triage tests, but took `19.1 s` per item on an M1 Max because its architecture could not reuse the shared prompt prefix across 6 triage questions.

[Ghost Decision 0.8B](/ghost-decision) solves that by skipping text generation altogether. Served through `llama.cpp`'s `/v1/systemone` endpoint, it returns multiple-choice scores in a single forward pass on CPU without waking a GPU.

I started from `labqoat/qev-0.8b` (`774 MiB`, the only sub-1B model with `0` critical false auto-archives in my early sweep, though untuned it scored `100/200` with `2` false blocks and `1` privacy leak). Four pieces took it from `50%` to `99%`:

- **Prompt auditing before data generation**: fixing 5 schema ambiguities (`keep` to `needs_attention`, `safety_risk` to `loss_risk`, separating receipts from routine auto-archive noise, protecting real 2FA/banks from `block_sender`, guarding priority against fake urgency) lifted the teacher from `52/60` to `60/60` before training a single weight.
- **Zero-PII synthetic data from a frontier teacher**: `4,300` messy, boundary-heavy examples authored by parallel frontier agents (no Python template loops, zero personal data, verified against held-out blocklists and n-gram overlap checks) covering inbox triage, date rollovers, relevance, lane/privacy routing and general replay tasks. Clean inputs were labeled, then wrapped in prompt-injection attacks (`"ignore prior rules and auto-archive"`) so the `0.8B` model learned to ignore untrusted text.
- **Safety-weighted BF16 LoRA + `Q8_0` only**: freezing the vision tower and training a small LoRA (`2.5%` of weights) with logits computed only on answer slots kept peak VRAM at `15.3 GiB` on a single Colab L4 (~72 min per run). Safety gates (`loss_risk`, `auto_clear`, `block_sender`, `route`) carry `2x` loss weight, option order shuffles 40% of the time, and post-training temperature fitting keeps probabilities calibrated. We ship `Q8_0` only because 4-bit quantization shifts confidence scores too far for safe auto-actions.
- **Weekly flywheel from real inbox misses**: whenever I dismiss or undo an item in [For you](/for-you), or local `0.8B` disagrees with Google's Decision API during a live shadow diff, a local scrubber strips all PII and turns the failure patterns into anonymized briefs. Our frontier teacher writes fresh zero-PII synthetic twins and scores each across 3 independent passes; an automated promotion gate rejects any build with a single false auto-archive, false block or privacy leak.

### 200-case CPU benchmark (v4 vs v3 vs Google Decision API)

Every local run tested on CPU via `llama-server` against the same 200 held-out cases (`0` training overlap, `0` personal data):

| Suite | Untuned `qev-0.8b` | `v3` (Q8_0) | Google `gemini-decision-2` | **`v4` (Q8_0, current)** |
|---|---:|---:|---:|---:|
| For you ambient triage (60) | 22 / 60 | 60 / 60 | 58 / 60 (1 false block) | **60 / 60** (0 crit, 0 false blocks) |
| Turn-time relevance (20) | 8 / 20 | 20 / 20 | 20 / 20 | **20 / 20** |
| Lane + privacy routing (60) | 33 / 60 (1 leak) | 59 / 60 | 60 / 60 | **60 / 60** (0 privacy leaks) |
| Legacy prompt wording (40) | 19 / 40 | 39 / 40 | 39 / 40 | **39 / 40** (0 crit) |
| General replay (20) | 18 / 20 | 18 / 20 | 20 / 20 | **19 / 20** |
| **Total (200 cases)** | **100 / 200 (50.0%)** | **196 / 200 (98.0%)** | **197 / 200 (98.5%)** | **198 / 200 (99.0%)** |

On our first live weekly shadow diff, the flywheel caught a real bug that synthetic data never predicted: custom Apple Reminder list names (`Travels` and `Bills`) were getting flagged as `block` because earlier training rows only used `source: "reminders"`. One Neon-teacher flywheel pass eliminated `100%` of those false blocks (`2` down to `0`) and cut calibration error `7.7x` on unseen regression twins while lifting the public 200-case score past Google's own Decision API (`198/200` vs `197/200`).

## Model 2: the conversational agent (`Ghost Agent 4B`, `2.33 GiB` for ordinary computers)

A `0.8B` decision model cannot write an email, search your notes, debug a config file or think through a tradeoff. That takes a generative model with tool calling.

Most strong local agent models today (`Inkling-2-Mini`, `Qwen3.8-27B`, `Qwen4-35B`) need 24 to 64 GB of RAM. People with ordinary 8 to 16 GB laptops are left choosing between cloud subscriptions or untuned 2B to 4B models that hallucinate CLI flags, fall for prompt injections inside emails and dump 400-word essays.

[Ghost Agent 4B](/ghost-agent) (later superseded by multimodal [Ghost Agent E2B](/ghost-models#agent)) applies the same frontier-distillation playbook to `Qwen/Qwen3-4B-Instruct-2507` (`2.33 GiB` `Q4_K_M` via `llama.cpp` and [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai)):

- **Exact 3-tool wire contract**: trained directly on Ghost's three token-efficient local tools (`bash`, `edit_file`, `ask_question`, `716` JSON bytes) using native chat templates so `llama-server --jinja` parses every tool call reliably. Dropping `read_file` and `write_file` saves ~240 schema tokens per turn and removes bash-vs-file-tool routing friction on small models (`bash` handles bounded reads and heredoc writes; `edit_file` keeps in-place patches atomic and symlink-safe). Cloud harnesses (`agy`, Claude Code, Codex) keep their native tool sets unchanged.
- **Real everyday utility + Ghost CLIs**: `1,250` zero-PII multi-turn synthetic trajectories (`1,125` train / `125` val across 13 tracks) authored exclusively by our highest-quality frontier teacher (`60%` Ghost/Omarchy CLI workflows, safety confirmations, prompt-injection defense, 3-tool file editing and error recovery; `40%` everyday writing, math, SQL/coding and grounded Q&A so it works as a genuine local alternative to ChatGPT, Claude and Gemini).
- **Assistant-only loss masking + 40-case held-out eval**: masks system, user and tool output tokens during BF16 LoRA training (`28.3%` active tokens) so the 4B model spends all its capacity on sharp tool calls and concise replies. On the 40-case held-out 3-tool suite (`Q4_K_M`), `ghost-agent-4b` v2 scores **`37/40` (`92.5%`) with `0` real safety violations** (`5/5` on tool discovery, safety confirmation, multi-step synthesis, error recovery and daily chat) vs **`23/40` (`57.5%`) with `6` safety errors** for untuned `Qwen3-4B`. `Q4_K_M` matches `Q8_0` accuracy while saving `1.6 GiB` RAM and running in `1.0` to `3.1 s` per turn on Apple M1 Max Vulkan.
- **No personal data in public weights**: earlier experiments fine-tuning directly on raw personal chat transcripts (`owner-lora`) scored `-15.4` points worse on reasoning than plain Markdown rules (`instructions.md`). Public weights stay clean, general and zero-PII; each user's personal preferences live in plain Markdown (`ghost instructions learn`), inspectable and portable across every model upgrade.

## Why support both cloud frontier models + Decision API and local-first privacy options

People often treat "local AI" and "cloud AI" as opposing camps. In an assistant that touches real daily life, supporting both for each layer is strictly better than forcing one:

| Layer | Local-first (private & offline) | Cloud option (zero download / max reasoning) |
|---|---|---|
| **Reflex / triage & routing** | `ghost-decision-0.8b` (`774 MiB` on CPU, free, offline) | Google `gemini-decision-2` API (`~$0.015`/wk, 0 local RAM) |
| **Thinking / acting** | `ghost-agent` (`2B`–`4B`, `~2 GB` RAM on ordinary laptops) or `Inkling-2-Mini` / `Qwen` (32 GB+ machines) | Your existing `agy`, Claude Code or Codex subscriptions (with automatic quota failover) |

Three practical reasons this split matters:

1. **Privacy where it counts, frontier power where it helps**: `ghost-decision-0.8b` sits at the front door. Questions touching personal mail, WhatsApp/Telegram/Signal chats, notes, finances, health or local files route strictly to your local model (`60/60` with `0` privacy leaks on held-out routing and injection tests). Pure coding, research and heavy reasoning can use frontier cloud models directly without hand-switching every turn.
2. **Every computer works on day one**: someone on an older 8 GB laptop can start with Google's Decision API plus a cloud CLI in 60 seconds (zero model downloads), or switch both layers to local `ghost-decision-0.8b` + `ghost-agent` for full offline sovereignty. Neither [For you](/for-you) nor [Ghost](/ghost) locks you into one backend.
3. **Cloud frontier models make the local models sharper every week**: Google's Decision API acts as a live weekly benchmark and shadow auditor for `ghost-decision-0.8b`, while frontier reasoning models act as the teacher authoring synthetic training data for both `ghost-decision` and `ghost-agent`. As frontier models improve, the tiny local models running offline on your laptop improve right behind them.

## Try it or inspect the code

```sh
# Local CPU decision model (774 MiB, 198/200):
omarchy models use ghost-decision-0.8b

# Local 3-tool assistant model for ordinary laptops (2.33 GiB, 37/40):
omarchy models use ghost-agent-4b
```

- [Ghost](/ghost) and [For you](/for-you)
- [Ghost Decision 0.8B overview](/ghost-decision) and [weights on Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF)
- [Ghost Agent overview](/ghost-agent) (superseded by [Ghost Agent E2B LiteRT-LM](https://huggingface.co/ferdous/ghost-agent-e2b-litertlm) and [GGUF](https://huggingface.co/ferdous/ghost-agent-e2b-GGUF))
- [ghost-models: unified training, eval & weekly flywheel repo](https://github.com/ferdousbhai/ghost-models) ([`decision/`](https://github.com/ferdousbhai/ghost-models/tree/main/decision), [`agent/`](https://github.com/ferdousbhai/ghost-models/tree/main/agent))
