---
title: Ghost
description: Your ghost in the shell over your own data: mail, chats, calendar, notes, photos etc. Local model if your hardware supports it, with your existing AI subscription also supported.
---

# Ghost

Claude Code is built for code in a project folder. Most of what you need help with in a day isn't that: a reply to a WhatsApp, what's on tomorrow, a reminder, a note from months ago.

Ghost is for that part. It lives in the [Omarchy](https://omarchy.org) bar, one key away from any app, and works with your mail, chats, calendar, reminders, notes, photos and files. When there's code to write, it hands it to Claude Code, or whichever coding agent you use.

## Why not just Claude Code {#why}

- You don't open a terminal or a project. Press a key in any window, type or dictate, and go back to what you were doing; the icon in the bar turns red when it has an answer.
- Long work runs in the background. Anything over a minute goes to a worker, which can run Claude Code, Codex or Antigravity unattended, and the prompt is yours again. The bar shows how many workers are running.
- It knows what came in. Ghost can watch your mail, WhatsApp, calendar and reminders, and tells you what arrived with your next message.
- A daily review, if you turn it on. It goes through your messages, mail, reminders, calendar and GitHub for what waits on you, and fixes what it can before telling you: a failed CI run or a review comment becomes a fix on a new branch, tested and committed, never pushed.
- It's one conversation that never resets. What it learns goes into Markdown notes in your Documents, so you can read and fix its memory.
- Your data can stay on your computer. On a local model, if your hardware can run one, your mail and chats never leave the machine. Otherwise use the AI subscription you already have: `ghost model login <provider>` signs you in. Ghost never picks a cloud model for you.
- It connects your accounts for you. At the first chat it offers to connect what you use: iCloud, Google, HEY, WhatsApp, Telegram, Signal and GitHub. Passwords go into a terminal window it can't read.
- It answers from your phone too, through [summonghost.com](https://summonghost.com) over your own Tailscale.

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
