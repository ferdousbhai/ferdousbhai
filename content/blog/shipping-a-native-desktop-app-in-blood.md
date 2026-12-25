---
title: Shipping a native Vulkan and Metal desktop app in Blood 0.0.22
description: Field notes from building a 6,666-line Vulkan and Metal desktop app in Blood 0.0.22: pkg/ui, pkg/image, two Linux bugs, and libcurl TLS.
date: 2026-12-25
---

# Shipping a native Vulkan and Metal desktop app in Blood 0.0.22

When [Blood](https://github.com/anomalyco/blood) launched earlier this month, most early benchmarks focused on command-line tools like `bgrep` and `bjq`. I wanted to find out whether Blood's first-party GPU UI package (`pkg/ui`) and image codec (`pkg/image`) could hold up in a real cross-platform desktop app instead of a toy counter.

The test case was [Omashop](/omashop): a native shopping app and JSON CLI for Linux/Omarchy (`Vulkan` + `Wayland`) and macOS Apple Silicon (`Metal` + `AppKit`), built over [Upgraded Living](https://upgraded.living), Shopify Global Catalog, and Shopify's official `@shopify/shop` CLI.

![Omashop running on Omarchy Linux with Vulkan: responsive multi-column photo grid, studio detail inspector, and live dark/light theme parity](/img/work/omashop-app.webp)

## By the numbers

| Metric | Linux (`x86_64` / `aarch64`) | macOS (`arm64`) |
|---|---|---|
| Blood source | `6,666` LOC (`12` `.blood` files) | Same codebase |
| C23 FFI shim | `673` LOC (`libcurl` pool + pipe wakeup) | Same file (`#ifdef __APPLE__`) |
| GPU backend | Vulkan (`pkg/ui` + `wgpu-native`) | Native Metal + AppKit (`pkg/ui`) |
| Release tarball (`v0.2.1`) | `5.1 MB` (includes `libwgpu_native.so`) | `3.4 MB` (`Omashop.app` + CLI) |
| Headless Vulkan frame time (p50) | `125` to `165 us` (`1280x820` photo grid) | Native Metal |
| Pure Blood VM tests | `13/13` pass (`./bin/test`) | `13/13` pass |

## What worked out of the box

Four parts of Blood `0.0.22` saved real time once the workspace compiled:

- **One UI view across Vulkan and Metal**: the entire interface lives in one Elm-style view (`src/app_view.blood`, `1,555` LOC) with zero OS `#ifdef`s in Blood code. Calling `v.width()` automatically opts the view into responsive relayout on window resize, and `v.grid` with fractional tracks (`ui.GridTrack.Fr { n: 1.0 }`) handled a 2-to-5 column photo gallery cleanly.
- **Pure-Blood image pipeline via `pkg/image`**: visual search accepts either a clipboard image (`Ctrl+I`, reading `wl-paste` on Wayland or `pngpaste`/`osascript` on macOS) or an interactive screen snip (`Ctrl+Shift+S`, `slurp`+`grim` on Wayland or `screencapture` on macOS). Blood's `pkg/image` decodes PNG/JPEG/WebP, resizes down to `<= 512 px` with Lanczos3, flattens alpha, and encodes 4:2:0 JPEG completely in-process (`src/alerts.blood`), with no ImageMagick dependency.
- **Fast VM tests for app logic**: typed effects and Blood's VM test engine (`blood test --engine vm`) run all 13 unit tests (Shopify JSON parsing, animal-free policy checks, pure-Blood RFC 4648 Base64 encoding, price-drop/restock and order-status diffs) in under a second without compiling C FFI or opening a display.
- **Simple async wakeup with `blood_ui_watch_fd`**: registering the read end of a POSIX `pipe()` lets a 6-thread `libcurl` worker pool wake both Linux `poll` and macOS GCD the instant a thumbnail or JSON response finishes, avoiding UI polling timers.

## Two Linux bugs we hit on 0.0.22

macOS Apple Silicon compiled and rendered on the first run. Linux took two small patches in `vendor/ui/linux/`:

### 1. External `pkg/ui` builds rejected by `-fno-gnu-inline-asm` ([#229](https://github.com/anomalyco/blood/issues/229))

When Blood compiles an external `.Blood` or `.Git` dependency on Linux, it appends `-fno-gnu-inline-asm`, which rejects `__asm__(".section .deplibs ...")` inside `pkg/ui/linux/ui_linux.h`. Pointing directly at a `.Path` checkout outside a workspace is also rejected by the manifest loader.

The workaround that builds cleanly on `0.0.22` across Linux `x86_64`, Linux `aarch64` (Clang 19 / Arch ARM), and macOS `arm64`:

1. Vendor `vendor/ui` (and its sub-packages) as local members in `workspace.blood` so `package.blood` resolves `ui` inside the workspace.
2. Replace `UI_LINUX_DEP_LIB` under Clang with `_Pragma("comment(lib, ...)")` (the patch documented on `#229`), which still emits `SHT_LLVM_DEPENDENT_LIBRARIES` without inline assembly:

```c
#define UI_LINUX_PRAGMA(text) _Pragma(#text)
#if defined(__ELF__) && defined(__clang__)
#  define UI_LINUX_DEP_LIB(name) \
     UI_LINUX_PRAGMA(comment(lib, name)) extern int ui_linux_deplib_unused(void)
#elif defined(__ELF__) && defined(__GNUC__)
#  define UI_LINUX_DEP_LIB(lib) \
     __asm__(".section .deplibs,\"MS\",%0x6fff4c04,1\n.asciz \"" lib "\"\n.previous")
#else
#  define UI_LINUX_DEP_LIB(lib) extern int ui_linux_deplib_unused(void)
#endif
```

### 2. No Vulkan adapter on Apple M1 Max Asahi Linux ([#2324](https://github.com/anomalyco/blood/issues/2324))

On Omarchy running on Apple Silicon (Asahi Linux, Mesa Honeykrisp / Borealis reporting `conformanceVersion = 0.0.0.0`), `wgpu-native` filters out non-conformant Vulkan drivers by default and `ui.run` exits with code `2` (`no suitable graphics adapter found`).

Passing `WGPUInstanceFlag_AllowUnderlyingNoncompliantAdapter` in `wgpu_linux.c` when creating the `WGPUInstance` fixes both windowed Wayland rendering and headless Vulkan screenshots immediately.

## Keeping HTTPS audited (`libcurl` instead of `pkg/tls`)

Blood's README is clear that its pre-alpha cryptography and TLS are unaudited and should not be used for real network traffic. Rather than touching `pkg/tls`, all HTTPS requests run through the operating system's audited `libcurl` via a single `673`-line C23 shim (`csrc/omashop_ffi.c`):

- `package.blood` declares `symbols: ["omashop_*"]` and links `curl` on both `linux` and `macos`.
- A 6-worker thread pool fetches remote thumbnails (`?width=400`, resized to `320 px` Lanczos3) and JSON endpoints asynchronously with `CURLOPT_HAPPY_EYEBALLS_TIMEOUT_MS = 150` so dual-stack IPv4/IPv6 networks fail over without stalls.
- Native Shop sign-in, bags, order tracking, and checkout delegate to Shopify's official `@shopify/shop` CLI (`shop`), while direct browser checkout URLs stay verbatim.

## Small `pkg/ui` layout details worth knowing

Two layout details caught us during visual QA:

- **`v.text` draws glyphs only**: it ignores box background fills and borders. Badges, pills, and tags need a wrapping `v.row(..., ui.Box { w: .Hug, style: pill_style })` around `v.text`.
- **`ui.Box` defaults width to `.Fill`**: horizontal containers like segmented tab bars will stretch across the top bar unless `w: .Hug` is set explicitly.
- **Triple-quoted strings interpolate `${...}`**: shell snippets embedded in Blood (such as Wayland clipboard/screenshot helpers or systemd timer templates) should use raw strings (`r#"..."#`) so `${var}` is passed verbatim to `sh`.

## Honest caveats on Blood 0.0.22 today

- **Pre-alpha churn**: APIs change between point releases; `workspace.blood` pins `toolchain: "0.0.22"`.
- **Vendored `vendor/ui`**: external Linux GUI projects still have to vendor `pkg/ui` in a local workspace until `#229` and `#2324` ship in an upstream Blood release.
- **Linux bundle size**: shipping prebuilt Linux binaries means bundling `libwgpu_native.so` (`5.1 MB` compressed total), whereas macOS links system Metal and AppKit directly (`3.4 MB` compressed).

## Try it or inspect the code

```sh
# Omarchy / Arch Linux (x86_64 and aarch64):
curl -fsSL https://ferdousbhai.com/omashop/install.sh | sudo bash

# macOS 15+ (Apple Silicon, native Metal):
curl -fsSL https://ferdousbhai.com/omashop/install.sh | bash
```

- [Omashop overview](/omashop)
- [Source and releases (`v0.2.1`, MIT)](https://github.com/ferdousbhai/omashop)
- Upstream Blood issues tracked: [`anomalyco/blood#229`](https://github.com/anomalyco/blood/issues/229) and [`anomalyco/blood#2324`](https://github.com/anomalyco/blood/issues/2324)
