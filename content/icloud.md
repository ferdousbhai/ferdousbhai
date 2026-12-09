---
title: iCloud for Omarchy
description: Keep your iCloud on Omarchy: Notes, Reminders, Photos and Find My as apps, iCloud Drive as a folder, and Mail, Calendar and Contacts from one command.
---

# iCloud for Omarchy

When you move from a Mac to [Omarchy](https://omarchy.org), your iCloud comes with you. Notes, Reminders, Photos and Find My are native apps, and iCloud Drive is a folder in your home directory.

One command, `icloud`, reaches all of it, plus Mail, Calendar and Contacts, for you and for your agents. Everything syncs straight with iCloud, so your iPhone and your old Mac stay in sync.

## Install

One script installs every app, then opens Apple's sign-in page once. All the apps share that sign-in.

{install:icloud}

It installs the latest release of every app from one signed package repository, so `omarchy update` keeps them current with the rest of your system. Running it again is safe.

Run like this, it asks nothing and skips [Recall](/recall), which lets the apps search by meaning. To add Recall:

```sh
curl -fsSL https://ferdousbhai.com/icloud/install.sh | sudo bash -s -- recall
```

## What replaces what {#mac}

- Mail, Calendar and Contacts: [the `icloud` command](#command), with no window of their own
- Reminders: [Reminders](#reminders)
- Notes: [Notes](#notes)
- Photos: [Photos](#photos)
- Find My: [Find My](#findmy)
- iCloud Drive: [the `~/iCloud Drive` folder](#drive)
- AirDrop: [Omdrop](https://github.com/brentkearney/omdrop-plugin), a separate project with its own install

[Messages](/messages) brings WhatsApp, Telegram and Signal into one window, but not iMessage. Passwords and Safari sync have no replacement yet.

## Requirements

- Omarchy, or any Arch Linux desktop.
- An Apple ID with Advanced Data Protection off and Access iCloud Data on the Web on.

Find My sometimes asks for your Apple password, like icloud.com does. Save it to the keyring once and Find My signs itself back in. Type it, or pipe it in (for example from `bw get password "Apple ID"`):

```sh
icloud auth password add
```

## Notes {#notes}

![iCloud Notes in the Tokyo Night theme: folders, a note list, and a note with a checklist](/img/icloud-notes.webp)

Your notes are Markdown files in `~/Documents/icloud-notes`, in the same folders as in Apple Notes. They sync both ways, even with the app closed. If both sides change the same lines, you pick a version. The sync is a Rust port of Adam Coddington's [icloud-md](https://github.com/coddingtonbear/icloud-md).

{install:icloud icloud-notes}

## Photos {#photos}

![iCloud Photos: albums on the left and the library grouped by month](/img/icloud-photos.webp)

Browse by album and month. Download originals with their Live Photos, and upload photos and videos. Deleting moves an item to Recently Deleted, and Undo brings it back. Copy a photo to paste it anywhere, or set it as your wallpaper.

{install:icloud icloud-photos}

## Find My {#findmy}

![Find My: devices with battery and last seen on the left, and their positions on an OpenStreetMap map](/img/icloud-findmy.webp)

Your devices on a map, with battery, last-seen time and a trail. Play Sound and Lost Mode are in the menu.

{install:icloud icloud-findmy}

## iCloud Drive {#drive}

iCloud Drive isn't an app: it's a folder, `~/iCloud Drive`, that syncs both ways, like Dropbox. Open, save, rename and move files there with any program. If a file changed on both sides, you get both versions. Delete a file on one side and it goes to the trash on the other, so nothing is lost for good.

Sync stays off until you turn it on, because the first sync downloads your whole Drive:

```sh
icloud drive start
```

`icloud drive status` shows what the sync is doing. For now it skips app folders (Pages, Shortcuts and the like), Pages, Numbers and Keynote documents, and folders other people shared with you.

{install:icloud icloud-drive}

## Reminders {#reminders}

Your iCloud Reminders lists, with due dates, notes and flags. A reminder that comes due notifies you, even with the app closed.

{install:icloud icloud-reminders}

## The `icloud` command {#command}

Everything above, plus iCloud Mail, Calendar and Contacts, is one command: `icloud <app> <verb>`. The verbs are the same in every app, and the output is JSON when piped. Changes take `--dry-run`, and nothing is deleted or sent without `--yes`.

```sh
icloud mail list --unread
icloud calendar list --range week
icloud contacts search sam
icloud reminders add "Renew passport" --due "tomorrow 9:00"
icloud schema mail.send
```

`icloud schema` describes every command for agents, and `icloud skill install` gives them the skill. Mail, Calendar and Contacts have no window: use them from the terminal or through an agent like [Ghost](/ghost).

Until December 2026 these three were separate apps: Cloudmail showed iCloud Mail, and Cloud Calendar and Cloud Contacts did the calendar and the address book. [Cloudmail](/cloudmail) is now only for mail on your own domains, and the other two are retired.

The old commands (`icloud-notes`, `icloud-session` etc) are now `icloud notes`, `icloud auth` and so on. [The full list](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/docs/CLI.md) maps every old name to its new one.

## Links

- [Source and issues](https://github.com/ferdousbhai/icloud-for-omarchy)
- [Releases](https://github.com/ferdousbhai/icloud-for-omarchy/releases)
- The install scripts' source: [everything](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install-everything.sh), [the apps alone](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install.sh)
