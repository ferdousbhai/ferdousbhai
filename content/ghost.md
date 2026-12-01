---
title: Ghost
description: Your own assistant on Omarchy. A model on your machine answers, or a cloud model that you choose.
---

# Ghost

Ghost is your own assistant on [Omarchy](https://omarchy.org). Each machine has one ghost, and it is yours. Ask it from the prompt at the bottom of your screen, from the terminal, or from your phone.

After you send a message, the prompt fades away. The screen is yours while the ghost works. The ghost's icon in the bar is yellow while it works. The icon turns red when the ghost has an answer or a question for you, and a ring of light goes round the edges of the screen for a few seconds. Click the icon to read what the ghost said.

Ghost works with your notes, mail, calendar, photos and files through the apps that already hold them. It runs commands for you, and it gives coding work to the coding agent you already use. It keeps its notes as Markdown files in the Notes folder of your Documents, where you can read and change them. It asks you when a decision is yours. Before it sends something to another person, spends money or deletes something permanently, it tells you what it will do and waits for your yes.

Ghost can also tell you what arrived while you were away: new mail, new messages, calendar events and reminders. You name the apps it watches. It keeps only the sender and the first line of each item, and it tells you with your next message.

A model answers each turn. It is a model that Omarchy set up on your machine, or a cloud model that you choose with `ghost model cloud`. Ghost never chooses a cloud model for you. With a cloud model, each turn sends the conversation to the provider of that model.

## Install {#app}

```sh
omarchy pkg add ghost
```

Then [turn it on for your login](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md).

Omarchy's package repository can take a day to get a new release. To install the latest release now, use the two lines in the [getting started guide](https://github.com/ferdousbhai/ghost/blob/master/docs/getting-started.md). They download the installer of that release and run it only if its SHA-256 matches. The installer installs the same package and turns Ghost on. After that, `omarchy update` keeps Ghost current.

Ghost needs a model to answer. The getting started guide explains how to set up a model on your machine with `omarchy models use best text`, and how to choose a cloud model.

## Links

- [Source and issues](https://github.com/ferdousbhai/ghost), Apache-2.0
- [Releases](https://github.com/ferdousbhai/ghost/releases)
