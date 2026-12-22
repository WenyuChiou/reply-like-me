<h1 align="center">Reply Like Me</h1>

<h3 align="center">Make your AI agent reply to email like you</h3>

<p align="center">
  <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.jpg" alt="Before and after Reply Like Me: a stiff AI email reply, then a short one that sounds like you" width="860">
</p>

## Try it now

It only writes drafts. Nothing is sent until you say “send it”, and we never see your email.

### 1. Add it to your agent

<kbd><img src="assets/agents/muse.svg" alt="Muse logo" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots logo" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot logo" width="20" align="middle"> Grok Bot</kbd>

Send it this message:

```
Save this as a skill named reply-like-me, exactly as written:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
From now on, use it every time you read or answer my email,
even if I don’t name it. Please remember that too.
```

<kbd><img src="assets/agents/claude.svg" alt="Claude logo" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet logo" width="20" align="middle"> Claude Duet</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT logo" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini logo" width="20" align="middle"> Gemini</kbd>

Download [SKILL.md](skills/reply-like-me/SKILL.md) (button at the top right), then upload it. In Claude: Plugins → Add → Upload skill. [Other apps](docs/install.md#upload-it-to-an-app)

<kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw logo" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code logo" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex logo" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor logo" width="20" align="middle"> Cursor</kbd>

<details>
<summary>Install with one command</summary>

Needs [Node.js](https://nodejs.org):

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

<sub>Tried in live Muse and dots accounts. The rest follow each maker’s instructions and aren’t all tested yet. [Other agents](docs/install.md#which-way-for-which-agent) · [Use it for every email](docs/install.md#use-it-for-every-email)</sub>

### 2. Open a new chat and paste an email

```
Use reply-like-me: should I reply to this? If so, write it for me.

(paste the email)

My old replies:
(paste 2 or 3)
```

Say “remember how I write” and you won’t need to paste them next time (your agent needs a memory).

### 3. Or connect your mail and just ask

```
Use reply-like-me: which emails do I need to answer?
```

It sorts what needs a reply, what doesn’t and what looks like a scam. It also points out things you promised and haven’t sent. [How to connect](docs/install.md#connect-your-mail-optional)

---

[What it checks first](docs/how-it-works.md) · [Examples](examples/examples.en.md) · [Install guide](docs/install.md) · [Test results](docs/test-results.md) · [Report a problem](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE). Independent project, not affiliated with the companies named here. Logos belong to their owners. Icons: [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT); Claude Duet icon from [Anthropic](https://claude.com/resources/articles/claude-duet-waitlist-lifted).</sub>
