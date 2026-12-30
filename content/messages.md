---
title: Messages for Omarchy
seo_title: WhatsApp, Telegram, Signal & SMS for AI agents · Messages for Omarchy
description: Give your AI agent your WhatsApp, Telegram, Signal and Android texts. Chats save as plain files on Omarchy and Arch Linux. Agents draft, you send.
---

# Messages for Omarchy

Give your AI agent your WhatsApp, Telegram, Signal and Android texts. Every chat is saved as plain files on your computer. You read and answer in one window on [Omarchy](https://omarchy.org) and Arch Linux. Link multiple accounts on each messenger, like a personal and a work WhatsApp.

![Messages: WhatsApp, Telegram and Signal in one Inbox, plus a stranger let in from the Screener](/img/work/messages.mp4)

## Install

{install:messages}

Updates arrive via `omarchy update`. To install only some packages (`wacli`, `tgcli`, `sigcli`, `smscli`, `messages`):

{install:messages tgcli messages}

Link each messenger once and start background sync (shown for Telegram; same with `wacli`, `sigcli` or `smscli`), or click Accounts in the app:

```sh
tgcli auth                                  # login code or QR (WhatsApp, Signal: QR; SMS: Google sign-in)
systemctl --user enable --now tgcli-sync
loginctl enable-linger "$USER"              # once: keep syncing while logged out
```

## Use it with your agent {#agents}

```sh
wacli skill install    # also tgcli, sigcli, smscli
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

- WhatsApp: `~/WhatsApp/<account>/WhatsApp Chat - <name>/_chat.txt` + media (iPhone Export chat)
- Telegram: `~/Telegram/<account>/<chat>/result.json` + media (Telegram Desktop JSON)
- Signal: `~/Signal/<account>/main.jsonl` + `files/` (Signal plaintext export)
- SMS, MMS and RCS: `~/SMS/<phone>/<name>/_chat.txt` + media

No database; uninstalling leaves these folders intact. Each tool writes `.nosync` so [Omacloud](https://omacloud.computer) skips them.

View-once media (photos, video, voice notes) is never saved. Disappearing messages expire on WhatsApp and Telegram, and are never written on Signal.

## Limits

- Initial history depends on the messenger: WhatsApp sends partial history (`wacli backfill` or `import` for older chats), Telegram pages full history gradually, and Signal sends past history only if you transfer it on your phone while linking.
- Sending quoted replies, voice notes and calls aren't supported in the app (reactions offer six emoji).
- SMS needs an Android phone with Google Messages, online and signed in. iPhone texts are not supported.
- Telegram skips secret chats, and skips public channels unless `--include-channels` is set.
- Unofficial clients on private APIs; use at your own risk.

## Links

- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/messages-for-omarchy)
- [Releases](https://github.com/ferdousbhai/messages-for-omarchy/releases)
- [Install script](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/packaging/repo/install.sh)
- Pairs with [For you](/for-you) (cross-app triage), [Ghost](/ghost) (drafts and search) and [iCloud for Omarchy](/icloud); see [all Omarchy apps](/omarchy).
