---
title: Cloudmail
seo_title: Cloudmail · Unlimited Cloudflare custom-domain email (*@domain)
description: Unlimited custom-domain email (*@domain) in your own Cloudflare account: 1-click deploy, HEY-style Screener, web PWA, CLI, remote MCP, and native Linux + Apple Silicon macOS apps.
---

# Cloudmail

Unlimited custom-domain email (`*@domain.com`) in your own [Cloudflare](https://www.cloudflare.com) account with no mail server, IMAP, or third-party mail provider ($0/mo to receive, ~$5/mo Cloudflare Workers Paid to send). Web PWA, CLI, remote MCP server, and native [Omarchy](/omarchy) + [Apple Silicon macOS](/mac) apps; one install handles multiple domains.

**[Try the live demo](https://cloudmail-demo.ferdousbhai.com)** (interactive web PWA, no account needed).

![Cloudmail: screening new senders across your own domains on Cloudflare, blocking forged DMARC mail](/img/work/cloudmail.mp4)

## Without the command line {#deploy}

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/ferdousbhai/cloudmail/tree/main/worker) forks and deploys the Worker to your Cloudflare account, then opens setup for your domains, `*@domain` catch-all rules, web PWA at `mail.<your domain>`, and remote MCP ([guide](https://github.com/ferdousbhai/cloudmail/blob/main/docs/deploy.md)).

## Install

On [Omarchy](/omarchy) and Arch Linux (`x86_64`, `aarch64`):

{install:cloudmail}

On [Apple Silicon macOS](/mac) (macOS 15+, Homebrew):

{install-macos:cloudmail}

Installs Cloudmail (`omarchy update` keeps Linux current; Homebrew installs native SwiftUI `Cloudmail.app` + `cloudmail` / `cmail` CLI; pass `--with-skill` on Linux or run `cloudmail skill install` for the agent skill). Then start `cloudmail init`, or set up a domain with unlimited catch-all aliases directly:

```sh
cloudmail setup you@yourdomain.com '*@yourdomain.com'
```

`setup` signs in to Cloudflare, deploys your Worker, turns on sending and receiving, and asks before replacing existing MX records (`--forward-to` mirrors mail to your old inbox during migration). Add catch-all to an existing domain anytime with `cloudmail mailbox add '*@yourdomain.com' --route`: replies send from the exact alias that received the thread, and exact mailboxes always take precedence over `*@domain`.

## The Screener {#screener}

![The Screener: two new senders, each with Yes and No](/img/cloudmail-screener.webp)

People you email are auto-approved, `:direct` addresses like `support@` skip the Screener, and spoofed mail can't reuse an earlier Yes.

## Share it {#share}

Invite family or teammates without giving them a Cloudflare account. Everyone sees only their own mail, and you can share mailboxes like `support@` with assignee claiming, internal notes, and live drafting warnings:

```sh
cloudmail user invite sam --mailbox sam@theirdomain.com
```

For browser access (no CLI or Google account needed), they open `https://mail.<your domain>/invite/inv_…` to create a Passkey and sign straight into the Web PWA (with opt-in Web Push, `.ics` calendar RSVP, and 2-step Gmail Takeout `.zip`/`.tgz`/folder import). For the CLI or desktop app, they join with `cloudmail connect '<invite link>'`.

## From the terminal and MCP

`cloudmail` (or `cmail`) emits JSON when piped; `cloudmail agent-guide` covers the rest.

```sh
cloudmail screener
cloudmail inbox --unread
cloudmail reply <thread-id> -m "Sounds good."
cloudmail import ~/Takeout/Mail/*.mbox --dry-run
```

With the web client enabled, `https://mail.<your domain>/mcp` also works as a remote MCP server for claude.ai and other agents.

## Requirements

- Desktop app: Omarchy / Arch Linux (`x86_64`, `aarch64`, Secret Service keyring) or Apple Silicon macOS 15+ (`arm64`, macOS Keychain). Web client: any browser.
- Own domains need a Cloudflare account (CLI setup can move DNS onto Cloudflare; free to receive, Workers Paid to send). Invited users need no Cloudflare account.

## Links

- [Cloudmail: custom-domain email on one Cloudflare Worker](/blog/cloudmail-email-on-cloudflare)
- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/cloudmail)
- [Hosted control plane interest check](https://github.com/ferdousbhai/cloudmail/issues/15)
- [Releases](https://github.com/ferdousbhai/cloudmail/releases)
- [Privacy policy](/cloudmail-privacy)
- [Install script](https://github.com/ferdousbhai/cloudmail/releases/latest/download/install.sh)
- Pairs with [For you](/for-you) (inbox triage), [Ghost](/ghost) and [Recall](/recall) (offline mail search); see [Mac apps](/mac) and [Omarchy apps](/omarchy).
