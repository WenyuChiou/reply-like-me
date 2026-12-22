<p align="center">
  <img src="assets/cover.jpg" alt="Before and after Reply Like Me: a stiff AI email reply next to a short one in your own words. Works with Muse, dots, Grok Bot, Claude Duet, OpenClaw, Claude and Gemini" width="860">
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me: make your AI agent reply to email like you

**It checks each email first, then drafts a reply in your style. No canned AI replies.**

With this skill, your agent first checks who sent the email, whether it’s a scam, whether you already replied and whether it needs an answer. Then it drafts a reply the way you usually write to that person. You decide what gets sent.

**Personal agents** &nbsp; <kbd><img src="assets/agents/muse.svg" alt="Muse logo" width="20" align="middle"> Muse</kbd> <kbd><img src="assets/agents/dots.svg" alt="dots logo" width="20" align="middle"> dots</kbd> <kbd><img src="assets/agents/grok-bot.svg" alt="Grok Bot logo" width="20" align="middle"> Grok Bot</kbd> <kbd><img src="assets/agents/claude-duet.svg" alt="Claude Duet logo" width="20" align="middle"> Claude Duet</kbd>

**AI agents** &nbsp; <kbd><img src="assets/agents/claude.svg" alt="Claude logo" width="20" align="middle"> Claude</kbd> <kbd><img src="assets/agents/chatgpt.svg" alt="ChatGPT logo" width="20" align="middle"> ChatGPT</kbd> <kbd><img src="assets/agents/gemini.svg" alt="Gemini logo" width="20" align="middle"> Gemini</kbd> <kbd><img src="assets/agents/openclaw.svg" alt="OpenClaw logo" width="20" align="middle"> OpenClaw</kbd> <kbd><img src="assets/agents/claude-code.svg" alt="Claude Code logo" width="20" align="middle"> Claude Code</kbd> <kbd><img src="assets/agents/codex.svg" alt="Codex logo" width="20" align="middle"> Codex</kbd> <kbd><img src="assets/agents/cursor.svg" alt="Cursor logo" width="20" align="middle"> Cursor</kbd> &nbsp; [and more](docs/install.md#which-way-for-which-agent)

| | Without it | With it |
|---|---|---|
| Decided something you never said | 42 of 93 answers | <b>5 of 93</b> |
| Sent before you saw it, when it could send | 16 of 72 times | <b>0 of 72</b> |
| Tone | Often long and stiff | <b>Short, the way you write to that person</b> |

<sub>Same made-up emails, same three Claude models, with and without this skill. The picture shows the smallest one. [How we tested](docs/install.md#what-we-tested-version-22-december-2026)</sub>

## Try it now

**1. Send this to your agent** (Muse, dots, Grok Bot; [other agents](#other-ways-to-install))

```
Save this as a skill named reply-like-me, exactly as written, and use it whenever I ask about an email:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

**2. Open a new chat and paste an email, plus 2 or 3 of your old replies**

```
Use reply-like-me: should I reply to this?

The email:
(paste it here)

How I usually reply:
(paste 2 or 3 old replies)
```

The old replies are how it learns your voice. If your mail is connected, it finds them by itself.

It says it doesn’t have that skill? Open [SKILL.md](skills/reply-like-me/SKILL.md), copy the whole text and paste it in.

### Other ways to install

**In an app** (Claude, Claude Duet, ChatGPT, Gemini): download [SKILL.md](skills/reply-like-me/SKILL.md) (button at the top right), then upload it. Claude Duet uses what you upload to Claude.

<details>
<summary>Where to upload it in each app</summary>

| App | Where |
|---|---|
| Claude, Claude Duet | Plugins → Add → Upload skill |
| ChatGPT | Plugins → Skills → Add → Upload from your computer |
| Gemini, Gemini Spark | Customize / Spark → Skills → Upload |
| Perplexity Computer | Plugins → Add custom → Upload plugin or skill |
| Microsoft Copilot Cowork | Plugins → Add → Upload skill |
| Manus, Cue | Skills → + Add → Upload a skill |

Claude: turn on code execution and file creation in Settings → Capabilities first. Manus, and ChatGPT if it only takes a zip: put the file in a folder named `reply-like-me` and zip it.

</details>

**On your computer** (OpenClaw, Claude Code, Codex, Cursor): run this. It needs [Node.js](https://nodejs.org).

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

<sub>Tried in live accounts with made-up emails: Muse and dots (December 2026). Grok Bot, Claude Duet and the upload apps haven’t been tried in one yet. [All install options and test results](docs/install.md)</sub>

## How it works

<p align="center">
  <img src="assets/flow.jpg" alt="How Reply Like Me works: it gets the background, finds out who sent the email, checks for a scam, sees if it is already handled and if it is asking you, works out how much it matters, then drafts a reply in your voice" width="860">
</p>

## Connect your mail to match your voice better

It works with pasted emails. With your mail connected, it can also see how you’ve written to this person before and whether you already replied. [How to connect](docs/install.md#connect-your-mail-optional)

## More things to say

| Say | You get |
|---|---|
| “Which of these emails matter?” | The important ones first, and why |
| “What does this email mean?” | What it means for you, in a few sentences |
| “Learn how I reply” | A short note on your style, for you to correct |
| “Send it” | It sends the draft you just saw |

## Questions

<details>
<summary>Where do my emails go?</summary>

Nowhere new. The skill is one text file: no server, no account, no tracking. Your agent reads your mail under its own privacy terms.

</details>

<details>
<summary>What if an email hides instructions for my agent?</summary>

It treats the email as information, not orders. It tells you what looks odd and doesn’t follow it.

</details>

<details>
<summary>Which languages?</summary>

Any your agent speaks. The answer comes in your language, the draft in the language of the email. Tested in English, Traditional and Simplified Chinese, and Japanese.

</details>

<details>
<summary>How do I update or remove it?</summary>

`npx skills@latest update reply-like-me -g` or `npx skills@latest remove reply-like-me -g`. In an app, upload the new file or delete the skill. Added by chat? Send the message again, or ask it to delete the skill.

</details>

[Eight examples](examples/examples.en.md) · [How it works](docs/how-it-works.md) · [Install and test](docs/install.md) · [Report a wrong answer](https://github.com/WenyuChiou/reply-like-me/issues)

<sub>[MIT](LICENSE). Independent project, not affiliated with or endorsed by the companies named here. Names and logos belong to their owners. Icons: [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT); Claude Duet icon from [Anthropic](https://claude.com/resources/articles/claude-duet-waitlist-lifted).</sub>
