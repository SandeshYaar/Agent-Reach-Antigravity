# Agent Reach for Google Antigravity

<p align="center">
  <a href="https://github.com/Panniantong/Agent-Reach"><img src="https://img.shields.io/badge/Original_Repo-Panniantong%2FAgent--Reach-0f172a?logo=github" alt="Original Repository" /></a>
  <img src="https://img.shields.io/badge/Google_Antigravity-Free_Plugin-22d3ee" alt="Google Antigravity Free Plugin" />
  <img src="https://img.shields.io/badge/Skills-1-10b981" alt="Skills Count" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License" />
  <img src="https://img.shields.io/badge/Version-v1.6.3-6366f1" alt="Version" />
</p>

> **Full Credits to the Original Creator(s):** This is a **free community Google Antigravity plugin** packaging **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`v1.6.3`, commit `6b0b283ef90c`) by **Neo Reid (@iamneopan / Agent Eyes)** (MIT). Please **star the original repository**! All original images, GIFs, diagrams, screenshots, and demo videos below are loaded straight from upstream with full attribution. Built solely to help people — issues or removal requests: **[29.sandesh.work@gmail.com](mailto:29.sandesh.work@gmail.com)**.

## Quick Install for Google Antigravity

```bash
git clone https://github.com/SandeshYaar/Agent-Reach-Antigravity.git agent-reach-antigravity
cd agent-reach-antigravity
node scripts/install.mjs --force
```

<details>
<summary><b>Antigravity Packaging Details, Windows/Bash Install &amp; Notes</b></summary>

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

</details>

---

## Original Presentation — [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)

> *The section below mirrors the original upstream README verbatim (pinned at commit `6b0b283ef90c`, with media & doc links pointing directly to `Panniantong/Agent-Reach`). Note that original CLI/Claude install commands inside the upstream section are preserved for reference — use the **Quick Install for Google Antigravity** commands above to install this plugin in Antigravity.*

<h1 align="center">👁️ Agent Reach</h1>

<p align="center">
  <strong>Give your AI real access to Reddit threads, YouTube transcripts, and XiaoHongShu (RedNote) — beyond web search</strong>
</p>

<p align="center">
  Free &amp; open source for Claude Code, Codex, Cursor, OpenClaw, and other local agents<br>
  Using ChatGPT or Claude on web/mobile? Try <a href="https://agent-reach.ai/?utm_source=github&amp;utm_medium=readme&amp;utm_content=hero">Agent Reach Cloud</a> with zero local setup
</p>

<p align="center">
  <a href="https://trendshift.io/repositories/24387"><img src="https://trendshift.io/api/badge/repositories/24387" alt="Trendshift GitHub Trending #1 Repository of the Day"></a>
  <a href="https://star-history.com/#Panniantong/Agent-Reach&Date"><img src="https://api.star-history.com/badge?repo=Panniantong/Agent-Reach" alt="Star History Rank" width="196" height="55"></a>
</p>

<p align="center">
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/../LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="MIT License"></a>
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/Python-3.10+-green.svg?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.10+"></a>
  <a href="https://github.com/Panniantong/agent-reach/stargazers"><img src="https://img.shields.io/github/stars/Panniantong/agent-reach?style=for-the-badge" alt="GitHub Stars"></a>
  <a href="https://x.com/iamneopan"><img src="https://img.shields.io/badge/Follow-@iamneopan-000000?style=for-the-badge&amp;logo=x&amp;logoColor=white" alt="Follow @iamneopan on X"></a>
</p>

<p align="center">
  <a href="#free-local-install">Free Local Install</a> · <a href="https://agent-reach.ai/?utm_source=github&amp;utm_medium=readme&amp;utm_content=nav">Cloud</a>
</p>

<p align="center" dir="ltr">
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/../README.md">简体中文</a> &ensp;
  <strong>English</strong> &ensp;
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/README_ja.md">日本語</a> &ensp;
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/README_ko.md">한국어</a> &ensp;
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/README_es.md">Español</a> &ensp;
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/README_pt-BR.md">Português&nbsp;(Brasil)</a> &ensp;
  <a href="https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/README_ar.md">العربية</a>
</p>

<p align="center">
  💬 Questions, a platform you want added, or curious how others use it? Join our <a href="https://discord.gg/FN6hpGrYKg">Discord community</a>.
</p>

---

## ❤️ Sponsors

> [Want to appear here?](mailto:neo@agent-reach.ai)

<details>
<summary>Click to expand</summary>

<table>
<tr>
<td width="180" align="center"><a href="https://get.brightdata.com/bdenai"><img src="https://raw.githubusercontent.com/Panniantong/Agent-Reach/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/docs/assets/sponsors/brightdata.png" alt="Bright Data" width="150"></a></td>
<td><a href="https://get.brightdata.com/bdenai">Bright Data</a> | The world's leading web data infrastructure. Scraper Studio builds a scraper from a plain-language description, no code needed; Web Unlocker gets past anti-bot defenses so you can collect data from hard sites like Amazon, Google, LinkedIn and TikTok. 350+ ready-made API integrations cover e-commerce, social, search, maps and more, ready to call out of the box. 150M+ real residential IPs worldwide keep collection stable. 5,000 free requests every month. <a href="https://get.brightdata.com/bdenai">Sign up free</a>.</td>
</tr>
<tr>
<td width="180" align="center"><a href="https://www.rapidproxy.io/?ref=pann"><img src="https://raw.githubusercontent.com/Panniantong/Agent-Reach/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/docs/assets/sponsors/rapidproxy.png" alt="Rapidproxy" width="150"></a></td>
<td><a href="https://www.rapidproxy.io/?ref=pann">RapidProxy</a> is a data-collection proxy service built for developers, with stable, reliable residential proxies. 90M+ residential IPs worldwide cover 200+ countries and regions, with smart rotation and precise geo-targeting, for web scraping, AI data collection and training, SEO monitoring, e-commerce analytics and more. Works with Playwright, Selenium, Puppeteer and other popular automation frameworks. Traffic never expires, prices start at $0.55/GB, and <a href="https://www.rapidproxy.io/?ref=pann">free trials are available</a>.</td>
</tr>
<tr>
<td width="180" align="center"><a href="https://www.browseract.ai/Agent"><img src="https://raw.githubusercontent.com/Panniantong/Agent-Reach/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/docs/assets/sponsors/browseract.png" alt="BrowserAct" width="150"></a></td>
<td><a href="https://www.browseract.ai/Agent">BrowserAct</a> extracts any data you need from complex websites such as Amazon, LinkedIn, X, and Google Maps. Simply describe your extraction request in natural language, and its Agent will explore and test page flows in a real browser, generate a reliable reusable data-collection Bot, and return structured results. There is no need to build a scraper or write code. Built-in stealth browsing, CAPTCHA handling, and high-quality residential proxies help make complex web data extraction more reliable. New users receive 1,000 credits upon registration. <a href="https://www.browseract.ai/Agent">Try it free now</a>.</td>
</tr>
<tr>
<td width="180" align="center"><a href="https://www.tencentcloud.com/act/pro/intl-openclaw?referral_code=G76Y819A&amp;lang=en&amp;pg="><img src="https://raw.githubusercontent.com/Panniantong/Agent-Reach/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/docs/assets/sponsors/tencent-cloud.svg" alt="OpenClaw on Tencent Cloud" width="150"></a></td>
<td>Deploy OpenClaw on Tencent Cloud Lighthouse in seconds, connect Agent Reach through chat, and add internet access to your OpenClaw setup.</td>
</tr>
</table>

</details>

---

## Why Agent Reach?

Most AI assistants already include web search, yet they still hit a wall on:

- **Community threads & login-gated pages**: full Reddit discussions and comments, X posts and profiles, job descriptions, and other pages behind a login wall.
- **What's inside video & audio**: YouTube and Bilibili transcripts, plus speech-to-text for YouTube videos and podcasts.
- **Clean structured context**: GitHub repos, issues and PR discussions, forum threads with replies, and live market quotes — already cleaned up.
- **Chinese platforms (cross-language bonus)**: XiaoHongShu (RedNote), Bilibili, V2EX, and Xueqiu, where general web search barely scratches the surface.

Once connected, you don't need to remember any commands — just ask your AI in plain English:

- "Search Reddit for honest reviews of Notion vs. Obsidian, including the top comments, and summarize the pros and cons."
- "Pull the transcript from this YouTube video and give me the key takeaways."
- "Check XiaoHongShu (RedNote) and Bilibili to see how Chinese users are reviewing this product right now."

---

## Two Ways to Use It

| | Open Source (this repo) | Official Hosted [Agent Reach Cloud](https://agent-reach.ai/?utm_source=github&utm_medium=readme&utm_content=two_ways) |
|---|---|---|
| **Best for** | Local agents; you don't mind signing in with your own accounts | Zero local setup, no secondary accounts, or web/mobile/cloud agents |
| **Where it runs** | On your own computer | Hosted and operated by the Agent Reach team |
| **Platforms** | 14 channels (see table below) | Covers mainstream platforms plus TikTok, Douyin, WeChat Official Accounts & Channels, and 60+ sources ([full list](https://agent-reach.ai/guide?utm_source=github&utm_medium=readme&utm_content=two_ways#tools)) |
| **Accounts & privacy** | Read-only; logins stay on your machine, never uploaded, password managers never touched | **Never touches any of your platform accounts** |
| **Pricing** | Free forever (MIT open source) | Pay-as-you-go, no subscription; credits never expire, charged only on successful calls — empty results, errors, and 24-hour cache hits are free ([billing & pricing](https://agent-reach.ai/guide?utm_source=github&utm_medium=readme&utm_content=two_ways#billing)) |

### 1. Free Open Source (recommended for local agents)

Send this message to your agent (works for both first-time install and upgrades):

```
Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md
```

See [Free Local Install](#free-local-install) below for what to expect.

### 2. Official Hosted Cloud (zero setup / works on web & mobile)

For agents that support remote MCP, send this message — it configures the connection, opens the authorization page for you to approve, and runs a free connection check only (no paid queries):

```
Set up Agent Reach Cloud using https://agent-reach.ai/llms.txt?utm_source=github. Open the authorization page for me to approve, then verify the connection with a free account check only.
```

> Using **ChatGPT** or **Claude** on web/mobile where the AI can't edit settings automatically? Add the remote MCP URL `https://agent-reach.ai/mcp/` manually in your app's Connectors / Apps settings and approve via OAuth — see the [Web Agents OAuth guide](https://agent-reach.ai/guide?utm_source=github&utm_medium=readme&utm_content=two_ways#web) (HTTP API keys are also supported).

<details>
<summary>Which personal agents are supported? (Click for the full verified list)</summary>

- **Local / open-source personal & coding agents (work with both open source and Cloud)**: **Claude Code**, **Codex**, **Cursor**, **OpenClaw**, **WorkBuddy**, and any agent that supports MCP or running local commands.
- **Cloud & desktop personal agents (connect to Agent Reach Cloud via remote MCP / custom connectors)**: **Grok Bot**, **Meta Muse** (and Muse Code), **Claude** (Claude Cowork / Desktop / Web), **ChatGPT**, **Manus**, **Perplexity Computer**, and more.

</details>

---

## Open-Source Supported Platforms

This table reflects the current open-source release.

| Channel | Level | What it does | Needs |
|---|---|---|---|
| github | default | search repos, read a repo/README, read issues and PRs with comments | nothing |
| youtube | default | video info, search, subtitles, speech-to-text | nothing; speech-to-text needs a Groq or OpenAI key |
| web | default | web search, page reading (fallback) | nothing |
| v2ex | default | V2EX (Chinese tech forum) — hot topics, nodes, topics with replies, users | nothing |
| bilibili | default | Bilibili (Chinese video platform) — search, video info, trending, subtitles | nothing; subtitles need a login (QR scan) |
| reddit | optional | search posts, read text/comments, browse a subreddit | login |
| linkedin | optional | search jobs, read job details | public jobs need nothing; in-site search needs a login |
| xiaohongshu | optional | XiaoHongShu (RedNote) — search notes, read text, view comments | login |
| xueqiu | optional | Xueqiu (Chinese stock community) — real-time quotes, stock search, hot posts, hot stocks | quotes need nothing; hot posts and stocks need a login |
| boss | optional | BOSS Zhipin (Chinese job board) — job and JD search | login |
| xiaoyuzhou | optional | Xiaoyuzhou (Chinese podcast app) — podcast transcription | Groq key |
| twitter | experimental | search tweets, profiles, user tweets, threads | login |
| facebook | experimental | search, profiles | login |
| instagram | experimental | user search, profiles, user posts | login |

- **default**: works right after install; you can remove one, and updates won't add it back.
- **optional**: say "add XX" to turn it on; whatever it needs is installed for you.
- **experimental**: works, but the platform fights automation harder and it can break at any time.

> Need TikTok, Douyin, WeChat Official Accounts/Channels, or zero local setup? [Agent Reach Cloud](https://agent-reach.ai/?utm_source=github&utm_medium=readme&utm_content=platforms) adds 60+ hosted data sources → [see the full platform list](https://agent-reach.ai/guide?utm_source=github&utm_medium=readme&utm_content=platforms#tools).

---

## Free Local Install

Send this to your agent:

```
Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md
```

Whether you're installing or upgrading, this one message is all you need.

The agent does the rest. Along the way you may be asked to:

- **Let it run commands**: if the agent says it can't run commands, turn on command execution in its settings.
- **Allow installing uv**: uv is a small tool that installs command-line programs; no admin password needed. The agent installs it first if it's missing and tells you.
- **Pick optional channels**: afterwards the agent tells you what works now (web, YouTube, GitHub, V2EX, Bilibili) and what else you can add. Pick now, or later just say "add XiaoHongShu (RedNote)" and your agent sets it up for you.

About logins: some platforms reuse the logins already on your computer. Want a specific account instead, such as a secondary one? Just tell your agent. The agent never logs in for you and never asks for your password.

> ⚠️ The PyPI package named `agent-reach` is NOT this project. Don't install it from PyPI; use the GitHub URL in install.md.

---

## After Install: Managing It

Everything Agent Reach installs (each channel's tools, logins and settings) lives in one folder on your computer (`~/.agent-reach/`) instead of being scattered around. That makes upgrading, managing and removing it easy: one sentence does it.

Just tell your agent in plain words:

| You say | What it does |
|---|---|
| "How is Agent Reach doing?" | tells you which channels work right now, and which worked before but broke since |
| "Add XiaoHongShu (RedNote)" / "Remove XiaoHongShu (RedNote)" | turns it on and installs what it needs / turns it off and clears its login and private tools |
| "My XiaoHongShu (RedNote) login expired" / "Switch accounts" / "Log out" | opens a login window where you sign in yourself / clears that site's login |
| "Upgrade Agent Reach" | updates the program and every channel's tools in one go, and tells you anything left to do |
| "Uninstall Agent Reach" | lists what would be removed first, and removes it once you confirm |
| "Let my other AI use it too" | gives that AI its own copy of the instructions |

When something goes wrong, your agent tells you which platform, why, and what to do next. Common problems: [troubleshooting.md](https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/troubleshooting.md).

<details>
<summary>Manual CLI commands (optional, for developers)</summary>

```bash
agent-reach channels                          # which channels exist and what each can do
agent-reach youtube search "LLM agents"       # agent-reach <channel> <action> [args]
agent-reach read https://www.v2ex.com/t/123   # picks the channel from the link
```

</details>

---

## Security

- **Read-only**: it searches and reads; it never posts, comments, likes or sends messages.
- **Logins stay on your machine — never uploaded, password managers never touched.** Login channels run in Agent Reach's own background browser (no pop-up windows, accessible only on this computer). The first time a site is used, that single site's login is copied over from Chrome while leaving your browser unchanged; when fresh sign-in is needed, a dedicated window opens for you to sign in yourself. The agent never logs in for you or asks for your password. Details: [session setup](https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/../agent_reach/skill/references/sessions.md).
- **Use a secondary account.** The reused login is usually your main account, and platforms may restrict accounts used for automation. To switch, just tell your agent.
- **Prefer not to use your own accounts at all?** Use [Agent Reach Cloud](https://agent-reach.ai/?utm_source=github&utm_medium=readme&utm_content=security) — operated by the Agent Reach team, it never touches any of your platform accounts.
- **Never paste keys into a chat**: run `agent-reach configure groq-key` in your own terminal to enter one.

### 🗑️ Uninstall

Tell your agent "Uninstall Agent Reach". It lists what would be removed first and removes it once you confirm. Only what Agent Reach installed is removed; your other files and browsers stay. At the end it tells you how to remove the program itself.

---

## ⭐ Why star it

I use this project every day myself, so I'll keep maintaining it.

- When people ask for a new platform, I'll keep adding them
- I try to keep every channel **working, easy to use and free**
- When a platform changes, I'll update the channel quickly

Star it so you can find it next time you need it. ⭐

---

## Credits

[OpenCLI](https://github.com/jackwener/opencli) · [bili-cli](https://github.com/public-clis/bilibili-cli) · [boss-agent-cli](https://github.com/can4hou6joeng4/boss-agent-cli) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) · [Jina Reader](https://github.com/jina-ai/reader) · [Exa](https://exa.ai)

## Contact & Collaboration

- **Questions / Community**: Hit a bug or want a new channel? Open a [GitHub Issue](https://github.com/Panniantong/Agent-Reach/issues). For everyday chat, come hang out in our [Discord community](https://discord.gg/FN6hpGrYKg).
- **Business / Say Hi**: Reach out on X at [**@iamneopan**](https://x.com/iamneopan), email **neo@agent-reach.ai**, or add me on WeChat (just drop a quick note on what you're working on — if WeChat rate-limits friend requests, email or DM me on X with your WeChat ID and I'll add you):

<p align="center">
  <img src="https://raw.githubusercontent.com/Panniantong/Agent-Reach/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/docs/wechat-group-qr.jpg" width="280" alt="WeChat QR">
  &nbsp;&nbsp;
  <a href="https://discord.gg/FN6hpGrYKg"><img src="https://img.shields.io/badge/Discord-Join%20us-5865F2?style=for-the-badge&amp;logo=discord&amp;logoColor=white" alt="Join the Agent Reach Discord community"></a>
  &nbsp;&nbsp;
  <a href="https://x.com/iamneopan"><img src="https://img.shields.io/badge/X-@iamneopan-000000?style=for-the-badge&amp;logo=x&amp;logoColor=white" alt="X @iamneopan"></a>
</p>

## Official Website & Package Disambiguation

- **Only official website & hosted MCP**: [**`https://agent-reach.ai`**](https://agent-reach.ai) is the only official website and remote MCP domain for Agent Reach. Any lookalike domains (such as `agentreach.cfd`, `agentreach.net`, etc.) are unrelated third-party sites — do not enter API keys or make payments on unofficial sites.
- **PyPI same-name package**: The PyPI package `agent-reach` is a separately maintained, unrelated project — do not install from PyPI via `pip`. To install this project locally, use the official GitHub Release (`uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip`, or see [docs/install.md](https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/install.md)); to connect with zero local setup, use [**`https://agent-reach.ai`**](https://agent-reach.ai).

## No token or crypto affiliation

Agent Reach has no official token, coin, investment product, fee-claim program, wallet connection, or Solana/Pump.fun project. Any crypto project using the Agent Reach name, GitHub URL, or author identity is not affiliated with this repository. Do not connect a wallet or claim fees based on messages, posts, or links that say otherwise.

## License

[MIT](https://github.com/Panniantong/Agent-Reach/blob/6b0b283ef90c6078ba1e49d84bfd8b1b24b05722/../LICENSE)

## Friends

[Agent Skills Hub](https://agentskillshub.top/) — Find Claude skills & MCP servers without guessing what's safe. Every one of 133,000+ entries is security-graded, quality-scored, and refreshed every 8 hours.

[AtomGit mirror](https://atomgit.com/qq_51337814/Agent-Reach) — Synchronized AtomGit mirror for Agent Reach.

## Star History

<a href="https://www.star-history.com/?type=date&repos=Panniantong%2FAgent-Reach"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Panniantong/Agent-Reach&type=date&theme=dark&legend=top-left&sealed_token=K3_u-LJQTVURYu-38Tqa_VWJOSqMf_HbAw-QKSdGwEq6seqznugdIpXdSeztEdOutT40IBXwVxTmg8wS_OSygb5UWf1x8e-Fai6aygrjq6QH8vU09EcqQCN7atp-76HmxX-j9fnZ9NiSrLDNzK98TnXBFJ_Wb_y80I0nWr3O8DdGnLXFhAJgoNK3Jz8D" /><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Panniantong/Agent-Reach&type=date&legend=top-left&sealed_token=P2746KOq7grpS8Q-nrqEzci1-Z0-dOw-M3KEqju-l3TyF24NMyRDR7TnxdReJWlXyomoT4mjjqC28-2-c2G6CnzmS1hgYdEDiGPmLkmEqKP5tgjORXshdrUFxoSxTqmIKEMFFmGZUX1v3ec-q_XMyftTVWzluiQH7CvKoZ1uDKU3PJN05mO22u7qlLeG" /><img alt="Star History Chart" src="https://api.star-history.com/chart?repos=Panniantong/Agent-Reach&type=date&legend=top-left&sealed_token=P2746KOq7grpS8Q-nrqEzci1-Z0-dOw-M3KEqju-l3TyF24NMyRDR7TnxdReJWlXyomoT4mjjqC28-2-c2G6CnzmS1hgYdEDiGPmLkmEqKP5tgjORXshdrUFxoSxTqmIKEMFFmGZUX1v3ec-q_XMyftTVWzluiQH7CvKoZ1uDKU3PJN05mO22u7qlLeG" /></picture></a>

<!-- GOOD_FAITH_NOTICE:START -->
---

## Credits, License & Good-Faith Notice

This repository (**Agent-Reach-Antigravity**) is a **free, non-commercial community Antigravity adaptation** of **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`v1.6.3`, commit `6b0b283ef90c`) by **Neo Reid (@iamneopan / Agent Eyes)**.

- **All original credit, code, media & authorship belong strictly to the upstream creator(s):** All images, SVGs, GIFs, screenshots, and video links shown above are loaded directly from the original repository so stars, views, and credit flow straight back to them.
- **License preserved:** MIT — see [`LICENSE`](./LICENSE) (where shipped upstream), [`CREDITS.md`](./CREDITS.md), and [`NOTICE`](./NOTICE).
- **Not meant to harm anyone:** This repo exists purely to help people discover and use the original open-source work inside **Google Antigravity** — never to impersonate, mislead, or take credit away from the original creators. Not officially endorsed by or affiliated with the upstream creator(s), Anthropic, or Google.
- **Issues, attribution updates, or removal requests:** Please reach out at **[29.sandesh.work@gmail.com](mailto:29.sandesh.work@gmail.com)** and any concern will be fixed or removed promptly.
<!-- GOOD_FAITH_NOTICE:END -->
