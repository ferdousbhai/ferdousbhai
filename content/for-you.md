---
title: For you
seo_title: For you · Cross-app inbox triage hub for Omarchy, Linux & macOS
description: Cross-app attention hub for Omarchy, Linux and Apple Silicon macOS: triages mail, chats, calendar, GitHub and reminders with 1-click actions and undo.
---

# For you

Cross-app attention and decision hub for [Omarchy](https://omarchy.org), Linux and Apple Silicon macOS. Harness-agnostic by design: ships with its own CLI (`for-you`), minimalist bar widget, macOS LaunchAgent and agent skill, usable standalone or directly with `agy`, Claude Code, Codex, [Ghost](/ghost), or any custom script. Batches incoming firehose bursts (`20 s` settle / `10 min` max wait by default) before waking the decision model, with reversible 1-click actions and an undo ledger.

![For you: cross-app triage in the Omarchy bar with local ghost-decision-0.8b, 1-click archive and Undo ledger](/img/work/for-you.mp4)

## Install

{install:for-you}

Builds `for-you` and `for-youd` into `~/.local/bin`, enables `for-youd.service` on Linux (or `com.ferdousbhai.for-youd.plist` LaunchAgent on macOS), installs the Omarchy bar plugin (`ferdousbhai.for-you`) and agent skill (`~/.agents/skills/for-you/SKILL.md`, symlinked into `~/.claude/skills/for-you` and `~/.codex/skills/for-you` when present), and launches `for-you setup`. Prebuilt Apple Silicon macOS and Linux archives, `SHA256SUMS`, and the `for-you.rb` Homebrew formula are published on [Releases](https://github.com/ferdousbhai/for-you/releases).

Already using [Ghost](/ghost)? `for-you setup` detects `~/.config/ghost/config.json` automatically (or run `for-you setup --import-ghost`).

## Decision model

- Local [Ghost Decision 0.8B](/ghost-models#decision): `774 MiB` on CPU via `omarchy models use ghost-decision-0.8b` (or any local `llama-server` via `LLAMA_DECISION_BASE_URL` / `127.0.0.1:9932`). Private and offline.
- Cloud Google decision models (`google/gemini-decision-2`, or any newer `google/gemini-decision-*`): zero download, zero local RAM, frontier accuracy (~$0.10/1M input tokens, free AI Studio tier). Opt-in only (local mode won't switch to cloud on its own).
- Skip: works unfiltered if you just want one feed across apps.

## Optional apps

Every source is optional. `for-you setup` connects already signed-in tools in one Enter and batches installs for anything else you pick:

- Mail and calendar: Gmail and Google Calendar (`gwscli`), [iCloud](/icloud) (`icloud`), HEY (`hey`), [Cloudmail](/cloudmail) (`cloudmail`).
- Chats: WhatsApp (`wacli`), Telegram (`tgcli`), Signal (`sigcli`) via [Messages](/messages).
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

- [Source and issues](https://github.com/ferdousbhai/for-you), Apache-2.0
- [Releases](https://github.com/ferdousbhai/for-you/releases)
- [Install script](https://github.com/ferdousbhai/for-you/releases/latest/download/install.sh)
- [Ghost Models](/ghost-models)
- [All Omarchy apps](/omarchy)
