---
title: Ghost
seo_title: Ghost · Local personal AI assistant for Omarchy, Linux & Mac
description: Open-source local personal AI assistant for Omarchy, Linux and Apple Silicon macOS over mail, chats, calendar, notes and photos. Local models or your AI subscriptions.
---

# Ghost

Open-source personal AI assistant over your local mail, chats, calendar, reminders, notes, photos, files and GitHub on [Omarchy](/omarchy), Arch Linux and [Apple Silicon macOS](/mac). Built as a native Rust daemon (`ghostd`) with a GTK4 prompt bar on Linux and SwiftUI `Ghost.app` on macOS, it sits one key away from any window and runs on local models or the AI subscriptions you already pay for.

![Ghost: For you hover triage, 1-click archive, and ghost-bar answer with clickable sources](/img/work/ghost.mp4)

## Install

On [Omarchy](/omarchy):

{install:ghost}

Start the daemon and ask from the bar or terminal:

```sh
systemctl --user enable --now ghostd.service
ghost setup
ghost say "What should I focus on today?"
```

On [Apple Silicon macOS](/mac) (macOS 15+):

{install-macos:ghost}

Installs `Ghost.app`, `ghostd`, `ghost`, the unified `icloud` helper (sharing the same CLI grammar as [iCloud for Omarchy](/icloud)) and the macOS skill; `ghost.rb` and `SHA256SUMS` are also on [Releases](https://github.com/ferdousbhai/ghost/releases). See [getting started](https://github.com/ferdousbhai/ghost/blob/main/docs/getting-started.md) and [macOS setup](https://github.com/ferdousbhai/ghost/blob/main/docs/macos.md).

## How it works

- **Inbox triage with undo**: pairs with [For you](/for-you) in the bar for 1-click actions, an undo ledger, and a "Handle all" walkthrough.
- **One continuous thread with parallel lanes**: talk from the bar, terminal (`ghost`) or phone ([summonghost.com](https://summonghost.com) over Tailscale); up to 3 parallel lanes keep quick side checks from interrupting active tasks, and `Alt+S` attaches the active window.
- **Your real mail, chats, calendar, notes and photos**: connects to whichever Gmail, iCloud, Cloudmail, HEY, WhatsApp, Telegram, Signal, Android SMS, iMessage, reminders, files or GitHub tools you use, with clickable source cards for every item read.
- **Plain Markdown memory**: notes and reminders live in `~/Documents/Notes` and `~/Documents/Reminders` (synced with [iCloud for Omarchy](/icloud)), searchable alongside your conversation logs (`ghost show --search`).
- **Safe by default, learns locally**: asks before sending to anyone, spending money or deleting for good, with editable drafts right inside the prompt; `ghost instructions learn` mines recent overrides so your Ghost tunes its own `instructions.md` on disk.

## Local models and cloud subscriptions

Ghost splits fast background routing from conversation using [Ghost Models](/ghost-models):

- [Ghost Decision 0.8B](/ghost-models#decision) (`774 MiB` on CPU, or cloud Gemini Decision 2) handles triage, thread routing, local/cloud privacy checks and runtime prompt-injection tool veto.
- [Ghost Agent E2B](/ghost-models#agent) (`3.11 GiB` LiteRT-LM on Apple Silicon ANE or `3.17 GiB` GGUF + `940 MiB` `mmproj` on Linux/macOS) or your GPU's best `omarchy-local-ai` model keeps private turns on your machine.
- Your installed CLIs (`agy`, Claude Code, Codex) fail over automatically when one hits a quota limit, and stateless `ghost cloud` calls handle heavy coding or documents without exposing private folders.

## Links

- [Why Ghost runs two models](/blog/ghost-decision-0-8b)
- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [For you](/for-you) and [Ghost Models](/ghost-models)
- [Releases](https://github.com/ferdousbhai/ghost/releases)
- Connects to [iCloud for Omarchy](/icloud), [Messages](/messages), [Cloudmail](/cloudmail), [Recall](/recall) and [Omacloud](https://omacloud.computer); see [Mac apps](/mac) and [Omarchy apps](/omarchy).
