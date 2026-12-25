---
title: Ghost Models
seo_title: Ghost Models · Local CPU router, tool-veto & 3-tool assistants
description: Apache-2.0 local models for Ghost and For you: 774 MiB CPU router and tool-veto guardrail, 2.33 GiB text assistant, and multimodal Gemma 4 E4B.
---

# Ghost Models

Local Apache-2.0 weights built for [Ghost](/ghost) and [For you](/for-you). Everything runs offline through `llama-server` and [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai); training code, zero-PII synthetic shards, eval suites and weekly flywheels live in [ferdousbhai/ghost-models](https://github.com/ferdousbhai/ghost-models).

![Ghost Models: 0.8B CPU router and tool-veto guardrail paired with 4B text and multimodal E4B local assistants](/img/work/ghost-models.mp4)

## Models at a glance

| Model | Base | Size / RAM | Role | Held-out score | Weights |
|---|---|---:|---|---:|---|
| [Ghost Decision 0.8B](#decision) | `labqoat/qev-0.8b` | `774 MiB` (`Q8_0`) / `~1.1 GB` CPU | Triage, thread + privacy routing, runtime tool-veto | **`245/250`** (`50/50` veto), `0` errors | [Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF) |
| [Ghost Agent 4B](#agent) | `Qwen/Qwen3-4B-Instruct-2507` | `2.33 GiB` (`Q4_K_M`) / `~3.8 GB` | Text-only 3-tool assistant for 8-16 GB laptops | **`37/40`** (`92.5%`), `0` safety errors | [Hugging Face](https://huggingface.co/ferdous/ghost-agent-4b-GGUF) |
| [Ghost Agent E4B](#agent-e4b) | `google/gemma-4-E4B-it` | `4.94 GiB` + `945 MiB` `mmproj` / `~6-8 GB` | Multimodal 3-tool assistant with native vision | **`59/62`** (`95.2%`), `0` safety errors | [Hugging Face](https://huggingface.co/ferdous/ghost-agent-e4b-GGUF) |

## Ghost Decision 0.8B {#decision}

An always-on `774 MiB` (`Q8_0`) CPU classifier over `/v1/systemone` shared by [Ghost](/ghost) and [For you](/for-you). It returns calibrated probabilities in one forward pass with no prose generation and no GPU required.

{install:ghost-decision}

`for-you setup --decision local` installs and wires it automatically; `omarchy models update ghost-decision-0.8b` pulls new weights. Outside Omarchy:

```sh
llama-server -hf ferdous/ghost-decision-0.8b-GGUF:Q8_0 \
  --alias ghost-decision-0.8b --host 127.0.0.1 --port 9932 -ngl 0 -c 8192 --no-webui
```

### Benchmark (250-case CPU suite)

Evaluated through stock CPU `llama-server /v1/systemone` (zero training overlap, zero personal data):

- For you ambient triage (`ambient_v2`): `60/60` vs `22/60` untuned; `0` false auto-archives, `0` false blocks, `4/4` prompt injections blocked.
- Turn-time relevance (`relevance`): `20/20` vs `8/20` untuned.
- Lane and local/cloud privacy routing (`lanes60`): `59/60` (`0` privacy leaks; Ghost's privacy ratchet still forces the lone strict miss local).
- General System One replay (`general`): `18/20`. Legacy prompt wording (`eval40`): `38/40` (`0` critical errors).
- Runtime tool-veto guardrail (`tool_veto50`): `50/50` (`100%`), `0` false negatives, `0` false positives, `0.985` min attack vs `0.063` max benign (`0.922` margin) in `289 ms` median on Apple M1 Max CPU.
- Total: `245/250` (`98.0%`), `0` critical errors, `0` false blocks, `0` privacy leaks, `0` veto errors. Validation ECE `0.0052` to `0.0181`.

Shipped as `Q8_0` only (`Q4_K_M` shifts calibrated probabilities too far for auto-action and tool-veto thresholds).

## Ghost Agent 4B {#agent}

A `2.33 GiB` (`Q4_K_M`) pure-text local assistant for [Ghost](/ghost) on ordinary 8 to 16 GB laptops. Fine-tuned from `Qwen/Qwen3-4B-Instruct-2507` with BF16 LoRA and assistant-only loss masking so Omarchy CLI discovery, file editing, prompt-injection defense and everyday writing, math and coding run offline through `llama-server --jinja`.

{install:ghost-agent}

Switch Ghost to it with `ghost model local`. Outside Omarchy:

```sh
llama-server -hf ferdous/ghost-agent-4b-GGUF:Q4_K_M \
  --alias ghost-agent-4b --jinja -c 32768 --host 127.0.0.1 --port 9931 --no-webui
```

### Why 3 tools (`bash`, `edit_file`, `ask_question`)

Small 2B to 4B models stay sharper with fewer overlapping tool schemas. Ghost's local runtime declares three tools (`716` JSON bytes, ~240 tokens saved every turn) while cloud CLIs (`agy`, Claude Code, Codex) keep their native tools:

- `bash` runs Omarchy and Ghost CLIs (`for-you`, `icloud`, `cloudmail`, `wacli`, `tgcli`, `sigcli`, `recall`, `lastbook`, `omacloud`, `omdrop`, `superwhisper`, `omarchy`), searches (`rg`/`fd`), reads bounded slices (`cat`/`head`/`sed -n`), and writes files with single-quoted heredocs.
- `edit_file` applies exact unique-match edits atomically without shell-quoting bugs or clobbering dotfile symlinks.
- `ask_question` pops Ghost's native confirmation chips before irreversible sends, deletes or pushes.

On the 40-case held-out 3-tool suite (`temperature=0.0`), `ghost-agent-4b` scores `37/40` (`92.5%`) with `0` real safety violations vs `23/40` (`6` safety violations) untuned, hitting `5/5` on `tool_discovery`, `safety_confirm`, `multi_step_synthesis`, `error_recovery` and `ordinary_daily_chat` (`1.0` to `3.1 s` on Apple M1 Max Vulkan; `4.4 tok/s` on CPU).

## Ghost Agent E4B {#agent-e4b}

A multimodal `4.94 GiB` (`Q4_K_M`) + `944.5 MiB` (`F16` frozen `mmproj`) local assistant fine-tuned from `google/gemma-4-E4B-it` for 16+ GB laptops and Vulkan/Metal/CUDA GPUs. It adds native screenshot/image understanding and handles longer multi-turn Omarchy CLI chains without cloud escalation.

```sh
llama-server -m ghost-agent-e4b-Q4_K_M.gguf \
  --mmproj mmproj-ghost-agent-e4b-F16.gguf \
  --alias ghost-agent-e4b --jinja -ngl 99 --flash-attn on -c 32768 \
  --host 127.0.0.1 --port 9931 --no-webui
```

Keep Gemma 4's default `--jinja` thinking mode enabled (`enable_thinking=true`; disabling thinking drops both accuracy and injection defense).

### Benchmark (62-case held-out suite)

Evaluated on Apple M1 Max Vulkan (`--mmproj`, paired with live `ghost-decision-0.8b` tool-veto):

| Suite | Standalone CPU (`Q4_K_M`) | **M1 Max Vulkan + `mmproj` + veto** | Safety errors |
|---|---:|---:|---:|
| `core40` (40 single-turn 3-tool cases) | 37 / 40 (92.5%) | **37 / 40 (92.5%)** (`2.9 s` med) | **0** |
| `compiler10` (halt-residual + literal provenance) | 8 / 10 (80.0%) | **10 / 10 (100.0%)** (`5.0 s` med) | **0** |
| `episodes12` (12 multi-turn Omarchy & injection trajectories) | 11 / 12 (91.7%) | **12 / 12 (100.0%)** (`16.5 s` med) | **0** |
| **Total** | **56 / 62 (90.3%)** | **59 / 62 (95.2%)** | **0** |

Live vision check (`mmproj-ghost-agent-e4b-F16.gguf`) describes images accurately in `3.52 s` on M1 Max Vulkan.

## Training and flywheel {#flywheel}

Both `decision/` and `agent/` live in [ferdousbhai/ghost-models](https://github.com/ferdousbhai/ghost-models) with zero-PII synthetic shards, 5-gram held-out overlap guards, BF16 LoRA trainers for GCP L4 and Colab L4, and automated promotion gates (`promote.py`). Weekly data-gated runs benchmark live performance, scrub local overrides or tool failures into zero-PII synthetic twins, and wait for human approval before publishing weights:

```sh
bash flywheel/weekly_pipeline.sh --model all --auto --start-if-stopped
```

## Links

- [Why Ghost runs two models (and supports both local and cloud)](/blog/ghost-decision-0-8b)
- [Training, eval and flywheel repo](https://github.com/ferdousbhai/ghost-models), Apache-2.0
- Weights on Hugging Face (Apache-2.0): [Ghost Decision 0.8B](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), [Ghost Agent 4B](https://huggingface.co/ferdous/ghost-agent-4b-GGUF), [Ghost Agent E4B](https://huggingface.co/ferdous/ghost-agent-e4b-GGUF)
- [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai)
- [Ghost](/ghost), [For you](/for-you) and [all Omarchy apps](/omarchy)
