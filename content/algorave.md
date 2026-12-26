---
title: Algorave
seo_title: Algorave · Strudel live-coding music studio for Omarchy & macOS
description: Native Omarchy and Apple Silicon macOS live-coding music studio with Strudel Web Audio, a time-aware local AI DJ and agent CLI.
---

# Algorave

Native live-coding music studio for [Omarchy](/omarchy) and [Apple Silicon macOS](/mac). Runs Strudel and Superdough locally in a native GTK 4 (Linux) or SwiftUI (macOS) studio that follows your system theme, with a time-aware AI DJ that plays patterns, lets them breathe and evolves sets continuously.

![Algorave: local AI DJ composing a 132 BPM Berlin techno groove in Strudel, pacing with sleep, then blending in a 303 acid line on steer](/img/work/algorave.mp4)

## Install

On [Omarchy](/omarchy):

{install:algorave}

On [Apple Silicon macOS](/mac) (macOS 15+, no `sudo`):

{install-macos:algorave}

Installs native `Algorave.app` and the `algorave` CLI on macOS (or `algorave.rb` on [Releases](https://github.com/ferdousbhai/algorave/releases)), and the GTK 4 app on Omarchy (`aarch64` prebuilt binary, or builds from the verified release source on `x86_64`). Launch from your app launcher or `algorave open`.

## Time-aware AI DJ

Uses your local model first (`omarchy models` on Linux, LiteRT-LM `:9379` or `llama-server` on macOS) with six lean tools (`read_skill`, `get_state`, `play_pattern`, `sleep`, `queue_set`, `stop`) and four built-in Strudel guides (`genres`, `vocabulary`, `composition`, `transitions`). Every pattern is validated against the bundled sound registry before it plays.

When no local model is running, Algorave falls back to your installed coding agent (`omarchy default agent` on Linux, or `agy`, Claude Code, Codex, OpenCode or Pi on `PATH` on macOS), driving the studio live through its CLI. With neither configured, prompts match built-in presets offline.

## For agents

```sh
algorave status
algorave state
algorave guide genres
algorave play --title "Opening" --transition cut 'stack(s("bd*4").bank("RolandTR909"), note("<c1 eb1 g1>*2").s("sawtooth").lpf(480)).cpm(132/4)'
algorave sleep --bars 16 --note "Letting the 909 pocket settle"
algorave stop
```

Outputs JSON over a private Unix socket (`$XDG_RUNTIME_DIR/algorave/control.sock`). Coding-agent skill registration is opt-in (`algorave skill install`, or pass `--with-skill` to the installer; linked for Claude Code and Codex).

## Open source

[Source and releases](https://github.com/ferdousbhai/algorave), MIT (embedded Strudel and Superdough components are AGPL-3.0-or-later).

See [Mac apps](/mac) and [Omarchy apps](/omarchy).
