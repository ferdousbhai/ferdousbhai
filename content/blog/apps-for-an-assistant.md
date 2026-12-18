---
title: Every app I build is really for one assistant
description: Why Ghost, For you, Cloudmail, Messages, iCloud, Recall, Omacloud, Lastbook, Omarchy Local AI, Ghost Decision 0.8B and Algorave center on plain local files, fast CLIs and an assistant that approximates the owner.
date: 2026-12-18
---

# Every app I build is really for one assistant

A great assistant can approximate the owner. That's why I called mine [Ghost](/ghost): software that can take on your persona, your context, your taste and your priorities.

People look at the list of Omarchy apps on this site and assume they are separate projects. Mail, chats, iCloud, search, sync, offline survival docs, a live-coding music studio. They are all built for one stack:

- Local-first apps put your data into plain files, local caches, fast CLIs and short `SKILL.md` guides.
- [For you](/for-you) watches across the apps you pick and filters the firehose with a cheap, fast, local model so only what actually needs you reaches the bar.
- [Ghost](/ghost) sits on top as an assistant that knows your context, takes your voice when drafting, and asks before sending, spending money or deleting anything.

## Why agents choke on normal apps

Most of your real context sits locked inside web apps and phone silos: email, WhatsApp, Telegram, Signal, Apple Notes, Calendar, Reminders, Photos, PDFs, receipts, GitHub notifications.

Trying to hook an AI agent into those apps today usually means driving a headless browser, dumping giant DOM trees into context, or wiring up heavy MCP wrappers. You burn tens of thousands of tokens and wait ten seconds just to read one chat thread or check if Thursday at 2pm is free.

Every Omarchy app I make tries to fix that at the root. Keep the data on your machine in plain formats, put a local cache in front of slow reads, expose a focused CLI that prints compact JSON or plain text, and ship a short `SKILL.md` so any coding agent (`ghost`, `agy`, Claude Code, Codex) knows the exact commands. Reading your inbox, calendar or chat history drops from tens of thousands of tokens to a few hundred, in milliseconds.

## Layer 1: plain folders, local caches and fast CLIs

Each app stands on its own as a native desktop app you use every day, while staying cheap for an agent to read:

- [iCloud for Omarchy](/icloud): Apple Mail, Calendar, Contacts, Notes, Reminders, Photos, Find My and iCloud Drive with one sign-in. Notes live as plain Markdown in `~/Documents/Notes` and Reminders in `~/Documents/Reminders`; one `icloud` CLI covers every app with `--dry-run` on writes.
- [Messages](/messages): WhatsApp (`wacli`), Telegram (`tgcli`) and Signal (`sigcli`) in one GTK4 window with a Screener for strangers. Every chat saves on disk in its messenger's own plain export format (`_chat.txt`, `result.json`, `main.jsonl`), backed by disposable stat-validated caches and live Unix socket reads so listing chats takes milliseconds instead of scanning gigabytes of history.
- [Cloudmail](/cloudmail): email on your own domains, hosted in your own Cloudflare account, with a Screener, a local `0600` SQLite cache for instant reads, a JSON CLI (`cloudmail`) and a remote MCP endpoint.
- [Recall](/recall): local semantic and exact search over PDFs, screenshots, photos, audio, video and code via EmbeddingGemma 2 and a Unix socket. Nothing leaves your machine.
- [Lastbook](/lastbook): offline manuals, videos, encyclopedias and a world map with a CLI that returns exact page citations even with zero internet.
- [Omacloud](https://omacloud.computer): end-to-end encrypted sync so your files, settings, agents and keys stay identical across every Omarchy computer (1 GB free, or free on your own Google Drive, Dropbox or S3).
- [Algorave](/algorave): even the music studio follows the same rule. A native GTK4 Strudel window controlled over a private Unix socket and JSON CLI (`algorave`) so a local model or your default Omarchy agent can DJ live without touching UI buttons.

## Layer 2: filtering the firehose cheaply

Giving an assistant access to every inbox and chat creates a second problem: noise. Running a frontier cloud model on every incoming newsletter, receipt and bot ping wastes money, adds latency and sends your inbox previews to third-party servers.

[For you](/for-you) sits between those apps and your attention. You connect only the optional apps you actually use. It runs a tiny local model, [Ghost Decision 0.8B](/ghost-decision) (`774 MiB` on CPU via [omarchy-local-ai](https://github.com/ferdousbhai/omarchy-local-ai)), to score each item and surface only what actually matters in the Omarchy bar, with 1-click actions (`done`, `snooze`, `archive`, `block`) and an undo ledger.

If you don't want a local model, For you lets you pick cloud Gemini Decision 2 (`google/gemini-decision-2`, ~$0.10/1M input tokens with a free AI Studio tier) explicitly. It never silently falls back from local to cloud.

## Layer 3: an assistant that approximates you

With your data local and the noise filtered, [Ghost](/ghost) has what it needs to act like a real assistant.

Ghost runs one continuous conversation across the Omarchy bar, terminal and phone (`summonghost.com` over Tailscale). It shares [Ghost Decision 0.8B](/ghost-decision) to route each prompt into the right parallel lane and decide whether the turn touches private data (medical notes, tax PDFs, personal messages) that must stay on a local model on your machine, or whether it can use your existing cloud subscriptions (`agy`, Claude Code, Codex), failing over automatically when one hits a quota limit.

Because every underlying app speaks compact CLI and local files, Ghost can check your calendar, pull a clause from a local PDF via Recall, match your writing style from `~/Documents/Notes`, and draft a reply in Messages or Cloudmail in one pass, with clickable provenance cards showing every file or message it read. It always asks before sending to anyone, spending money or deleting for good.

## What's still hard

Local-first software has real tradeoffs:

- Maintaining native sync daemons across Apple web APIs and unofficial messenger protocols takes constant work; things can break when upstream changes.
- Tiny local models need strict calibration and real human overrides to stay trustworthy on auto-actions; that's why every action in For you is logged and undoable, and why overrides export cleanly to retrain the model.
- You still own your backups, keys and updates (Omacloud and `omarchy update` take most of the pain out, but it's still your box).

Even with those tradeoffs, once your own apps are fast for humans and cheap in tokens for agents, the assistant stops feeling like a generic chat window and starts working like an extension of you.
