---
title: Recall
description: Search your files by meaning, on your computer. A native Omarchy app with a CLI and a skill, so your agents can search too.
---

# Recall

Find files by what's in them: a scene in a photo, a passage in a document, a moment in a recording, or code by what it does.

The search panel, the CLI and the agent skill share one local engine (EmbeddingGemma 2). Your files, their OCR text and the index stay on your computer. Recall only indexes the folders you pick: Documents and Pictures to start.

## Install

{install:recall}

For Omarchy on x86_64 and aarch64. Run it from a terminal on your desktop: it adds Recall's signed package repository, installs Recall, and sets up the desktop integration and the agent skill. `omarchy update` keeps it current.

The model (about 865 MB) downloads once, and the first indexing takes a while.

## On your desktop

Press `Super+Ctrl+Shift+F` or click the magnifying glass in the bar, then try "a screenshot showing a payment error". Start a query with `code:` to search the repositories you picked.

Enter opens a result at its page, line or interval; Ctrl+Enter shows it in the file manager. Settings is where you pick folders and exclusions, and Pause stops background indexing.

## For agents

The CLI answers in JSON, with no window:

```sh
recall search "payment error" --kind screenshot --limit 5
recall search "retry with exponential backoff" --code
recall text 123 --code
recall doctor
recall skill install
```

`recall skill install` puts the skill in the shared agents folder and links it for Claude Code.

## Details

- Native Rust CLI and coordinator, with a QML panel. No Python or GTK at runtime.
- OCR uses Omarchy's Tesseract, English by default. Add language packs through Omarchy; `recall ocr` lists them.
- Audio results are matching intervals, not word-level transcripts.
- Indexing runs on the GPU through Vulkan, with the CPU as fallback. On Apple silicon it uses Asahi's Honeykrisp driver, which the installer adds. Short queries run on the CPU to skip GPU startup.

## Open source

[Source and releases](https://github.com/ferdousbhai/recall-for-omarchy), MIT. Based on [Recall by pdstn12](https://github.com/pdstn12/Recall), and inspired by [DigUp by Abdur Rahim](https://github.com/ARahim3/DigUp).
