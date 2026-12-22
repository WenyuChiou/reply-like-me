<h1 align="center">Reply Like Me</h1>

<h3 align="center">讓 AI agent 像你一樣回信</h3>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="assets/cover.zh-TW.jpg" alt="Reply Like Me 用之前和用之後：客套的 AI 回信，和像你自己寫的短回信" width="860">
</p>

## 現在就能試

它只寫草稿，你說「寄出」才會寄。我們也看不到你的信。

### 1. 加到你的 agent

<kbd><img src="assets/agents/muse.svg" alt="Muse 圖示" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots 圖示" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot 圖示" width="20" align="middle"> Grok Bot</kbd>

把這段話傳給它：

```
請把這份內容原封不動存成名叫 reply-like-me
的 skill：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
以後只要讀我的信或幫我回信，都先用它，
不用等我說名字。這點也請你記住。
```

<kbd><img src="assets/agents/claude.svg" alt="Claude 圖示" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet 圖示" width="20" align="middle"> Claude Duet</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT 圖示" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini 圖示" width="20" align="middle"> Gemini</kbd>

下載 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下載鈕），再上傳。Claude 在 Plugins → Add → Upload skill，[其他 app 在這裡](docs/install.zh-TW.md#上傳到-app)。

<kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw 圖示" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code 圖示" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex 圖示" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor 圖示" width="20" align="middle"> Cursor</kbd>

<details>
<summary>用一行指令裝</summary>

需要 [Node.js](https://nodejs.org)：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

<sub>Muse 和 dots 用真實帳號測過，其他照各家的官方說明寫，還沒全部測過。[其他 agent](docs/install.zh-TW.md#哪個-agent-用哪種方式) · [讓它每次讀信都用](docs/install.zh-TW.md#讓它每次讀信都用)</sub>

### 2. 開一個新對話，貼上信

```
用 reply-like-me，這封要不要回？要的話幫我寫。

（貼上這封信）

我以前的回信：
（貼 2–3 則）
```

跟它說「記住我的寫法」，下次就不用再貼舊回信（agent 要有記憶功能）。

### 3. 連上信箱，問一句就好

```
用 reply-like-me，我信箱裡哪些信要回？
```

要回的、不用回的、很像詐騙的，它會幫你分好，也會提醒你答應過、還沒寄的東西。[怎麼連](docs/install.zh-TW.md#連信箱可選)

---

[它會先看什麼](docs/how-it-works.zh-TW.md) · [範例](examples/examples.zh-TW.md) · [安裝說明](docs/install.zh-TW.md) · [測試結果](docs/test-results.zh-TW.md) · [回報問題](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。獨立專案，和文中提到的公司沒有合作關係。標誌屬於各自的公司。圖示來源：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）；Claude Duet 的圖示來自 [Anthropic 官網](https://claude.com/resources/articles/claude-duet-waitlist-lifted)。</sub>
