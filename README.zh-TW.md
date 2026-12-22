<h1 align="center"><img src="assets/cover.zh-TW.jpg" alt="Reply Like Me: 讓 AI agent 像你一樣回信" width="860"></h1>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

## 怎麼運作

<p align="center">
  <img src="assets/steps.zh-TW.jpg" alt="收到一封信後，先檢查是誰寄的、是不是詐騙、是不是回過了、是不是在問你、對你有多重要。不用回的會告訴你原因，要回的照你的口吻寫兩種回法，你說「寄出」才會寄" width="860">
</p>

[看完整流程](docs/how-it-works.zh-TW.md)

## 現在就能試

它只寫草稿，你說「寄出」才會寄。我們也看不到你的信。

### 1. 加到你的 agent

<img src="assets/agents/chip-muse.svg" alt="Muse" height="28"> <img src="assets/agents/chip-dots.svg" alt="dots" height="28"> <img src="assets/agents/chip-grok-bot.svg" alt="Grok Bot" height="28">

把這段話傳給它：

```
請把這份內容原封不動存成名叫
reply-like-me 的 skill：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
以後只要讀我的信或幫我回信，都先用它，
不用等我說名字。這點也請你記住。
```

<img src="assets/agents/chip-claude.svg" alt="Claude" height="28"> <img src="assets/agents/chip-claude-duet.svg" alt="Claude Duet" height="28"> <img src="assets/agents/chip-chatgpt.svg" alt="ChatGPT" height="28"> <img src="assets/agents/chip-gemini.svg" alt="Gemini" height="28">

下載 [SKILL.md](skills/reply-like-me/SKILL.md)（右上角的下載鈕），再上傳。Claude 先到 Settings → Capabilities 打開 code execution，再到 Plugins → Add → Upload skill。[其他 app 在這裡](docs/install.zh-TW.md#上傳到-app)。

<img src="assets/agents/chip-openclaw.svg" alt="OpenClaw" height="28"> <img src="assets/agents/chip-claude-code.svg" alt="Claude Code" height="28"> <img src="assets/agents/chip-codex.svg" alt="Codex" height="28"> <img src="assets/agents/chip-cursor.svg" alt="Cursor" height="28">

<details>
<summary>用一行指令裝</summary>

需要 [Node.js](https://nodejs.org)。打開終端機貼上這行，再從清單選你的 agent：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

支援 Muse、dots、Grok Bot、Claude、Claude Duet、ChatGPT、Gemini、OpenClaw、Claude Code、Codex 和 Cursor。[還有其他 agent](docs/install.zh-TW.md#哪個-agent-用哪種方式)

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

## 更多說明

- [範例](examples/examples.zh-TW.md)
- [安裝說明](docs/install.zh-TW.md)
- [測試結果](docs/test-results.zh-TW.md)

## 授權

[MIT](LICENSE)
