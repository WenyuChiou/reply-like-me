<h1 align="center">Reply Like Me</h1>

<h3 align="center">AI エージェントが、あなたらしくメールに返信</h3>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

<p align="center">
  <img src="assets/cover.ja.jpg" alt="Reply Like Me を使う前と使った後：かしこまった AI の返信と、自分らしい短い返信" width="860">
</p>

<div align="center">

**パーソナルエージェント** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse のロゴ" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots のロゴ" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot のロゴ" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet のロゴ" width="20" align="middle"> Claude Duet</kbd>

**AI エージェント** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude のロゴ" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT のロゴ" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini のロゴ" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw のロゴ" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code のロゴ" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex のロゴ" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor のロゴ" width="20" align="middle"> Cursor</kbd> &nbsp; [ほかにも（英語）](docs/install.md#which-way-for-which-agent)

</div>

## すぐに試す

**1. このメッセージをエージェントに送る**（Muse、dots、Grok Bot）

```
次の内容をそのまま reply-like-me という名前のスキルとして保存し、メールについて聞いたときは必ず使ってください：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 新しいチャットで聞く**

```
reply-like-me を使って。これ、返信したほうがいい？

（メールを貼る）

（以前の返信を 2、3 通貼ると、書き方を合わせられます）
```

[メールをつなぐ（英語）](docs/install.md#connect-your-mail-optional)と、以前の返信は自分で探すので、貼らなくて大丈夫です。

### ほかのエージェント

**Claude、Claude Duet、ChatGPT、Gemini**：手順 1 の代わりに [SKILL.md](skills/reply-like-me/SKILL.md) をダウンロードし、[アプリにアップロード（英語の説明）](docs/install.md#which-way-for-which-agent)します。

**OpenClaw、Claude Code、Codex、Cursor**：手順 1 の代わりにこのコマンドを実行します（[Node.js](https://nodejs.org) が必要です）。

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>実際のアカウントで確認済み：Muse、dots。未確認：Grok Bot、Claude Duet、アップロード式のアプリ。うまく入らないときは[インストールの説明（英語）](docs/install.md)へ。</sub>

## 下書きの前に、しっかり確認

<p align="center">
  <img src="assets/flow.ja.jpg" alt="Reply Like Me の流れ：背景をつかみ、差出人が誰か、詐欺でないか、対応済みか、自分への用件か、どれくらい大事かを確認してから、あなたの口調で下書きを書く" width="860">
</p>

テキストファイル 1 つだけで、サーバーはありません。メールが新しくどこかへ送られることもありません。「送って」と言うまで送信しません。

---

[例（英語・繁体字中国語）](examples/) · [仕組み（英語）](docs/how-it-works.md) · [インストールとテスト結果（英語）](docs/install.md) · [問題を報告する](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。独立したプロジェクトで、ここに挙げた企業との提携はありません。ロゴは各社のものです。アイコン：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）。Claude Duet のアイコンは [Anthropic 公式サイト](https://claude.com/resources/articles/claude-duet-waitlist-lifted)より。</sub>
