<p align="center">
  <img src="assets/cover.png" alt="Reply Like Me" width="720">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me

**Replies the way you would.** 给 personal agent 用的 Agent Skill，例如 Meta Muse、OpenClaw、Claude。

- 告诉你一封信要不要回，以及它对你为什么重要。
- 写一份像你写的短草稿。
- 不用设置。只写草稿，不会寄出。

## 示例

> **寄件人：** Mark Lee（Maple Court 公寓）
>
> Your lease ends on May 31. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by March 15.

**你：** *这封要不要回？*

```
要回，3/15 前：续约的话每月房租涨 $70。
态度：说想续住，问价格能不能谈；要你决定：可以接受的上限。
草稿：
Hi Mark,

Thanks for the renewal offer. I'd like to stay. Is there any flexibility on the 12-month rate?

Best,
Wenyu
```

## 安装

| Agent | 做法 |
|---|---|
| Claude Code、OpenClaw 等支持 skill 的 agent | `npx skills@latest add WenyuChiou/reply-like-me` |
| Claude app | 把 `skills/reply-like-me` 压成 zip，在 Settings → Capabilities → Skills 上传 |
| Meta Muse | 把 [SKILL.md](skills/reply-like-me/SKILL.md) 的内文贴到自订指示 |

装好后，对任何一封信问：**「这封要不要回？」**

## 更多

- [示例](examples/)：八封虚构的信，从婚礼邀请到房租调涨
- [怎么运作](docs/how-it-works.md)（英文）：怎么说、怎么学你的口气、安全
- [安装和测试](docs/install.md)
- 授权：[MIT](LICENSE)
