---
title: Cloudmail
description: Email on your own domains, run from your own Cloudflare account.
---

# Cloudmail

Cloudmail is email on your own domains, run from your own [Cloudflare](https://www.cloudflare.com) account. No mail server to maintain, and nobody in between.

It's only for your own domains. For Gmail use Google's own [`gwscli`](https://developers.google.com/workspace/guides/workspace-cli), for HEY its own [`hey`](https://github.com/basecamp/hey-cli), and for iCloud Mail the `icloud` command of [iCloud for Omarchy](/icloud#command). Cloudmail is a native Omarchy app, with a CLI any agent can use.

![Cloudmail in the Tokyo Night theme: the sidebar, an inbox of four conversations, and an open receipt](/img/cloudmail-inbox.webp)

The app follows your Omarchy theme and is built for the keyboard: `j`/`k` move, `e` archives, `r` replies, `c` composes, `/` searches. Remote images and tracking pixels stay blocked until you press `L`.

## The Screener {#screener}

![The Screener: two new senders, each with Yes and No](/img/cloudmail-screener.webp)

A new sender's first email waits in the Screener. Yes lets their mail into your Inbox from then on; No keeps it out. People you write to are let in automatically, and spoofed mail can't ride on an earlier Yes.

Addresses like `support@` can skip the Screener. One Cloudmail handles several domains, and replies go out from whichever address the mail was sent to.

## Share it {#share}

A partner or colleague can have mail for their domains on your Cloudmail. They don't need a Cloudflare account, and they only see their own mail. Invite them from the People window or with:

```sh
cloudmail user invite sam --mailbox sam@theirdomain.com
```

## Install

{install:cloudmail}

It adds the signed package repository and its key, then installs Cloudmail. After that, `omarchy update` keeps it current.

Then, for your own domain:

```sh
cloudmail setup you@yourdomain.com
```

`setup` signs you in to Cloudflare, creates everything in your account and turns on sending and receiving. The API token stays on your computer and in your account. If the domain already gets mail somewhere else, `setup` asks before moving it, and `--forward-to` copies mail to your old inbox during the switch. Addresses ending in `:direct` skip the Screener.

To join someone else's Cloudmail instead, run `cloudmail connect '<invite link>'`.

## Without the command line {#deploy}

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/ferdousbhai/cloud-mail/tree/main/worker) copies Cloudmail into your GitHub and deploys it to your own Cloudflare account. Open the Worker's address and sign in to Cloudflare there; it sets up your domain's mail and a web client at `mail.<your domain>`. The Worker is yours. Nothing runs on this site, and the sign-in only passes through here on its way back to your Worker.

## From the terminal

`cloudmail` (or `cmail`) does everything the app does, and answers in JSON when piped. `cloudmail agent-guide` explains all of it.

```sh
cloudmail screener
cloudmail inbox --unread
cloudmail reply <thread-id> -m "Sounds good."
```

## Requirements

- The app needs Omarchy or any Arch Linux desktop. The CLI runs on other Linux systems too, with a Secret Service keyring.
- Your own domains need DNS on Cloudflare, plus Workers Paid to send to any address (receiving is free). If someone invited you, you need neither.

## Links

- [Source and issues](https://github.com/ferdousbhai/cloud-mail)
- [Releases](https://github.com/ferdousbhai/cloud-mail/releases)
- [Privacy policy](https://ferdousbhai.com/cloudmail-privacy)
- [The install script](https://github.com/ferdousbhai/cloud-mail/releases/latest/download/install.sh), to read before you run it
