---
title: Ghost
description: Your ghost in the shell over your own data: mail, chats, calendar, notes, photos etc. Local model or your existing AI subscriptions.
---

# Ghost

Your ghost in the shell on [Omarchy](https://omarchy.org), over your mail, chats, calendar, notes, photos etc. Lives in the bar, one key away from any window.

![Ghost: For you hover triage, 1-click archive, and ghost-bar answer with clickable sources](/img/work/ghost.mp4)

## Install

{install:ghost}

Start the daemon and ask from the bar or terminal:

```sh
systemctl --user enable --now ghostd.service
ghost say "What should I focus on today?"
```

See [getting started](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md) to set up models, watchers and phone access.

## How it works

- A "For you" feed in the bar filters through all your messages, emails, todos etc, surfacing what needs attention with 1-click actions and undo.
- Runs on a local model (data stays on your machine) or your installed CLIs (`agy`, Claude Code, Codex), failing over automatically when one hits its limit.
- One continuous conversation across the bar, terminal (`ghost`) and phone ([summonghost.com](https://summonghost.com) over Tailscale); questions get routed to appropriate threads by a local decision model.
- Memory is plain Markdown in `~/Documents/Notes` and `~/Documents/Reminders` (syncs with [iCloud for Omarchy](/icloud)).
- Asks before sending to anyone, spending money or deleting for good.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [Releases](https://github.com/ferdousbhai/ghost/releases)
