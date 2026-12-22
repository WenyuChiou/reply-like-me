<h1 align="center">Reply Like Me</h1>

<h3 align="center">讓 AI agent 像你一樣回信</h3>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.zh-TW.jpg" alt="Reply Like Me 用之前和用之後：客套的 AI 回信，和像你自己寫的短回信" width="860">
</p>

<div align="center">

**Personal agent** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse 圖示" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots 圖示" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot 圖示" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet 圖示" width="20" align="middle"> Claude Duet</kbd>

**AI agent** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude 圖示" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT 圖示" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini 圖示" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw 圖示" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code 圖示" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex 圖示" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor 圖示" width="20" align="middle"> Cursor</kbd> &nbsp; [還有更多](docs/install.zh-TW.md#哪個-agent-用哪種方式)

</div>

## 現在就能試

**1. 把這段話傳給你的 agent**（Muse、dots、Grok Bot）

```
請把這份內容原封不動存成名叫 reply-like-me 的 skill，之後我問你信件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 開一個新對話，問它**

```
用 reply-like-me，這封要不要回？

（貼上這封信）

（再貼 2–3 則你以前的回信，它才學得到你的風格）
```

[連上信箱](docs/install.zh-TW.md#連信箱可選)的話，它會自己找你以前的回信，不用貼。

### 其他 agent

**Claude、Claude Duet、ChatGPT、Gemini**：第 1 步改成下載 [SKILL.md](skills/reply-like-me/SKILL.md)，再[上傳到 app](docs/install.zh-TW.md#哪個-agent-用哪種方式)。

**OpenClaw、Claude Code、Codex、Cursor**：第 1 步改成跑這行指令（需要 [Node.js](https://nodejs.org)）。

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>用真實帳號測過：Muse、dots。還沒測：Grok Bot、Claude Duet 和要上傳檔案的 app。裝不起來可以看[安裝說明](docs/install.zh-TW.md)。</sub>

## 寫草稿之前，它會先幫你把關

<p align="center">
  <img src="assets/flow.zh-TW.jpg" alt="Reply Like Me 的流程：先了解背景，確認寄件人是誰、是不是詐騙、是不是處理過了、是不是在問你，判斷對你有多重要，最後照你的口吻寫草稿" width="860">
</p>

它只是一個文字檔，沒有伺服器，不會把你的信多傳到任何地方。你說「寄出」才會寄。

---

[範例](examples/examples.zh-TW.md) · [怎麼運作](docs/how-it-works.zh-TW.md) · [安裝和測試結果](docs/install.zh-TW.md) · [回報問題](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。獨立專案，和文中提到的公司沒有合作關係。標誌屬於各自的公司。圖示來源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的圖示來自 [Anthropic 官網](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
