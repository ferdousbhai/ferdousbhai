---
title: Recall
description: Search your files by meaning, on your computer. Recall is a native Omarchy app with a CLI and a skill, so your agents can search too.
---

# Recall

Find files by what is in them: a scene in a photo, a passage in a document, an interval in a recording, or source code by what it does. A native Omarchy search panel, a CLI and a bundled agent skill share one local engine (EmbeddingGemma 2). Files, OCR text and the index stay on your computer. Recall indexes only the folders you choose. At the start, these are Documents and Pictures.

## Install

{install:recall}

Recall is for Omarchy on x86_64 and aarch64. The install command adds Recall's signed package repository, installs Recall, and sets up the desktop integration and the agent skill for you. Run it from a terminal on your desktop. Updates arrive with `omarchy update`. The model (about 865 MB) downloads once. The first indexing takes some time.

## On your desktop

Press `Super+Ctrl+Shift+F`, or click the magnifying glass in the bar. Try "a screenshot showing a payment error". Put `code:` before a query to search selected repositories. Enter opens a result at its page, line or interval. Ctrl+Enter shows it in the file manager. In Settings, you pick folders and exclusions. Pause stops background indexing.

## For agents

The CLI answers in JSON without opening a window:

```sh
recall search "payment error" --kind screenshot --limit 5
recall search "retry with exponential backoff" --code
recall text 123 --code
recall doctor
recall skill install
```

`recall skill install` puts the skill in the shared agents directory and links it for Claude Code.

## Details

- The CLI and the coordinator are native Rust, with a QML panel. Recall uses no Python or GTK at runtime.
- OCR uses Omarchy's Tesseract, with English by default. Add language packs through Omarchy, and list them with `recall ocr`.
- Audio results are matching intervals, not word-level transcripts.
- Indexing runs on the GPU through Vulkan, and falls back to the CPU. On Apple silicon, it uses Asahi's Honeykrisp driver, which the installer adds. Short queries run on the CPU to skip GPU startup.

## Open source

[Source and releases](https://github.com/ferdousbhai/recall-for-omarchy), MIT. It is based on [Recall by pdstn12](https://github.com/pdstn12/Recall), and inspired by [DigUp by Abdur Rahim](https://github.com/ARahim3/DigUp).
