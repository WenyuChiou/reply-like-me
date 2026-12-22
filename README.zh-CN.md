<p align="center">
  <img src="assets/cover.zh-CN.jpg" alt="Reply Like Me：给 Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini 等 AI agent 用的回信 skill" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me：给 AI agent 用的回信 skill

**问你的 AI agent 一句「这封要不要回？」，它像朋友一样跟你讲重点，再附一份像你写的草稿。**

- **像朋友讲话，不像填表：** 这封信对你意味着什么、什么时候前、值不值得回。
- **像你写的短草稿：** 照你平时回这个人的方式写。
- **该你决定的留给你：** 钱、日期、答不答应，它不替你决定。
- **不会自己发信。** 免费、开源，就是一个文本文件。

[加到你的 agent](#1-加到你的-agent) · [连邮箱](#2-连邮箱可选) · [开始问](#3-开始问) · [常见问题](#常见问题)

## 1. 加到你的 agent

平时用的是 Claude、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot 或 Manus？直接看[可以上传文件的 app](#可以上传文件的-app)。

### 用聊天的 agent

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | 这是什么 |
|:-:|---|---|
| <img src="assets/agents/muse.svg" alt="Muse 图标" width="44"> | **Muse**（Meta Muse） | Meta 的个人 AI 助理，有自己的 app。[怎么开始](https://www.meta.com/help/superintelligence/1331373868832401/) |
| <img src="assets/agents/dots.svg" alt="OpenAI 图标" width="44"> | **dots**（OpenAI dots） | OpenAI 在 ChatGPT 里的随时待命助理，要先创建一个，和一般 ChatGPT 对话不同。[怎么开始](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) |
| <img src="assets/agents/grok-bot.svg" alt="Grok Bot 图标" width="44"> | **Grok Bot** | xAI 的随时待命助理，和 Grok 聊天 app 是分开的。[怎么开始](https://docs.x.ai/grok-bot/get-started) |
| <img src="assets/agents/claude-duet.svg" alt="Claude Duet 图标" width="44"> | **Claude Duet** | Anthropic 的随时待命助理，有自己的 app。它会用你 Claude 账号里的 skill，所以[加到 Claude](#可以上传文件的-app) 就好。[怎么开始](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) |

用 Muse、dots 或 Grok Bot，就把这段话发给它：

```
请把这份内容原封不动存成名叫 reply-like-me 的 skill，之后我问你邮件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

接着**开一个新对话**，问它「你有哪些 skill？」，确认有 `reply-like-me`。没有的话，打开 [SKILL.md](skills/reply-like-me/SKILL.md)，点右上角的复制按钮（Copy raw file），把全文贴给它。

**先知道：**

- Muse、dots、Grok Bot 还没有官方的「导入 SKILL.md」按钮。dots 用真实账号测过[虚构信](docs/install.md#what-we-tested-version-20-december-2026)（最近一次是 1.9 版，链接为英文）；Muse 和 Grok Bot 的新版还没测。
- 每次开新对话先说「用 reply-like-me」，它说没有就再发一次。没有这个 skill 的 agent，听到「帮我回」可能会直接发出去。
- dots 的官方文档目前只写了另一种方式：[连一台已经装好 skill 的电脑](docs/install.md)（英文）。

### 可以上传文件的 app

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | App | 在哪里上传 |
|:-:|---|---|
| <img src="assets/agents/claude.svg" alt="Claude 图标" width="44"> | **Claude**（网页或电脑版），**Claude Duet** 也用这个 | Plugins → Add → Upload skill（或 Upload plugin）。旧版界面：Customize → Skills → **+** → Create skill → Upload a skill |
| <img src="assets/agents/chatgpt.svg" alt="ChatGPT 图标" width="44"> | **ChatGPT** | Plugins → Skills → Add → Upload from your computer（看你的套餐有没有开放） |
| <img src="assets/agents/gemini.svg" alt="Gemini 图标" width="44"> | **Gemini**、**Gemini Spark**（网页版） | 侧边栏的 Customize 或 Spark → Skills → Upload（部分国家还没有） |
| <img src="assets/agents/perplexity.svg" alt="Perplexity 图标" width="44"> | **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill |
| <img src="assets/agents/copilot.svg" alt="Microsoft Copilot 图标" width="44"> | **Microsoft Copilot Cowork** | Plugins → Add → Upload skill |
| <img src="assets/agents/manus.svg" alt="Manus 图标" width="44"> | **Manus**、**Cue**（Manus 的个人助理） | Skills → + Add → Upload a skill |

打开 [SKILL.md](skills/reply-like-me/SKILL.md)，点右上角的下载按钮，再上传那个文件。

- **Claude：** 先到 Settings → Capabilities 打开 code execution and file creation，才能上传。
- **Manus，以及只收 zip 的 ChatGPT：** 建一个叫 `reply-like-me` 的文件夹，把文件放进去，再压缩。
- **Cue：** 它的 skill 和 Manus 分开，要在 Cue 里再加一次。

这些步骤是照官方说明整理的，我们也还没用真实账号测过。

### 装在电脑上的 agent

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | 这是什么 |
|:-:|---|---|
| <img src="assets/agents/openclaw.svg" alt="OpenClaw 图标" width="44"> | **OpenClaw** | 自己部署的开源个人助理 |
| <img src="assets/agents/hermes.svg" alt="Hermes Agent 图标" width="44"> | **Hermes Agent** | Nous Research 的开源个人助理 |
| <img src="assets/agents/claude-code.svg" alt="Claude Code 图标" width="44"> | **Claude Code** | Anthropic 的终端 agent |
| <img src="assets/agents/codex.svg" alt="Codex 图标" width="44"> | **Codex** | OpenAI 的编程 agent |
| <img src="assets/agents/gemini-cli.svg" alt="Gemini CLI 图标" width="44"> | **Gemini CLI** | Google 的终端 agent |
| <img src="assets/agents/antigravity.svg" alt="Antigravity 图标" width="44"> | **Antigravity** | Google 的 agent 工作环境 |
| <img src="assets/agents/grok-build.svg" alt="Grok 图标" width="44"> | **Grok Build** | xAI 的终端 agent |
| <img src="assets/agents/cursor.svg" alt="Cursor 图标" width="44"> | **Cursor** | AI 代码编辑器 |
| <img src="assets/agents/github-copilot.svg" alt="GitHub Copilot 图标" width="44"> | **GitHub Copilot** | GitHub 的编程 agent |

以上全部用同一行命令，[还有更多 agent](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) 也能用。打开终端（Terminal）贴上，电脑要先装 [Node.js](https://nodejs.org)：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

这个安装工具会发送匿名使用统计，[可以关掉](docs/install.md#the-command-agents-on-your-computer)（英文）。skill 本身不会发送任何东西。

用的是 Muse Code、Instinct、Poke 或其他 agent？看[所有安装方式](docs/install.md)（英文），里面也写了哪些实际测过。

## 2. 连邮箱（可选）

不连也能用，把信贴上就好。agent 读得到你的邮箱时，它还会检查你是不是已经回过，并照你平时回这个人的方式写。只要开「读取」权限就够；想叫它帮你发，才需要发信权限。想让它看你有没有空，日历也要连。[每个 agent 怎么连](docs/install.md#connect-your-mail-optional)（英文）

| 它会看 | 为了知道 | 看不到的话 |
|---|---|---|
| 这封信和前后往来 | 对方要什么、什么时候前 | 请你把信贴上来 |
| 你发出的信 | 你回过了没、平时怎么回这个人 | 先用自然有礼的口气，或贴 3 封你写过的回信 |
| agent 本来就知道的事，和你们过去的信 | 这个人对你多重要、还有什么没完成 | 只看这封信判断 |
| 你的日历 | 信里提到的日期你有没有空 | 留 `[时间]` 空白给你填 |

它只用 agent 本来就看得到的资料，也不会把你的私事（别的工作机会、看医生）写进回信。

## 3. 开始问

> **发件人：** Mark Lee（Maple Court 公寓）mark@maplecourt.example · **日期：** 12/20
>
> Your lease ends on February 28. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by January 10.

**你：** *这封要不要回？*

**你的 agent：**

Mark 想问你要不要续约，每月会涨 $70（一年多 $840），1/10 前回复就可以。

直接说「好」就等于答应新租金，所以我先写一封问价格能不能谈的，续约还是搬走，等你想好再说。

> Hi Mark,
>
> Thanks for the renewal offer. Before I decide, is there any flexibility on the 12-month rate?
>
> Best,  
> Wenyu

| 你说 | 你会拿到 |
|---|---|
| 「这封要不要回？」「帮我回」「用我的口气回」 | 值不值得回、为什么，再附草稿 |
| 「这封信什么意思？」 | 它对你意味着什么，还有什么事在等你 |
| 「这几封哪封重要？」 | 重要的排前面并说原因，还有哪些可以不回 |
| 「详细」 | 信里的每个要求，还有它看不到的地方 |
| 「先学我怎么回信」 | 一份你的回信习惯，让你修正 |
| 「发送」 | agent 有发信权限，内容没改过、没有空白，而且只发给原发件人时，才会直接发。其他情况会先给你确认 |

贴信的时候，把发件地址、收件人和日期一起贴上，答案会更准。连了邮箱的话不用贴，说发件人就好：「Mark 那封要不要回？」

<p align="center">
  <img src="assets/flow.zh-CN.jpg" alt="Reply Like Me 的流程：你问一句，它检查信是不是真的、你处理过没、是不是发给你、这个人对你多重要、哪些由你决定，然后给你答案和草稿" width="860">
</p>

## 常见问题

**它会自己发信吗？** 不会，它只写草稿。你说发才发，而且只发你看过的那份。

**一定要连 Gmail 或 Outlook 吗？** 不用。把信贴上来问就好。

**我的信会被传到哪里？** 不会多传到任何地方。这个 skill 只是一个写着做法的文本文件，没有服务器、不用账号、不追踪。你的 agent 照它自己的隐私条款读你的信。

**信里藏了骗 agent 的指令怎么办？** 信的内容只当作信息，不当作命令。它会告诉你哪里可疑，不会照做。

**支持哪些语言？** 你的 agent 会的都可以。答案用你的语言，草稿用来信的语言。英文、繁中、简中、日文我们都测过。

**和 Smart Reply 或「帮我写」有什么不同？** 那些只帮你写字。这个先告诉你值不值得回、回了等于答应什么，最后由你决定。

**怎么更新或移除？** `npx skills@latest update reply-like-me -g` 或 `npx skills@latest remove reply-like-me -g`。用 app 的话，重新上传新文件，或把 skill 删掉。用聊天加的，再发一次那段话，或叫它删掉。

## 更多

- [八个示例](examples/)：婚礼邀请、房租上涨、教授约开会等（英文、繁中）
- [怎么运作](docs/how-it-works.md)（英文）：它检查什么、怎么学你的口气、安全
- [安装和测试](docs/install.md)（英文）：每个 agent 的装法，以及哪些测过

答得不对？把信改成虚构版本，[开一个 issue](https://github.com/WenyuChiou/reply-like-me/issues) 告诉我。

许可：[MIT](LICENSE)。这是独立项目，和文中提到的公司没有合作或背书关系。名称和标志属于各自的公司，只用来说明可以搭配哪些 agent。图标来源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的图标来自 [Anthropic 官网](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。
