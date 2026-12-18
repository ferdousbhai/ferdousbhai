---
title: For you
description: Cross-app attention and decision hub for Linux and Omarchy: triages mail, chats, calendar, GitHub and reminders into one ranked bar feed with 1-click actions and undo.
---

# For you

Cross-app attention and decision hub for [Omarchy](https://omarchy.org) and Linux. Pulls only the apps you use into one ranked feed in the bar, terminal or any coding agent (`ghost`, `agy`, Claude Code, Codex), with reversible 1-click actions and an undo ledger.

![For you: cross-app triage in the Omarchy bar with local ghost-decision-0.8b, 1-click archive and Undo ledger](/img/work/for-you.mp4)

## Install

{install:for-you}

Builds `for-you` and `for-youd` into `~/.local/bin`, enables `for-youd.service`, installs the Omarchy bar plugin (`ferdousbhai.for-you`) and agent skill (`~/.agents/skills/for-you/SKILL.md`), and launches `for-you setup`.

Already using [Ghost](/ghost)? `for-you setup` detects `~/.config/ghost/config.json` automatically (or run `for-you setup --import-ghost`).

## Decision model

- Local [Ghost Decision 0.8B](/ghost-decision): `774 MiB` on CPU via `omarchy models use ghost-decision-0.8b` (or any local `llama-server` via `LLAMA_DECISION_BASE_URL` / `127.0.0.1:9932`). Private and offline.
- Cloud Gemini Decision 2 (`google/gemini-decision-2`): zero download, zero local RAM, frontier accuracy (~$0.10/1M input tokens, free AI Studio tier). Explicit choice only; For you never silently falls back from local to cloud.
- Skip: works unfiltered if you just want one feed across apps.

## Optional apps

Every source is optional. `for-you setup` connects already signed-in tools in one Enter and batches installs for anything else you pick:

- Mail and calendar: Gmail and Google Calendar (`gwscli`), [iCloud](/icloud) (`icloud`), HEY (`hey`), [Cloudmail](/cloudmail) (`cloudmail`).
- Chats: WhatsApp (`wacli`), Telegram (`tgcli`), Signal (`sigcli`) via [Messages](/messages).
- Code and tasks: GitHub notifications and PR reviews (`gh`), plus optional local Markdown `~/Documents/Reminders/*.md` (`~/Documents/Notes/` is never scanned).

## CLI, classifier and agents

```sh
for-you --refresh
for-you act <id> archive
for-you undo <action-id>
for-you decide --question "Needs reply?" --choice yes="Reply needed" --choice no="FYI only" --state '{"title":"..."}'
for-you decide audit --teacher --export ~/.local/state/for-you/feedback.jsonl
```

Scripted and agent setups run non-interactively with JSON (`for-you setup --status --json`, `--plan --json`, `--yes --json`). `for-youd` binds `127.0.0.1:7719` only, rejects browser cross-origin requests and requires the mode-`0600` bearer token at `$XDG_STATE_HOME/for-you/api-token`. Export owner overrides and teacher labels to retrain the local model with [Ghost Decision 0.8B](/ghost-decision).

## Links

- [Source and issues](https://github.com/ferdousbhai/for-you), Apache-2.0
- [Releases](https://github.com/ferdousbhai/for-you/releases)
- [Install script](https://raw.githubusercontent.com/ferdousbhai/for-you/main/install.sh)
- [Ghost Decision 0.8B](/ghost-decision)
