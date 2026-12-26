---
title: Recall
seo_title: Recall · Offline semantic search for Linux, Arch & Omarchy
description: Offline semantic and OCR search for Linux and Arch/Omarchy: find local PDFs, screenshots, photos, audio, video and code by meaning. Panel, JSON CLI and skill.
---

# Recall

Search local documents, screenshots, photos, audio, video and code by meaning or exact text. Runs EmbeddingGemma 2 on your machine; nothing leaves it.

![Recall: searching local PDFs, video intervals and Rust code by meaning inside the Omarchy panel](/img/work/recall.mp4)

## Install

{install:recall}

Omarchy or Arch Linux (`x86_64`, `aarch64`); downloads the model (~865 MB) once and updates via `omarchy update`.

Open with `Super+Ctrl+Shift+F` or the magnifying glass in the bar. Indexes `~/Documents` (including Notes from [iCloud for Omarchy](/icloud)), `~/Pictures`, `~/Downloads` and `~/Videos` first (and includes [Lastbook](/lastbook) automatically when installed); add code repos in Settings and prefix queries with `code:`.

## For agents

```sh
recall search "payment error" --kind screenshot --limit 5
recall search "retry with exponential backoff" --code
recall search "invoice 9104" --fts --folder ~/Documents
recall text 123 --code
```

Outputs JSON. Coding-agent skill registration is opt-in (`recall skill install`, or pass `--with-skill` to the installer; linked for Claude Code and Codex).

## Notes

- OCR uses system Tesseract (English by default; `recall ocr` lists installed packs).
- Audio matches time intervals directly, without transcription.
- Runs on GPU via Vulkan with CPU fallback (installer adds `vulkan-asahi` on Apple Silicon).

## Open source

[Source and releases](https://github.com/ferdousbhai/recall-for-omarchy), MIT. Based on [Recall by pdstn12](https://github.com/pdstn12/Recall), inspired by [DigUp by Abdur Rahim](https://github.com/ARahim3/DigUp).

Read [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant). Pairs with [Ghost](/ghost), [Cloudmail](/cloudmail) and local [Omacloud](https://omacloud.computer) MCP; see [all Omarchy apps](/omarchy).
