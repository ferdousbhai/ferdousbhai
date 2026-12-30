---
title: Building apps for an assistant that approximates you
seo_title: Building local-first apps for a personal AI assistant · Ghost
description: Lessons from building Ghost and For you on Linux and macOS: token-efficient CLIs, disposable caches, local CPU inbox triage, and plain-file owner memory.
date: 2026-12-18
---

# Building apps for an assistant that approximates you

A great assistant can approximate the owner: your context, your taste, your writing voice and your priorities. That is why I called mine [Ghost](/ghost).

After months of daily use across two WhatsApp accounts, Telegram, Signal, four email accounts, Apple Notes, Calendar, Reminders, Photos and local PDFs, almost every real bottleneck turned out to live outside the LLM. Picking a stronger model helps, but the bigger gains came from how the apps store data, how many tokens an agent burns to read them, and how noise gets filtered before it hits a frontier API or my own head.

## 1. Normal apps burn tokens by design

Most personal context sits behind web apps and phone silos. Hooking an agent into them usually means driving a headless browser, dumping giant DOM trees or screenshots into context, or wiring up heavy MCP wrappers. You burn 20,000 to 50,000 tokens and wait ten seconds just to check one chat thread or see if Thursday afternoon is open.

Every app I built under [Omarchy](/omarchy) flips that around:

- Keep user data on disk in plain, native formats (`_chat.txt`, `result.json`, `main.jsonl`, Markdown files in `~/Documents/Notes` and `~/Documents/Reminders`).
- Expose a narrow CLI that outputs compact JSON or plain text, with `--dry-run` on writes.
- Ship a short `SKILL.md` (around 50 to 80 lines) instead of one-off agent connectors.

Reading a thread, searching local PDFs via [Recall](/recall), or checking an inbox drops from tens of thousands of tokens to a few hundred, in milliseconds. Plain CLIs plus `SKILL.md` skip custom agent connectors and work identically across `ghost`, `agy`, Claude Code and Codex.

## 2. Fast for agents and fast for humans are the same thing

Plain folders keep your data portable, and local caches keep every read instant without locking data into a proprietary database:

- In [Messages](/messages), every WhatsApp, Telegram and Signal chat lives on disk in its plain export format (`_chat.txt`, `result.json`, `main.jsonl`) as the sole source of truth, backed by disposable stat-validated offset indexes and a local Unix socket. On a 40-chat benchmark, `wacli chats` runs in `0.29 ms` (`45x` faster and `61x` less memory than scanning raw exports); tail-reading a 10,000-item Signal thread takes `0.28 ms` (`18x` faster).
- [Cloudmail](/cloudmail) pairs a self-hosted Cloudflare Worker with a private local SQLite cache (mode `0600`, metadata plus a bounded 50 MiB LRU of recent bodies, wiped on sign-out) and live WebSocket push, so cold opens are instant and [Recall](/recall) searches your full mailbox offline instead of waiting on web reloads.

Local caches are fine when they stay private on disk, are disposable, invalidate on file or server changes, and wipe on sign-out. Apps should feel instant.

## 3. Put a cheap local filter between the firehose and your brain

Giving an assistant access to eight inboxes and chat apps creates a noise problem. Running a frontier cloud model on every newsletter, receipt and bot ping wastes tokens nonstop and sends private inbox previews to third-party servers.

[For you](/for-you) sits in the middle as its own daemon and bar widget. It watches only the optional apps you connect and runs [Ghost Decision 0.8B](/ghost-models#decision) (`774 MiB` on CPU via `omarchy-local-ai`, `493 ms` lane routing, `1.42 s` 6-question triage) to score each item locally and surface only the few things that actually need attention. Every action (`done`, `snooze`, `archive`, `block`) is logged and undoable, and every override feeds back into the zero-PII retraining flywheel so the tiny model keeps learning your real edge cases. If you don't want a local model, you can opt into cloud Gemini Decision 2 (`~$0.10/1M` input tokens) instead.

## 4. Approximating the owner is a file architecture problem

Stuffing personal preferences into one giant system prompt wastes tokens on every turn and makes models duller. Splitting owner state into small, separate files worked far better:

- **Voice**: a 40-line `My writing style.md` loaded only when drafting in my name. It never alters how the agent talks back to me in chat.
- **Judgment**: an ~800-character `## How you decide` section in Ghost's instructions paired with a local `decisions.jsonl` log of resolved `ask_question` choices. Whenever I make the same judgment call three times, Ghost proposes a one-line standing rule instead of asking forever.
- **Privacy**: notes stay local and are read on demand (never background-polled into cloud triage), local lanes stay on your machine, and sending messages, spending money or deleting data always stops for confirmation.

Automate everything repeatable; keep my own attention strictly for taste, irreversible actions and real tradeoffs, asked one at a time.

## 5. Delete aggressively when frontier models catch up

Half of maintaining a personal software stack is pruning projects once newer models absorb them. Over the past few months I archived a standalone learning app once a single `socratic-tutor` skill worked just as well, retired a local music app after Google Flow landed, and dropped separate calendar and contacts wrappers.

Keep only the pieces that buy you local ownership, real speed or major token savings; retire the rest cleanly.

If you want to browse the individual apps, they are all on [the Omarchy page](/omarchy) and [the Mac page](/mac). For why Ghost splits into two models and supports both local and cloud backends, read [Why Ghost runs two models](/blog/ghost-decision-0-8b).
