<p align="center">
  <img src="assets/cover.ja.jpg" alt="Reply Like Me を使う前と使った後：かしこまった AI の返信と、自分らしい短い返信。Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini で使えます" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

# Reply Like Me：AI エージェントのメール返信を、自分らしく

**AI の返信は速い。でも、相手には本人じゃないとすぐわかります。**

この無料スキルを入れると、エージェントがその相手への普段の書き方を見てから、同じ調子で下書きします。送るかどうかは、あなた次第です。

| | 使う前 | 使った後 |
|---|---|---|
| 書き方 | 長くて丁寧すぎる、いかにも AI | <b>短く、その相手への普段の調子で</b> |
| 見せる前に送信 | 72 回中 16 回 | <b>0 回</b> |
| 日程を勝手に約束 | 6 回中 5 回 | <b>0 回</b> |

<sub>同じ架空のメール、同じ 3 つの Claude モデルで、送信もできる状態です。違いはこのスキルの有無だけ。上の画像は一番小さいモデルの例です。[テスト方法（英語）](docs/install.md#what-we-tested-version-21-december-2026)</sub>

## すぐに試す

**1. このメッセージをエージェントに送る**（Muse、dots、Grok Bot）

```
次の内容をそのまま reply-like-me という名前のスキルとして保存し、メールについて聞いたときは必ず使ってください：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. 新しいチャットを開き、メールを貼って聞く**

```
reply-like-me を使って。これ、返信したほうがいい？
```

スキルがないと言われたら、[SKILL.md](skills/reply-like-me/SKILL.md) を開き、全文をコピーして貼り付ければ使えます。

## 仕組み

<p align="center">
  <img src="assets/flow.ja.jpg" alt="Reply Like Me の流れ：メールを読む、相手は誰か、本物か、対応済みか、自分宛てか、どれくらい大事かを確認し、最後にあなたの調子で下書きを書く。詐欺、返信済み、CC だけ、営業のメールは途中で止まる" width="860">
</p>

## どのエージェントを使っていますか？

### 上のメッセージを送る

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/muse.svg" alt="Muse のロゴ" width="56"><br><b>Muse</b><br><sub>Meta のパーソナル AI</sub></td>
<td align="center" width="33%"><img src="assets/agents/dots.svg" alt="dots のロゴ" width="56"><br><b>dots</b><br><sub>OpenAI の常時稼働エージェント</sub></td>
<td align="center" width="33%"><img src="assets/agents/grok-bot.svg" alt="Grok Bot のロゴ" width="56"><br><b>Grok Bot</b><br><sub>xAI の常時稼働エージェント</sub></td>
</tr>
</table>

### ファイルを 1 つアップロード

[SKILL.md](skills/reply-like-me/SKILL.md) を右上のボタンでダウンロードし、アプリにアップロードします。

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/claude.svg" alt="Claude のロゴ" width="56"><br><b>Claude</b><br><sub>Anthropic</sub></td>
<td align="center" width="33%"><img src="assets/agents/claude-duet.svg" alt="Claude Duet のロゴ" width="56"><br><b>Claude Duet</b><br><sub>Claude と共通</sub></td>
<td align="center" width="33%"><img src="assets/agents/chatgpt.svg" alt="ChatGPT のロゴ" width="56"><br><b>ChatGPT</b><br><sub>OpenAI</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/gemini.svg" alt="Gemini のロゴ" width="56"><br><b>Gemini</b><br><sub>Google、Spark も</sub></td>
<td align="center" width="33%"><img src="assets/agents/perplexity.svg" alt="Perplexity のロゴ" width="56"><br><b>Perplexity</b><br><sub>Computer</sub></td>
<td align="center" width="33%"><img src="assets/agents/copilot.svg" alt="Copilot のロゴ" width="56"><br><b>Copilot</b><br><sub>Microsoft Cowork</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/manus.svg" alt="Manus のロゴ" width="56"><br><b>Manus</b><br><sub>Cue も</sub></td>
</tr>
</table>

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

### コマンドを 1 行実行

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<table>
<tr>
<td align="center" width="33%"><img src="assets/agents/openclaw.svg" alt="OpenClaw のロゴ" width="56"><br><b>OpenClaw</b><br><sub>オープンソース</sub></td>
<td align="center" width="33%"><img src="assets/agents/hermes.svg" alt="Hermes Agent のロゴ" width="56"><br><b>Hermes Agent</b><br><sub>Nous Research</sub></td>
<td align="center" width="33%"><img src="assets/agents/claude-code.svg" alt="Claude Code のロゴ" width="56"><br><b>Claude Code</b><br><sub>Anthropic</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/codex.svg" alt="Codex のロゴ" width="56"><br><b>Codex</b><br><sub>OpenAI</sub></td>
<td align="center" width="33%"><img src="assets/agents/gemini-cli.svg" alt="Gemini CLI のロゴ" width="56"><br><b>Gemini CLI</b><br><sub>Google</sub></td>
<td align="center" width="33%"><img src="assets/agents/antigravity.svg" alt="Antigravity のロゴ" width="56"><br><b>Antigravity</b><br><sub>Google</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="assets/agents/grok-build.svg" alt="Grok Build のロゴ" width="56"><br><b>Grok Build</b><br><sub>xAI</sub></td>
<td align="center" width="33%"><img src="assets/agents/cursor.svg" alt="Cursor のロゴ" width="56"><br><b>Cursor</b><br><sub>コードエディタ</sub></td>
<td align="center" width="33%"><img src="assets/agents/github-copilot.svg" alt="GitHub Copilot のロゴ" width="56"><br><b>GitHub Copilot</b><br><sub>GitHub</sub></td>
</tr>
</table>

[Node.js](https://nodejs.org) が必要です。[ほかの多くのエージェント](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)でも使えます。

<sub>実際のアカウントと架空のメールで確認済み：Muse と dots（2026 年 12 月）。Grok Bot とアップロード式のアプリは、まだ実際のアカウントで試していません。[すべての方法とテスト結果（英語）](docs/install.md)</sub>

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
