<h1 align="center">Reply Like Me</h1>

<h3 align="center">让 AI agent 像你一样回邮件</h3>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.zh-CN.jpg" alt="Reply Like Me 用之前和用之后：客套的 AI 回信，和像你自己写的短回信" width="860">
</p>

## 现在就能试

它只写草稿，你说「发送」才会发。我们也看不到你的邮件。

### 1. 加到你的 agent

<kbd><img src="assets/agents/muse.svg" alt="Muse 图标" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots 图标" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot 图标" width="20" align="middle"> Grok Bot</kbd>

把这段话发给它：

```
请把这份内容原封不动存成名叫 reply-like-me
的 skill：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
以后只要读我的邮件或帮我回邮件，都先用它，
不用等我说名字。这点也请你记住。
```

<kbd><img src="assets/agents/claude.svg" alt="Claude 图标" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet 图标" width="20" align="middle"> Claude Duet</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT 图标" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini 图标" width="20" align="middle"> Gemini</kbd>

下载 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下载按钮），再上传。Claude 在 Plugins → Add → Upload skill，[其他 app 在这里（英文）](docs/install.md#upload-it-to-an-app)。

<kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw 图标" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code 图标" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex 图标" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor 图标" width="20" align="middle"> Cursor</kbd>

<details>
<summary>用一行命令装</summary>

需要 [Node.js](https://nodejs.org)：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

<sub>Muse 和 dots 用真实账号测过，其他照各家的官方说明写，还没全部测过。[其他 agent（英文）](docs/install.md#which-way-for-which-agent) · [让它每次读邮件都用（英文）](docs/install.md#use-it-for-every-email)</sub>

### 2. 开一个新对话，贴上邮件

```
用 reply-like-me，这封要不要回？要的话帮我写。

（贴上这封邮件）

我以前的回复：
（贴 2–3 条）
```

跟它说「记住我的写法」，下次就不用再贴旧回复（agent 要有记忆功能）。

### 3. 连上邮箱，问一句就好

```
用 reply-like-me，我邮箱里哪些邮件要回？
```

要回的、不用回的、很像诈骗的，它会帮你分好，也会提醒你答应过、还没发的东西。[怎么连（英文）](docs/install.md#connect-your-mail-optional)

---

[它会先看什么（英文）](docs/how-it-works.md) · [示例（英文、繁中）](examples/) · [安装说明（英文）](docs/install.md) · [测试结果（英文）](docs/test-results.md) · [反馈问题](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。独立项目，和文中提到的公司没有合作关系。标志属于各自的公司。图标来源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的图标来自 [Anthropic 官网](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
