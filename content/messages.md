---
title: Messages for Omarchy
seo_title: WhatsApp, Telegram, Signal, Google Messages & iMessage · Messages
description: Give your AI agent your WhatsApp, Telegram, Signal, Google Messages and iMessage chats. Saved as plain folders on Omarchy, Arch Linux and Apple Silicon macOS.
---

# Messages for Omarchy

Give your AI agent your WhatsApp, Telegram, Signal, Google Messages and iMessage chats. Every chat is saved live as plain files on your computer. You read and answer in one native window on [Omarchy](https://omarchy.org) and Arch Linux, and the five CLIs also run on Apple Silicon macOS. Link multiple accounts on each messenger, like a personal and a work WhatsApp.

![Messages: WhatsApp, Telegram and Signal in one Inbox, plus a stranger let in from the Screener](/img/work/messages.mp4)

## Install

On Omarchy and Arch Linux (`x86_64`, `aarch64`):

{install:messages}

Updates arrive via `omarchy update`. To install only some packages (`wacli`, `tgcli`, `sigcli`, `gmsgcli`, `imsgcli`, `messages`):

{install:messages tgcli messages}

On Apple Silicon macOS (macOS 13+, CLI-only, no `sudo`):

{install-macos:messages}

Installs `wacli`, `tgcli`, `sigcli`, `gmsgcli` and `imsgcli` into `~/.local/bin` with per-tool `LaunchAgents` (pass tool names after `-s --` for a subset; the Messages app, bar widget and `<tool> open` are Linux-only; see [docs/mac.md](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/docs/mac.md)).

Link each messenger once and start background sync (shown for Telegram; same with `wacli`, `sigcli`, `gmsgcli` or `imsgcli`), or click Accounts in the app:

```sh
tgcli auth                                  # wacli/sigcli: QR; gmsgcli: Google; imsgcli: Bluetooth
systemctl --user enable --now tgcli-sync
loginctl enable-linger "$USER"              # once: keep syncing while logged out
```

Upgrading from `smscli` 0.40.0? `gmsgcli` replaces the package and moves your pairing, drafts, skill and `~/SMS` folder to `~/Google Messages` on first run (`systemctl --user stop smscli-sync && gmsgcli doctor && systemctl --user enable --now gmsgcli-sync`).

## Use it with your agent {#agents}

```sh
wacli skill install    # also tgcli, sigcli, gmsgcli, imsgcli
```

Then ask Claude Code, Codex or any agent that runs shell commands: "What did I miss on WhatsApp today?" or "Draft a reply to Sam on Telegram". The skills tell agents to draft by default and send only when you confirm.

## The app and Screener {#app}

- Opening a chat marks it read on the messenger. No typing indicators or online status are sent.
- Drafts created by agents (`<tool> draft create`) open in the composer for review before sending.
- First messages from unknown senders wait in the Screener without counting as unread (existing chats and contacts skip it). Viewing a waiting chat tells the sender nothing; Refuse hides it locally, Block blocks on the messenger too. CLI: `<tool> screener`.

## In the bar {#bar}

![The Messages bar widget showing unread chats and Screener](/img/messages-bar.webp)

Peeking never marks chats read; clicking opens the chat in Messages.

```sh
omarchy plugin add https://github.com/ferdousbhai/messages-for-omarchy.git --enable
```

## Chat folders {#folders}

- WhatsApp (`wacli`): `~/WhatsApp/<account>/WhatsApp Chat - <name>/_chat.txt` + media (iPhone Export chat)
- Telegram (`tgcli`): `~/Telegram/<account>/<chat>/result.json` + media (Telegram Desktop JSON)
- Signal (`sigcli`): `~/Signal/<account>/main.jsonl` + `files/` (Signal plaintext export)
- Google Messages (`gmsgcli`, Android SMS/MMS/RCS): `~/Google Messages/<phone>/<name>/_chat.txt` + media
- iMessage (`imsgcli`, iMessage and iPhone SMS/RCS): `~/iMessage/<iphone>/<name>/_chat.txt` + media

No database; uninstalling leaves these folders intact. Each tool writes `.nosync` so [Omacloud](https://omacloud.computer) skips them.

View-once media (photos, video, voice notes) is never saved. Disappearing messages expire on WhatsApp and Telegram, and are never written on Signal.

## Limits

- Initial history depends on the messenger: WhatsApp sends partial history (`wacli backfill`, or `wacli import` from a chat export or `ChatStorage.sqlite` on a Mac / iPhone backup), Telegram pages full history gradually, and Signal sends past history only if you transfer it on your phone while linking.
- Voice notes and calls aren't supported in the app (reactions offer six emoji; quoted replies work on WhatsApp, Telegram, Signal and RCS Google Messages).
- `gmsgcli` needs an Android phone with Google Messages, online and signed in.
- `imsgcli` reads full history from an iPhone backup over USB (`imsgcli import`) and syncs or sends live over Bluetooth on Linux (text only, no group sending), or reads and sends through the Mac's Messages app on macOS. Tested against a stand-in phone and Mac only, not a real iPhone or Mac yet.
- Telegram skips secret chats, and skips public channels unless `--include-channels` is set.
- Unofficial clients on private APIs; use at your own risk.

## Links

- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/messages-for-omarchy)
- [Releases](https://github.com/ferdousbhai/messages-for-omarchy/releases)
- [macOS guide](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/docs/mac.md), [Google Messages](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/docs/google-messages.md) and [iMessage](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/docs/imessage.md)
- [Install script](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/packaging/repo/install.sh)
- Pairs with [For you](/for-you) (cross-app triage), [Ghost](/ghost) (drafts and search) and [iCloud for Omarchy](/icloud).
