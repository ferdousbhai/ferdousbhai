---
title: Building apps for an assistant that approximates you
description: Concrete lessons from building a local-first app stack around Ghost: token efficiency, disposable caches, cheap local filtering, plain-file owner state and deleting what models absorb.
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
- Ship a short `SKILL.md` (around 50 to 80 lines) instead of bespoke agent connectors.

Reading a thread, searching local PDFs via [Recall](/recall), or checking an inbox drops from tens of thousands of tokens to a few hundred, in milliseconds. Early on I explored custom agent connectors and wrapper tools; cutting them in favor of plain CLIs plus `SKILL.md` removed thousands of lines of glue and worked identically across `ghost`, `agy`, Claude Code and Codex.

## 2. Fast for agents and fast for humans are the same thing

Plain folders keep your data portable, but scanning them from scratch on every call gets slow fast. A few real numbers from profiling my own apps:

- In [Messages](/messages), scanning plain chat exports on every call kept `_chat.txt` and `main.jsonl` pure, while slowing down as archives grew. Adding disposable, stat-validated offset indexes plus live Unix socket reads over `.send.sock` kept the plain export files byte-identical as the sole source of truth: on a 40-chat benchmark, `wacli chats` dropped from `13.15 ms` (`6.58 MB`) to `0.29 ms` (`45x` faster, `61x` less memory), and `sigcli` tail reads on 10,000 items dropped from `5.12 ms` to `0.28 ms` (`18x` faster).
- In [Cloudmail](/cloudmail), keeping zero local mail storage on desktop sounded clean on paper, but forced a `"Loading..."` screen on every open and limited local semantic search to the 50 threads currently visible. Adding a default-on local SQLite cache (mode `0600`, metadata plus a bounded 50 MiB LRU of recent bodies, wiped automatically on sign-out) with live WebSocket push made cold launch instant and opened the full mailbox to offline search.
- Idle background loops quietly burn laptops and free tiers. One idle [Omacloud](https://omacloud.computer) machine was firing ~216,000 storage requests a month (86% of Cloudflare R2's 250k free ceiling) from 15-second inbox polling; gating on a 32-byte `changed` marker cut idle remote calls by over 95%.

Local caches are fine when they stay private on disk, are disposable, invalidate on file or server changes, and wipe on sign-out. Apps should feel instant.

## 3. Put a cheap local filter between the firehose and your brain

Giving an assistant access to eight inboxes and chat apps creates a noise problem. Running a frontier cloud model on every newsletter, receipt and bot ping wastes tokens nonstop and sends private inbox previews to third-party servers.

[For you](/for-you) sits in the middle as its own daemon and bar widget. It watches only the optional apps you connect and runs [Ghost Decision 0.8B](/ghost-decision) (`774 MiB` on CPU via `omarchy-local-ai`, `493 ms` lane routing, `1.42 s` 6-question triage) to score each item locally and surface only the few things that actually need attention. Every action (`done`, `snooze`, `archive`, `block`) is logged and undoable, and every override feeds back into the zero-PII retraining flywheel so the tiny model keeps learning your real edge cases. If you don't want a local model, cloud Gemini Decision 2 (`~$0.10/1M` input tokens) is an explicit opt-in, never a silent fallback.

## 4. Approximating the owner is a file architecture problem

Stuffing personal preferences into one giant system prompt wastes tokens on every turn and makes models duller. Splitting owner state into small, separate files worked far better:

- **Voice**: a 40-line `My writing style.md` loaded only when drafting in my name. It never alters how the agent talks back to me in chat.
- **Judgment**: an ~800-character `## How you decide` section in Ghost's instructions paired with a local `decisions.jsonl` log of resolved `ask_question` choices. Whenever I make the same judgment call three times, Ghost proposes a one-line standing rule instead of asking forever.
- **Privacy**: enforced in code rather than polite prompt instructions. `~/Documents/Notes` is never auto-scanned, `local` lanes never silently escalate to cloud models, and sending messages, spending money or deleting data always stops for confirmation.

Automate everything repeatable; keep my own attention strictly for taste, irreversible actions and real tradeoffs, asked one at a time.

## 5. Delete aggressively when frontier models catch up

Half of maintaining a personal software stack is pruning projects once newer models absorb them. Over the past few months I archived a standalone learning app once a single `socratic-tutor` skill worked just as well, retired a local music app after Google Flow landed, and dropped separate calendar and contacts wrappers.

Keep only the pieces that buy you local ownership, real speed or major token savings; retire the rest cleanly.

If you want to browse the individual apps, they are all on [the Omarchy page](/omarchy). For the exact training numbers behind the local triage and privacy model, read [Teaching a 774 MiB CPU model to triage and protect privacy](/blog/ghost-decision-0-8b).
