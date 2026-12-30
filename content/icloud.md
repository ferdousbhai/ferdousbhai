---
title: iCloud for Omarchy
seo_title: iCloud for Omarchy · Apple Notes, Photos & Drive on Linux
description: Native Linux and Arch/Omarchy apps for Apple Mail, Calendar, Contacts, Notes, Reminders, Photos and Find My, plus two-way iCloud Drive and one icloud CLI.
---

# iCloud for Omarchy

Native [Omarchy](https://omarchy.org) apps for Apple Mail, Calendar, Contacts, Notes, Reminders, Photos and Find My, `~/iCloud Drive` synced two-way, and one `icloud` CLI for you and your agents.

Want an encrypted, open-source iCloud alternative for Omarchy instead of Apple's servers (home folders, dotfiles, settings, 30-day Time Machine versions, machine migration, and your own storage)? Use [Omacloud](https://omacloud.computer) ([GitHub](https://github.com/ferdousbhai/omacloud)).

![iCloud for Omarchy: Notes, Photos and Find My](/img/work/icloud-for-omarchy.mp4)

## Install

{install:icloud}

Updates arrive via `omarchy update`. Sign in once; every app shares the session:

```sh
icloud auth sign-in
```

Requires Omarchy / Arch Linux and an Apple ID with Advanced Data Protection off and Access iCloud Data on the Web on. Optional: `icloud auth password add` saves your Apple password in the keyring for silent session renewal and Find My re-auth.

## Notes {#notes}

Plain Markdown in `~/Documents/Notes`, synced two-way so you can edit in the app, Neovim, Obsidian or the shell.

{install:icloud icloud-notes}

## Photos {#photos}

Download originals (including Live Photos) to `~/Pictures/<year>/<month>/`, upload photos and videos, copy, or set as wallpaper.

{install:icloud icloud-photos}

## Find My {#findmy}

30-day local trail, Play Sound and Lost Mode. Apple ID devices only (no AirTags).

{install:icloud icloud-findmy}

## Mail, Calendar, Contacts and Reminders {#reminders}

- Mail: Inbox, Archive, Sent, All Mail and Drafts with Vim keys (`j`/`k`, `e`, `r`, `c`, `/`); remote images blocked until `L`.
- Calendar: day, week, month and two-week agenda views, with desktop alerts.
- Contacts: search, edit and vCard 3.0 export.
- Reminders: due-time notifications and two-way Markdown checklists in `~/Documents/Reminders`.

{install:icloud icloud-reminders}

## iCloud Drive {#drive}

Two-way sync for `~/iCloud Drive` via a user service (off until started; first sync downloads your whole Drive; skips iWork docs, app folders and shared folders):

```sh
icloud drive start
```

{install:icloud icloud-drive}

## In the bar {#bar}

Shows reminders due today, Find My devices, recent notes, recent photos and app status.

```sh
omarchy plugin add https://github.com/ferdousbhai/icloud-for-omarchy.git --enable
```

## The `icloud` command {#command}

Every app runs headlessly as `icloud <app> <verb>`: JSON when piped, `--dry-run` on writes, `--yes` required to delete or send.

```sh
icloud mail list --unread
icloud calendar list --range week
icloud contacts search sam
icloud reminders add "Renew passport" --due "tomorrow 9:00"
```

Coding-agent skill registration is opt-in (`icloud skill install`, or pass `--with-skill` to the installer); `icloud schema` prints the full spec.

## Scope

Apple's web API has no access to iMessage, Passwords or Safari sync.

## Replacing the rest of macOS {#suite}

Once iCloud is running, the rest of the [Omarchy apps](/omarchy) cover the other gaps after leaving a Mac:

- [Omacloud](https://omacloud.computer): encrypted backup, folder/settings sync and machine migration on plain `restic`, plus 24/7 remote MCP access to your files ([how it works](/blog/omacloud-for-the-agentic-era)).
- [Messages](/messages): WhatsApp, Telegram, Signal and Android SMS in one window, saved as plain folders on disk with a Screener for strangers.
- [Recall](/recall): offline Spotlight-style semantic and OCR search across your Notes, Photos, PDFs, screenshots, recordings and code.
- [Cloudmail](/cloudmail): self-hosted email on your own domains in your own Cloudflare account, with a Screener and web client.
- [Ghost](/ghost) and [For you](/for-you): local-first assistant and cross-app inbox triage over your synced iCloud mail, calendar, notes, reminders and chats.
- [Omdrop](https://github.com/brentkearney/omdrop-plugin): AirDrop with nearby Macs, iPhones and iPads (third-party Omarchy plugin).

## Links

- [Building apps for an assistant that approximates you](/blog/apps-for-an-assistant)
- [Source and issues](https://github.com/ferdousbhai/icloud-for-omarchy), MIT (Notes sync derived from [icloud-md](https://github.com/coddingtonbear/icloud-md))
- [Releases](https://github.com/ferdousbhai/icloud-for-omarchy/releases)
- [CLI reference](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/docs/CLI.md)
- Install scripts: [suite](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install-everything.sh), [apps](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install.sh)
- Staying on a Mac for now? See [Mac apps](/mac).
