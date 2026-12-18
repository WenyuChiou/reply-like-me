<p align="center">
  <img src="assets/cover.png" alt="Reply Like Me" width="720">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>繁體中文</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me

**Replies the way you would.** 給 personal agent 用的 Agent Skill，例如 Meta Muse、OpenClaw、Claude。

- 告訴你一封信要不要回，以及它對你為什麼重要。
- 寫一份像你寫的短草稿。
- 不用設定。只寫草稿，不會寄出。

## 範例

> **寄件人：** Mark Lee（Maple Court 公寓）
>
> Your lease ends on May 31. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by March 15.

**你：** *這封要不要回？*

```
要回，3/15 前：續約的話每月房租漲 $70。
態度：說想續住，問價格能不能談；要你決定：可以接受的上限。
草稿：
Hi Mark,

Thanks for the renewal offer. I'd like to stay. Is there any flexibility on the 12-month rate?

Best,
Wenyu
```

## 安裝

| Agent | 做法 |
|---|---|
| Claude Code、OpenClaw 等支援 skill 的 agent | `npx skills@latest add WenyuChiou/reply-like-me` |
| Claude app | 把 `skills/reply-like-me` 壓成 zip，在 Settings → Capabilities → Skills 上傳 |
| Meta Muse | 把 [SKILL.md](skills/reply-like-me/SKILL.md) 的內文貼到自訂指示 |

裝好後，對任何一封信問：**「這封要不要回？」**

## 更多

- [範例](examples/examples.zh-TW.md)：八封虛構的信，從婚禮邀請到房租調漲
- [怎麼運作](docs/how-it-works.zh-TW.md)：怎麼說、怎麼學你的口氣、安全
- [安裝和測試](docs/install.md)
- 授權：[MIT](LICENSE)
