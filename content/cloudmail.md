---
title: Cloudmail
description: Email for people and organizations on their own domains, run from their own Cloudflare account.
---

# Cloudmail

Cloudmail is email on your own domains, run from your own [Cloudflare](https://www.cloudflare.com) account. There is no mail server to maintain, and there is no one in between.

Cloudmail is only for mail on your own domains. For Gmail use Google's own [`gwscli`](https://developers.google.com/workspace/guides/workspace-cli), for HEY its own [`hey`](https://github.com/basecamp/hey-cli), and for iCloud Mail the `icloud` command of [iCloud for Omarchy](/icloud#command). Cloudmail is a native Omarchy app, with a CLI that any agent can use.

![Cloudmail in the Tokyo Night theme: the sidebar, an inbox of four conversations, and an open receipt](/img/cloudmail-inbox.webp)

The app follows your Omarchy theme. It is made for the keyboard: `j`/`k` move, `e` archives, `r` replies, `c` composes, `/` searches. Remote images and tracking pixels stay blocked until you press `L`.

## The Screener {#screener}

![The Screener: two new senders, each with Yes and No](/img/cloudmail-screener.webp)

A new sender's first email waits in the Screener. Yes lets their mail into your Inbox from then on. No keeps their mail out from then on. Cloudmail lets in the people you write to automatically. Spoofed mail cannot use an earlier Yes.

Addresses such as `support@` can skip the Screener. One Cloudmail serves several domains, and replies go out from the address the mail was sent to.

## Share it {#share}

A partner or colleague can have mail for their domains on your Cloudmail. They need no Cloudflare account of their own, and they see only their own mail. Invite them from the People window or with this command:

```sh
cloudmail user invite sam --mailbox sam@theirdomain.com
```

## Install

The install command adds the signed package repository and its key, then installs Cloudmail. After that, `omarchy update` keeps Cloudmail current.

{install:cloudmail}

Then, for your own domain:

```sh
cloudmail setup you@yourdomain.com
```

`setup` signs you in to Cloudflare, creates everything in your account and turns on sending and receiving. The API token stays on your computer and in your account. If the domain already receives mail elsewhere, `setup` asks before it moves that mail. `--forward-to` copies mail to your old inbox during the switch. An address that ends in `:direct` skips the Screener.

Instead of `setup`, run `cloudmail connect '<invite link>'` to join someone's Cloudmail.

## Without the command line {#deploy}

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/ferdousbhai/cloud-mail/tree/main/worker) copies Cloudmail into your GitHub and deploys it to your own Cloudflare account. Open the Worker's address, sign in to Cloudflare there, and it sets up your domain's mail and its web client at `mail.<your domain>`. The Worker is yours: nothing runs on this site, and the sign-in passes through here only on its way back to your Worker.

## From the terminal

`cloudmail` (or `cmail`) does everything the app does and answers in JSON when its output is piped. `cloudmail agent-guide` explains all of it.

```sh
cloudmail screener
cloudmail inbox --unread
cloudmail reply <thread-id> -m "Sounds good."
```

## Requirements

- The app needs Omarchy or any Arch Linux desktop. The CLI runs anywhere Rust does.
- Your own domains need DNS on Cloudflare, and Workers Paid to send to any address (receiving is free). You do not need these when someone invited you.

## Links

- [Source and issues](https://github.com/ferdousbhai/cloud-mail)
- [Releases](https://github.com/ferdousbhai/cloud-mail/releases)
- [Privacy policy](https://ferdousbhai.com/cloudmail-privacy)
- [The install script](https://github.com/ferdousbhai/cloud-mail/releases/latest/download/install.sh), which you can read before you run it
