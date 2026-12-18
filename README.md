<p align="center">
  <img src="assets/cover.png" alt="Reply Like Me" width="720">
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me

**Replies the way you would.** An Agent Skill for personal agents like Meta Muse, OpenClaw and Claude.

- Tells you if an email needs a reply, and why it matters to you.
- Writes a short draft that sounds like you.
- No setup. Drafts only, never sends.

## Example

> **From:** Mark Lee (Maple Court Apartments)
>
> Your lease ends on May 31. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by March 15.

**You:** *Should I reply?*

```
Reply before March 15: rent goes up $70/month if you renew.
Stance: say you'd like to stay and ask about the rate; you decide: your ceiling.
Draft:
Hi Mark,

Thanks for the renewal offer. I'd like to stay. Is there any flexibility on the 12-month rate?

Best,
Wenyu
```

## Install

| Agent | How |
|---|---|
| Claude Code, OpenClaw, other skill agents | `npx skills@latest add WenyuChiou/reply-like-me` |
| Claude app | Zip `skills/reply-like-me`, upload it in Settings → Capabilities → Skills |
| Meta Muse | Paste the body of [SKILL.md](skills/reply-like-me/SKILL.md) into its custom instructions |

Then ask about any email: **"Should I reply?"**

## More

- [Examples](examples/): eight made-up emails, from wedding invites to rent increases
- [How it works](docs/how-it-works.md): what to say, how it learns your voice, safety
- [Install and test](docs/install.md)
- License: [MIT](LICENSE)
