---
title: Ghost
description: Your ghost in the shell over your own data: mail, chats, calendar, notes, photos etc. Local model or your existing AI subscriptions.
---

# Ghost

Your ghost in the shell on [Omarchy](https://omarchy.org), over your mail, chats, calendar, notes, photos etc. Lives in the bar, one key away from any window.

![Ghost: For you hover triage, 1-click archive, and ghost-bar answer with clickable sources](/img/work/ghost.mp4)

## Install

{install:ghost}

Start the daemon, run optional setup (local decision model + the mail/chat apps you use), and ask from the bar or terminal:

```sh
systemctl --user enable --now ghostd.service
ghost setup
ghost say "What should I focus on today?"
```

See [getting started](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md) for models, watchers and phone access.

## How it works

- A "For you" feed in the bar uses a tiny local decision model ([ghost-decision-0.8b](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), <1 GB on CPU) to filter messages, emails, calendar and todos; 1-click actions, undo, and a "Handle all" button that walks you through them one by one before acting.
- Runs on a local model (data stays on your machine, e.g. Inkling 2 Mini over `llama.cpp` or Omarchy local models) or your installed CLIs (`agy`, Claude Code, Codex), failing over automatically when one hits its limit.
- One continuous conversation across the bar, terminal (`ghost`) and phone ([summonghost.com](https://summonghost.com) over Tailscale); questions route to the right thread automatically, and the bar takes pasted/dropped screenshots (`Alt+S` captures the active window) and sees what window is open.
- Memory is plain Markdown in `~/Documents/Notes` and `~/Documents/Reminders` (syncs with [iCloud for Omarchy](/icloud)), backed by searchable conversation logs (`ghost show --search`).
- Asks before sending to anyone, spending money or deleting for good, with clickable and inline-editable drafts right inside the prompt.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [ghost-decision-0.8b](https://huggingface.co/ferdous/ghost-decision-0.8b-GGUF), Apache-2.0
- [Releases](https://github.com/ferdousbhai/ghost/releases)
