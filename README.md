<p align="center">
  <img src="./assets/icon.svg" width="128" alt="PS5 Nexus Manager" />
</p>
<h1 align="center">PS5 Nexus Manager</h1>
<p align="center">
  100% offline, low-memory PS5 payload manager and autoloader dashboard &mdash; keeping your console disconnected and safe from accidental firmware updates.<br>
  Created by <b><a href="https://github.com/Edigax">Edigax</a></b>.
</p>

> [!WARNING]
> **Testing Disclaimer:** Please test carefully before relying on new builds on your console. Jailbreak payloads interact directly with low-level PS5 kernel and system services and may cause **system instability, unexpected reboots, or kernel panics**.

<p align="center">
  <a href="https://github.com/Edigax/PS5-Nexus-Manager/releases/latest"><img src="https://img.shields.io/github/v/release/Edigax/PS5-Nexus-Manager?style=flat-square&color=7C86FF" alt="Latest Release" /></a>
  <a href="https://github.com/Edigax/PS5-Nexus-Manager/actions"><img src="https://img.shields.io/github/actions/workflow/status/Edigax/PS5-Nexus-Manager/verify.yml?style=flat-square" alt="Build Status" /></a>
</p>

<p align="center">
  <b>Web UI/UX Preview</b><br>
  <img src="./.github/media/preview.png" width="760" alt="PS5 Nexus Manager UI Preview" />
</p>

## Why PS5 Nexus Manager?

**PS5 Nexus Manager** runs an HTTP web dashboard directly on your console (`http://<ps5-ip>:8085`) with all online repository, update, and external network integrations removed:

- **100% offline security.** Never contacts remote mirrors, GitHub, or Sony update servers — ideal for keeping your PS5 completely offline and safe from firmware updates.
- **Standalone isolation.** Uses dedicated title ID `NEXM00001`, process name `nexusmgr.elf`, HTTP port `8085`, and `/data/nexusmgr` so it runs cleanly without colliding with `itsPLK` (`PLDM00001` / port `8084`).
- **Local USB &amp; Wi-Fi management.** Scan `/data/nexusmgr` and USB drives, copy or move USB payloads to internal storage, or upload `.elf` / `.bin` files directly from your phone or PC over local Wi-Fi.
- **Visual `autoload.txt` builder.** Reorder startup payloads, insert `!ms` delays, toggle home-screen return behavior, and inspect active processes and live logs.

---

## Setup Instructions

1. Download `ps5-nexus-manager-v1.0.0.elf` from [Releases](https://github.com/Edigax/PS5-Nexus-Manager/releases/latest), **or** run [**PS5 Nexus WebKit**](https://github.com/Edigax/PS5-Nexus-WebKit) / [**PS5 Nexus Y2JB**](https://github.com/Edigax/PS5-Nexus-Y2JB) without an `autoload.txt` config to open it automatically.
2. When running manually, send `ps5-nexus-manager-v1.0.0.elf` to your jailbroken PS5 via `elfldr` (port `9021`).
3. Open `http://<ps5-ip>:8085` (or `http://127.0.0.1:8085` on PS5) on any browser on your local network.

---

## How to Use

- **All Payloads:** Launch installed internal (`/data/nexusmgr`) and USB payloads with one click (`Run`), star favorites, or remove unused slots.
- **USB Storage &amp; Local Upload:** Browse USB drives (`Move to Internal`) or upload `.elf` / `.bin` payloads directly from a phone or PC on your local network (download payload files offline from [**PS5 Nexus Mirrors**](https://github.com/Edigax/PS5-Nexus-Mirrors)).
- **Autoload, Processes &amp; Settings:** Customize startup chains (`autoload.txt`), monitor/stop user processes, view live logs, and configure offline options.

---

## PS5 Nexus Ecosystem

| Project | Role | Supported FW | Latest Release |
| :--- | :--- | :--- | :--- |
| **[PS5-Nexus](https://github.com/Edigax/PS5-Nexus)** | Central hub &amp; 100% offline setup guides | `3.00 – 13.60` | [Releases](https://github.com/Edigax/PS5-Nexus/releases/latest) |
| **[PS5-Nexus-WebKit](https://github.com/Edigax/PS5-Nexus-WebKit)** | Offline WebKit tile installer + Wobkot Relapse &amp; PC setup host | `3.00 – 13.60` | [Releases](https://github.com/Edigax/PS5-Nexus-WebKit/releases/latest) |
| **[PS5-Nexus-Y2JB](https://github.com/Edigax/PS5-Nexus-Y2JB)** | Offline YouTube (`download0.dat` &amp; `y2jb_update.zip`) entrypoint | `4.03 – 13.60` | [Releases](https://github.com/Edigax/PS5-Nexus-Y2JB/releases/latest) |
| **[PS5-Nexus-Loader](https://github.com/Edigax/PS5-Nexus-Loader)** | Unified native ELF autoloader + embedded offline Manager fallback | `All` | [Releases](https://github.com/Edigax/PS5-Nexus-Loader/releases/latest) |
| **[PS5-Nexus-Mirrors](https://github.com/Edigax/PS5-Nexus-Mirrors)** | Curated offline payload download catalog &amp; `ps5-nexus-mirrors-pack-v1.0.0.zip` | `All` | [Releases](https://github.com/Edigax/PS5-Nexus-Mirrors/releases/latest) |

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

Code references and foundational tooling used by this project:

- **[itsPLK](https://github.com/itsPLK)** &mdash; [ps5-payload-manager](https://github.com/itsPLK/ps5-payload-manager) upstream Payload Manager &amp; autoload architecture
- **[john-tornblom](https://github.com/john-tornblom)** &mdash; [ps5-payload-sdk](https://github.com/ps5-payload-dev/sdk) toolchain
- **[Edigax](https://github.com/Edigax)** &mdash; **PS5 Nexus Manager** 100% offline standalone adaptation, UI redesign &amp; custom icon

---

## Disclaimer

This tool is provided as-is for research and educational use only. Use at your own risk.

## License

Licensed under the **GNU General Public License v3.0** &mdash; see [LICENSE](./LICENSE).
