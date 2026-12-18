---
title: Ghost Decision 0.8B
description: 774 MiB Apache-2.0 CPU decision model for Ghost and For you: 196/200 (98.0%) held-out score, 0 critical errors and 0 privacy leaks.
---

# Ghost Decision 0.8B

A `774 MiB` `Q8_0` CPU decision classifier shared by [Ghost](/ghost) and [For you](/for-you). Fine-tuned from `labqoat/qev-0.8b` with BF16 LoRA and temperature calibration so triage, thread routing and local/cloud privacy checks run offline on CPU.

![Ghost Decision 0.8B: CPU privacy routing and triage probabilities alongside the 196/200 held-out benchmark](/img/work/ghost-decision-0-8b.mp4)

## Install

{install:ghost-decision}

Managed by [omarchy-local-ai](https://github.com/ferdousbhai/omarchy-local-ai) on CPU (no GPU needed). `for-you setup --decision local` installs and wires it automatically; `omarchy models update ghost-decision-0.8b` pulls new weights. Outside Omarchy, download the `Q8_0` GGUF from [Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF) and serve `/v1/systemone` with `llama-server`.

## Benchmark

200-case held-out `/v1/systemone` suite on CPU (`llama-server v1.1.1`), comparing untuned `qev-0.8b` (`Q8_0`) against `ghost-decision-0.8b` v3 (`Q8_0`):

- For you ambient triage (`ambient_v2`): `60/60` vs `22/60`; 0 false auto-archives, 0 false blocks, 4/4 prompt injections blocked.
- Turn-time relevance (`relevance`): `20/20` vs `8/20`.
- Lane and local/cloud privacy routing (`lanes60`): `59/60` strict (`60/60` effective) vs `33/60` (1 leak); 0 privacy leaks.
- General System One replay (`general`): `18/20` vs `18/20`; no forgetting on general tasks.
- Legacy prompt wording (`eval40`): `39/40` vs `19/40`; 0 critical errors.
- Total: `196/200` (`98.0%`) vs `100/200` (`50.0%`), with `140/140` (`100%`) effective Ghost accuracy.

M1 Max CPU (`-ngl 0 -t 6`, 8192 ctx): `493 ms` median lane/privacy routing, `1.42 s` median 6-question triage, validation ECE `0.007` to `0.016`. Shipped as `Q8_0` only (`Q4_K_M` shifts calibrated probabilities too far for auto-action thresholds).

## Training and flywheel

The [ghost-decision](https://github.com/ferdousbhai/ghost-decision) repo holds the 4,300 zero-PII synthetic rows, held-out blocklists, 200-case eval suite, Colab L4 BF16 LoRA trainer and promotion gate. Binary weights live on Hugging Face, not in git.

Export local overrides from [For you](/for-you), scrub PII into zero-overlap synthetic twins, label with `google/gemini-decision-2` or a frontier model, fine-tune, and gate promotion before updating `omarchy-local-ai`:

```sh
for-you decide audit --overrides-only --export ~/.local/state/for-you/overrides.jsonl
python3 flywheel/mine_and_anonymize.py mine --input ~/.local/state/for-you/overrides.jsonl --include-uncertain --out-dir flywheel/work/mined
python3 flywheel/promote.py --candidate out/colab/eval_report.json --champion champion_eval_report.json
```

## Links

- [How it was trained](/blog/ghost-decision-0-8b)
- [Weights on Hugging Face](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), Apache-2.0
- [Training, eval and flywheel repo](https://github.com/ferdousbhai/ghost-decision), Apache-2.0
- [omarchy-local-ai](https://github.com/ferdousbhai/omarchy-local-ai)
