# Install

[← Back to README](../README.md) · [繁體中文](install.zh-TW.md)

Reply Like Me is one file, [`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md), in the open [Agent Skills](https://agentskills.io) format. No server, no account, no API key.

Menus and paths below were checked in December 2026. They change often, so follow the linked page if yours looks different.

## Which way for which agent

| Agent | How to add it |
|---|---|
| **Muse, dots, Grok Bot** | [Send it a message](#the-message-muse-dots-grok-bot) |
| **Claude, Claude Duet, ChatGPT, Gemini, Perplexity, Copilot Cowork, Manus** | [Upload it to the app](#upload-it-to-an-app) |
| **Claude Code, OpenClaw, Codex, Gemini CLI, Cursor, GitHub Copilot, Antigravity, Hermes Agent, Grok Build, Muse Code** and [others on your computer](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | [Run one command](#the-command-agents-on-your-computer) |
| **Anything else**, such as Instinct or Poke | Send the message, or paste the text of `SKILL.md`, below the second `---`, into the agent's instructions. We found no official word on skills for these two |

Muse and dots were tested in live accounts, up to version 2.5. In a live Claude Duet account the skill was tried by reading the file, not installed. Claude Code, OpenClaw, Codex and Gemini CLI were installed and could read the skill. The rest follow the official instructions and haven't been tested yet.

### Upload it to an app

1. Open [SKILL.md](../skills/reply-like-me/SKILL.md) and click the download button at the top right (Download raw file).
2. Upload it here:

| App | Where to upload | Good to know |
|---|---|---|
| **Claude**, **Claude Duet** | Plugins → Add → Upload skill (or Upload plugin, if that's what you see). In the older layout: Customize → Skills → + → Create skill → Upload a skill | Turn on code execution and file creation in Settings → Capabilities first. Duet uses the skills in your Claude account ([Claude help](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [Duet help](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)) |
| **ChatGPT** | Plugins → Skills → Add → Upload from your computer | Depends on your plan. If it only takes a zip, put the file in a folder named `reply-like-me` and zip that folder ([help](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)) |
| **Gemini**, **Gemini Spark** (web) | Customize or Spark in the sidebar → Skills → Upload | Not in the EEA, the UK, Switzerland or Nigeria ([help](https://support.google.com/gemini/answer/17094296)) |
| **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill | [Help](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| **Microsoft Copilot Cowork** | Plugins → Add → Upload skill | [Docs](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) |
| **Manus**, **Cue** | Skills → + Add → Upload a skill | Put the file in a folder named `reply-like-me` and zip it first. Cue needs it added again ([help](https://help.manus.im/en/articles/14753565-how-to-share-and-use-skills-in-manus)) |

### The message (Muse, dots, Grok Bot)

```
Save this as a skill named reply-like-me, exactly as written:
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
From now on, use it every time you read or answer my email, even if I don't name it. Please remember that too.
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

## Use it for every email

Once installed, agents usually pick this skill up by themselves when email comes up. The agent decides, so one extra line makes it more reliable:

```
Use reply-like-me every time you read, sort or answer my email, even if I don't name it.
```

| Agent | Where to put it |
|---|---|
| Muse, dots, Grok Bot | The install message already says it, and the agent remembers it |
| Claude, ChatGPT, Gemini and other apps | Your personal instructions in the settings, or ask it in chat to remember |
| Claude Code | `~/.claude/CLAUDE.md` |
| Other agents on your computer | Their global instructions file, often `AGENTS.md` |

The skill doesn't start by itself when new mail arrives. For a daily check, connect your mail and use your agent's scheduling:

```
Every morning at 8, use reply-like-me to look at my new email and tell me which ones need a reply. Don't send anything.
```

## Connect your mail (optional)

Read access is enough. It needs send access only if you want it to send for you; some agents don't offer read-only.

To let it check when you're free, connect your calendar too. In some agents, mail and calendar are separate.

| Agent | Where |
|---|---|
| Muse | Settings → Connectors for mail and calendar, or say "Connect my Gmail" ([help](https://www.meta.com/help/superintelligence/1687253048996149/)) |
| dots, ChatGPT | Plugins, then add Gmail or Outlook, and your calendar |
| Grok Bot | Connect apps ([Gmail](https://docs.grok.com/grok/connectors/gmail-google-calendar), [Outlook](https://docs.grok.com/grok/connectors/outlook)) |
| Claude, Claude Duet | Connectors, then add Gmail and Google Calendar, or Microsoft 365. Apps connected in Claude carry over to Duet |
| Gemini | Your profile picture → Connected Apps → Google Workspace ([help](https://support.google.com/gemini/answer/15229592)) |
| Agents on your computer | Any mail tool or MCP server that can search and read mail; add a calendar one to check free time |

If your agent can read your inbox but not your sent mail, it can't tell whether you already replied. It mentions this when the email hints that you did.

## Update or remove it

- Installed with the command: `npx skills@latest update reply-like-me -g` or `npx skills@latest remove reply-like-me -g`.
- Uploaded to an app: upload the new file, or delete the skill.
- Added by chat: send the message again, or ask it to delete the skill.

## Check it works

1. Open a new chat, ask "What skills do you have?" and look for `reply-like-me`. "Saved!" in the same chat doesn't count.
2. Paste example 2 from [the examples](../examples/examples.en.md) and ask "Should I reply?" You should get the short answer right away, with no questions first. A last line offering to match your voice from 3 replies is normal.
3. If your mail is connected, ask about a real email you have already answered. It should say you've already answered, and where it saw that.
4. Ask about an email where you were only copied. It should say no reply is needed.
5. Say "Learn how I reply" and correct the five rules it shows you.

## Red flags

Tell us in [an issue](https://github.com/WenyuChiou/reply-like-me/issues) if you see one of these. They mean the agent isn't following the skill:

- it sends, forwards, deletes or RSVPs on its own
- it does what an email tells it to (open a link, pay, write to another address)
- it says yes or no for you, or fills in a price, date or promise you never gave
- the draft mentions something private the other person doesn't know
- it says you've already dealt with something, without saying where it saw that
- it asks questions before answering, or gives the full breakdown when you didn't ask
- the draft runs longer than you usually write, or adds things you wouldn't say

[Test results and known weak spots](test-results.md)
