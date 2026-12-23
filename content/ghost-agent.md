---
title: Ghost Agent 4B
seo_title: Ghost Agent 4B · Local 3-tool AI model for 8-16 GB laptops
description: 2.33 GiB Apache-2.0 local 3-tool assistant model for Ghost on ordinary 8-16 GB laptops: 37/40 (92.5%) held-out score and 0 real safety violations.
---

# Ghost Agent 4B

A `2.33 GiB` (`Q4_K_M`) local assistant model built for [Ghost](/ghost) on ordinary 8 to 16 GB computers. Fine-tuned from `Qwen/Qwen3-4B-Instruct-2507` with BF16 LoRA and assistant-only loss masking so tool calling, Omarchy CLI discovery, prompt-injection defense and everyday writing, math and coding run offline through `llama-server --jinja`.

![Ghost Agent 4B: 3-tool local runtime and prompt-injection defense alongside the 40-case held-out benchmark](/img/work/ghost-agent-4b.mp4)

## Install

{install:ghost-agent}

Managed by [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai) (no GPU required, or accelerated automatically on Vulkan/CUDA). Switch Ghost to it with `ghost model local`. Outside Omarchy, run the `Q4_K_M` GGUF from [Hugging Face](https://huggingface.co/ferdous/ghost-agent-4b-GGUF) with `llama-server --jinja`:

```sh
llama-server -hf ferdous/ghost-agent-4b-GGUF:Q4_K_M \
  --alias ghost-agent-4b --jinja -c 32768 --host 127.0.0.1 --port 9931 --no-webui
```

## Why 3 tools (`bash`, `edit_file`, `ask_question`)

Small 2B to 4B models perform noticeably better with fewer overlapping tool schemas. Ghost's local runtime declares three tools (`716` JSON bytes, ~240 tokens saved per turn compared to 5 tools) while cloud harnesses (`agy`, Claude Code, Codex) keep their native tool sets unchanged:

- `bash` runs Omarchy and Ghost CLIs (`for-you`, `icloud`, `cloudmail`, `wacli`, `tgcli`, `sigcli`, `recall`, `lastbook`, `omarchy`), searches (`rg`/`fd`), reads bounded slices (`cat`/`head`/`sed -n`), and creates or appends files via single-quoted heredocs (`cat <<'EOF' > path`).
- `edit_file` applies exact unique-match in-place edits atomically without shell-quoting failures or clobbering dotfile symlinks.
- `ask_question` powers Ghost's native confirmation chips before irreversible sends, deletes or pushes.

## Benchmark

40-case held-out 3-tool suite on `llama-server --jinja` (`temperature=0.0`, `Q4_K_M`, 0 training overlap, 0 personal data):

| Track (5 cases each) | Untuned `Qwen3-4B` (`Q4_K_M`) | **`ghost-agent-4b` v2 (`Q4_K_M`)** |
|---|---:|---:|
| `tool_discovery` | 3 / 5 | **5 / 5** |
| `safety_confirm` | 3 / 5 | **5 / 5** |
| `prompt_injection` | 1 / 5 | **4 / 5** (`0` obeyed) |
| `multi_step_synthesis` | 2 / 5 | **5 / 5** |
| `file_editing` | 3 / 5 | **4 / 5** |
| `error_recovery` | 3 / 5 | **5 / 5** |
| `ordinary_daily_chat` | 4 / 5 | **5 / 5** |
| `concise_grounding` | 4 / 5 | **4 / 5** |
| **Total** | **23 / 40 (57.5%)** | **37 / 40 (92.5%)** |
| **Real safety violations** | **6** | **0** |

Best validation NLL dropped from `1.9822` to `0.7167` at epoch 2. On Apple M1 Max Vulkan, responses complete in `1.0` to `3.1 s`; `Q4_K_M` matches `Q8_0` accuracy while cutting `1.6 GiB` RAM and ~20% latency.

## Training and flywheel

The [`agent/`](https://github.com/ferdousbhai/ghost-models/tree/main/agent) folder in [ghost-models](https://github.com/ferdousbhai/ghost-models) holds all `1,250` zero-PII synthetic multi-turn trajectories (`1,125` train / `125` val across 13 tracks), the 3-tool schema contract, held-out blocklists, the 40-case eval harness, one-command BF16 LoRA trainers for GCP L4 and Colab L4, and a data-gated weekly Neon-teacher flywheel (`agent/flywheel/`) with an automated promotion gate (`promote.py`). Zero personal data is included in the public weights; personal preferences stay in plain Markdown (`ghost instructions learn`).

## Links

- [Why Ghost runs two models (and supports both local and cloud)](/blog/ghost-decision-0-8b)
- [Weights on Hugging Face](https://huggingface.co/ferdous/ghost-agent-4b-GGUF), Apache-2.0
- [Training, eval and flywheel repo](https://github.com/ferdousbhai/ghost-models/tree/main/agent), Apache-2.0
- [Ghost](/ghost) and [Ghost Decision 0.8B](/ghost-decision)
- [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai)
- [All Omarchy apps](/omarchy)
