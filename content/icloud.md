---
title: iCloud for Omarchy
description: Keep your iCloud on Omarchy: Notes, Reminders, Photos and Find My as native apps, iCloud Drive as a folder, and Mail, Calendar and Contacts from one command, on one iCloud sign in.
---

# iCloud for Omarchy

When you move from a Mac to [Omarchy](https://omarchy.org), you keep your iCloud account. Notes, Reminders, Photos and Find My are native apps here. iCloud Drive is a folder in your home directory. One command, `icloud`, reaches all of it, and Mail, Calendar and Contacts too, for you and for any agent. All of it syncs directly with iCloud, so your iPhone and the Mac you left stay in sync.

## Install

One script installs all of them, then opens Apple's own sign in page once. Every app uses that one sign in.

{install:icloud}

It installs the latest release of every app from one signed package repository, so `omarchy update` keeps them current with the rest of your system. The script is safe to run again.

Run this way, the script asks nothing and leaves out [Recall](/recall), which lets these apps search by meaning. To add it:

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

[Messages](/messages) brings WhatsApp, Telegram and Signal into one window, though not iMessage. Passwords and Safari sync have no replacement here yet.

## Requirements

- Omarchy, or any Arch Linux desktop.
- An Apple ID with Advanced Data Protection off and Access iCloud Data on the Web on.

Find My sometimes asks for your Apple password, as icloud.com does. Store the password in the keyring once, and Find My signs itself back in. Type the password, or pipe it in (for example from `bw get password "Apple ID"`):

```sh
icloud auth password add
```

## Notes {#notes}

![iCloud Notes in the Tokyo Night theme: folders, a note list, and a note with a checklist](/img/icloud-notes.webp)

Your notes are Markdown files in `~/Documents/icloud-notes`, in the same folders as in Apple Notes. They sync both ways, even while the app is closed. When both sides change the same lines, you pick a version. The sync is a Rust port of Adam Coddington's [icloud-md](https://github.com/coddingtonbear/icloud-md).

{install:icloud icloud-notes}

## Photos {#photos}

![iCloud Photos: albums on the left and the library grouped by month](/img/icloud-photos.webp)

Browse by album and month. Download originals with their Live Photos. Upload photos and videos. A deleted item moves to Recently Deleted, and Undo restores it. Copy a photo to paste it anywhere, or make it your wallpaper.

{install:icloud icloud-photos}

## Find My {#findmy}

![Find My: devices with battery and last seen on the left, and their positions on an OpenStreetMap map](/img/icloud-findmy.webp)

Find My shows your devices on a map, with battery, last-seen time and a trail. Play Sound and Lost Mode are in the menu.

{install:icloud icloud-findmy}

## iCloud Drive {#drive}

iCloud Drive is not an app. It is a folder, `~/iCloud Drive`, that syncs with iCloud Drive both ways, like Dropbox. Open, save, rename and move files there with any program. When a file changed on both sides, both versions are kept. A file removed on one side goes to the trash on the other side, so nothing is lost permanently.

The sync stays off until you turn it on, because the first sync downloads your whole Drive:

```sh
icloud drive start
```

`icloud drive status` says what the sync is doing. For now, the sync leaves out app folders such as Pages and Shortcuts. It also leaves out Pages, Numbers and Keynote documents, and folders that other people shared with you.

{install:icloud icloud-drive}

## Reminders {#reminders}

The app shows your iCloud Reminders lists, with due dates, notes and flags. A reminder that comes due notifies you, also while the app is closed.

{install:icloud icloud-reminders}

## The `icloud` command {#command}

Everything above, and iCloud Mail, Calendar and Contacts, is one command: `icloud <app> <verb>`. The verbs are the same in every app, and the answer is JSON when it is piped. A change takes `--dry-run`, and nothing is deleted or sent without `--yes`.

```sh
icloud mail list --unread
icloud calendar list --range week
icloud contacts search sam
icloud reminders add "Renew passport" --due "tomorrow 9:00"
icloud schema mail.send
```

`icloud schema` describes every command for an agent, and `icloud skill install` gives your agents the skill. Mail, Calendar and Contacts have no window: use them from the terminal or through an agent such as [Ghost](/ghost).

Until December 2026 these three were separate apps: Cloudmail showed iCloud Mail, and Cloud Calendar and Cloud Contacts were the calendar and the address book. [Cloudmail](/cloudmail) is now only for mail on your own domains, and the other two are retired. The commands of earlier releases (`icloud-notes`, `icloud-session` and the others) are now `icloud notes`, `icloud auth` and so on; [the full list](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/docs/CLI.md) has every old name beside its new one.

## Links

- [Source and issues](https://github.com/ferdousbhai/icloud-for-omarchy)
- [Releases](https://github.com/ferdousbhai/icloud-for-omarchy/releases)
- The install scripts' source: [everything](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install-everything.sh), [the apps alone](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install.sh)
