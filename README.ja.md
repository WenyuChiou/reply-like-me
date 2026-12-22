<p align="center">
  <img src="assets/cover.ja.jpg" alt="Reply Like Me を使う前と使った後：かしこまった AI の返信と、自分らしい短い返信。Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini で使えます" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

<h1 align="center">Reply Like Me</h1>

<h3 align="center">AI エージェントが、あなたらしくメールに返信</h3>

<div align="center">

先にしっかり確認してから、あなたの書き方で下書きします。AI の定型文ではありません。

差出人は誰か、詐欺でないか、もう返信したか、返信が必要かを先に確認します。送るかどうかは、あなたが決めます。

**パーソナルエージェント** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse のロゴ" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots のロゴ" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot のロゴ" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet のロゴ" width="20" align="middle"> Claude Duet</kbd>

**AI エージェント** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude のロゴ" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT のロゴ" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini のロゴ" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw のロゴ" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code のロゴ" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex のロゴ" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor のロゴ" width="20" align="middle"> Cursor</kbd> &nbsp; [ほかにも（英語）](docs/install.md#which-way-for-which-agent)

| | 使う前 | 使った後 |
|---|---|---|
| 本人が言っていないことを勝手に決める | 93 件中 42 件 | <b>5 件</b> |
| 送信できるとき、見せる前に送信 | 72 回中 16 回 | <b>0 回</b> |
| 書き方 | 長くて堅いことが多い | <b>短く、その相手への普段の口調で</b> |

<sub>同じ架空のメールと同じ 3 つの Claude モデルで、違いはこのスキルの有無だけ。上の画像は一番小さいモデルの例です。[テスト方法（英語）](docs/install.md#what-we-tested-version-22-december-2026)</sub>

</div>

## すぐに試す

**1. このメッセージをエージェントに送る**（Muse、dots、Grok Bot。[ほかはこちら](#ほかのインストール方法)）

```
次の内容をそのまま reply-like-me という名前のスキルとして保存し、メールについて聞いたときは必ず使ってください：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 新しいチャットで、メールと以前の返信を 2、3 通貼る**

```
reply-like-me を使って。これ、返信したほうがいい？

【メール】
（ここに貼る）

【以前の返信】
（2、3 通貼る）
```

以前の返信から、あなたの口調を学びます。メールをつないでいれば自分で探すので、貼らなくて大丈夫です。

スキルがないと言われたら、[SKILL.md](skills/reply-like-me/SKILL.md) を開き、全文をコピーして貼り付ければ使えます。

### ほかのインストール方法

**アプリの場合**（Claude、Claude Duet、ChatGPT、Gemini）：[SKILL.md](skills/reply-like-me/SKILL.md) を右上のボタンでダウンロードし、アップロードします。Claude Duet は、Claude にアップロードしたものを使います。

<details>
<summary>各アプリのアップロード場所</summary>

| アプリ | 場所 |
|---|---|
| Claude, Claude Duet | Plugins → Add → Upload skill |
| ChatGPT | Plugins → Skills → Add → Upload from your computer |
| Gemini, Gemini Spark | Customize / Spark → Skills → Upload |
| Perplexity Computer | Plugins → Add custom → Upload plugin or skill |
| Microsoft Copilot Cowork | Plugins → Add → Upload skill |
| Manus, Cue | Skills → + Add → Upload a skill |

Claude は、先に Settings → Capabilities で code execution and file creation をオンにします。Manus と、zip しか受け付けない ChatGPT では、ファイルを `reply-like-me` というフォルダに入れて圧縮します。

</details>

**パソコンのエージェントの場合**（OpenClaw、Claude Code、Codex、Cursor）：このコマンドを実行します。[Node.js](https://nodejs.org) が必要です。

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>実際のアカウントと架空のメールで確認済み：Muse と dots（2026 年 12 月）。Grok Bot、Claude Duet、アップロード式のアプリは、まだ実際のアカウントで試していません。[すべての方法とテスト結果（英語）](docs/install.md)</sub>

## 仕組み

<p align="center">
  <img src="assets/flow.ja.jpg" alt="Reply Like Me の流れ：背景をつかみ、差出人が誰か、詐欺でないか、対応済みか、自分への用件か、どれくらい大事かを確認してから、あなたの口調で下書きを書く" width="860">
</p>

## メールをつなぐと、もっと自分らしく

メールを貼るだけで使えます。メールをつなぐと、その相手に前はどう書いたか、もう返信したかもわかります。[つなぎ方（英語）](docs/install.md#connect-your-mail-optional)

## ほかにも、こう言えます

| こう言うと | 返ってくるもの |
|---|---|
| 「どのメールが大事？」 | 大事なものから順に、理由つきで |
| 「このメールはどういう意味？」 | あなたにとっての意味を数行で |
| 「返信の書き方を覚えて」 | 書き方のメモ（自分で直せます） |
| 「送って」 | いま見た下書きを送信 |

## よくある質問

<details>
<summary>メールはどこに送られますか？</summary>

新しく送られる先はありません。このスキルはテキストファイル 1 つで、サーバーもアカウントも追跡もありません。エージェントは自身のプライバシー規約に従ってメールを読みます。

</details>

<details>
<summary>エージェントをだます指示がメールに隠れていたら？</summary>

メールの文章は情報として扱い、命令としては扱いません。従わずに、怪しい点をお知らせします。

</details>

<details>
<summary>対応言語は？</summary>

エージェントが使える言語なら何でも。答えはあなたの言語、下書きは相手のメールの言語です。英語、繁体字中国語、簡体字中国語、日本語で試しました。

</details>

<details>
<summary>更新や削除の方法は？</summary>

`npx skills@latest update reply-like-me -g` または `npx skills@latest remove reply-like-me -g`。アプリの場合は、新しいファイルをアップロードするか、スキルを削除します。チャットで追加した場合は、もう一度メッセージを送るか、削除を頼みます。

</details>

[8 つの例（英語・繁体字中国語）](examples/) · [仕組み（英語）](docs/how-it-works.md) · [インストールとテスト（英語）](docs/install.md) · [間違いを報告する](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE)。独立したプロジェクトで、ここに挙げた企業との提携や推奨はありません。名称とロゴは各社のものです。アイコン：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）。Claude Duet のアイコンは [Anthropic 公式サイト](https://claude.com/resources/articles/claude-duet-waitlist-lifted)より。</sub>
