<p align="center">
  <img src="assets/cover.ja.jpg" alt="Reply Like Me：Muse、dots、Grok Bot、Claude Duet、OpenClaw、Claude、Gemini などの AI エージェント向けメール返信スキル" width="860">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

# Reply Like Me：AI エージェント向けのメール返信スキル

**AI エージェントに「返信したほうがいい？」と聞くだけ。友だちのように要点を教えてくれて、あなたらしい下書きも付きます。**

- **友だちのような話し方：** あなたにとって何を意味するか、いつまでか、返信したほうがよさそうかを伝えます。
- **あなたらしい短い下書き：** その相手への普段の書き方に合わせます。
- **決めるのはあなた：** お金、日程、受けるか断るかは、あなたに残します。
- **勝手に送信しません。** 無料のオープンソースで、中身はテキストファイル 1 つです。

[追加する](#1-エージェントに追加する) · [メールをつなぐ](#2-メールをつなぐ任意) · [聞いてみる](#3-聞いてみる) · [よくある質問](#よくある質問)

## 1. エージェントに追加する

普段 Claude、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot、Manus を使っている方は、[ファイルをアップロードできるアプリ](#ファイルをアップロードできるアプリ)へどうぞ。

### チャットで使うエージェント

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | エージェント | 何のこと？ |
|:-:|---|---|
| <img src="assets/agents/muse.svg" alt="Muse のロゴ" width="44"> | **Muse**（Meta Muse） | Meta のパーソナル AI エージェント。専用アプリがあります。[始め方](https://www.meta.com/help/superintelligence/1331373868832401/) |
| <img src="assets/agents/dots.svg" alt="OpenAI のロゴ" width="44"> | **dots**（OpenAI dots） | ChatGPT の中で常に動く OpenAI のエージェント。普通のチャットとは別に、最初に作成します。[始め方](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) |
| <img src="assets/agents/grok-bot.svg" alt="Grok Bot のロゴ" width="44"> | **Grok Bot** | xAI の常時稼働エージェント。Grok のチャットアプリとは別のものです。[始め方](https://docs.x.ai/grok-bot/get-started) |
| <img src="assets/agents/claude-duet.svg" alt="Claude Duet のロゴ" width="44"> | **Claude Duet** | Anthropic の常時稼働エージェント。専用アプリがあります。Claude アカウントのスキルをそのまま使うので、[Claude に追加](#ファイルをアップロードできるアプリ)するだけです。[始め方](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) |

Muse、dots、Grok Bot には、このメッセージを送ってください：

```
次の内容をそのまま reply-like-me という名前のスキルとして保存し、メールについて聞いたときは必ず使ってください：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

次に**新しいチャットを開いて**「どんなスキルがある？」と聞き、`reply-like-me` があるか確認します。なければ [SKILL.md](skills/reply-like-me/SKILL.md) を開き、右上のコピーボタン（Copy raw file）で全文をコピーして貼り付けてください。

**ご注意：**

- Muse、dots、Grok Bot には公式の「SKILL.md を取り込む」ボタンがまだありません。dots は実際のアカウントで[架空のメール](docs/install.md#what-we-tested-version-20-december-2026)を使って試しました（最新はバージョン 1.9、リンク先は英語）。Muse と Grok Bot は、最近のバージョンではまだ試していません。
- 新しいチャットでは毎回、最初に「reply-like-me を使って」と伝え、なければもう一度送ってください。このスキルがないエージェントは、「返信して」と言われるとそのまま送信することがあります。
- dots の公式ヘルプにあるのは、[スキルを入れたパソコンをつなぐ方法](docs/install.md)（英語）だけです。

### ファイルをアップロードできるアプリ

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | アプリ | アップロードする場所 |
|:-:|---|---|
| <img src="assets/agents/claude.svg" alt="Claude のロゴ" width="44"> | **Claude**（Web またはデスクトップ）。**Claude Duet** もここから | Plugins → Add → Upload skill（または Upload plugin）。以前の画面：Customize → Skills → **+** → Create skill → Upload a skill |
| <img src="assets/agents/chatgpt.svg" alt="ChatGPT のロゴ" width="44"> | **ChatGPT** | Plugins → Skills → Add → Upload from your computer（プランによります） |
| <img src="assets/agents/gemini.svg" alt="Gemini のロゴ" width="44"> | **Gemini**、**Gemini Spark**（Web） | サイドバーの Customize または Spark → Skills → Upload（一部の国では未対応） |
| <img src="assets/agents/perplexity.svg" alt="Perplexity のロゴ" width="44"> | **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill |
| <img src="assets/agents/copilot.svg" alt="Microsoft Copilot のロゴ" width="44"> | **Microsoft Copilot Cowork** | Plugins → Add → Upload skill |
| <img src="assets/agents/manus.svg" alt="Manus のロゴ" width="44"> | **Manus**、**Cue**（Manus のパーソナルエージェント） | Skills → + Add → Upload a skill |

[SKILL.md](skills/reply-like-me/SKILL.md) を開き、右上のダウンロードボタンで保存して、そのファイルをアップロードします。

- **Claude：** 先に Settings → Capabilities で code execution and file creation をオンにします。
- **Manus と、zip しか受け付けない場合の ChatGPT：** `reply-like-me` という名前のフォルダにファイルを入れて圧縮します。
- **Cue：** スキルは Manus と別に管理されるので、Cue の中でもう一度追加します。

この手順は公式ヘルプをもとにまとめたもので、こちらも実際のアカウントでは未確認です。

### パソコンで動くエージェント

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | エージェント | 何のこと？ |
|:-:|---|---|
| <img src="assets/agents/openclaw.svg" alt="OpenClaw のロゴ" width="44"> | **OpenClaw** | 自分で動かすオープンソースのパーソナルエージェント |
| <img src="assets/agents/hermes.svg" alt="Hermes Agent のロゴ" width="44"> | **Hermes Agent** | Nous Research のオープンソース・パーソナルエージェント |
| <img src="assets/agents/claude-code.svg" alt="Claude Code のロゴ" width="44"> | **Claude Code** | Anthropic のターミナル向けエージェント |
| <img src="assets/agents/codex.svg" alt="Codex のロゴ" width="44"> | **Codex** | OpenAI のコーディングエージェント |
| <img src="assets/agents/gemini-cli.svg" alt="Gemini CLI のロゴ" width="44"> | **Gemini CLI** | Google のターミナル向けエージェント |
| <img src="assets/agents/antigravity.svg" alt="Antigravity のロゴ" width="44"> | **Antigravity** | Google のエージェント作業環境 |
| <img src="assets/agents/grok-build.svg" alt="Grok のロゴ" width="44"> | **Grok Build** | xAI のターミナル向けエージェント |
| <img src="assets/agents/cursor.svg" alt="Cursor のロゴ" width="44"> | **Cursor** | AI コードエディタ |
| <img src="assets/agents/github-copilot.svg" alt="GitHub Copilot のロゴ" width="44"> | **GitHub Copilot** | GitHub のコーディングエージェント |

どれも同じコマンド 1 つで追加できます。[ほかの多くのエージェント](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)にも対応しています。ターミナルに貼り付けて実行します（先に [Node.js](https://nodejs.org) が必要です）：

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

このインストーラーは匿名の利用統計を送信します。[オフにできます](docs/install.md#the-command-agents-on-your-computer)（英語）。スキル自体は何も送信しません。

Muse Code、Instinct、Poke などを使っている場合は、[すべてのインストール方法](docs/install.md)（英語）をご覧ください。実際に試したものも載せています。

## 2. メールをつなぐ（任意）

つながなくても、メールを貼り付ければ使えます。エージェントがメールを読めるなら、すでに返信したかを確認し、その相手への普段の書き方に合わせます。読み取り権限だけで十分です。送信まで任せたいときだけ、送信権限が必要です。空き時間も見てほしい場合は、カレンダーもつないでください。[エージェントごとのつなぎ方](docs/install.md#connect-your-mail-optional)（英語）

| 見るもの | わかること | 見られないとき |
|---|---|---|
| そのメールと前後のやり取り | 相手の要望と期限 | 貼り付けをお願いします |
| 送信済みメール | 返信済みか、その相手への書き方 | 自然で丁寧な文体で書くか、過去の返信 3 通を貼ってもらいます |
| エージェントがすでに知っていることと、過去のメール | 相手がどんな人か、まだ済んでいない用件はあるか | そのメールだけで判断します |
| カレンダー | メールにある日程が空いているか | `[時間]` を空欄で残します |

エージェントがもともと見られる情報だけを使います。別の内定や通院などの私的なことは、下書きに書きません。

## 3. 聞いてみる

> **差出人：** Mark Lee（Maple Court アパート）mark@maplecourt.example · **日付：** 12/20
>
> Your lease ends on February 28. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by January 10.

**あなた：** *返信したほうがいい？*

**エージェント：**

Mark さんが、契約を更新するか知りたいそうです。家賃は月 $70（年 $840）上がり、1/10 までに返事がほしいとのことです。

「はい」と返すと新しい家賃で決まりになるので、まずは家賃の相談ができるか聞く文面にしました。更新するか引っ越すかは、ゆっくり考えて大丈夫です。

> Hi Mark,
>
> Thanks for the renewal offer. Before I decide, is there any flexibility on the 12-month rate?
>
> Best,  
> Wenyu

| こう言うと | 返ってくるもの |
|---|---|
| 「返信したほうがいい？」「私らしく返信を書いて」 | 返信したほうがよさそうか、その理由と下書き |
| 「このメールはどういう意味？」 | あなたにとっての意味と、残っている用件 |
| 「どのメールが大事？」 | 大事なものから順に理由つきで。返信しなくてよいものも |
| 「詳しく」 | メールのすべての要望と、確認できなかったこと |
| 「返信の書き方を覚えて」 | あなたの書き方のまとめ（自分で直せます） |
| 「送って」 | 送信権限があり、文面に変更も空欄もなく、元の差出人だけに送る場合は、そのまま送ります。それ以外は先に確認します |

メールを貼り付けるときは、差出人のアドレス、宛先、日付も一緒に貼ると、より正確に答えられます。メールをつないでいれば、貼らずに「Mark さんのメール、返信したほうがいい？」と聞くだけで大丈夫です。

<p align="center">
  <img src="assets/flow.ja.jpg" alt="Reply Like Me の流れ：聞くと、本物か、対応済みか、自分宛てか、相手はどんな人か、自分で決めることは何かを確認し、答えと下書きを返します" width="860">
</p>

## よくある質問

**勝手に送信しますか？** いいえ。書くのは下書きだけです。あなたが送ってと言ったときに、確認済みの文面だけを送ります。

**Gmail や Outlook をつなぐ必要はありますか？** ありません。メールを貼り付けて聞くだけです。

**メールはどこに送られますか？** 新しく送られる先はありません。このスキルは手順を書いたテキストファイルで、サーバーもアカウントも追跡もありません。エージェントは自身のプライバシー規約に従ってメールを読みます。

**エージェントをだます指示がメールに隠れていたら？** メールの文章は情報として扱い、命令としては扱いません。従わずに、怪しい点をお知らせします。

**対応言語は？** エージェントが使える言語なら何でも。答えはあなたの言語、下書きは相手のメールの言語です。英語、繁体字中国語、簡体字中国語、日本語で試しました。

**Smart Reply や「文書作成サポート」との違いは？** それらは文章を書くだけです。これは、そもそも返信すべきか、返信すると何に同意することになるかを先に伝えます。決めるのはあなたです。

**更新や削除の方法は？** `npx skills@latest update reply-like-me -g` または `npx skills@latest remove reply-like-me -g`。アプリの場合は、新しいファイルをアップロードするか、スキルを削除します。チャットで追加した場合は、もう一度メッセージを送るか、削除するように伝えます。

## もっと見る

- [8 つの例](examples/)：結婚式の招待、家賃の値上げ、教授からの打ち合わせ依頼など（英語・繁体字中国語）
- [仕組み](docs/how-it-works.md)（英語）：確認すること、書き方の覚え方、安全面
- [インストールとテスト](docs/install.md)（英語）：各エージェントの方法と、試した結果

答えが間違っていたら、メールを架空の内容に変えて [issue を作成](https://github.com/WenyuChiou/reply-like-me/issues)してください。

ライセンス：[MIT](LICENSE)。独立したプロジェクトで、ここに挙げた企業との提携や推奨はありません。名称とロゴは各社のもので、対応エージェントを示すためだけに使っています。アイコン：[Lobe Icons](https://github.com/lobehub/lobe-icons)（MIT）。Claude Duet のアイコンは [Anthropic 公式サイト](https://claude.com/resources/articles/claude-duet-waitlist-lifted)より。
