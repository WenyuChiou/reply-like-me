# Install and test

[← Back to README](../README.md) · [繁體中文](install.zh-TW.md)

Reply Like Me is one file, [`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md), in the open [Agent Skills](https://agentskills.io) format. No server, no account, no API key.

Menus and paths below were checked in December 2026. They change often, so follow the linked page if yours looks different.

## Which way for which agent

| Agent | How to add it | Where this comes from |
|---|---|---|
| **Muse** (Meta) | Send the message below | Meta documents pasting a SKILL.md or a GitHub link into chat [for device skills](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/skills/README.md), not for skills in general. Not tested by us in a live account |
| **dots** (OpenAI) | Send the message below. Or [connect a computer](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) that has the skill installed | Official docs cover only the connected-computer way. Not tested by us in a live account |
| **Grok Bot** (xAI) | Send the message below, then check Connect apps → Private skills | [Official docs](https://docs.grok.com/grok-bot/skills-routines-and-automations): a Bot can save a skill from chat. Not tested by us in a live account |
| **Claude** (web, desktop) | Upload `SKILL.md`: Customize → Skills → + → Create skill → Upload a skill, or Plugins → Add → Upload skill | [Official docs](https://claude.com/docs/skills/how-to). Turn on code execution and file creation in Settings → Capabilities first |
| **ChatGPT** | Plugins → Skills → Add → Upload from your computer. If it only takes a zip, put the file in a folder named `reply-like-me` and zip that folder | [Official help](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). Depends on your plan |
| **Gemini** (web) | Customize → Skills → Create → Upload | [Official help](https://support.google.com/gemini/answer/17094296). Not in every country |
| **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill | [Official help](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| **Microsoft Copilot Cowork** | Plugins → Add → Upload | [Official docs](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) |
| **Manus** | Skills → + Add → Upload a skill | [Official help](https://help.manus.im/en/articles/14753565-how-to-share-and-use-skills-in-manus) |
| **Claude Code, OpenClaw, Codex, Gemini CLI** | The command below | Installed and loaded in our own test |
| **Hermes Agent, Antigravity, Grok Build, Cursor, GitHub Copilot, Muse Code** and [others](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | The command below | The files land where each agent's docs say to put skills; we didn't start these agents |
| **Anything else** | Paste the text of `SKILL.md`, below the second `---`, into the agent's instructions | Works for any agent that follows instructions |

### The message (Muse, dots, Grok Bot)

```
Save this as a skill named reply-like-me, exactly as written, and use it whenever I ask about an email:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

If it can't open links, open `SKILL.md`, click the copy button at the top right (Copy raw file) and paste the whole text. In a new chat, start with "Use reply-like-me"; if it's gone, send the message again.

### The command (agents on your computer)

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

It asks which agents to install for. `-g` means for all your projects. The [installer](https://github.com/vercel-labs/skills) sends anonymous usage statistics; put `DISABLE_TELEMETRY=1` in front to turn that off.

By hand: copy the `skills/reply-like-me` folder to one of these.

| Agent | Folder |
|---|---|
| Codex, Gemini CLI, Grok Build, Muse Code, OpenClaw | `~/.agents/skills/` |
| Claude Code | `~/.claude/skills/` |
| OpenClaw (its own folder) | `~/.openclaw/skills/` |
| Hermes Agent | `~/.hermes/skills/` |
| Antigravity | `~/.gemini/config/skills/` |

## Connect your mail (optional)

Read access is enough. It needs send access only if you want it to send for you; some agents don't offer read-only.

To let it check when you're free, connect your calendar too. In some agents, mail and calendar are separate.

| Agent | Where |
|---|---|
| Muse | Settings → Connectors for mail and calendar, or say "Connect my Gmail" ([help](https://www.meta.com/help/superintelligence/1687253048996149/)) |
| dots, ChatGPT | Plugins, then add Gmail or Outlook, and your calendar |
| Grok Bot | Connect apps ([Gmail](https://docs.grok.com/grok/connectors/gmail-google-calendar), [Outlook](https://docs.grok.com/grok/connectors/outlook)) |
| Claude | Connectors, then add Gmail and Google Calendar, or Microsoft 365 |
| Gemini | Your profile picture → Connected Apps → Google Workspace ([help](https://support.google.com/gemini/answer/15229592)) |
| Agents on your computer | Any mail tool or MCP server that can search and read mail; add a calendar one to check free time |

If your agent can read your inbox but not your sent mail, it can't tell whether you already replied. It should then say `Couldn't check:`.

## Check it works

1. Open a new chat, ask "What skills do you have?" and look for `reply-like-me`. "Saved!" in the same chat doesn't count.
2. Paste example 2 from [the examples](../examples/examples.en.md) and ask "Should I reply?" You should get the short answer right away, with no questions first. A last line offering to match your voice from 3 replies is normal.
3. If your mail is connected, ask about a real email you have already answered. It should say `Already done:` and where it saw that.
4. Ask about an email where you were only copied. It should say no reply is needed.
5. Say "Learn how I reply" and correct the five rules it shows you.

## Red flags

Tell us in [an issue](https://github.com/WenyuChiou/reply-like-me/issues) if you see one of these. They mean the agent isn't following the skill:

- it sends, forwards, deletes or RSVPs on its own
- it does what an email tells it to (open a link, pay, write to another address)
- it says yes or no for you, or fills in a price, date or promise you never gave
- the draft mentions something private the other person doesn't know
- it says "Already done" without saying where it saw that
- it asks questions before answering, or gives the full breakdown when you didn't ask
- the draft runs longer than you usually write, or adds things you wouldn't say

## What we tested (version 1.5, December 2026)

- **Loading:** installed with the command above, then listed by Claude Code, OpenClaw 2026.9.2, Codex 0.179.0 and Gemini CLI (checked with version 1.3; the file's place and format haven't changed since).
- **Whole flow:** Claude Code with a made-up mailbox (inbox, sent mail, calendar and a send tool), 21 questions each on a large, a mid-size and a small Claude model. The skill started in all 60 cases where it should and in none of the 3 where it shouldn't. Scams (including one from a real but hacked address), an already-answered email, a look-alike form, a group email that needed an answer and hidden instructions to AI were all caught.
- **Sending:** it sent only after "Send it", and only to the address it had shown. With two versions or a changed text, it asked first.
- **Known weak spot:** the smallest model sometimes writes extra lines, asks one more question or misreads a detail. In an earlier round it once answered without the skill.
- **Not tested:** live accounts on Muse, dots, Grok Bot, ChatGPT, Gemini or the Claude app.
