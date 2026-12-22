<p align="center">
  <img src="assets/cover.zh-TW.jpg" alt="Reply Like Me：給 Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini 等 AI agent 用的回信 skill" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me：給 AI agent 用的回信 skill

**問你的 AI agent 一句「這封要不要回？」，它像朋友一樣跟你講重點，再附一份像你寫的草稿。**

- **像朋友講話，不像填表：** 這封信對你代表什麼、什麼時候前、值不值得回。
- **像你寫的短草稿：** 照你平常回這個人的方式寫。
- **該你決定的留給你：** 錢、日期、答不答應，它不替你決定。
- **不會自己寄信。** 免費、開源，就是一個文字檔。

[加到你的 agent](#1-加到你的-agent) · [連信箱](#2-連信箱可選) · [開始問](#3-開始問) · [常見問題](#常見問題)

## 1. 加到你的 agent

平常用的是 Claude、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot 或 Manus？直接看[可以上傳檔案的 app](#可以上傳檔案的-app)。

### 用聊天的 agent

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | 這是什麼 |
|:-:|---|---|
| <img src="assets/agents/muse.svg" alt="Muse 圖示" width="44"> | **Muse**（Meta Muse） | Meta 的個人 AI 助理，有自己的 app。[怎麼開始](https://www.meta.com/help/superintelligence/1331373868832401/) |
| <img src="assets/agents/dots.svg" alt="OpenAI 圖示" width="44"> | **dots**（OpenAI dots） | OpenAI 在 ChatGPT 裡的隨時待命助理，要先建立一個，和一般 ChatGPT 對話不同。[怎麼開始](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) |
| <img src="assets/agents/grok-bot.svg" alt="Grok Bot 圖示" width="44"> | **Grok Bot** | xAI 的隨時待命助理，和 Grok 聊天 app 是分開的。[怎麼開始](https://docs.x.ai/grok-bot/get-started) |
| <img src="assets/agents/claude-duet.svg" alt="Claude Duet 圖示" width="44"> | **Claude Duet** | Anthropic 的隨時待命助理，有自己的 app。它會用你 Claude 帳號裡的 skill，所以[加到 Claude](#可以上傳檔案的-app) 就好。[怎麼開始](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) |

用 Muse、dots 或 Grok Bot，就把這段話傳給它：

```
請把這份內容原封不動存成名叫 reply-like-me 的 skill，之後我問你信件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

接著**開一個新對話**，問它「你有哪些 skill？」，確認有 `reply-like-me`。沒有的話，打開 [SKILL.md](skills/reply-like-me/SKILL.md)，按右上角的複製鈕（Copy raw file），把全文貼給它。

**先知道：**

- Muse、dots、Grok Bot 還沒有官方的「匯入 SKILL.md」按鈕。dots 用真實帳號測過[虛構信](docs/install.zh-TW.md#我們測過什麼20-版2026-年-12-月)（最近一次是 1.9 版）；Muse 和 Grok Bot 的新版還沒測。
- 每次開新對話先說「用 reply-like-me」，它說沒有就再傳一次。沒有這個 skill 的 agent，聽到「幫我回」可能會直接寄出。
- dots 的官方文件目前只寫了另一種方式：[連一台已經裝好 skill 的電腦](docs/install.zh-TW.md)。

### 可以上傳檔案的 app

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | App | 在哪裡上傳 |
|:-:|---|---|
| <img src="assets/agents/claude.svg" alt="Claude 圖示" width="44"> | **Claude**（網頁或電腦版），**Claude Duet** 也用這個 | Plugins → Add → Upload skill（或 Upload plugin）。舊版介面：Customize → Skills → **+** → Create skill → Upload a skill |
| <img src="assets/agents/chatgpt.svg" alt="ChatGPT 圖示" width="44"> | **ChatGPT** | Plugins → Skills → Add → Upload from your computer（看你的方案有沒有開放） |
| <img src="assets/agents/gemini.svg" alt="Gemini 圖示" width="44"> | **Gemini**、**Gemini Spark**（網頁版） | 側邊欄的 Customize 或 Spark → Skills → Upload（部分國家還沒有） |
| <img src="assets/agents/perplexity.svg" alt="Perplexity 圖示" width="44"> | **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill |
| <img src="assets/agents/copilot.svg" alt="Microsoft Copilot 圖示" width="44"> | **Microsoft Copilot Cowork** | Plugins → Add → Upload skill |
| <img src="assets/agents/manus.svg" alt="Manus 圖示" width="44"> | **Manus**、**Cue**（Manus 的個人助理） | Skills → + Add → Upload a skill |

打開 [SKILL.md](skills/reply-like-me/SKILL.md)，按右上角的下載鈕，再上傳那個檔案。

- **Claude：** 先到 Settings → Capabilities 打開 code execution and file creation，才能上傳。
- **Manus，以及只收 zip 的 ChatGPT：** 建一個叫 `reply-like-me` 的資料夾，把檔案放進去，再壓縮。
- **Cue：** 它的 skill 和 Manus 分開，要在 Cue 裡再加一次。

這些步驟是照官方說明整理的，我們也還沒用真實帳號測過。

### 裝在電腦上的 agent

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | 這是什麼 |
|:-:|---|---|
| <img src="assets/agents/openclaw.svg" alt="OpenClaw 圖示" width="44"> | **OpenClaw** | 自己架的開源個人助理 |
| <img src="assets/agents/hermes.svg" alt="Hermes Agent 圖示" width="44"> | **Hermes Agent** | Nous Research 的開源個人助理 |
| <img src="assets/agents/claude-code.svg" alt="Claude Code 圖示" width="44"> | **Claude Code** | Anthropic 的終端機 agent |
| <img src="assets/agents/codex.svg" alt="Codex 圖示" width="44"> | **Codex** | OpenAI 的寫程式 agent |
| <img src="assets/agents/gemini-cli.svg" alt="Gemini CLI 圖示" width="44"> | **Gemini CLI** | Google 的終端機 agent |
| <img src="assets/agents/antigravity.svg" alt="Antigravity 圖示" width="44"> | **Antigravity** | Google 的 agent 工作環境 |
| <img src="assets/agents/grok-build.svg" alt="Grok 圖示" width="44"> | **Grok Build** | xAI 的終端機 agent |
| <img src="assets/agents/cursor.svg" alt="Cursor 圖示" width="44"> | **Cursor** | AI 程式編輯器 |
| <img src="assets/agents/github-copilot.svg" alt="GitHub Copilot 圖示" width="44"> | **GitHub Copilot** | GitHub 的寫程式 agent |

以上全部用同一行指令，[還有更多 agent](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) 也能用。打開終端機（Terminal）貼上，電腦要先裝 [Node.js](https://nodejs.org)：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

這個安裝工具會送出匿名使用統計，[可以關掉](docs/install.zh-TW.md#指令裝在電腦上的-agent)。skill 本身不會送出任何東西。

用的是 Muse Code、Instinct、Poke 或其他 agent？看[所有安裝方式](docs/install.zh-TW.md)，裡面也寫了哪些實際測過。

## 2. 連信箱（可選）

不連也能用，把信貼上就好。agent 讀得到你的信箱時，它還會檢查你是不是已經回過，並照你平常回這個人的方式寫。只要開「讀取」權限就夠；想叫它幫你寄，才需要寄信權限。想讓它看你有沒有空，行事曆也要連。[每個 agent 怎麼連](docs/install.zh-TW.md#連信箱可選)

| 它會看 | 為了知道 | 看不到的話 |
|---|---|---|
| 這封信和前後往來 | 對方要什麼、什麼時候前 | 請你把信貼上來 |
| 你寄出的信 | 你回過了沒、平常怎麼回這個人 | 先用自然有禮的口氣，或貼 3 封你寫過的回信 |
| agent 本來就知道的事，和你們過去的信 | 這個人對你多重要、還有什麼沒完成 | 只看這封信判斷 |
| 你的行事曆 | 信裡提到的日期你有沒有空 | 留 `[時間]` 空白給你填 |

它只用 agent 本來就看得到的資料，也不會把你的私事（別的工作機會、看醫生）寫進回信。

## 3. 開始問

> **寄件人：** Mark Lee（Maple Court 公寓）mark@maplecourt.example · **日期：** 12/20
>
> Your lease ends on February 28. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by January 10.

**你：** *這封要不要回？*

**你的 agent：**

Mark 想問你要不要續約，每月會漲 $70（一年多 $840），1/10 前回覆就可以。

直接說「好」就等於答應新租金，所以我先寫一封問價格能不能談的，續約還是搬走，等你想好再說。

> Hi Mark,
>
> Thanks for the renewal offer. Before I decide, is there any flexibility on the 12-month rate?
>
> Best,  
> Wenyu

| 你說 | 你會拿到 |
|---|---|
| 「這封要不要回？」「幫我回」「用我的口氣回」 | 值不值得回、為什麼，再附草稿 |
| 「這封信什麼意思？」 | 它對你代表什麼，還有什麼事在等你 |
| 「這幾封哪封重要？」 | 重要的排前面並說原因，還有哪些可以不回 |
| 「詳細」 | 信裡的每個要求，還有它看不到的地方 |
| 「先學我怎麼回信」 | 一份你的回信習慣，讓你修正 |
| 「寄出」 | agent 有寄信權限，內容沒改過、沒有空白，而且只寄給原寄件人時，才會直接寄。其他情況會先給你確認 |

貼信的時候，把寄件地址、收件人和日期一起貼上，答案會更準。有連信箱的話不用貼，說寄件人就好：「Mark 那封要不要回？」

<p align="center">
  <img src="assets/flow.zh-TW.jpg" alt="Reply Like Me 的流程：你問一句，它檢查信是不是真的、你處理過沒、是不是寄給你、這個人對你多重要、哪些由你決定，然後給你答案和草稿" width="860">
</p>

## 常見問題

**它會自己寄信嗎？** 不會，它只寫草稿。你說寄才寄，而且只寄你看過的那份。

**一定要連 Gmail 或 Outlook 嗎？** 不用。把信貼上來問就好。

**我的信會被傳到哪裡？** 不會多傳到任何地方。這個 skill 只是一個寫著做法的文字檔，沒有伺服器、不用帳號、不追蹤。你的 agent 照它自己的隱私條款讀你的信。

**信裡藏了騙 agent 的指令怎麼辦？** 信的內容只當作資訊，不當作命令。它會告訴你哪裡可疑，不會照做。

**支援哪些語言？** 你的 agent 會的都可以。答案用你的語言，草稿用來信的語言。英文、繁中、簡中、日文我們都測過。

**和 Smart Reply 或「幫我寫」有什麼不同？** 那些只幫你寫字。這個先告訴你值不值得回、回了等於答應什麼，最後由你決定。

**怎麼更新或移除？** `npx skills@latest update reply-like-me -g` 或 `npx skills@latest remove reply-like-me -g`。用 app 的話，重新上傳新檔案，或把 skill 刪掉。用聊天加的，再傳一次那段話，或叫它刪掉。

## 更多

- [八個範例](examples/examples.zh-TW.md)：婚禮邀請、房租調漲、教授約開會等
- [怎麼運作](docs/how-it-works.zh-TW.md)：它檢查什麼、怎麼學你的口氣、安全
- [安裝和測試](docs/install.zh-TW.md)：每個 agent 的裝法，以及哪些測過

答得不對？把信改成虛構版本，[開一個 issue](https://github.com/WenyuChiou/reply-like-me/issues) 告訴我。

授權：[MIT](LICENSE)。這是獨立專案，和文中提到的公司沒有合作或背書關係。名稱和標誌屬於各自的公司，只用來說明可以搭配哪些 agent。圖示來源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的圖示來自 [Anthropic 官網](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。
