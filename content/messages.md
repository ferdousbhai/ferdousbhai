---
title: Messages for Omarchy
description: WhatsApp, Telegram and Signal in one window on Omarchy. Every chat is saved as a plain folder on your computer, and a Screener holds back people you don't know.
---

# Messages for Omarchy

Your WhatsApp, Telegram and Signal chats in one window on [Omarchy](https://omarchy.org). Each messenger links to your account as one more device, like its desktop app, and saves every chat on your computer as a plain folder in that messenger's own export format.

Read and reply in the Messages app, see what's unread in the bar, and let coding agents read your chats with `cat`, `grep` and `jq`.

## Install

One script installs the three messengers and the app.

{install:messages}

It installs the latest release from one signed package repository, so `omarchy update` keeps everything current with the rest of your system. To install only some, name them: `wacli` (WhatsApp), `tgcli` (Telegram), `sigcli` (Signal) and `messages` (the app). For example:

```sh
curl -fsSL https://ferdousbhai.com/messages/install.sh | sudo bash -s -- tgcli messages
```

Then link each messenger once and keep it saving in the background. Shown for Telegram; same lines with `wacli` or `sigcli`:

```sh
tgcli auth                                  # type the login code Telegram sends you (WhatsApp, Signal: scan the QR code)
systemctl --user enable --now tgcli-sync    # keep saving in the background
loginctl enable-linger "$USER"              # once: keep saving while you're logged out
```

Or use the app's Accounts button, which does this in a terminal for you.

## The app {#app}

![Messages: the Screener, Unread and Inbox on the left, every messenger's chats in one list, and a conversation](/img/messages-inbox.webp)

Every chat from every messenger is in one Inbox, most recent first, with the conversation beside it and a box to reply in. Unread shows only what you haven't read, and each messenger has its own view. Send text and files, search, and start a new chat from whichever account you choose. New messages show up as they arrive.

Opening a chat marks it read on the messenger, like its own app does, so your phone stops showing it as unread. A message that arrives in the open chat is marked read too, while the window is in front. Nothing else goes out unless you send it: no typing indicators, no "online".

{install:messages messages}

## The Screener {#screener}

![The Screener: a first message from a number nobody saved, waiting with Let in, Refuse and Block](/img/messages-screener.webp)

When someone you don't know starts a chat, it waits in the Screener for a yes or no instead of lighting up your bar. It's saved like any other chat; it just doesn't count as unread until you decide. Looking at it tells the sender nothing.

- Let in: from now on it's a normal chat.
- Refuse: it stays hidden for good. You can undo this from the list of refused chats.
- Block: refuse, and block the person on the messenger too, so your phone goes quiet as well.

People in your phone's contacts, and every chat you already had when you linked, are never screened. Replying in a chat lets it in. The messengers keep track of this themselves, so the bar, the app and agents all agree: `wacli screener`, `tgcli screener` and `sigcli screener` list who's waiting.

## In the bar {#bar}

![The Messages widget in the bar with the number 5, and its card listing the unread chats with the start of each message](/img/messages-bar.webp)

The bar shows how many chats are unread across every messenger and account, and lights up when there are some or when someone is waiting in the Screener. Click it for a card of unread chats, newest first, each with its name and the start of its latest message. Click one to open it in the app. Nothing in the card marks a chat read.

```sh
omarchy plugin add https://github.com/ferdousbhai/messages-for-omarchy.git --enable
```

## Your chats are folders {#folders}

- WhatsApp: `~/WhatsApp/<account>/WhatsApp Chat - <name>/_chat.txt`, with media, exactly as the iPhone's Export chat writes it.
- Telegram: `~/Telegram/<account>/<chat>/result.json`, as Telegram Desktop's export writes it.
- Signal: `~/Signal/<account>/main.jsonl` and `files/`, in Signal's own plaintext export format.

No database, no server of ours: the folders are the data, and they stay yours even if you remove everything else. Each messenger keeps its own messages, so [Omacloud](https://omacloud.computer) leaves these folders out of its sync.

View-once photos and videos are never saved. Disappearing messages are kept only while they exist on your devices, then removed. Each tool ships a skill that tells coding agents where the chats are, how to read them, and to send only when you ask.

## Limits

- Each messenger decides how much history a newly linked device gets. WhatsApp sends some and can be asked for more; Telegram sends all of it, over time; Signal sends past messages only if you transfer them from your phone while linking.
- Reactions, replies to a specific message, voice notes and calls aren't in the app.
- These aren't official clients, and the messengers can change what they allow. Use at your own risk.

## Links

- [Source and issues](https://github.com/ferdousbhai/messages-for-omarchy)
- [Releases](https://github.com/ferdousbhai/messages-for-omarchy/releases)
- [The install script's source](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/packaging/repo/install.sh)
