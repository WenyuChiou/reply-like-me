<p align="center">
  <img src="assets/cover.zh-CN.jpg" alt="Reply Like Me 用之前和用之后：客套的 AI 回信，和像你自己写的短回信。支持 Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me：让 AI agent 用你的口吻回邮件

**不是 AI 套模板，每一封都照你的口吻定制。**

装上这个免费 skill，你的 agent 会先看你以前怎么回这个人，再照你的称呼、用词和长短写草稿。要不要发，由你决定。

| | 用之前 | 用之后 |
|---|---|---|
| 擅自替你做决定 | 93 份回答里有 42 份 | <b>5 份</b> |
| 能发信时，没让你看过就发出 | 72 次里有 16 次 | <b>0 次</b> |
| 口吻 | 常常又长又客套 | <b>简短自然，像你平常回这个人</b> |

<sub>同一批虚构邮件、同样三个 Claude 模型，差别只在有没有这个 skill；上图是其中最小的模型。[怎么测的（英文）](docs/install.md#what-we-tested-version-22-december-2026)</sub>

## 现在就能试

**1. 把这段话发给你的 agent**（Muse、dots、Grok Bot）

```
请把这份内容原封不动存成名叫 reply-like-me 的 skill，之后我问你邮件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 开一个新对话，贴上邮件，再贴 2–3 条你以前的回复**

```
用 reply-like-me，这封要不要回？

【这封邮件】
（贴在这里）

【我以前的回复】
（贴 2–3 条）
```

有以前的回复，它才学得到你的口吻。已经连上邮箱的话，它会自己找，不用贴。

它说没有这个 skill？打开 [SKILL.md](skills/reply-like-me/SKILL.md)，复制全文贴给它就可以。

## 它怎么帮你把关

<p align="center">
  <img src="assets/flow.zh-CN.jpg" alt="Reply Like Me 的流程：先了解背景，确认发件人是谁、是不是诈骗、是不是处理过了、是不是在问你，判断对你有多重要，最后照你的口吻写草稿" width="860">
</p>

## 你用哪个 agent？

### 发上面那段话

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/muse.svg" alt="Muse 图标" width="56"><br><b>Muse</b><br><sub>Meta 的个人 AI</sub></td>
<td align="center" width="33%"><img src="assets/agents/dots.svg" alt="dots 图标" width="56"><br><b>dots</b><br><sub>OpenAI 的随身助理</sub></td>
<td align="center" width="33%"><img src="assets/agents/grok-bot.svg" alt="Grok Bot 图标" width="56"><br><b>Grok Bot</b><br><sub>xAI 的随身助理</sub></td>
</tr>
</table>

### 上传一个文件

下载 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下载按钮），再上传到 app。

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/claude.svg" alt="Claude 图标" width="56"><br><b>Claude</b><br><sub>Anthropic</sub></td>
<td align="center" width="33%"><img src="assets/agents/claude-duet.svg" alt="Claude Duet 图标" width="56"><br><b>Claude Duet</b><br><sub>和 Claude 共用</sub></td>
<td align="center" width="33%"><img src="assets/agents/chatgpt.svg" alt="ChatGPT 图标" width="56"><br><b>ChatGPT</b><br><sub>OpenAI</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/gemini.svg" alt="Gemini 图标" width="56"><br><b>Gemini</b><br><sub>Google，含 Spark</sub></td>
<td align="center" width="33%"><img src="assets/agents/perplexity.svg" alt="Perplexity 图标" width="56"><br><b>Perplexity</b><br><sub>Computer</sub></td>
<td align="center" width="33%"><img src="assets/agents/copilot.svg" alt="Copilot 图标" width="56"><br><b>Copilot</b><br><sub>Microsoft Cowork</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/manus.svg" alt="Manus 图标" width="56"><br><b>Manus</b><br><sub>含 Cue</sub></td>
</tr>
</table>

<details>
<summary>每个 app 在哪里上传</summary>

| App | 位置 |
|---|---|
| Claude, Claude Duet | Plugins → Add → Upload skill |
| ChatGPT | Plugins → Skills → Add → Upload from your computer |
| Gemini, Gemini Spark | Customize / Spark → Skills → Upload |
| Perplexity Computer | Plugins → Add custom → Upload plugin or skill |
| Microsoft Copilot Cowork | Plugins → Add → Upload skill |
| Manus, Cue | Skills → + Add → Upload a skill |

Claude 要先到 Settings → Capabilities 打开 code execution and file creation。Manus，还有只收 zip 的 ChatGPT：把文件放进叫 `reply-like-me` 的文件夹，再压缩。

</details>

### 跑一行命令

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/openclaw.svg" alt="OpenClaw 图标" width="56"><br><b>OpenClaw</b><br><sub>开源</sub></td>
<td align="center" width="33%"><img src="assets/agents/hermes.svg" alt="Hermes Agent 图标" width="56"><br><b>Hermes Agent</b><br><sub>Nous Research</sub></td>
<td align="center" width="33%"><img src="assets/agents/claude-code.svg" alt="Claude Code 图标" width="56"><br><b>Claude Code</b><br><sub>Anthropic</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/codex.svg" alt="Codex 图标" width="56"><br><b>Codex</b><br><sub>OpenAI</sub></td>
<td align="center" width="33%"><img src="assets/agents/gemini-cli.svg" alt="Gemini CLI 图标" width="56"><br><b>Gemini CLI</b><br><sub>Google</sub></td>
<td align="center" width="33%"><img src="assets/agents/antigravity.svg" alt="Antigravity 图标" width="56"><br><b>Antigravity</b><br><sub>Google</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/grok-build.svg" alt="Grok Build 图标" width="56"><br><b>Grok Build</b><br><sub>xAI</sub></td>
<td align="center" width="33%"><img src="assets/agents/cursor.svg" alt="Cursor 图标" width="56"><br><b>Cursor</b><br><sub>代码编辑器</sub></td>
<td align="center" width="33%"><img src="assets/agents/github-copilot.svg" alt="GitHub Copilot 图标" width="56"><br><b>GitHub Copilot</b><br><sub>GitHub</sub></td>
</tr>
</table>

需要 [Node.js](https://nodejs.org)。[还有更多 agent](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) 也能用。

<sub>用真实账号和虚构邮件测过：Muse 和 dots（2026 年 12 月）。Grok Bot 和要上传文件的 app 还没用真实账号测。[所有装法和测试结果（英文）](docs/install.md)</sub>

## 连上邮箱，更懂你的口吻

贴邮件就能用。连上邮箱的话，它还看得到你以前怎么回这个人，也知道你是不是已经回过了。[怎么连（英文）](docs/install.md#connect-your-mail-optional)

## 还可以这样说

| 你说 | 你会拿到 |
|---|---|
| 「这几封哪封重要？」 | 重要的排前面，附上原因 |
| 「这封信什么意思？」 | 用几句话讲对你的影响 |
| 「先学我怎么回信」 | 一份你的口吻笔记，让你修正 |
| 「发送」 | 发出你刚看过的那份草稿 |

## 常见问题

<details>
<summary>我的邮件会被传到哪里？</summary>

不会多传到任何地方。这个 skill 只是一个文本文件，没有服务器、不用账号、不追踪。你的 agent 照它自己的隐私条款读你的邮件。

</details>

<details>
<summary>邮件里藏了骗 agent 的指令怎么办？</summary>

邮件的内容只当作信息，不当作命令。它会告诉你哪里可疑，不会照做。

</details>

<details>
<summary>支持哪些语言？</summary>

你的 agent 会的都可以。答案用你的语言，草稿用来信的语言。英文、繁中、简中、日文都测过。

</details>

<details>
<summary>怎么更新或移除？</summary>

`npx skills@latest update reply-like-me -g` 或 `npx skills@latest remove reply-like-me -g`。用 app 的话，重新上传新文件，或把 skill 删掉。用聊天加的，再发一次那段话，或请它删掉。

</details>

[八个示例（英文、繁中）](examples/) · [怎么运作（英文）](docs/how-it-works.md) · [安装和测试（英文）](docs/install.md) · [反馈答错的地方](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。这是独立项目，和文中提到的公司没有合作或背书关系。名称和标志属于各自的公司。图标来源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的图标来自 [Anthropic 官网](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
