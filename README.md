<h1 align="center">Reply Like Me</h1>

<h3 align="center">Make your AI agent reply to email like you</h3>

<p align="center">
  <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.jpg" alt="Before and after Reply Like Me: a stiff AI email reply, then a short one that sounds like you" width="860">
</p>

<div align="center">

**Personal agents** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse logo" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots logo" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot logo" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet logo" width="20" align="middle"> Claude Duet</kbd>

**AI agents** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude logo" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT logo" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini logo" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw logo" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code logo" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex logo" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor logo" width="20" align="middle"> Cursor</kbd> &nbsp; [and more](docs/install.md#which-way-for-which-agent)

</div>

## Try it now

**1. Send this to your agent** (Muse, dots, Grok Bot)

```
Save this as a skill named reply-like-me, exactly as written, and use it whenever I ask about an email:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. Open a new chat and ask**

```
Use reply-like-me: should I reply to this?

(paste the email)

(paste 2 or 3 of your old replies, so it can match your style)
```

With your [mail connected](docs/install.md#connect-your-mail-optional), it finds your old replies by itself.

### Other agents

**Claude, Claude Duet, ChatGPT, Gemini:** for step 1, download [SKILL.md](skills/reply-like-me/SKILL.md) and [upload it to the app](docs/install.md#which-way-for-which-agent).

**OpenClaw, Claude Code, Codex, Cursor:** for step 1, run this (needs [Node.js](https://nodejs.org)).

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>Tried in live accounts: Muse and dots. Not yet: Grok Bot, Claude Duet and the upload apps. Trouble installing? See the [install guide](docs/install.md).</sub>

## What it checks before it writes

<p align="center">
  <img src="assets/flow.jpg" alt="What Reply Like Me does: it gets the background, finds out who sent the email, checks for a scam, sees if it is already handled and if it is asking you, works out how much it matters, then drafts a reply in your voice" width="860">
</p>

The skill is one text file with no server, so your email goes nowhere new. Nothing is sent until you say so.

---

[Examples](examples/examples.en.md) · [How it works](docs/how-it-works.md) · [Install and test results](docs/install.md) · [Report a problem](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE). Independent project, not affiliated with the companies named here. Logos belong to their owners. Icons: [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT); Claude Duet icon from [Anthropic](https://claude.com/resources/articles/claude-duet-waitlist-lifted).</sub>
