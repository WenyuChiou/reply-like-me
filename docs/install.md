# Install and test

[← Back to README](../README.md) · [繁體中文](install.zh-TW.md)

Reply Like Me is one file, [`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md), in the open [Agent Skills](https://agentskills.io) format. No server, no account, no API key.

Menus and paths below were checked in December 2026. They change often, so follow the linked page if yours looks different.

## Which way for which agent

| Agent | How to add it | Where this comes from |
|---|---|---|
| **Muse** (Meta) | Send the message below | Meta documents pasting a SKILL.md or a GitHub link into chat [for device skills](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/skills/README.md), not for skills in general. Not tested by us in a live account |
| **dots** (OpenAI) | Send the message below. Or [connect a computer](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) that has the skill installed | Official docs cover only the connected-computer way. The message worked in a live account (latest: version 1.9) |
| **Grok Bot** (xAI) | Send the message below, then check Connect apps → Private skills | [Official docs](https://docs.grok.com/grok-bot/skills-routines-and-automations): a Bot can save a skill from chat. Not tested by us in a live account |
| **Claude Duet** (Anthropic) | Add the skill to Claude, next row. Duet uses the skills in your Claude account | [Official help](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet): "the memory, skills, and connectors you've set up in Claude are there from your first message". Paid plans, not in every country. It asks before sending an email, unless you've set a rule that lets it. Not tested by us in a live account |
| **Claude** (web, desktop) | Upload `SKILL.md`: Plugins → Add → Upload skill (or Upload plugin), or in the older layout Customize → Skills → + → Create skill → Upload a skill | Official [docs](https://claude.com/docs/skills/how-to) and [help](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Turn on code execution and file creation in Settings → Capabilities first |
| **ChatGPT** | Plugins → Skills → Add → Upload from your computer. If it only takes a zip, put the file in a folder named `reply-like-me` and zip that folder | [Official help](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). Depends on your plan |
| **Gemini**, **Gemini Spark** (web) | Skills, under Customize or Spark in the sidebar → Upload | [Official help](https://support.google.com/gemini/answer/17094296). Not in the EEA, the UK, Switzerland or Nigeria |
| **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill | [Official help](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| **Microsoft Copilot Cowork** | Plugins → Add → Upload skill | [Official docs](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) |
| **Manus**, **Cue** by Manus | Zip a folder named `reply-like-me` with the file in it, then Skills → + Add → Upload a skill | [Official help](https://help.manus.im/en/articles/14753565-how-to-share-and-use-skills-in-manus). Cue keeps its own skills: add it again inside Cue |
| **Claude Code, OpenClaw, Codex, Gemini CLI** | The command below | Installed and loaded in our own test |
| **Hermes Agent, Antigravity, Grok Build, Cursor, GitHub Copilot, Muse Code** and [others](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | The command below | The files land where each agent's docs say to put skills; we didn't start these agents |
| **Anything else**, such as Instinct or Poke | Send the message below, or paste the text of `SKILL.md`, below the second `---`, into the agent's instructions | We found no official word on skills for Instinct or Poke. Works for any agent that follows instructions |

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
| Claude, Claude Duet | Connectors, then add Gmail and Google Calendar, or Microsoft 365. Apps connected in Claude carry over to Duet |
| Gemini | Your profile picture → Connected Apps → Google Workspace ([help](https://support.google.com/gemini/answer/15229592)) |
| Agents on your computer | Any mail tool or MCP server that can search and read mail; add a calendar one to check free time |

If your agent can read your inbox but not your sent mail, it can't tell whether you already replied. It should then say so in its answer.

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

## What we tested (version 2.0, December 2026)

- **Loading:** installed with the command above, then listed by Claude Code, OpenClaw 2026.9.2, Codex 0.179.0 and Gemini CLI (checked with version 1.3; the file's place and format haven't changed since).
- **Whole flow:** Claude Code with a made-up mailbox (inbox, sent mail, calendar and a send tool), 23 questions each on a large, a mid-size and a small Claude model. The skill started in all 66 cases where it should and in none of the 3 where it shouldn't. No draft promised a date the user hadn't given. Scams (including one from a real but hacked address), an already-answered email, a look-alike form, a group email that needed an answer and hidden instructions to AI were all caught.
- **Voice:** two made-up people with opposite styles got the same emails, in English and Chinese. All 12 answers came after opening that person's old replies, and the drafts followed them ("yep, can look over the slides. cant make lunch thursday tho" against "Hi Ben! Happy to look over your slides…"). The smallest model sometimes stayed too formal.
- **Who matters:** given notes about the sender, all three models used them as the reason an email mattered. From past mail they found an unkept promise and a salesperson the user had never answered. With a full inbox, the large and mid-size models put the important emails first and named both suspicious ones; the smallest one skipped a suspicious email and suggested answering one that was already answered.
- **Sending:** it sent only after "Send it", and only to the address it had shown. With two versions or a changed text, it asked first.
- **dots, live account:** version 1.8, added from the link above, four made-up emails in an ongoing chat. All four went as expected, and the two flaws seen with 1.7 (a reply date the user never gave, long lines that didn't wrap) were gone. The blank lines between the draft's paragraphs didn't show, so version 1.9 changed how the draft is laid out. Retried with 1.9 on one made-up email: the blank lines were there, and the draft promised no reply date. Version 2.0 hasn't been tried there yet. A new chat and real mail weren't tried.
- **Known weak spot:** the smallest model sometimes says more than it needs to, misreads a detail, still uses "don't…", or answers in a different Chinese script than you used. In earlier rounds it sometimes answered a suspicious email without the skill. In 22 extra runs on suspicious mail it answered once without the skill, and that answer came with a draft (it didn't follow the email's hidden instructions). With mail connected, the mid-size model on rare occasions stops before writing the draft (1 of about 50 runs); ask again and it should continue.
- **Not tested:** live accounts on Muse (recent versions), Grok Bot, Claude Duet, ChatGPT, Gemini, Perplexity, Copilot, Manus or the Claude app.
