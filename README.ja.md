<h1 align="center">Reply Like Me</h1>

<h3 align="center">AI エージェントが、あなたらしくメールに返信</h3>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

<p align="center">
  <img src="assets/cover.ja.jpg" alt="Reply Like Me を使う前と使った後：かしこまった AI の返信と、自分らしい短い返信" width="860">
</p>

## すぐに試す

書くのは下書きだけ。「送って」と言うまで送信しません。メールの内容が私たちに届くこともありません。

### 1. エージェントに追加する

<img src="assets/agents/chip-muse.svg" alt="Muse" height="28"> <img src="assets/agents/chip-dots.svg" alt="dots" height="28"> <img src="assets/agents/chip-grok-bot.svg" alt="Grok Bot" height="28">

このメッセージを送ります：

```
次の内容をそのまま reply-like-me という
名前のスキルとして保存してください：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
今後、私のメールを読むときや返信するときは、
名前を言わなくても必ず使ってください。
このことも覚えておいてください。
```

<img src="assets/agents/chip-claude.svg" alt="Claude" height="28"> <img src="assets/agents/chip-claude-duet.svg" alt="Claude Duet" height="28"> <img src="assets/agents/chip-chatgpt.svg" alt="ChatGPT" height="28"> <img src="assets/agents/chip-gemini.svg" alt="Gemini" height="28">

[SKILL.md](skills/reply-like-me/SKILL.md) をダウンロード（右上のボタン）してアップロードします。Claude は Plugins → Add → Upload skill です。[ほかのアプリ（英語）](docs/install.md#upload-it-to-an-app)

<img src="assets/agents/chip-openclaw.svg" alt="OpenClaw" height="28"> <img src="assets/agents/chip-claude-code.svg" alt="Claude Code" height="28"> <img src="assets/agents/chip-codex.svg" alt="Codex" height="28"> <img src="assets/agents/chip-cursor.svg" alt="Cursor" height="28">

<details>
<summary>コマンド 1 行で入れる</summary>

[Node.js](https://nodejs.org) が必要です：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

</details>

<sub>Muse と dots は実際のアカウントで確認済み。ほかは各社の公式説明に沿ったもので、まだ全部は試していません。[ほかのエージェント（英語）](docs/install.md#which-way-for-which-agent) · [メールのたびに使う（英語）](docs/install.md#use-it-for-every-email)</sub>

### 2. 新しいチャットでメールを貼る

```
reply-like-me を使って。これ、返信したほうが
いい？必要なら書いて。

（メールを貼る）

以前の返信：
（2、3 通貼る）
```

「私の書き方を覚えて」と言えば、次からは貼らなくて大丈夫です（エージェントに記憶機能が必要です）。

### 3. メールをつないで、ひとこと聞く

```
reply-like-me を使って。返信が必要なメールは
どれ？
```

返信が必要なもの、いらないもの、詐欺らしいものに分けてくれます。約束したまま送っていないものも教えてくれます。[つなぎ方（英語）](docs/install.md#connect-your-mail-optional)

---

[先に確認すること（英語）](docs/how-it-works.md) · [例（英語・繁体字中国語）](examples/) · [インストール（英語）](docs/install.md) · [テスト結果（英語）](docs/test-results.md) · [問題を報告する](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。独立したプロジェクトで、ここに挙げた企業との提携はありません。ロゴは各社のものです。アイコン：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）。Claude Duet のアイコンは [Anthropic 公式サイト](https://claude.com/resources/articles/claude-duet-waitlist-lifted)より。</sub>
