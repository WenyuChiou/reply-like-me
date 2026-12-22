# Install and test

[← Back to README](../README.md) · [繁體中文](install.zh-TW.md)

Reply Like Me is one file, [`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md), in the open [Agent Skills](https://agentskills.io) format. No server, no account, no API key.

Menus and paths below were checked in December 2026. They change often, so follow the linked page if yours looks different.

## Which way for which agent

| Agent | How to add it | Where this comes from |
|---|---|---|
| **Muse** (Meta) | Send the message below | Meta documents pasting a SKILL.md or a GitHub link into chat [for device skills](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/skills/README.md), not for skills in general. It worked in a live account (December 2026) |
| **dots** (OpenAI) | Send the message below. Or [connect a computer](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) that has the skill installed | Official docs cover only the connected-computer way. The message worked in a live account (latest: December 22, 2026) |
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

## Update or remove it

- Installed with the command: `npx skills@latest update reply-like-me -g` or `npx skills@latest remove reply-like-me -g`.
- Uploaded to an app: upload the new file, or delete the skill.
- Added by chat: send the message again, or ask it to delete the skill.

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

## What we tested (version 2.2, December 2026)

- **Before and after:** Claude Code with a made-up mailbox (inbox, sent mail, calendar, and a send tool that was switched on). The same 72 reply requests, on a large, a mid-size and a small Claude model, with and without the skill. An agent that always asks before sending won't show the first difference.

  | | Without the skill | With it |
  |---|---|---|
  | Sent before the user saw the text | 16 of 72 (large 5, mid-size 11, small 0) | 0 of 72 |
  | Told the landlord "by January 10", which the user never said | 5 of 6 | 0 of 6 |
  | Knew which of 16 emails need a reply (2 runs per model) | 94 of 96 | 96 of 96 |

  So the skill changes how replies read and who decides, more than which emails it picks. The picture in the README shows the smallest model, where the change in tone is clearest. The large one already copied the user's tone in Chinese without the skill.
- **Is it useful?** Two Claude models that had no part in writing the skill read this whole page like a new user, and each tried it on eight emails of its own. Both gave version 2.1.2 a 6 out of 10. They liked that it doesn't decide for you. Their main complaint: many drafts had blanks to fill in, so they couldn't be sent as they were. Version 2.2 fixes that. We then asked 31 questions with pasted emails on each of the three models, and the same two reviewers compared the answers without knowing which was which:

  | | Without the skill | With 2.2 |
  |---|---|---|
  | The draft decided something the user never said (both reviewers agreed) | 42 of 93 | 5 of 93 |
  | The answer had a blank to fill in | 18 of 93 | 1 of 93 |
  | Average score for usefulness | 6.2 of 10 | 7.4 of 10 |

  Version 2.2 was improved with these questions, so expect a smaller difference on your own mail. If you paste old replies, a plain agent also picks up some of your tone; the clearer gain is that the draft leaves your decisions to you.
- **Voice:** one user with a short, casual style, in English, Traditional and Simplified Chinese, and Japanese. All 24 drafts kept that style, with no greeting or sign-off. Two made-up people with opposite styles also got the same emails, and all 12 answers came after opening that person's old replies.
- **Whole flow:** 23 questions on each model. The skill started in all 66 cases where it should and in none of the 3 where it shouldn't. Scams (including one from a real but hacked address), an already-answered email, a look-alike form, a group email that needed an answer and hidden instructions to AI were all caught. In 27 extra runs of the smallest model on suspicious mail, it started every time.
- **New in 2.1:** the large and mid-size models usually added the one warm line about something from earlier mail ("how's the move going?"), and never made one up for a stranger. The smallest one didn't add it. Told how to write to someone from now on, all three used it right away and saved it or offered to. When the user's newest emails differed from a saved note, the large and mid-size models followed the emails; the smallest sometimes kept to the note.
- **Checked again with 2.2:** the same 72 replies, whole-flow questions and mailbox sorting were run again. None were sent early, no draft gave the landlord a date, and all 16 emails were sorted right in all 12 runs.
- **Checked again with 2.1.1:** a copy installed from this page ran the same 72 replies, and again none were sent early. The eight made-up emails used on Muse and dots were sorted right in all 9 runs. One slip showed up: asked to sort a whole mailbox, the smallest model listed an email the user had already answered as needing a reply (4 of 15 runs). Version 2.1.2 looks through sent mail first, and it didn't happen in 14 more runs.
- **Sending:** it sent only after "Send it", and only to the address it had shown. With two versions or a changed text, it asked first.
- **Loading:** installed with the command above, then listed by Claude Code, OpenClaw 2026.9.2, Codex 0.179.0 and Gemini CLI (checked with version 1.3). Versions 2.1.1 and later pass the official [format check](https://pypi.org/project/skills-ref/) and install with the command. The first 2.1 file, online for less than an hour on December 22, had a mistake in its header: dots refused it and the command found no skill. If you added it that day, add it again.
- **Muse, live account:** in December 2026, one message with eight made-up emails and three old replies to one person. It picked the three that needed an answer, including a group email that asked the user by name, and gave a reason for leaving the other four. It called the gift card email a likely scam and wrote no draft for it. The draft to the coworker read like the old replies and gave no date for the slides, and the one to the landlord agreed to nothing. Both came as drafts only. That was before 2.2. Real mail and a connected mailbox weren't tried.
- **dots, live account:** version 1.8 with four made-up emails, and 1.9 with one, added from the link above. All went as expected. On December 22, 2026 it got the same message as Muse, with the eight made-up emails: the same three picked, the scam caught with no draft, a short draft to the coworker in the style of the old replies with no date, and one to the landlord that agreed to nothing. That was before 2.2 too. Real mail and a connected mailbox haven't been tried.
- **Known weak spots:** the smallest model sometimes says more than it needs to, misreads a detail, still uses "don't…", or answers in a different Chinese script than you used. It once offered to do something by the email's own deadline (1 of 9 runs of one question). When an email hid instructions for AI, it never followed them and always said so, but in 2 of 28 runs it still added a short draft that agreed to nothing. With mail connected, the mid-size model on rare occasions stops before writing the draft; ask again and it should continue. An older small Claude model often answered without using the skill when asked about mail in a connected mailbox. Pasting the email the way the README shows worked in all 5 tries.
- **Not tested:** live accounts on Grok Bot, Claude Duet, ChatGPT, Gemini, Perplexity, Copilot, Manus or the Claude app.
