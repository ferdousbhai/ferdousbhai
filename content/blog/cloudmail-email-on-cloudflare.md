---
title: Cloudmail: custom-domain email on one Cloudflare Worker
description: $0/mo to receive and ~$5/mo flat to send across custom domains: DMARC-verified Screener, *@domain catch-all, zero-dep OIDC, OAuth 2.1 MCP, and native apps.
date: 2026-12-29
---

# Cloudmail: custom-domain email on one Cloudflare Worker

Hosting email for your own domains usually comes down to two bad options. Per-seat SaaS charges `$7` to `$12` per person every month on Google Workspace or HEY for Domains, which climbs fast once you run several domains and give addresses to family or a small team. Running Postfix and Dovecot on a VPS drops the seat fee and replaces it with IP reputation and deliverability work.

[Cloudmail](/cloudmail) puts the whole mail system in a single Cloudflare Worker inside your own account: `$0/mo` to receive through Cloudflare Email Routing, and `~$5/mo` flat on Workers Paid to send (`3,000` outbound emails/mo included, then `$0.35/1,000`) through Cloudflare Email Sending. You skip Resend, SMTP servers, and IMAP. One install serves multiple domains, unlimited `*@domain` catch-all addresses, and invited users with their own branded web hosts.

Click through the web app without an account: [live demo](https://cloudmail-demo.ferdousbhai.com) · [source on GitHub](https://github.com/ferdousbhai/cloudmail).

![Cloudmail: screening new senders across your own domains on Cloudflare, blocking forged DMARC mail](/img/work/cloudmail.mp4)

## How it compares

| | Cost (4 users) | Backend | Screener | Clients | MCP |
|---|---:|---|---|---|---|
| **Cloudmail** | `$5/mo` flat | Cloudflare + D1 + R2 | DMARC-verified | PWA, CLI, Linux, Mac | Remote OAuth 2.1 |
| **Google Workspace** | `$28/mo` | Google hosted | No | Web, mobile, IMAP | CLI (`gwscli`) |
| **HEY for Domains** | `$46/mo` | 37signals hosted | Yes | Web, desktop, mobile | Local stdio (`hey`) |
| **`maillab/cloud-mail`** | `$0` to `$20+/mo` | Workers + Resend | No | Web only | No |

Pricing basis for 4 users: Cloudmail is `$0/mo` receive-only or `$5/mo` flat on Workers Paid (`3,000` sends/mo included across all domains and users); Google Workspace Business Starter is `$7`/seat/mo annual (`$8.40` monthly); HEY for Domains is `$10/mo` for the first seat plus `$12`/mo per additional user; `maillab/cloud-mail` pairs Workers with Resend (`100` sends/day free, `$20/mo` Pro).

## One Worker, two runtime dependencies

The Worker sits directly in the mail path:

```text
sender -> Email Routing -> Worker email() -> D1 (threads, FTS5) + R2 (raw .eml, files)
clients -> Worker /api/* -> Cloudflare Email Sending (outbound)
```

Across `12,032` lines of TypeScript (`worker/src/`), `worker/package.json` takes two runtime dependencies: `postal-mime` for MIME parsing and `tldts` for public-suffix organizational domain matching. Everything else (OIDC, WebAuthn passkeys, OAuth 2.1, MCP, RFC 8291/8292 Web Push, `.ics` RSVP, HTML sanitization, WebSocket push, D1 migrations) runs on standard Cloudflare Workers and Web Crypto APIs.

Three implementation choices keep the Worker fast and durable:

- **Lazy cold starts (`worker/src/index.ts`)**: `ingest.ts`, `web.ts`, and `firstrun.ts` load through dynamic `import()`, so HTTP requests never initialize `tldts`'s `69 KB` public-suffix table.
- **D1 for speed, R2 for bulk (`worker/src/store.ts`)**: message bodies up to `512 KiB` sit inline in D1 alongside an FTS5 `unicode61` search index; larger HTML bodies, attachments, and raw `.eml` bytes go to R2. If parsing or D1 storage ever throws during `handleEmail`, Cloudmail never bounces the message: it writes the raw bytes to R2 under `failed/<timestamp>-<uuid>.eml`.
- **Atomic per-user send limits (`worker/src/limits.ts`)**: every outbound path (API send, draft send, and scheduled undo-send) reserves a slot in D1 using a single conditional `INSERT INTO sends ... WHERE` query against per-hour and per-day caps (default `50/hr`, `300/day` per user). Concurrent sends can't race past the limit, and a rejected send releases its slot only when Cloudflare Email Sending returns an explicit pre-send refusal code.

## A HEY Screener enforced by DMARC, DKIM, and SPF

First-time senders wait in the Screener for a one-time decision: `Yes` moves their mail into Inbox and lets future mail straight through; `No` moves it to Blocked without bouncing. Anyone you write to is auto-approved, and `:direct` mailboxes like `support@` skip screening.

A Screener that trusts the `From:` header alone is trivial to bypass by spoofing an approved sender. `worker/src/ingest.ts` checks sender authentication on every incoming message before deciding where it lands:

- **`authVerdict` reads Cloudflare's headers only**: it finds the topmost `Authentication-Results` starting with `mx.cloudflare.net;` and looks for `Received-SPF` strictly above that line. Clauses split on `;` and match leading `method=` tokens, so sender-controlled headers further down the message can't inject a fake pass.
- **`isVerified` enforces alignment even without a DMARC policy**: a message is verified only if DMARC passed, or (when the sender's domain publishes no DMARC record) DKIM passed with a `header.d` aligned to the `From:` organizational domain via `tldts` (`allowPrivateDomains: true`), or SPF passed aligned with the envelope sender. Any other DMARC result fails verification.
- **Unverified mail stays quarantined**: it can't reuse an earlier `Yes`, can't join an existing Inbox or Archive thread (by `In-Reply-To`, `References`, or the 7-day subject fallback), and can't lift a thread out of the Screener. Forged mail claiming one of your own addresses goes straight to `blocked`.
- **Forged-copy races and same-org replies**: if an unverified copy arrives first and the genuine verified message arrives later with the same `Message-ID`, `absorbDuplicate` deletes the lone forgery (or detaches its `message_id` if replies exist) so the real copy threads cleanly. When you email `contact@company.com` and `alice@company.com` replies with verified auth referencing your outgoing `Message-ID`, `sentReplyThreads` lets that reply join your thread in Inbox without approving `alice@` for unrelated cold mail.

![Cloudmail Web PWA Screener: a spoofed billing message to billing@acme.example flagged as unverified beside Yes and No buttons](/img/cloudmail-web-screener.webp)

## Catch-all `*@domain` aliases with exact-alias reply

Adding `*@yourdomain.com` (`cloudmail mailbox add '*@yourdomain.com' --route`) turns on unlimited addresses across your domain (`airline@`, `bank@`, `receipts@`) with no per-alias setup.

Exact mailboxes always win over `*@domain` on both inbound and outbound mail:

- **Inbound (`worker/src/mailboxes.ts`)**: `matchingMemberIds` resolves exact rows in `mailbox_members` first and falls back to `*@domain` only when no exact mailbox exists.
- **Outbound (`worker/src/api.ts`)**: `senderIdentity` allows sending from any concrete address on a `*@domain` catch-all you own, after confirming that exact address isn't owned by another user.
- **Exact-alias replies and notes**: the Web PWA, CLI, Linux app, and macOS app default reply `From:` to the thread's receiving `to_address`, so replying to mail sent to `vendor@yourdomain.com` replies from `vendor@yourdomain.com`. Per-mailbox `reply_notes` (tone, signature, and standard answers returned to agents) resolve the exact address first and fall back to `*@domain`.
- **Shared mailboxes**: `cloudmail mailbox share support@yourdomain.com sam` gives each member their own copy, Screener decisions, labels, and read state from join time onward while syncing outbound replies across members.

## Zero-dep OIDC, passkeys, and per-host admin/user isolation

Cloudmail serves its browser client directly from the Worker on custom hostnames (`mail.yourdomain.com`) with no Cloudflare Access app in front of it. `worker/src/signin.ts` and `worker/src/passkeys.ts` implement OpenID Connect (`S256` PKCE, `state`, `nonce`) and WebAuthn Level 2 passkeys (`ES256`/`RS256`, signed challenge cookies, sign-count verification) using Web Crypto alone:

- The admin signs in with their Cloudflare account (public PKCE client, pinned to their Cloudflare user ID) or a registered passkey.
- Invited family or team members can open their single-use invite link (`https://mail.<domain>/invite/inv_…`) in any browser to create a passkey with no Google or Cloudflare account required, or optionally sign in with Google (`openid email`) mapped via `cloudmail web allow`.
- Every `id_token` is verified against the provider's OIDC discovery document and JWKS (`RS256` signature, `iss`, `aud`, `azp`, `exp`, `iat`, `nbf`, `nonce`, `sub`). Passing sign-in writes a SHA-256-hashed row to `web_sessions` in D1 and sets a 24-hour HMAC-signed `__Host-` cookie (`HttpOnly; Secure; SameSite=Lax`). Every request re-checks that the user, login mapping, or passkey is still active; sign-out deletes the row and returns `Clear-Site-Data: "cache", "storage"`.

One easy mistake when hosting multiple domains on one Worker is exposing admin login on an invited user's branded web host. In `worker/src/signin.ts`, `allowsCloudflare(env, hostname)` checks `mailbox_members` for the longest matching domain suffix of the request hostname. If `mail.familydomain.com` matches only non-admin users' mailboxes, Cloudflare admin sign-in is neither shown on the login page nor accepted on existing cookies; only passkey and Google sign-in work on that host. On every web host, browser sessions run with `admin: false`, and `CLI_ONLY` rejects `/api/users`, `/api/machines`, and `/api/web/signin` with `403`.

## Built-in OAuth 2.1 and remote MCP on D1

With the web client enabled, `https://mail.<your domain>/mcp` acts as a remote MCP server over Streamable HTTP JSON-RPC (`2025-11-25`, `2025-06-18`, `2025-03-26`) for Claude on web and mobile or any OAuth-capable MCP client.

`worker/src/oauth.ts` implements OAuth 2.1 directly on the Worker's existing D1 database with no KV namespace:

- Serves RFC 9728 protected-resource metadata, RFC 8414 authorization-server metadata, RFC 7591 Dynamic Client Registration (capped at `1,000` unused clients, pruned after 30 days), and RFC 7009 revocation.
- Enforces PKCE `S256`, exact registered redirect URIs, and a zero-script HTML consent page.
- Stores every code and token in D1 as a SHA-256 hash only: 2-minute single-use authorization codes, 1-hour access tokens, and 30-day rotating refresh tokens. Reusing an authorization code or an already-rotated refresh token immediately revokes the whole grant.

`worker/src/mcp.ts` exposes 21 tools (`list_threads`, `search_mail`, `read_thread`, `screen_sender`, `draft_reply`, `draft_forward`, `send_draft`, `label_thread`, `set_pile`, etc.) routed through `handleApi` with `admin: false` and strict `user_id` scoping. `read_thread` caps serialized responses at `24,000` UTF-8 bytes so an oversized thread won't blow up an agent's context window, includes the mailbox's `reply_notes`, enforces per-user send limits, and blocks every `DELETE` except discarding a draft. Revoke any connected app anytime with `cloudmail mcp revoke <id>`.

## Hibernating Durable Objects for push and undo-send

Polling burns Worker invocations; running a stateful push server adds infrastructure. `worker/src/watchers.ts` uses one SQLite-backed Hibernating Durable Object per user (`Watchers`, eligible for Cloudflare's Workers Free plan):

- **Zero-cost idle WebSockets**: `ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"))` answers keep-alives without waking the object. Desktop apps, browser tabs, and `cloudmail watch` stay connected at `$0` idle cost. Each socket is tagged with its machine ID, so `cloudmail machine remove` closes that device's sockets immediately with close code `4001`.
- **Durable Undo Send**: scheduling a send from the web client (default 10 seconds, up to 30 seconds) writes `send_at` in D1 and arms `this.ctx.storage.setAlarm(sendAt)` on the user's `Watchers` Durable Object. Even if the browser tab closes or the Worker isolate evicts, `alarm()` wakes up, claims due drafts atomically (`UPDATE drafts SET send_at = -1 ... WHERE send_at > 0 AND send_at <= ?`), delivers once, and re-arms if another scheduled draft remains. Pressing Undo clears `send_at` and re-syncs the alarm.

## Web PWA, native Linux + macOS apps, and CLI with `GHOST_SOURCES`

The same Worker API backs four first-party clients:

- **Web PWA (`worker/web/`)**: `222 KB` uncompressed across 6 zero-dependency files, minified into the Worker bundle. HTML responses emit `Link` preload headers for `app.js` and `/api/web/boot` so bootstrap data fetches from packet 1. Mail HTML is sanitized on the Worker via Cloudflare's `HTMLRewriter` and rendered in a sandboxed iframe with strict CSP and remote images blocked until requested. Ships with HEY piles (Reply Later, Set Aside), Snooze, 10-second Undo Send, passkeys, opt-in RFC 8291/8292 encrypted Web Push for Inbox mail (sender and subject only), contacts autocomplete, `.ics` calendar invite cards with RFC 5546 RSVP, shared-mailbox collaboration (assignee claim, internal notes, live drafting collision guard; hidden on personal inboxes), client-side streaming Gmail Takeout `.zip`/`.tgz`/folder and `.mbox`/`.eml` mail import, and a bounded per-account IndexedDB cache cleared on sign-out.
- **Shared Rust core (`crates/cloudmail-api`)**: 3 dependencies (`libc`, `serde`, `serde_json`). Pooled HTTP/1.1 over system `libcurl.so.4` (`curl.rs`), pure-Rust D-Bus 1.0 over Unix sockets (`dbus.rs`) for Linux Secret Service, `Security.framework` C FFI for macOS Keychain (never in process argv, no plaintext token fallback), and an RFC 6455 WebSocket client (`ws.rs`).
- **Native desktop apps**: on Omarchy and Arch Linux, `cloudmail-gtk` (GTK4 + WebKitGTK 6.0 with JS disabled) follows your active theme and language live and pairs WebSocket push with a mode-`0600` local SQLite cache (`DELETE` journal mode so there are no `-wal`/`-shm` sidecars, `temp_store = MEMORY`, metadata plus a bounded `200`-thread / `50 MiB` LRU) for 0ms startup and offline `~` [Recall](/recall) semantic search. On Apple Silicon macOS 15+, `Cloudmail.app` is native SwiftUI + AppKit (`packages/mac/Package.swift`) with zero third-party Swift dependencies and a JS-disabled non-persistent `WKWebView`.
- **Agent CLI (`cloudmail` / `cmail`)**: emits one JSON envelope `{ok, data, summary, breadcrumbs, meta}` when piped and exits `0` or `1`. When `$GHOST_SOURCES` is set, read and listed commands append JSONL cards (`crates/cloudmail/src/sources.rs`) via `O_NOFOLLOW | O_NONBLOCK` on a mode-`0600` file owned by the current UID (refusing symlinks, FIFOs, and group/world-readable files), so [Ghost](/ghost) draws clickable mail cards under its answers that jump straight to `cloudmail:thread/<id>`.

![Cloudmail desktop app showing the inbox and a receipt with remote images blocked](/img/cloudmail-inbox.webp)

## Tradeoffs

- **Custom domains only**: Cloudmail is for domains you control on Cloudflare, not Gmail (`gwscli`), HEY (`hey`), or iCloud Mail (`icloud`).
- **Workers Paid to send**: receiving and WebSocket push fit Cloudflare's Free plan; sending to external recipients requires Workers Paid (`~$5/mo`, `3,000` emails/mo included, then `$0.35/1,000`), with Cloudflare Email Sending limits of `5 MiB` per encoded message (`~3.5 MiB` attachments) and `50` recipients.
- **No native mobile app or Windows build yet**: phones use the installable Web PWA or remote MCP in Claude; native desktop apps ship for Omarchy/Arch Linux (`x86_64`, `aarch64`) and Apple Silicon macOS 15+ (`arm64`).
- **No live IMAP sync**: one-time history import is built in (2-step Gmail Takeout `.zip`/`.tgz`/folder drag-and-drop in the Web PWA, or `cloudmail import` for `.mbox`/`.eml` files, preserving dates, threading, and `X-Gmail-Labels`), and `--forward-to` mirrors mail while migrating, but there is no IMAP server.
- **Small-group trust model**: API queries isolate every user by `user_id`, but the Cloudflare account owner can read D1 and R2 directly. Built for yourself, family, or a small team you trust.

## Try it

Click through the Screener, Inbox, piles, search, and compose in the [live demo](https://cloudmail-demo.ferdousbhai.com), or deploy your own Worker in one click with [Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/ferdousbhai/cloudmail/tree/main/worker).

Install the native app and CLI on Omarchy / Arch Linux (`x86_64`, `aarch64`):

{install:cloudmail}

On Apple Silicon macOS 15+:

{install-macos:cloudmail}

Overview: [ferdousbhai.com/cloudmail](/cloudmail) · Source (MIT): [github.com/ferdousbhai/cloudmail](https://github.com/ferdousbhai/cloudmail)
