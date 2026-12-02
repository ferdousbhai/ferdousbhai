---
title: iCloud for Omarchy
description: Keep your iCloud on Omarchy: Mail, Calendar, Contacts, Reminders, Notes, Photos and Find My as native apps, and iCloud Drive as a folder, on one iCloud sign in.
---

# iCloud for Omarchy

When you move from a Mac to [Omarchy](https://omarchy.org), you keep your iCloud account. Mail, Calendar, Contacts, Reminders, Notes, Photos and Find My are native apps here, each with a CLI. iCloud Drive is a folder in your home directory. All of it syncs directly with iCloud, so your iPhone and the Mac you left stay in sync.

## Install

One script installs all of them, then opens Apple's own sign in page once. Every app uses that one sign in.

{install:icloud}

The first line downloads the script, so you can read it. The second line runs the script only if its SHA-256 shows that it is the file this page was written for. The script checks each app's own installer against a SHA-256 in the same way, so nothing unchecked runs as root.

Each app adds its own signed package repository, so `omarchy update` keeps it current with the rest of your system. The script is safe to run again. To install only some of the apps, give their names. The names are `icloud` (Notes, Reminders, Photos, Find My and iCloud Drive), `cloudmail`, `cloud-calendar`, `cloud-contacts` and `recall`. For example:

```sh
sudo bash install-everything.sh icloud cloud-calendar
```

The script asks one question: whether to add [Recall](/recall), which lets these apps search by meaning.

## What replaces what {#mac}

- Mail: [Cloudmail](/cloudmail)
- Calendar: [Cloud Calendar](/omarchy#cloud-calendar)
- Contacts: [Contacts](#contacts)
- Reminders: [Reminders](#reminders)
- Notes: [Notes](#notes)
- Photos: [Photos](#photos)
- Find My: [Find My](#findmy)
- iCloud Drive: [the `~/iCloud Drive` folder](#drive)
- AirDrop: [Omdrop](https://github.com/brentkearney/omdrop-plugin), a separate project with its own install

The mail and calendar apps show your Google accounts in the same window, and Cloudmail adds mail on your own domains. [Messages](/messages) brings WhatsApp, Telegram and Signal into one window, though not iMessage. Passwords and Safari sync have no replacement here yet.

## Requirements

- Omarchy, or any Arch Linux desktop.
- An Apple ID with Advanced Data Protection off and Access iCloud Data on the Web on.

Find My sometimes asks for your Apple password, as icloud.com does. Store the password in the keyring once, and Find My signs itself back in. Type the password, or pipe it in (for example from `bw get password "Apple ID"`):

```sh
icloud-session set-password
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
icloud-drive start
```

`icloud-drive status` says what the sync is doing. For now, the sync leaves out app folders such as Pages and Shortcuts. It also leaves out Pages, Numbers and Keynote documents, and folders that other people shared with you.

{install:icloud icloud-drive}

## Reminders {#reminders}

The app shows your iCloud Reminders lists, with due dates, notes and flags. A reminder that comes due notifies you, also while the app is closed.

{install:icloud icloud-reminders}

## Contacts {#contacts}

The app shows your iCloud address book, and your Google contacts beside it if you add that account. Search, add, edit and delete contacts, and export them as vCards. With both accounts, Cloud Contacts can mirror the contacts between them, so a contact saved on your iPhone also appears on an Android phone. Contacts is a separate app, [Cloud Contacts](https://github.com/ferdousbhai/cloud-contacts), which uses the same iCloud sign in.

{install:cloud-contacts}

## Mail and Calendar {#more}

Mail and Calendar are separate apps, because mail and invitations also arrive at your other accounts: [Cloudmail](/cloudmail) and [Cloud Calendar](/omarchy#cloud-calendar). Both use the same iCloud sign in. Each also installs alone, from its entry there.

## Links

- [Source and issues](https://github.com/ferdousbhai/icloud-for-omarchy)
- [Releases](https://github.com/ferdousbhai/icloud-for-omarchy/releases)
- The install scripts' source: [everything](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install-everything.sh), [Notes, Reminders, Photos, Find My and iCloud Drive](https://github.com/ferdousbhai/icloud-for-omarchy/blob/main/install.sh), [Cloud Contacts](https://github.com/ferdousbhai/cloud-contacts/blob/main/packaging/repo/install.sh)
