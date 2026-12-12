---
title: Ghost
description: Your ghost in the shell over your own data: mail, chats, calendar, notes, photos etc. Local model if your hardware supports it, with your existing AI subscription also supported.
---

# Ghost

Claude Code is built for code in a project folder. Most of what you need help with in a day isn't that: triaging mail and WhatsApp, checking what's on tomorrow, a reminder, or a note from months ago.

Ghost is a native Rust daemon (`ghostd`, zero Node.js) that lives in the [Omarchy](https://omarchy.org) bar, one key away from any app, and works over your mail, chats, calendar, reminders, notes, photos and files.

## What sets it apart {#why}

- For you triage with a decision model: instead of stuffing raw inboxes into a chat LLM, a dedicated decision model (`google/gemini-decision-1` or local `llama.cpp` `/v1/systemone`) scores incoming mail, chats, reminders and GitHub items once into a bar hover card with 1-click Snooze, Done, Archive and an Undo ledger. Shadow mode (`dryRun`) lets you inspect proposed actions before turning auto-triage on.
- One continuous conversation with parallel lanes: talk from the bottom-of-screen GTK4 bar (`ghost-bar`), the terminal (`ghost`), or your phone ([summonghost.com](https://summonghost.com) over Tailscale Serve). Up to 3 lanes run in parallel automatically so unrelated questions never block each other, with no thread list to manage.
- Local-first privacy routing: runs a pure-Rust 5-tool local agent (`omarchy-local-ai` or `llama.cpp`) alongside Omarchy's installed CLIs (`agy`, Claude Code, Codex). With a decision model active, personal and confidential prompts stay on your local model and local lane summaries never leak into cloud lanes.
- Live quota failover across subscriptions: walks your `modelOrder` (`local -> agy -> claude -> codex`), skips exhausted Omarchy usage windows, fails over live on rate limits, and carries conversation context across runtimes.
- Clickable sources and plain Markdown memory: apps log what they read at zero prompt cost, rendering clickable source cards that open the exact message, email or note. Memory stays plain Markdown in `~/Documents/Notes` and `~/Documents/Reminders` (synced two-way if you use [iCloud for Omarchy](/icloud)), never hidden in a database and untouched if you uninstall Ghost.
- Zero-backend phone access: `summonghost.com` is a static site over your own Tailscale login with direct encrypted Web Push from `ghostd` when a turn finishes.

Before sending to anyone, spending money or deleting something permanently, Ghost states the exact action and asks first.

## Install {#app}

{install:ghost}

Then [turn it on for your login](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md).

Omarchy's package repository can take a few hours to pick up a new release. To install the latest release right away, use the two lines in the [getting started guide](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md): they verify the installer's SHA-256 and build the same package locally, then `omarchy update` takes over afterwards.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [Releases](https://github.com/ferdousbhai/ghost/releases)
