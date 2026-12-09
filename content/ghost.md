---
title: Ghost
description: Your own assistant on Omarchy, answered by a model on your machine or a cloud model you pick.
---

# Ghost

Ghost is your own assistant on [Omarchy](https://omarchy.org), one per machine. Ask it from the prompt at the bottom of the screen, from the terminal or from your phone.

Once you send a message, the prompt fades and the screen is yours again. The ghost icon in the bar is yellow while it works. It turns red when the ghost has an answer or a question, and a ring of light runs round the edges of the screen for a few seconds. Click the icon to read it.

Ghost works with your notes, mail, calendar, photos and files through the apps that already hold them. It runs commands, and hands coding work to the coding agent you already use. Its own notes are Markdown files in the Notes folder of your Documents, so you can read and edit them.

It asks when a decision is yours. Before it sends anything to another person, spends money or deletes something for good, it says what it's about to do and waits for your yes.

It can also tell you what came in while you were away: mail, messages, calendar events and reminders. You pick the apps it watches. It keeps only the sender and the first line of each item, and tells you with your next message.

Each turn is answered by a model: one Omarchy set up on your machine, or a cloud model you choose with `ghost model cloud`. Ghost never picks a cloud model for you. With a cloud model, every turn sends the conversation to that model's provider.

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
