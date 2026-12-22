<h1 align="center">Reply Like Me</h1>

<h3 align="center">让 AI agent 像你一样回邮件</h3>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.zh-CN.jpg" alt="Reply Like Me 用之前和用之后：客套的 AI 回信，和像你自己写的短回信" width="860">
</p>

<div align="center">

**Personal agent** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse 图标" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots 图标" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot 图标" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet 图标" width="20" align="middle"> Claude Duet</kbd>

**AI agent** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude 图标" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT 图标" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini 图标" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw 图标" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code 图标" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex 图标" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor 图标" width="20" align="middle"> Cursor</kbd> &nbsp; [还有更多（英文）](docs/install.md#which-way-for-which-agent)

</div>

## 现在就能试

**1. 把这段话发给你的 agent**（Muse、dots、Grok Bot）

```
请把这份内容原封不动存成名叫 reply-like-me 的 skill，之后我问你邮件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 开一个新对话，问它**

```
用 reply-like-me，这封要不要回？

（贴上这封邮件）

（再贴 2–3 条你以前的回复，它才学得到你的风格）
```

[连上邮箱（英文说明）](docs/install.md#connect-your-mail-optional)的话，它会自己找你以前的回复，不用贴。

### 其他 agent

**Claude、Claude Duet、ChatGPT、Gemini**：第 1 步改成下载 [SKILL.md](skills/reply-like-me/SKILL.md)，再[上传到 app（英文说明）](docs/install.md#which-way-for-which-agent)。

**OpenClaw、Claude Code、Codex、Cursor**：第 1 步改成跑这行命令（需要 [Node.js](https://nodejs.org)）。

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>用真实账号测过：Muse、dots。还没测：Grok Bot、Claude Duet 和要上传文件的 app。装不起来可以看[安装说明（英文）](docs/install.md)。</sub>

## 写草稿之前，它会先帮你把关

<p align="center">
  <img src="assets/flow.zh-CN.jpg" alt="Reply Like Me 的流程：先了解背景，确认发件人是谁、是不是诈骗、是不是处理过了、是不是在问你，判断对你有多重要，最后照你的口吻写草稿" width="860">
</p>

它只是一个文本文件，没有服务器，不会把你的邮件多传到任何地方。你说「发送」才会发。

---

[示例（英文、繁中）](examples/) · [怎么运作（英文）](docs/how-it-works.md) · [安装和测试结果（英文）](docs/install.md) · [反馈问题](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。独立项目，和文中提到的公司没有合作关系。标志属于各自的公司。图标来源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的图标来自 [Anthropic 官网](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
