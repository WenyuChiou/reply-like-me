<p align="center">
  <img src="assets/cover.png" alt="Reply Like Me" width="720">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

# Reply Like Me

**Replies the way you would.** Meta Muse、OpenClaw、Claude などのパーソナルエージェント向け Agent Skill です。

- メールに返信が必要か、なぜあなたに関係があるかを教えます。
- あなたらしい短い下書きを書きます。
- 設定不要。下書きだけで、勝手に送信しません。

## 例

> **差出人：** Mark Lee（Maple Court アパート）
>
> Your lease ends on May 31. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by March 15.

**あなた：** *返信したほうがいい？*

```
3/15 までに返信：更新すると家賃が月 $70 上がります。
方針：住み続けたいと伝え、家賃の相談ができるか聞く。決めること：上限額。
下書き：
Hi Mark,

Thanks for the renewal offer. I'd like to stay. Is there any flexibility on the 12-month rate?

Best,
Wenyu
```

## インストール

| エージェント | 方法 |
|---|---|
| Claude Code、OpenClaw などスキル対応エージェント | `npx skills@latest add WenyuChiou/reply-like-me` |
| Claude アプリ | `skills/reply-like-me` を zip にして Settings → Capabilities → Skills からアップロード |
| Meta Muse | [SKILL.md](skills/reply-like-me/SKILL.md) の本文をカスタム指示に貼り付け |

あとはメールについて **「返信したほうがいい？」** と聞くだけです。

## もっと見る

- [例](examples/)：結婚式の招待から家賃の値上げまで、架空のメール 8 通（英語・繁体字中国語）
- [仕組み](docs/how-it-works.md)：話しかけ方、口調の覚え方、安全面（英語）
- [インストールとテスト](docs/install.md)（英語）
- ライセンス：[MIT](LICENSE)
