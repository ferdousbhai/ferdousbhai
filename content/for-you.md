---
title: For you
seo_title: For you · Cross-app inbox triage hub for Omarchy, Linux & macOS
description: Cross-app attention hub for Omarchy, Linux and Apple Silicon macOS: triages mail, chats, calendar, GitHub and reminders with 1-click actions and undo.
---

# For you

One inbox for what actually needs your attention across mail, chats, calendar, GitHub and reminders, on [Omarchy](/omarchy), Linux and [Apple Silicon macOS](/mac). It filters noise in the background with a tiny local model (or cloud Gemini), gives you reversible 1-click actions with an undo ledger, and works standalone or with [Ghost](/ghost), `agy`, Claude Code, Codex or any script.

![For you: cross-app triage in the Omarchy bar with local ghost-decision-0.8b, 1-click archive and Undo ledger](/img/work/for-you.mp4)

## Install

{install:for-you}

Works on Omarchy, Arch Linux and Apple Silicon macOS. Installs `for-you`, `for-youd`, the background service (`for-youd.service` on Linux or LaunchAgent on macOS), the Omarchy bar plugin (`ferdousbhai.for-you`) and the agent skill (`~/.agents/skills/for-you/SKILL.md`), then launches `for-you setup`. Prebuilt macOS and Linux archives, `SHA256SUMS` and `for-you.rb` are also on [Releases](https://github.com/ferdousbhai/for-you/releases).

Already using [Ghost](/ghost)? `for-you setup` imports `~/.config/ghost/config.json` automatically (or run `for-you setup --import-ghost`).

## Decision model

Incoming bursts batch together (`20 s` settle, `10 min` max wait) before waking the classifier:

- Local [Ghost Decision 0.8B](/ghost-models#decision): `774 MiB` on CPU via `omarchy models use ghost-decision-0.8b` (or any local `llama-server` on `127.0.0.1:9932`). Private and offline.
- Cloud Google decision models (`google/gemini-decision-2`, or any newer `google/gemini-decision-*`): zero download, zero local RAM, ~$0.10/1M input tokens (free AI Studio tier). Opt-in only; local mode never switches to cloud on its own.
- Skip: works unfiltered if you just want one feed across apps.

## Optional apps

Every source is optional. `for-you setup` connects already signed-in tools in one Enter and installs anything else you pick:

- Mail and calendar: Gmail and Google Calendar (`gwscli`), [iCloud](/icloud) (`icloud`), HEY (`hey`), [Cloudmail](/cloudmail) (`cloudmail`).
- Chats on Linux: WhatsApp (`wacli`), Telegram (`tgcli`), Signal (`sigcli`), Android SMS (`smscli`) via [Messages](/messages).
- Native macOS apps: Apple Mail, iMessage, Apple Reminders and Apple Calendar through Ghost's unified `icloud` CLI (`icloud mail`, `icloud messages`, `icloud reminders`, `icloud calendar`).
- Code and tasks: GitHub notifications and PR reviews (`gh`), plus optional local Markdown `~/Documents/Reminders/*.md` (`~/Documents/Notes/` stays out of background polling).

## CLI, classifier and agents

```sh
for-you --refresh
for-you act <id> archive
for-you undo <action-id>
for-you decide --question "Needs reply?" --choice yes="Reply needed" --choice no="FYI only" --state '{"title":"..."}'
for-you decide audit --teacher --export ~/.local/state/for-you/feedback.jsonl
```

Scripted and agent setups run non-interactively with JSON (`for-you setup --status --json`, `--plan --json`, `--yes --json`). `for-youd` binds `127.0.0.1:7719` only, rejects browser cross-origin requests and requires the mode-`0600` bearer token at `$XDG_STATE_HOME/for-you/api-token`. Export owner overrides and teacher labels to retrain the local model with [Ghost Decision 0.8B](/ghost-models#decision).

## Links

- [Why Ghost runs two models](/blog/ghost-decision-0-8b)
- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/for-you), Apache-2.0
- [Releases](https://github.com/ferdousbhai/for-you/releases)
- [Install script](https://github.com/ferdousbhai/for-you/releases/latest/download/install.sh)
- [Ghost Models](/ghost-models), [Mac apps](/mac) and [Omarchy apps](/omarchy)
