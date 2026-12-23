---
title: Cloudmail
seo_title: Cloudmail · Self-hosted Cloudflare email for Linux & Omarchy
description: Self-hosted email on your own domains in your own Cloudflare account. Native Linux/Omarchy app, web client, Screener, CLI and remote MCP server.
---

# Cloudmail

Email on your own domains, run from your own [Cloudflare](https://www.cloudflare.com) account. Native Omarchy app, web client, CLI and remote MCP server for agents; one install handles multiple domains.

![Cloudmail: screening new senders across your own domains on Cloudflare, blocking forged DMARC mail](/img/work/cloudmail.mp4)

## Install

{install:cloudmail}

Installs Cloudmail (`omarchy update` keeps it current; pass `--with-skill` or run `cloudmail skill install` for the agent skill) and starts `cloudmail init`. Or set up a domain directly:

```sh
cloudmail setup you@yourdomain.com
```

`setup` signs in to Cloudflare, deploys your Worker, turns on sending and receiving, and asks before replacing existing MX records (`--forward-to` mirrors mail to your old inbox during migration).

## Without the command line {#deploy}

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/ferdousbhai/cloudmail/tree/main/worker) forks and deploys the Worker to your Cloudflare account, then opens setup for your domain and a web client at `mail.<your domain>` ([guide](https://github.com/ferdousbhai/cloudmail/blob/main/docs/deploy.md)).

## The Screener {#screener}

![The Screener: two new senders, each with Yes and No](/img/cloudmail-screener.webp)

People you email are auto-approved, `:direct` addresses like `support@` skip the Screener, and spoofed mail can't reuse an earlier Yes.

## Share it {#share}

Invite others without giving them a Cloudflare account. Everyone sees only their own mail, and you can share mailboxes like `support@`:

```sh
cloudmail user invite sam --mailbox sam@theirdomain.com
```

They join with `cloudmail connect '<invite link>'`.

## From the terminal and MCP

`cloudmail` (or `cmail`) emits JSON when piped; `cloudmail agent-guide` covers the rest.

```sh
cloudmail screener
cloudmail inbox --unread
cloudmail reply <thread-id> -m "Sounds good."
```

With the web client enabled, `https://mail.<your domain>/mcp` also works as a remote MCP server for claude.ai and other agents.

## Requirements

- Desktop app: Omarchy or Arch Linux (`x86_64`, `aarch64`). CLI: Linux with a Secret Service keyring. Web client: any browser.
- Own domains need a Cloudflare account (CLI setup can move DNS onto Cloudflare; free to receive, Workers Paid to send). Invited users need no Cloudflare account.

## Links

- [Source and issues](https://github.com/ferdousbhai/cloudmail)
- [Releases](https://github.com/ferdousbhai/cloudmail/releases)
- [Privacy policy](https://ferdousbhai.com/cloudmail-privacy)
- [Install script](https://github.com/ferdousbhai/cloudmail/releases/latest/download/install.sh)
- Pairs with [For you](/for-you) (inbox triage), [Ghost](/ghost) and [Recall](/recall) (offline mail search); see [all Omarchy apps](/omarchy).
