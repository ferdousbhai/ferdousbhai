---
title: Messages for Omarchy
description: WhatsApp, Telegram and Signal in one window on Omarchy, every chat saved as a plain folder on your computer, with a Screener for people you don't know.
---

# Messages for Omarchy

Your WhatsApp, Telegram and Signal chats, together in one window on [Omarchy](https://omarchy.org). Each messenger links to your account as one more device, the way its desktop app does, and saves every chat on your computer as a plain folder in that messenger's own export format. You read and answer them in the Messages app, see what is unread in the bar, and coding agents can read them with `cat`, `grep` and `jq`.

## Install

One script installs the three messengers and the app.

{install:messages}

The first line downloads the script, so you can read it. The second line runs the script only if its SHA-256 shows that it is the file this page was written for, so nothing unchecked runs as root. It adds one signed package repository, and `omarchy update` keeps everything current with the rest of your system. To install only some, give their names: `wacli` (WhatsApp), `tgcli` (Telegram), `sigcli` (Signal) and `messages` (the app). For example:

```sh
sudo bash install.sh tgcli messages
```

Then link each messenger once and keep it saving in the background. Shown for Telegram; the same lines with `wacli` or `sigcli`:

```sh
tgcli auth                                  # type the login code Telegram sends you (WhatsApp, Signal: scan the QR code)
systemctl --user enable --now tgcli-sync    # keep saving in the background
loginctl enable-linger "$USER"              # once: keep saving while you're logged out
```

The app's Accounts button does the same in a terminal for you.

## The app {#app}

![Messages: the Screener, Unread and Inbox on the left, every messenger's chats in one list, and a conversation](/img/messages-inbox.webp)

Every chat from every messenger is in one Inbox, the one written to last first, with the conversation beside it and a box to answer in. Unread lists exactly what you haven't read, and each messenger has a view of its own. Send text and files, search, and start a new chat from the account you choose. New messages show as they arrive.

Opening a chat marks it read on the messenger, as its own app does, so your phone stops showing it unread. A message that arrives in the chat on screen is read too, while the window is in front. Nothing else is sent unless you send it: no typing notices, no "online".

{install:messages messages}

## The Screener {#screener}

![The Screener: a first message from a number nobody saved, waiting with Let in, Refuse and Block](/img/messages-screener.webp)

A chat that someone you don't know begins waits in the Screener for a yes or a no, instead of lighting up your bar. It is saved like any other chat; it just doesn't count as unread until you decide. Looking at it tells its sender nothing.

- Let in: it is a chat like any other from now on.
- Refuse: it stays hidden here for good. You can take it back from the list of refused chats.
- Block: refuse it and block the person on the messenger too, so your phone goes quiet as well.

People in your phone's address book or contacts, and every chat you already had when you linked, are never screened. Writing in a chat lets it in. The messengers decide this themselves, so the bar, the app and agents all see the same: `wacli screener`, `tgcli screener` and `sigcli screener` list who waits.

## In the bar {#bar}

![The Messages widget in the bar with the number 5, and its card listing the unread chats with the start of each message](/img/messages-bar.webp)

The bar shows how many chats are unread, over every messenger and account, and lights up when there are some or when someone waits in the Screener. A click drops a card with the unread chats, newest first: each chat's name and the start of its newest message. A click on one opens that chat in the app. Nothing in the card marks a chat read.

```sh
omarchy plugin add https://github.com/ferdousbhai/messages-for-omarchy.git --enable
```

## Your chats are folders {#folders}

- WhatsApp: `~/WhatsApp/<account>/WhatsApp Chat - <name>/_chat.txt`, with media, exactly as the iPhone's Export chat writes it.
- Telegram: `~/Telegram/<account>/<chat>/result.json`, as Telegram Desktop's export writes it.
- Signal: `~/Signal/<account>/main.jsonl` and `files/`, in Signal's own plaintext export format.

There is no database and no server of ours: the folders are the data, and they stay yours if you remove everything else. Each messenger keeps its messages itself, so [Omacloud](https://omacloud.computer) leaves these folders out of its sync.

View-once photos and videos are never saved. Disappearing messages are kept only while they exist on your devices, then removed. Each tool ships a skill that tells coding agents where the chats are, how to read them, and to send a message only when you ask.

## Limits

- Each messenger decides how much history a newly linked device gets. WhatsApp sends some and can be asked for more; Telegram's is complete but arrives over time; Signal sends past messages only if you choose to transfer them from your phone when linking.
- Reactions, replies to one message, voice notes and calls are not in the app.
- These are not official clients, and the messengers can change what they allow. Use at your own risk.

## Links

- [Source and issues](https://github.com/ferdousbhai/messages-for-omarchy)
- [Releases](https://github.com/ferdousbhai/messages-for-omarchy/releases)
- [The install script's source](https://github.com/ferdousbhai/messages-for-omarchy/blob/main/packaging/repo/install.sh)
