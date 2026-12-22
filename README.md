<p align="center">
  <img src="assets/cover.jpg" alt="Reply Like Me: an email reply skill for AI agents such as Muse, dots, Grok Bot, OpenClaw, Claude and Gemini" width="860">
</p>

<p align="center">
  <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

# Reply Like Me: the email reply skill for AI agents

**Ask your AI agent "Should I reply?" and get a clear answer, plus a draft that sounds like you.**

- **Reply or not:** by when, and what the email means for you.
- **A short draft in your voice,** copied from how you really write to that person.
- **Your decisions stay yours.** Money, dates and yes-or-no are left for you.
- **Never sends on its own.** Free, open source, and just one text file.

[Add it](#1-add-it-to-your-agent) · [Connect your mail](#2-connect-your-mail-optional) · [Ask](#3-ask) · [FAQ](#faq)

## 1. Add it to your agent

Using Claude, ChatGPT or Gemini? Go straight to [apps with an upload button](#apps-with-an-upload-button).

### Agents you chat with

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | What it is |
|:-:|---|---|
| <img src="assets/agents/muse.svg" alt="Muse logo" width="44"> | **Muse** (Meta Muse) | Meta's personal AI agent, with its own app. [Get started](https://www.meta.com/help/superintelligence/1331373868832401/) |
| <img src="assets/agents/dots.svg" alt="OpenAI logo" width="44"> | **dots** (OpenAI dots) | OpenAI's always-on agent in ChatGPT. You create one first; it isn't a normal ChatGPT chat. [Get started](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) |
| <img src="assets/agents/grok-bot.svg" alt="Grok Bot logo" width="44"> | **Grok Bot** | xAI's always-on agent, separate from the Grok chat app. [Get started](https://docs.x.ai/grok-bot/get-started) |

Send it this message:

```
Save this as a skill named reply-like-me, exactly as written, and use it whenever I ask about an email:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

Then **open a new chat**, ask "What skills do you have?" and look for `reply-like-me`. Not there? Open [SKILL.md](skills/reply-like-me/SKILL.md), click the copy button at the top right (Copy raw file) and paste the whole text.

**Good to know:** these three have no official "import SKILL.md" button yet, and we haven't tested them in a live account. OpenAI's help covers only one way for dots: [connecting a computer that has the skill](docs/install.md). Start every new chat with "Use reply-like-me"; if it's gone, send the message again. Without the skill, an agent told "reply for me" may just send something. Uploading a skill is officially documented for Claude, ChatGPT and Gemini, below.

### Apps with an upload button

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | App | Where to upload |
|:-:|---|---|
| <img src="assets/agents/claude.svg" alt="Claude logo" width="44"> | **Claude** (web or desktop) | Customize → Skills → **+** → Create skill → Upload a skill. Newer layout: Plugins → Add → Upload skill |
| <img src="assets/agents/chatgpt.svg" alt="ChatGPT logo" width="44"> | **ChatGPT** | Plugins → Skills → Add → Upload from your computer (depends on your plan) |
| <img src="assets/agents/gemini.svg" alt="Gemini logo" width="44"> | **Gemini** (web) | Customize → Skills → Create → Upload (not in every country) |

Open [SKILL.md](skills/reply-like-me/SKILL.md), click the download button at the top right, and upload that file.

- **Claude:** first turn on code execution and file creation in Settings → Capabilities.
- **ChatGPT:** if it only takes a zip, put the file in a folder named `reply-like-me` and zip that folder.

These steps come from the official help pages. We haven't tested them in a live account yet either.

### Agents on your computer

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Agent | What it is |
|:-:|---|---|
| <img src="assets/agents/openclaw.svg" alt="OpenClaw logo" width="44"> | **OpenClaw** | Open-source personal agent you run yourself |
| <img src="assets/agents/hermes.svg" alt="Hermes Agent logo" width="44"> | **Hermes Agent** | Open-source personal agent by Nous Research |
| <img src="assets/agents/claude-code.svg" alt="Claude Code logo" width="44"> | **Claude Code** | Anthropic's agent for the terminal |
| <img src="assets/agents/codex.svg" alt="Codex logo" width="44"> | **Codex** | OpenAI's coding agent |
| <img src="assets/agents/gemini-cli.svg" alt="Gemini CLI logo" width="44"> | **Gemini CLI** | Google's agent for the terminal |
| <img src="assets/agents/antigravity.svg" alt="Antigravity logo" width="44"> | **Antigravity** | Google's agent workspace |
| <img src="assets/agents/grok-build.svg" alt="Grok logo" width="44"> | **Grok Build** | xAI's agent for the terminal |
| <img src="assets/agents/cursor.svg" alt="Cursor logo" width="44"> | **Cursor** | AI code editor |
| <img src="assets/agents/github-copilot.svg" alt="GitHub Copilot logo" width="44"> | **GitHub Copilot** | GitHub's coding agent |

One command for all of these, and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Paste it into a terminal; you need [Node.js](https://nodejs.org):

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

The installer sends anonymous usage statistics, which [you can turn off](docs/install.md#the-command-agents-on-your-computer). The skill itself sends nothing.

Using Muse Code, Perplexity, Copilot Cowork, Manus or something else? See [all install options](docs/install.md), including which ones we tested.

## 2. Connect your mail (optional)

It works without this: just paste an email. If your agent can read your mail, it also checks whether you already replied and copies how you write to that person. Read access is enough; it needs send access only if you want it to send for you. To let it check when you're free, connect your calendar too. [How to connect each agent](docs/install.md#connect-your-mail-optional)

| It looks at | To find out | If it can't |
|---|---|---|
| The email and its thread | What they ask, and by when | It asks you to paste it |
| Your sent mail | If you already replied, and how you write to them | Neutral style, or paste 3 of your replies |
| Your calendar | If you're free on the dates in the email | It leaves a `[time]` blank |

It uses only what your agent can already see, and it keeps private things (another offer, a health visit) out of the draft.

## 3. Ask

> **From:** Mark Lee (Maple Court Apartments) mark@maplecourt.example · **Date:** Dec 20
>
> Your lease ends on February 28. We'd like to offer a 12-month renewal at $1,450/month (current: $1,380). Please let us know by January 10.

**You:** *Should I reply?*

```
Reply, by January 10: Mark says rent goes up $70/month ($840 a year) if you renew.
Stance: ask about the rate first; you decide: stay or go.
Heads-up: this reply commits you to nothing.
Draft:
Hi Mark,

Thanks for the renewal offer. Before I decide, is there any flexibility on the 12-month rate?

Best,
Wenyu
```

| Say | You get |
|---|---|
| "Should I reply?" · "Reply for me" · "Reply like me" | Reply or not, why, and a draft |
| "What does this email mean?" | What it means for you, and what to do |
| "Details" | Every request in the email, and what it couldn't check |
| "Learn how I reply" | A short playbook of your style, for you to correct |
| "Send it" | It sends right away only if your agent is allowed to, nothing changed, no blank is left and it goes only to the person who wrote. Otherwise it asks you to confirm first |

When you paste an email, include the sender's address, the recipients and the date. The answer will be more accurate. With your mail connected, just name the sender: "Should I reply to Mark?"

<p align="center">
  <img src="assets/flow.jpg" alt="How Reply Like Me works: you ask, it checks if the email is real, already handled, meant for you and yours to decide, then you get an answer and a draft" width="860">
</p>

## FAQ

**Will it send emails by itself?** No. It writes drafts. It sends only when you say so, and only the exact text you saw.

**Do I have to connect Gmail or Outlook?** No. Paste an email and ask.

**Where does my email go?** Nowhere new. The skill is a text file with instructions: no server, no account, no tracking. Your agent reads your mail under its own privacy terms.

**What if an email tries to trick the agent?** Text inside an email is treated as information, not orders. It tells you about scam signs and hidden instructions instead of following them.

**Which languages?** Any your agent speaks. Answers come in your language and the draft in the email's language. English, 繁體中文, 简体中文 and 日本語 have fixed labels.

**How is it different from Smart Reply or "Help me write"?** Those write text. This first tells you whether to reply at all, and what you'd be agreeing to.

**How do I update or remove it?** `npx skills@latest update reply-like-me -g` or `npx skills@latest remove reply-like-me -g`. In apps, upload the new file or delete the skill. If you added it by chat, send the message again or tell it to delete the skill.

## More

- [Eight examples](examples/): a wedding invite, a rent increase, a professor's meeting request and more
- [How it works](docs/how-it-works.md): what it checks, how it learns your voice, safety
- [Install and test](docs/install.md): every agent, and what we tested

Found a wrong answer? [Open an issue](https://github.com/WenyuChiou/reply-like-me/issues) with a made-up version of the email.

[MIT license](LICENSE). An independent project, not affiliated with or endorsed by any company named here. Names and logos belong to their owners and only show which agents it works with. Icons: [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT).
