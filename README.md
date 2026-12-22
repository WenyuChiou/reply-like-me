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

<img src="assets/agents/chip-muse.svg" alt="Muse" height="28"> <img src="assets/agents/chip-dots.svg" alt="dots" height="28"> <img src="assets/agents/chip-grok-bot.svg" alt="Grok Bot" height="28">

Send it this message:

```
Save this as a skill named reply-like-me, exactly as written:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
From now on, use it every time you read or answer my email,
even if I don’t name it. Please remember that too.
```

<img src="assets/agents/chip-claude.svg" alt="Claude" height="28"> <img src="assets/agents/chip-claude-duet.svg" alt="Claude Duet" height="28"> <img src="assets/agents/chip-chatgpt.svg" alt="ChatGPT" height="28"> <img src="assets/agents/chip-gemini.svg" alt="Gemini" height="28">

Download [SKILL.md](skills/reply-like-me/SKILL.md) (button at the top right), then upload it. In Claude: Plugins → Add → Upload skill. [Other apps](docs/install.md#upload-it-to-an-app)

<img src="assets/agents/chip-openclaw.svg" alt="OpenClaw" height="28"> <img src="assets/agents/chip-claude-code.svg" alt="Claude Code" height="28"> <img src="assets/agents/chip-codex.svg" alt="Codex" height="28"> <img src="assets/agents/chip-cursor.svg" alt="Cursor" height="28">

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
