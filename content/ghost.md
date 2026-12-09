---
title: Ghost
description: Like Claude Code, but for the rest of your computer: mail, chats, calendar and notes, one key away in the Omarchy bar. It can run on a local model.
---

# Ghost

Claude Code is built for code in a project folder. Most of what you need help with in a day isn't that: a reply to a WhatsApp, what's on tomorrow, a reminder, a note from months ago.

Ghost is for that part. It lives in the [Omarchy](https://omarchy.org) bar, one key away from any app, and works with your mail, chats, calendar, reminders, notes, photos and files. When there's code to write, it hands it to Claude Code, or whichever coding agent you use.

## Why not just Claude Code {#why}

- You don't open a terminal or a project. Press a key in any window, type or dictate, and go back to what you were doing; the icon in the bar turns red when it has an answer.
- It knows what came in. Ghost can watch your mail, WhatsApp, calendar and reminders, and tells you what arrived with your next message. Once a day it can look over your messages, mail, reminders and GitHub for what needs you.
- It's one conversation that never resets. What it learns goes into Markdown notes in your Documents, so you can read and fix its memory.
- Your data can stay on your computer. On a local model, your mail and chats never leave the machine. Or pick a cloud model with `ghost model cloud`; Ghost never picks one for you.
- It connects your accounts for you. At the first chat it offers to connect what you use: iCloud, Google, HEY, WhatsApp, Telegram, Signal and GitHub. Passwords go into a terminal window it can't read.
- It answers from your phone too, over your own Tailscale.

Before it sends anything to another person, spends money or deletes something for good, it says what it's about to do and waits for your yes.

## Install {#app}

```sh
omarchy pkg add ghost
```

Then [turn it on for your login](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md).

Omarchy's package repository can take a day to get a new release. To get the latest one right away, use the two lines in the [getting started guide](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md): they download that release's installer and run it only if its SHA-256 matches. It's the same package, and it turns Ghost on too. After that, `omarchy update` keeps Ghost current.

Ghost needs a model to answer. The guide shows how to set one up on your machine with `omarchy models use best text`, and how to pick a cloud model.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [Releases](https://github.com/ferdousbhai/ghost/releases)
