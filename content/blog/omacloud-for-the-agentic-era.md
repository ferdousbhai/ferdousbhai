---
title: Omacloud: encrypted sync for humans and AI agents
seo_title: Omacloud · Encrypted iCloud Alternative for Omarchy (Sync & Backup)
description: Encrypted iCloud alternative for Omarchy Linux: sync files, dotfiles, settings, and keys on plain restic with 30-day Time Machine versions and 24/7 remote MCP.
date: 2026-12-18
---

# Omacloud: encrypted sync for humans and AI agents

Apple's iCloud is still the cleanest consumer sync layer on macOS and iOS. Sign into a new Mac, wait a few minutes, and your folders, Desktop, Keychain and settings are mostly there.

The moment you start working with AI agents every day, iCloud's walls show up fast. It locks you into Apple hardware and Apple's storage. It doesn't sync your coding agents' skills, instructions, commands or memory across machines. It has no scriptable JSON CLI, no open archive format you can inspect or restore on your own, and no way to plug the Gemini, Claude or Codex app on your phone directly into your encrypted files without handing everything over to a new silo.

So I built [Omacloud](https://omacloud.computer) for [Omarchy](https://omarchy.org) (Arch Linux, `x86_64` and `aarch64`): end-to-end encrypted backup and sync on plain `restic` (works on a single laptop or across machines), designed from day one for both humans and AI agents.

![Omacloud remote MCP demo: connect Gemini, Claude or Codex on your phone directly to your encrypted cloud files, even when your laptop is off](/img/work/omacloud-mcp.mp4)

## Chat with your files from your phone, even when your laptop is off

The part that changed how I use my own files most is [Omacloud's remote MCP server](https://omacloud.computer/mcp).

In Claude, install Omacloud directly from the [Claude Connectors directory](https://claude.ai/directory/omacloud) on web or mobile. Everywhere else, add one URL, `https://omacloud.computer/mcp`, in Gemini (`gemini.google.com` -> Settings -> Connected Apps, which syncs straight to the Android and iOS Gemini app), Codex (`codex mcp add omacloud --url https://omacloud.computer/mcp`), or ChatGPT. Your browser shows an 8-character code: run `omacloud mcp approve <CODE>` on your Omarchy computer (or enter it in the Omacloud app under **Connect AI…**), and the browser redirects back automatically. Away from your computer, paste your 28-character recovery code instead. You're connected in about 15 seconds.

From your phone you can ask Gemini, Claude or Codex to search your notes and docs, read specific lines, inspect 30-day version history, list recently deleted files, edit or create files, or restore an earlier copy.

Because it runs on Cloudflare Workers with our Rust restic reader compiled to WebAssembly (`omacloud_web.wasm`, `132 kB` gzipped), it reads directly from your encrypted Cloudflare R2 bucket, Google Drive, Dropbox or S3. Your Omarchy laptop can be closed in your backpack or turned off completely. When you edit or create a file from chat, the Worker encrypts and signs it into your storage's inbox (`omacloud-inbox/`); the next time any of your computers wakes up, it verifies the device endorsement and syncs the change into your real folders automatically.

## Split-key OAuth 2.1, or 100% local on your own box

Cloud sync tools usually force an ugly choice: either stay strictly zero-knowledge and give up remote AI access, or hand the server permanent access to your plaintext files.

Omacloud gives you two explicit options, both opt-in and both speaking standard OAuth 2.1 + PKCE + Dynamic Client Registration + CIMD:

- **Hosted remote MCP (`https://omacloud.computer/mcp`, included with 100 GB & 500 GB plans, 14-day free trial):** zero vault credentials are stored at rest in our database. D1 keeps only a random 32-byte `server_half` and metadata (`client_name`, allowed folders, read-only flag). Your storage credentials and repository key are AES-256-GCM sealed with `HKDF(MCP_TOKEN_KEY, server_half)` and live *only* inside the OAuth token held by your AI app. Each request spins up a fresh WebAssembly instance so no memory is ever shared across users. Revoking at [omacloud.computer/mcp/manage](https://omacloud.computer/mcp/manage) is always free and kills both access and refresh tokens immediately.
- **Local self-tunnelled MCP (`omacloud mcp`, free & MIT):** if you want zero server-side decryption even in memory (or free remote AI on your own storage, plus local [Recall](/recall) semantic and OCR search over PDFs and photos), run `omacloud mcp init --pair-only --enable` on `127.0.0.1:7432` behind your own `tailscale funnel` or `cloudflared tunnel`. `omacloud.computer` is never in the path and keys never leave your machine.

In both modes, access stays strictly sandboxed to the synced folders you choose. Hidden files, symlinks, `.omacloud`, excluded subfolders and SSH/GPG secrets are always refused.

## Everything an agentic computer actually needs in sync

Syncing `~/Documents` is the easy part. Setting up a second machine or replacing a lost laptop is painful because of everything else you tuned over months:

- **Home folders:** Desktop, Documents, Pictures, Work or any folder you toggle on, with 30 days of file versions and Recently Deleted, plus a zero-knowledge browser PWA at [omacloud.computer](https://omacloud.computer) (PIN-encrypted local session optional, decrypted in WebAssembly).
- **AI agents:** settings, skills (`~/.agents/skills` and per-agent), commands, themes and Claude Code project memory across Claude Code, Codex, Gemini, Antigravity, opencode, pi, Grok and Copilot. Credential and token files are refused by name; global instruction files default to per-machine `backup` until you opt them into `sync`.
- **Omarchy settings and desktop:** keybinds, shell dotfiles, Neovim, lazygit, mise, web apps and active theme, while machine-specific files like `monitors.lua` and `input.lua` stay backed up per device instead of clobbering another monitor layout.
- **Chromium, Wi-Fi, packages and keys:** bookmarks, allowlisted preferences and Web Store extensions; NetworkManager saved networks; per-machine package lists (`omacloud packages restore`); and `~/.ssh` / `~/.gnupg` keys sealed exclusively to your offline recovery code.

A fresh Omarchy machine catches up with `omacloud restore-machine --from laptop --yes` in about 10 minutes. And for agents running locally on your computer, every command speaks structured JSON (`{"ok":true,"data":...,"summary":"..."}`), ships an opt-in `SKILL.md`, and guards every secret-printing command behind a TTY check (`terminal_required`) so secrets don't accidentally leak into piped agent output.

## Cheaper than iCloud, with zero lock-in

Apple's iCloud+ locks you into Apple's storage tiers and Apple's ecosystem (`50 GB` `$0.99/mo`, `200 GB` `$2.99/mo`, `2 TB` `$9.99/mo`, no bring-your-own storage, no open restore format).

Omacloud is MIT-licensed and `$0` forever on storage you already own:

- **Your own storage ($0):** Google Drive (including Google One you already pay for), Dropbox, Cloudflare R2 (`10 GB` free, `$0.015/GB/mo` with zero egress), Hetzner S3 (~`$5/TB/mo`), AWS S3, MinIO or a local drive/NAS, plus free local `omacloud mcp`. No Omacloud account required.
- **Hosted at Omacloud:** `1 GB` free with nothing to configure (plenty for Omarchy settings, agent skills, notes and keys, plus 20 free remote MCP preview calls), or **100 GB + 24/7 hosted remote MCP** for `$3.99/mo` (`$39/yr`) and **500 GB + hosted remote MCP** for `$9.99/mo` (`$99/yr`), starting with a **14-day free trial**. Hosted storage also includes full browser uploads, 5-minute phone links and zero CORS/IAM setup.

Everything underneath is a plain `restic` repository with Padme pack padding, key-rotation epochs and hash-chained device approvals. If you ever want to leave, `omacloud export` prints the exact `restic` / `rustic` command to restore every file and version without Omacloud installed.

## Adaptable to your exact taste and requirements

The biggest difference between iCloud and open personal software is who gets to bend it when your workflow doesn't match the default:

- Choose `sync`, `backup` (per-device versioned copy only) or `off` down to individual subfolders and settings files (`omacloud choose Documents/Notes off`, `omacloud choose ~/.gitconfig backup`).
- Pick your own storage backend, bandwidth cap, battery pause threshold and `.omacloudignore` rules.
- Pick your own threat model for remote AI access: hosted split-key MCP at `omacloud.computer/mcp` for 24/7 convenience, local `omacloud mcp` over your own tunnel for strict zero-server decryption, or read-only mode restricted to a single folder like `Documents/Notes`.
- Native GTK4 app that follows your active Omarchy theme live, a Quickshell bar widget, or pure CLI if you never want to open a GUI.
- MIT open source in Rust and TypeScript: inspect the crypto, run your own Worker, or tweak any behavior to fit how you work.

## Tradeoffs

Being honest about what Omacloud does *not* do today:

- It is built and packaged for Omarchy (Arch Linux, `x86_64` and `aarch64`), not macOS or Windows. On a phone or other OS, you reach your files through the browser PWA at `omacloud.computer` or through MCP in Gemini, Claude, Codex and ChatGPT.
- Remote writes through `omacloud.computer/mcp` queue in the encrypted storage inbox and take effect in your restic snapshots once one of your computers wakes and syncs (within ~1 minute when a machine is online).
- With hosted remote MCP, you trust our open-source Cloudflare Worker while it decrypts requested files in memory on each call (just like any hosted MCP connector); if that isn't your threat model, use local `omacloud mcp` instead.

Install on Omarchy (`x86_64` or `aarch64`):

```sh
curl -fsSL https://ferdousbhai.com/omacloud/install.sh | sudo bash
```

Site: [omacloud.computer](https://omacloud.computer) · Remote MCP: `https://omacloud.computer/mcp` ([Claude Connectors](https://claude.ai/directory/omacloud), [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=omacloud)) · Source: [github.com/ferdousbhai/omacloud](https://github.com/ferdousbhai/omacloud)
