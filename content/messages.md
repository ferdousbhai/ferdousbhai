---
title: Messages for Omarchy
seo_title: Messages for Linux & Omarchy · WhatsApp, Telegram & Signal
description: Native Linux and Arch/Omarchy app for WhatsApp, Telegram and Signal in one window. Chats save as plain folders on disk, with a Screener for unknown senders.
---

# Messages for Omarchy

WhatsApp, Telegram and Signal in one [Omarchy](https://omarchy.org) window. Every chat saves on disk as a plain folder in its messenger's own export format, ready for you or your agents.

![Messages: WhatsApp, Telegram and Signal in one Inbox, plus a stranger let in from the Screener](/img/work/messages.mp4)

## Install

{install:messages}

Updates arrive via `omarchy update`. To install only some packages (`wacli`, `tgcli`, `sigcli`, `messages`):

{install:messages tgcli messages}

Link each messenger once and start background sync (shown for Telegram; same with `wacli` or `sigcli`), or click Accounts in the app:

```sh
tgcli auth                                  # login code or QR (WhatsApp, Signal: QR)
systemctl --user enable --now tgcli-sync
loginctl enable-linger "$USER"              # once: keep syncing while logged out
```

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

No database; uninstalling leaves these folders intact. Each tool writes `.nosync` so [Omacloud](https://omacloud.computer) skips them; opt-in agent skills install with `--with-skill` or `<tool> skill install`.

View-once media (photos, video, voice notes) is never saved. Disappearing messages expire on WhatsApp and Telegram, and are never written on Signal.

## Limits

- Initial history depends on the messenger: WhatsApp sends partial history (`wacli backfill` or `import` for older chats), Telegram pages full history gradually, and Signal sends past history only if you transfer it on your phone while linking.
- Sending quoted replies, voice notes and calls aren't supported in the app (reactions offer six emoji).
- Telegram skips secret chats, and skips public channels unless `--include-channels` is set.
- Unofficial clients on private APIs; use at your own risk.

## Links

- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/messages-for-omarchy)
- [Releases](https://github.com/ferdousbhai/messages-for-omarchy/releases)
- [Install script](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/packaging/repo/install.sh)
- Pairs with [For you](/for-you) (cross-app triage), [Ghost](/ghost) (drafts and search) and [iCloud for Omarchy](/icloud); see [all Omarchy apps](/omarchy).
