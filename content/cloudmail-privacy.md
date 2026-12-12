---
title: Cloudmail privacy policy
description: Cloudmail runs on your computer and in your own Cloudflare account. Its developer never receives your mail or sign-in credentials.
---

# Cloudmail privacy policy

Cloudmail is self-hosted software: a desktop app and CLI on your computer, plus a mail service and optional web client in your own Cloudflare account. Last updated 12 December 2026.

Cloudmail's developer runs no servers that receive, store, or process your mail. Your mail and sign-in credentials stay on your computer and in your own Cloudflare account. Nothing is sold, shared, or used for advertising or to train AI models.

## Your own mail service

Setup deploys a Worker, a D1 database, an R2 bucket, and a Durable Object to your Cloudflare account. That account receives, stores, and sends your mail under your agreement with Cloudflare. Your API token stays in your computer's keyring, and your Worker stores the matching secret or token hash.

If you deploy from a browser, Cloudflare's one-time setup sign-in redirects through a static page at `ferdousbhai.com/cloudmail-oauth` with the authorization code in the URL fragment (never sent to this site's server) and forwards it to your Worker, which exchanges it with its own PKCE verifier and revokes the token immediately after setup.

## Someone else's Cloudmail {#shared}

If someone invites you to their Cloudmail, their Cloudflare account receives and stores your mail. Your token stays in your computer's keyring. Cloudmail isolates each user's mail, but the Cloudflare account owner can read everything stored in their account. When you leave, ask them to remove you and purge your mail.

## Gmail, iCloud Mail and HEY {#google}

Cloudmail before 0.10.0 could connect to Gmail, iCloud Mail, or HEY. Since 0.10.0 it does not access mail from any of them; optional Google sign-in for the web client uses the admin's own Google OAuth client and only verifies an email address (`openid email`) to sign you in. If you connected Gmail to an earlier version, revoke its access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

## Contact

Questions about this policy: [ferdousbd@gmail.com](mailto:ferdousbd@gmail.com), or open an issue at [github.com/ferdousbhai/cloud-mail](https://github.com/ferdousbhai/cloud-mail/issues).
