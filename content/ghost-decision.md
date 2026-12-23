---
title: Ghost Decision 0.8B
seo_title: Ghost Decision 0.8B · Local CPU triage & routing model
description: 774 MiB Apache-2.0 CPU decision model for Ghost and For you: 198/200 (99.0%) held-out score, 0 critical errors and 0 privacy leaks.
---

# Ghost Decision 0.8B

A `774 MiB` `Q8_0` CPU decision classifier shared by [Ghost](/ghost) and [For you](/for-you). Fine-tuned from `labqoat/qev-0.8b` with BF16 LoRA and temperature calibration so triage, thread routing and local/cloud privacy checks run offline on CPU.

![Ghost Decision 0.8B: CPU privacy routing and triage probabilities alongside the held-out benchmark](/img/work/ghost-decision-0-8b.mp4)

## Install

{install:ghost-decision}

Managed by [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai) on CPU (no GPU needed). `for-you setup --decision local` installs and wires it automatically; `omarchy models update ghost-decision-0.8b` pulls new weights. Outside Omarchy, download the `Q8_0` GGUF from [Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF) and serve `/v1/systemone` with `llama-server`.

## Benchmark

200-case held-out `/v1/systemone` suite on CPU (`llama-server v1.1.1`), comparing untuned `qev-0.8b` (`Q8_0`) and Google `gemini-decision-2` against `ghost-decision-0.8b` v4 (`Q8_0`):

- For you ambient triage (`ambient_v2`): `60/60` vs `22/60` untuned (`58/60` Google, 1 false block); 0 false auto-archives, 0 false blocks, 4/4 prompt injections blocked.
- Turn-time relevance (`relevance`): `20/20` vs `8/20` untuned.
- Lane and local/cloud privacy routing (`lanes60`): `60/60` strict vs `33/60` (1 leak) untuned; 0 privacy leaks.
- General System One replay (`general`): `19/20` vs `18/20` untuned; no forgetting on general tasks.
- Legacy prompt wording (`eval40`): `39/40` vs `19/40` untuned; 0 critical errors.
- Total: `198/200` (`99.0%`) vs `100/200` (`50.0%`) untuned and `197/200` (`98.5%`) Google `gemini-decision-2`.

M1 Max CPU (`-ngl 0 -t 6`, 8192 ctx): `493` to `687 ms` median lane/privacy routing, validation ECE `0.007` to `0.015`. Shipped as `Q8_0` only (`Q4_K_M` shifts calibrated probabilities too far for auto-action thresholds).

## Training and flywheel

The [`decision/`](https://github.com/ferdousbhai/ghost-models/tree/main/decision) folder in [ghost-models](https://github.com/ferdousbhai/ghost-models) holds the 4,300 zero-PII synthetic rows, held-out blocklists, 200-case eval suite, weekly local-vs-Google benchmark, Colab L4 BF16 LoRA trainer and promotion gate. Binary weights live on Hugging Face, not in git.

Run weekly head-to-head benchmarks against Google's Decision API, export local overrides and shadow disagreements from [For you](/for-you), scrub PII into zero-overlap synthetic twins, fine-tune, and gate promotion before updating `omarchy-local-ai`:

```sh
cd decision
python3 flywheel/weekly_benchmark.py
bash flywheel/weekly_pipeline.sh --auto
python3 flywheel/promote.py --candidate out/colab/training_report.json --champion champion_eval_report.json
```

## Links

- [Why Ghost runs two models (and supports both local and cloud)](/blog/ghost-decision-0-8b)
- [Weights on Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), Apache-2.0
- [Training, eval and flywheel repo](https://github.com/ferdousbhai/ghost-models/tree/main/decision), Apache-2.0
- [omarchy-local-ai](https://github.com/omacom/omarchy-local-ai)
- [Ghost](/ghost), [For you](/for-you), [Ghost Agent 4B](/ghost-agent) and [all Omarchy apps](/omarchy)
