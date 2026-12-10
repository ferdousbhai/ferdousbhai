---
title: Cloudmail privacy policy
description: Cloudmail runs on your computer and in your own Cloudflare account. Its developer never receives your mail, contacts or sign-in credentials.
---

# Cloudmail privacy policy

Cloudmail is software you run yourself: a command-line tool and desktop app on your computer, and a mail service deployed to your own Cloudflare account. Last updated 10 December 2026.

## The short version

Cloudmail's developer runs no servers that receive, store or process your email. Your mail, contacts and sign-in credentials stay on your computer and in your own Cloudflare account. Nothing is sold, shared, or used for advertising or to train AI models.

## Your own mail service

`cloudmail setup` deploys a Worker, a D1 database and an R2 bucket to your Cloudflare account. That account receives and stores mail to your domains. Mail you send goes out through Cloudflare Email Service from that account. Cloudflare processes this data under your agreement with it. Cloudmail keeps the API token that lets the app reach your Worker in your computer's keyring and as a secret in your Worker.

## Someone else's Cloudmail {#shared}

If someone invites you to their Cloudmail, their Cloudflare account receives and stores your mail. You sign in with a token kept in your computer's keyring. The app and the API show each person only their own mail. But the person who invited you owns that Cloudflare account and can read what is stored there. When you leave, ask them to remove you and your mail.

## Gmail, iCloud Mail and HEY {#google}

Cloudmail before 0.10.0 could also show a Gmail, iCloud Mail or HEY account. Since 0.10.0 it does not: it asks for no access to them and holds no sign-in for them. If you connected Gmail to an earlier version, remove its access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

## Contact

Send questions about this policy to [ferdousbd@gmail.com](mailto:ferdousbd@gmail.com), or open an issue at [github.com/ferdousbhai/cloud-mail](https://github.com/ferdousbhai/cloud-mail/issues).
