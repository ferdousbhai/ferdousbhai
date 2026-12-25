---
title: Ghost
seo_title: Ghost · Local-first personal AI for Omarchy, Linux & macOS
description: Local-first AI assistant for Omarchy, Linux and Apple Silicon macOS over your mail, chats, calendar, notes and photos. Runs on local models or your existing AI subscriptions.
---

# Ghost

Your ghost in the shell on [Omarchy](https://omarchy.org) and Apple Silicon macOS, over your mail, chats, calendar, notes, photos etc. Lives in the bar, one key away from any window.

![Ghost: For you hover triage, 1-click archive, and ghost-bar answer with clickable sources](/img/work/ghost.mp4)

## Install

{install:ghost}

Start the daemon and ask from the bar or terminal (pair with [For you](/for-you) for cross-app triage):

```sh
systemctl --user enable --now ghostd.service
ghost say "What should I focus on today?"
```

On Apple Silicon macOS (macOS 15+), download `ghost-macos-arm64.tar.gz` (verified against `SHA256SUMS`) or use the `ghost.rb` Homebrew Cask on [Releases](https://github.com/ferdousbhai/ghost/releases); `Ghost.app` bundles `ghostd`, `ghost`, the TCC-isolated `icloud` helper (sharing the same CLI grammar as [iCloud for Omarchy](/icloud)), LaunchAgents and the macOS skill. See [getting started](https://github.com/ferdousbhai/ghost/blob/main/docs/getting-started.md) and [macOS setup](https://github.com/ferdousbhai/ghost/blob/main/docs/macos.md).

## How it works

- Pairs with [For you](/for-you) in the bar and shares [Ghost Decision 0.8B](/ghost-models#decision) (`774 MiB` on CPU via `omarchy models use ghost-decision-0.8b`, or cloud Gemini Decision 2) for triage, thread routing, local/cloud privacy checks and runtime prompt-injection tool veto; 1-click actions, undo, and a "Handle all" button that walks you through items one by one before acting.
- Runs on local [Ghost Models](/ghost-models) (data stays on your machine: multimodal [Ghost Agent E2B](/ghost-models#agent) at `3.11 GiB` LiteRT-LM for Apple Silicon ANE or `3.17 GiB` GGUF + `940 MiB` `mmproj` for Linux and macOS, or your GPU's best `omarchy-local-ai` model like Inkling 2 Mini on 32 GB+ machines) or your installed CLIs (`agy`, Claude Code, Codex), failing over automatically when one hits its limit and offloading hard coding or polished documents to stateless, sandboxed `ghost cloud` calls without exposing private folders.
- One continuous conversation across the bar, terminal (`ghost`) and phone ([summonghost.com](https://summonghost.com) over Tailscale); questions route to the right thread automatically, and the bar takes pasted/dropped screenshots (`Alt+S` captures the active window) and sees what window is open.
- Memory is plain Markdown in `~/Documents/Notes` and `~/Documents/Reminders` (syncs with [iCloud for Omarchy](/icloud)), backed by searchable conversation logs (`ghost show --search`). `ghost instructions learn` mines your recent conversations and overrides when enough signal accumulates so each user's Ghost tunes its own `instructions.md` locally.
- Asks before sending to anyone, spending money or deleting for good, with clickable and inline-editable drafts right inside the prompt.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [For you](/for-you)
- [Ghost Models](/ghost-models) ([Decision 0.8B](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), [Agent E2B LiteRT-LM](https://huggingface.co/ferdous/ghost-agent-e2b-litertlm), [Agent E2B GGUF](https://huggingface.co/ferdous/ghost-agent-e2b-GGUF), [training repo](https://github.com/ferdousbhai/ghost-models))
- [Releases](https://github.com/ferdousbhai/ghost/releases)
- Connects to [iCloud for Omarchy](/icloud), [Messages](/messages), [Cloudmail](/cloudmail), [Recall](/recall) and [Omacloud](https://omacloud.computer); see [all Omarchy apps](/omarchy).
