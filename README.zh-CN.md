<h1 align="center"><img src="assets/cover.zh-CN.jpg" alt="Reply Like Me: 让 AI agent 像你一样回邮件" width="860"></h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

## 怎么运作

<p align="center">
  <img src="assets/steps.zh-CN.jpg" alt="收到一封信后，先检查是谁发的、是不是诈骗、是不是回过了、是不是在问你、对你有多重要。不用回的会告诉你原因，要回的按你的口吻写两种回法，你说「发送」才会发" width="860">
</p>

[看完整流程图](assets/flow.zh-CN.jpg)

## 现在就能试

它只写草稿，你说「发送」才会发。我们也看不到你的邮件。

### 1. 加到你的 agent

<img src="assets/agents/chip-muse.svg" alt="Muse" height="28"> <img src="assets/agents/chip-dots.svg" alt="dots" height="28"> <img src="assets/agents/chip-grok-bot.svg" alt="Grok Bot" height="28">

把这段话发给它：

```
请把这份内容原封不动存成名叫
reply-like-me 的 skill：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
以后只要读我的邮件或帮我回邮件，都先用它，
不用等我说名字。这点也请你记住。
```

<img src="assets/agents/chip-claude.svg" alt="Claude" height="28"> <img src="assets/agents/chip-claude-duet.svg" alt="Claude Duet" height="28"> <img src="assets/agents/chip-chatgpt.svg" alt="ChatGPT" height="28"> <img src="assets/agents/chip-gemini.svg" alt="Gemini" height="28">

下载 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下载按钮），再上传。Claude 先到 Settings → Capabilities 打开 code execution，再到 Plugins → Add → Upload skill。[其他 app 在这里（英文）](docs/install.md#upload-it-to-an-app)。

<img src="assets/agents/chip-openclaw.svg" alt="OpenClaw" height="28"> <img src="assets/agents/chip-claude-code.svg" alt="Claude Code" height="28"> <img src="assets/agents/chip-codex.svg" alt="Codex" height="28"> <img src="assets/agents/chip-cursor.svg" alt="Cursor" height="28">

<details>
<summary>用一行命令装</summary>

需要 [Node.js](https://nodejs.org)。打开终端贴上这行，再从列表选你的 agent：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

支持 Muse、dots、Grok Bot、Claude、Claude Duet、ChatGPT、Gemini、OpenClaw、Claude Code、Codex 和 Cursor。[还有其他 agent（英文）](docs/install.md#which-way-for-which-agent)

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

## 更多说明

- [怎么运作（英文）](docs/how-it-works.md)
- [示例（英文、繁中）](examples/)
- [安装说明（英文）](docs/install.md)
- [测试结果（英文）](docs/test-results.md)

## 许可证

[MIT](LICENSE)
