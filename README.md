<!-- SEO_HERO:START -->
# Agent Reach for Google Antigravity

<p align="center">
  <a href="https://github.com/Panniantong/Agent-Reach"><img src="https://img.shields.io/badge/Upstream-Panniantong%2FAgent--Reach-0f172a?logo=github" alt="Upstream Repository" /></a>
  <img src="https://img.shields.io/badge/Google_Antigravity-Free_Plugin-22d3ee" alt="Google Antigravity Free Plugin" />
  <img src="https://img.shields.io/badge/Skills-1-10b981" alt="Skills Count" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License" />
  <img src="https://img.shields.io/badge/Version-v1.6.3-6366f1" alt="Version" />
</p>

<p align="center">
  <img src="./assets/demo.gif" alt="Agent Reach for Google Antigravity — animated explainer demo" width="100%" />
</p>

<p align="center"><b>Read-only public web, GitHub, YouTube, Reddit & X access skill for Google Antigravity</b><br/>Free community Antigravity plugin · <a href="./assets/demo.mp4">Watch HD MP4</a> · Full credit to <a href="https://github.com/Panniantong/Agent-Reach"><b>Neo Reid (@iamneopan / Agent Eyes)</b></a> · Questions or removal requests: <a href="mailto:29.sandesh.work@gmail.com">29.sandesh.work@gmail.com</a></p>

<!-- SEO_HERO:END -->
> **Full Credits:** All core software, channel adapters, skill design, documentation, and logo artwork belong to **[Agent Reach](https://github.com/Panniantong/Agent-Reach)** (`v1.6.3`) by **Neo Reid ([@iamneopan](https://x.com/iamneopan) / [@Panniantong](https://github.com/Panniantong))**, `Copyright (c) 2025 Agent Eyes`, licensed under the **[MIT License](./LICENSE)**. See [`CREDITS.md`](./CREDITS.md) and [`NOTICE`](./NOTICE) for full attribution.

This repository packages **Agent Reach's complete `v1.6.3` skill** (rendered cleanly with all 14 channels, English + original Chinese reference, `capabilities.md`, `maintenance.md`, `sessions.md`, and `transcribe_xiaoyuzhou.sh`), its **always-on read-only rule**, **official SVG logo**, **Cloud MCP template**, and **one-command cross-platform installers** — ready to copy-paste straight into **Google Antigravity** (App, IDE, and `agy` CLI).

> ⚠️ **Important PyPI Warning (from upstream):** The PyPI package named `agent-reach` is **NOT** this project — do **not** run `pip install agent-reach`. Always install from the official GitHub Release URL below.

---

## Quick Start (Copy-Paste)

### Option A — Install this Antigravity Plugin (Skill + References + Rules)

**Windows (PowerShell):**
```powershell
git clone https://github.com/SandeshYaar/Agent-Reach-Antigravity.git agent-reach-antigravity
cd agent-reach-antigravity
.\scripts\install.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/SandeshYaar/Agent-Reach-Antigravity.git agent-reach-antigravity
cd agent-reach-antigravity
bash ./scripts/install.sh
```

**Or copy manually (pure copy-paste):**
- **Global (all projects):** copy this folder into `~/.gemini/config/plugins/agent-reach-antigravity`
  - Windows: `%USERPROFILE%\.gemini\config\plugins\agent-reach-antigravity`
- **Single workspace only:** copy this folder into `<project>/.agents/plugins/agent-reach-antigravity`

---

### Option B — Install the Live 14-Channel Local CLI (Free, MIT)

To execute `agent-reach` commands against all 14 platforms (GitHub, YouTube transcripts, Bilibili, V2EX, Web, Reddit, X/Twitter, Xiaohongshu, LinkedIn, Boss Zhipin, Xueqiu, Xiaoyuzhou podcasts, Instagram, Facebook):

```bash
# 1. Install uv if missing (no admin required)
# Windows PowerShell:
#   powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
# macOS / Linux:
#   curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Install from the official GitHub Release (NEVER PyPI)
uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip

# 3. Enable default channels
agent-reach setup
```

Or run our installer with `--with-cli` / `-WithCli` to do **both Option A and Option B in one step**:

```powershell
# Windows
.\scripts\install.ps1 -WithCli
```

```bash
# macOS / Linux
bash ./scripts/install.sh --with-cli
```

---

### Option C — Optional Official Hosted Cloud MCP (Zero Local Setup)

If you prefer zero local browser/account setup, copy [`mcp_config.json.example`](./mcp_config.json.example) to `mcp_config.json` (or add the URL directly in Antigravity MCP settings):

```json
{
  "mcpServers": {
    "agent-reach-cloud": {
      "url": "https://agent-reach.ai/mcp/"
    }
  }
}
```

Official hosted service: **[https://agent-reach.ai](https://agent-reach.ai)** (the only official domain — beware lookalikes).

---

## Supported Open-Source Channels (`v1.6.3`)

Rendered verbatim from `Panniantong/Agent-Reach` (`agent_reach.runtime.manage.render_skill`):

| channel | level | actions | login |
|---|---|---|---|
| `github` | default | search, read | - |
| `twitter` | experimental | search, profile, tweets, thread | `agent-reach login twitter` |
| `youtube` | default | read, search, subtitle, transcribe | - |
| `reddit` | optional | search, read, subreddit | Browser path only, if required |
| `facebook` | experimental | search, profile | `agent-reach login facebook` |
| `instagram` | experimental | search, profile, posts | `agent-reach login instagram` |
| `bilibili` | default | search, read, hot, subtitle | `agent-reach login bilibili` |
| `xiaohongshu` | optional | search, read, comments | `agent-reach login xiaohongshu` |
| `linkedin` | optional | jobs, read | `agent-reach login linkedin` |
| `boss` | optional | search, read | `agent-reach login boss` |
| `v2ex` | default | hot, node, read, user | - |
| `xueqiu` | optional | quote, search, hot_posts, hot_stocks | `agent-reach login xueqiu` |
| `xiaoyuzhou` | optional | transcribe | - |
| `web` | default | search, read | - |

---

## What's Inside This Package

| Path | Description |
| --- | --- |
| `plugin.json` | Native Antigravity plugin manifest (`name`, `displayName`, `version`, `logo`, `suggestedPrompts`, `author`, `homepage`, `repository`) |
| `assets/logo.svg` | Official Agent Reach SVG logo (`docs/assets/logo-1.svg` from upstream) |
| `rules/AGENTS.md` | Always-on safety & routing rule (read-only, built-in/MCP first, never ask for passwords, never use PyPI) |
| `skills/agent-reach/SKILL.md` | Exact English `SKILL.md` rendered from upstream `v1.6.3` (no unresolved `{{VERSION}}` or `{{CHANNEL_TABLE}}` placeholders!) |
| `skills/agent-reach/references/SKILL_zh.md` | Original Chinese `SKILL.md` rendered verbatim from upstream |
| `skills/agent-reach/references/capabilities.md` | Exact platform capability scope & limits |
| `skills/agent-reach/references/maintenance.md` | Troubleshooting, updates, browser maintenance & uninstall guide |
| `skills/agent-reach/references/sessions.md` | Dedicated browser & login session reuse rules |
| `skills/agent-reach/scripts/transcribe_xiaoyuzhou.sh` | Verbatim upstream podcast transcription helper |
| `mcp_config.json.example` | Optional remote Streamable HTTP MCP config for `https://agent-reach.ai/mcp/` |
| `scripts/install.mjs`, `install.ps1`, `install.sh` | Cross-platform installers (`--workspace`, `--target`, `--with-cli`, `--force`, `--dry-run`) |
| `docs/upstream-*.md` | Verbatim upstream install, troubleshooting, update, CloakBrowser, security & README docs |
| `CREDITS.md`, `NOTICE`, `LICENSE` | Complete MIT license, upstream credits & disambiguation notices |

---

## Verify & Manage

```bash
agent-reach version
agent-reach channels
agent-reach doctor --text
agent-reach check youtube --text
```

```bash
# Validate native Antigravity plugin (if agy CLI is installed)
agy plugin validate ~/.gemini/config/plugins/agent-reach-antigravity --strict
```

**Uninstall plugin:** delete `~/.gemini/config/plugins/agent-reach-antigravity` (or `.agents/plugins/agent-reach-antigravity`).  
**Uninstall CLI:** run `agent-reach uninstall --dry-run` first, confirm, then `agent-reach uninstall`.

---

## Security Red Lines

- **Strictly read-only** — searches and reads only; never posts, comments, likes, or messages.
- **No credential theft** — never logs in for you, never asks for or prints passwords, cookies, or API keys.
- **Use a secondary account** for login-gated platforms where automation risks account restrictions.
- **Enter API keys yourself** in your terminal (e.g., `agent-reach configure groq-key`), never in chat.
- **No crypto / token affiliation** — Agent Reach has no official token or coin.

---

## Credits & License

- **Upstream Author:** **Neo Reid** ([@iamneopan](https://x.com/iamneopan) / [@Panniantong](https://github.com/Panniantong))
- **Copyright Holder:** **Agent Eyes** (`Copyright (c) 2025 Agent Eyes`)
- **Upstream Repository:** [https://github.com/Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)
- **Official Website:** [https://agent-reach.ai](https://agent-reach.ai)
- **Discord:** [https://discord.gg/FN6hpGrYKg](https://discord.gg/FN6hpGrYKg)
- **License:** [MIT License](./LICENSE)
- **Upstream Tool Credits:** [OpenCLI](https://github.com/jackwener/opencli) · [bili-cli](https://github.com/public-clis/bilibili-cli) · [boss-agent-cli](https://github.com/can4hou6joeng4/boss-agent-cli) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) · [Jina Reader](https://github.com/jina-ai/reader) · [Exa](https://exa.ai)

<!-- GOOD_FAITH_NOTICE:START -->
---

## Good-Faith Community Notice & Contact

This repository (**Agent-Reach-Antigravity**) is a **free, non-commercial community adaptation** built solely to help developers and users discover and run **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** natively inside **Google Antigravity**. It is **not** meant to harm, impersonate, mislead, or take credit away from **Neo Reid (@iamneopan / Agent Eyes)** or any contributor.

- **All credit & authorship belong to the original creators:** Please star and support **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** first.
- **License preserved:** MIT — see [`LICENSE`](./LICENSE) (where shipped upstream), [`CREDITS.md`](./CREDITS.md), and [`NOTICE`](./NOTICE).
- **Not affiliated:** Not officially endorsed by or affiliated with the upstream creator(s), Anthropic, or Google.
- **Issues, attribution fixes, or takedown requests:** If you are the original creator, maintainer, rights holder, or anyone with any concern about this repository, please email **[29.sandesh.work@gmail.com](mailto:29.sandesh.work@gmail.com)** and it will be updated or removed promptly.
<!-- GOOD_FAITH_NOTICE:END -->
