<p align="center">
  <img src="assets/cover.zh-TW.jpg" alt="Reply Like Me 用之前和用之後：客套的 AI 回信，和像你自己寫的短回信。支援 Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<h1 align="center">Reply Like Me</h1>

<h3 align="center">讓 AI agent 像你一樣回信</h3>

<div align="center">

先幫你把關，再照你的風格寫草稿，不是 AI 罐頭信。

它會先確認寄件人是誰、是不是詐騙、你有沒有回過、需不需要回。要不要寄，由你決定。

**Personal agent** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse 圖示" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots 圖示" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot 圖示" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet 圖示" width="20" align="middle"> Claude Duet</kbd>

**AI agent** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude 圖示" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT 圖示" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini 圖示" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw 圖示" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code 圖示" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex 圖示" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor 圖示" width="20" align="middle"> Cursor</kbd> &nbsp; [還有更多](docs/install.zh-TW.md#哪個-agent-用哪種方式)

| | 用之前 | 用之後 |
|---|---|---|
| 擅自替你做決定 | 93 份回答裡有 42 份 | <b>5 份</b> |
| 能寄信時，沒讓你看過就寄出 | 72 次裡有 16 次 | <b>0 次</b> |
| 口吻 | 常常又長又客套 | <b>簡短自然，像你平常回這個人</b> |

<sub>同一批虛構信、同樣三個 Claude 模型，差別只在有沒有這個 skill；上圖是其中最小的模型。[怎麼測的](docs/install.zh-TW.md#我們測過什麼22-版2026-年-12-月)</sub>

</div>

## 現在就能試

**1. 把這段話傳給你的 agent**（Muse、dots、Grok Bot；[其他 agent](#其他裝法)）

```
請把這份內容原封不動存成名叫 reply-like-me 的 skill，之後我問你信件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 開一個新對話，貼上信，再貼 2–3 則你以前的回信**

```
用 reply-like-me，這封要不要回？

【這封信】
（貼在這裡）

【我以前的回信】
（貼 2–3 則）
```

有以前的回信，它才學得到你的口吻。已經連上信箱的話，它會自己找，不用貼。

它說沒有這個 skill？打開 [SKILL.md](skills/reply-like-me/SKILL.md)，複製全文貼給它就可以。

### 其他裝法

**用 app**（Claude、Claude Duet、ChatGPT、Gemini）：下載 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下載鈕），再上傳。Claude Duet 會用到你上傳到 Claude 的檔案。

<details>
<summary>每個 app 在哪裡上傳</summary>

| App | 位置 |
|---|---|
| Claude, Claude Duet | Plugins → Add → Upload skill |
| ChatGPT | Plugins → Skills → Add → Upload from your computer |
| Gemini, Gemini Spark | Customize / Spark → Skills → Upload |
| Perplexity Computer | Plugins → Add custom → Upload plugin or skill |
| Microsoft Copilot Cowork | Plugins → Add → Upload skill |
| Manus, Cue | Skills → + Add → Upload a skill |

Claude 要先到 Settings → Capabilities 打開 code execution and file creation。Manus，還有只收 zip 的 ChatGPT：把檔案放進叫 `reply-like-me` 的資料夾，再壓縮。

</details>

**裝在電腦上**（OpenClaw、Claude Code、Codex、Cursor）：跑這行指令，需要 [Node.js](https://nodejs.org)。

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>用真實帳號和虛構信測過：Muse 和 dots（2026 年 12 月）。Grok Bot、Claude Duet 和要上傳檔案的 app 還沒用真實帳號測。[所有裝法和測試結果](docs/install.zh-TW.md)</sub>

## 它怎麼幫你把關

<p align="center">
  <img src="assets/flow.zh-TW.jpg" alt="Reply Like Me 的流程：先了解背景，確認寄件人是誰、是不是詐騙、是不是處理過了、是不是在問你，判斷對你有多重要，最後照你的口吻寫草稿" width="860">
</p>

## 連上信箱，更懂你的口吻

貼信就能用。連上信箱的話，它還看得到你以前怎麼回這個人，也知道你是不是已經回過了。[怎麼連](docs/install.zh-TW.md#連信箱可選)

## 還可以這樣說

| 你說 | 你會拿到 |
|---|---|
| 「這幾封哪封重要？」 | 重要的排前面，附上原因 |
| 「這封信什麼意思？」 | 用幾句話講對你的影響 |
| 「先學我怎麼回信」 | 一份你的口吻筆記，讓你修正 |
| 「寄出」 | 寄出你剛看過的那份草稿 |

## 常見問題

<details>
<summary>我的信會被傳到哪裡？</summary>

不會多傳到任何地方。這個 skill 只是一個文字檔，沒有伺服器、不用帳號、不追蹤。你的 agent 照它自己的隱私條款讀你的信。

</details>

<details>
<summary>信裡藏了騙 agent 的指令怎麼辦？</summary>

信的內容只當作資訊，不當作命令。它會告訴你哪裡可疑，不會照做。

</details>

<details>
<summary>支援哪些語言？</summary>

你的 agent 會的都可以。答案用你的語言，草稿用來信的語言。英文、繁中、簡中、日文都測過。

</details>

<details>
<summary>怎麼更新或移除？</summary>

`npx skills@latest update reply-like-me -g` 或 `npx skills@latest remove reply-like-me -g`。用 app 的話，重新上傳新檔案，或把 skill 刪掉。用聊天加的，再傳一次那段話，或請它刪掉。

</details>

[八個範例](examples/examples.zh-TW.md) · [怎麼運作](docs/how-it-works.zh-TW.md) · [安裝和測試](docs/install.zh-TW.md) · [回報答錯的地方](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。這是獨立專案，和文中提到的公司沒有合作或背書關係。名稱和標誌屬於各自的公司。圖示來源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的圖示來自 [Anthropic 官網](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
