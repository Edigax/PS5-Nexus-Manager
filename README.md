<p align="center">
  <img src="./assets/icon.svg" width="128" alt="PS5 Nexus Manager" />
</p>
<h1 align="center">PS5 Nexus Manager</h1>
<p align="center">
  Flat, low-memory Indigo web dashboard for PS5 payload management and autoload queues.<br>
  Color palette <b>#041016 / #7C86FF</b> &bull; Created by <b><a href="https://github.com/Edigax">Edigax</a></b>.
</p>

> [!WARNING]
> **Beta / Pre-release Notice:** This project is in **Beta**. Jailbreak payloads interact directly with low-level PS5 kernel and system services and may cause **system instability, unexpected reboots, or kernel panics**. Always keep backups and expect occasional reboots during testing.

<p align="center">
  <a href="https://github.com/Edigax/PS5-Nexus-Manager/releases"><img src="https://img.shields.io/github/v/release/Edigax/PS5-Nexus-Manager?include_prereleases&style=flat-square&color=7C86FF" alt="Pre-release" /></a>
  <a href="https://github.com/Edigax/PS5-Nexus-Manager/actions"><img src="https://img.shields.io/github/actions/workflow/status/Edigax/PS5-Nexus-Manager/verify.yml?style=flat-square" alt="Build Status" /></a>
</p>

<p align="center">
  <b>Web UI/UX Preview</b><br>
  <img src="./.github/media/preview.png" width="760" alt="PS5 Nexus Manager UI Preview" />
</p>

## Why PS5 Nexus Manager?

**PS5 Nexus Manager** runs an HTTP web dashboard directly on your console (`http://<ps5-ip>:8085`) wired to [**PS5 Nexus Mirrors**](https://github.com/Edigax/PS5-Nexus-Mirrors):

- **Fully standalone installation.** Uses dedicated title ID `NEXM00001`, process name `nexusmgr.elf`, HTTP port `8085`, and `/data/nexusmgr` so it runs cleanly alongside `itsPLK` tools (`PLDM00001` / port `8084`) with zero collision.
- **Curated repository feed.** Browses, installs, and updates the verified payloads from `PS5-Nexus-Mirrors` (with custom repository support).
- **Flat Indigo `#041016` / `#7C86FF` UI.** Strips heavy box shadows and backdrop blur so the interface stays responsive inside PS5 WebKit and mobile browsers.
- **Visual `autoload.txt` builder.** Reorder startup payloads, insert `!ms` delays, toggle home-screen return behavior, and inspect active processes and live logs.
- **Standalone ELF pre-release.** Distributed cleanly as `ps5-nexus-manager-v1.0.1.elf` and bundled automatically inside [**PS5 Nexus Loader**](https://github.com/Edigax/PS5-Nexus-Loader).

---

## Setup Instructions

1. Download `ps5-nexus-manager-v1.0.1.elf` from [Pre-releases](https://github.com/Edigax/PS5-Nexus-Manager/releases), **or** run [**PS5 Nexus WebKit**](https://github.com/Edigax/PS5-Nexus-WebKit) / [**PS5 Nexus Y2JB**](https://github.com/Edigax/PS5-Nexus-Y2JB) without an `autoload.txt` config to open it automatically.
2. When running manually, send `ps5-nexus-manager-v1.0.1.elf` to your jailbroken PS5 via `elfldr` (port `9021`).
3. Open `http://<ps5-ip>:8085` on any browser on your LAN (or use the PS5 browser directly).

---

## How to Use

- **All Payloads:** Launch installed internal (`/data/nexusmgr`) and USB payloads with a single click (`Run`), star favorites, or remove unused slots.
- **Get Payloads:** Browse `PS5-Nexus-Mirrors` categories, view release notes, install updates, or import payloads from USB / browser upload.
- **Autoload &amp; Processes:** Customize startup chains (`autoload.txt`) or monitor and manage running PS5 processes and console logs.

---

## PS5 Nexus Ecosystem

| Project | Role | Supported FW | Palette | Latest Release |
| :--- | :--- | :--- | :--- | :--- |
| **[PS5-Nexus](https://github.com/Edigax/PS5-Nexus)** | Central hub &amp; setup guides | `3.00 – 13.60` | `#041016` / `#00A4FF` | [Pre-releases](https://github.com/Edigax/PS5-Nexus/releases) |
| **[PS5-Nexus-Manager-App](https://github.com/Edigax/PS5-Nexus-Manager-App)** | Native offline folder title (`PPSA69500`) | `All` | `#041016` / `#7C86FF` | [Pre-releases](https://github.com/Edigax/PS5-Nexus-Manager-App/releases) |
| **[PS5-Nexus-WebKit](https://github.com/Edigax/PS5-Nexus-WebKit)** | Offline WebKit tile installer + Wobkot Relapse &amp; PC setup host | `3.00 – 13.60` | `#041016` / `#155DFC` | [Pre-releases](https://github.com/Edigax/PS5-Nexus-WebKit/releases) |
| **[PS5-Nexus-Y2JB](https://github.com/Edigax/PS5-Nexus-Y2JB)** | Offline YouTube (`download0.dat` &amp; `y2jb_update.zip`) entrypoint | `4.03 – 13.60` | `#041016` / `#FB2C36` | [Pre-releases](https://github.com/Edigax/PS5-Nexus-Y2JB/releases) |
| **[PS5-Nexus-Loader](https://github.com/Edigax/PS5-Nexus-Loader)** | Unified native ELF loader + embedded Manager fallback | `All` | `#041016` / `#BBF451` | [Pre-releases](https://github.com/Edigax/PS5-Nexus-Loader/releases) |
| **[PS5-Nexus-Mirrors](https://github.com/Edigax/PS5-Nexus-Mirrors)** | Curated payload feed (`payloads_v2.json`) + `ps5-nexus-mirrors-pack-v1.0.1.zip` | `All` | `#041016` / `#53EAFD` | [Pre-releases](https://github.com/Edigax/PS5-Nexus-Mirrors/releases) |

---

## For Developers

Requires Node.js, Python 3, and Docker:

```bash
./build_release.sh
python3 tests/run_config_tests.py
python3 tests/run_autoload_tests.py
```

Builds the Vite frontend (`frontend/dist/`) and cross-compiles `ps5-nexus-manager-v<version>.elf` inside the `ps5-payload-dev/sdk` Docker container.

---

## Credits

- **[Edigax](https://github.com/Edigax)** &mdash; **PS5 Nexus Manager** UI/UX redesign, Indigo theme, custom icon, and `PS5-Nexus-Mirrors` integration
- **[itsPLK](https://github.com/itsPLK)** &mdash; Core Payload Manager architecture and autoload engine
- **[john-tornblom](https://github.com/john-tornblom)** &mdash; [ps5-payload-sdk](https://github.com/ps5-payload-dev/sdk)

---

## Disclaimer

This tool is provided as-is for research and educational use only. Use at your own risk.

## License

Licensed under the **GNU General Public License v3.0** &mdash; see [LICENSE](./LICENSE).
