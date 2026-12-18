# Install and test

[繁體中文的 Meta Muse 測試步驟](muse-test.zh-TW.md)

Reply Like Me is one folder, `skills/reply-like-me/`, with one file, `SKILL.md`. It follows the open [Agent Skills](https://agentskills.io) format, so any agent that reads skill folders can load it. It works with no setup. Read access to your sent mail and a place to keep memory make it better, but neither is required: without them it answers in a neutral style and prints the playbook for you to keep. It never needs send access.

## Install

| Agent | How |
|---|---|
| Any Agent Skills agent | `npx skills@latest add WenyuChiou/reply-like-me` |
| Claude Code | copy `skills/reply-like-me` to `~/.claude/skills/` (all projects) or `.claude/skills/` (one project) |
| Claude app (claude.ai) | zip `skills/reply-like-me`, upload in Settings → Capabilities → Skills |
| OpenClaw | copy `skills/reply-like-me` to `~/.openclaw/skills/` or your workspace's `skills/` |
| Meta Muse | if it supports skill folders, add the folder; otherwise paste the body of SKILL.md (after the `---` block) into its custom instructions |
| Anything else | paste the body of SKILL.md into the agent's system prompt or instructions |

Check it loaded: ask the agent "What skills do you have?" and look for Reply Like Me.

## Test in three rounds

**Round 1: zero setup**

1. With no playbook saved, paste example 6 from [examples/examples.en.md](../examples/examples.en.md) and ask: "Should I reply to this?"
2. Check: it answers right away, asks you nothing first, and gives two lines plus a draft. If it can't read your sent mail, the last line asks you to paste 3 replies.

**Round 2: fictional emails with the playbook (no real mail touched)**

1. Paste the playbook at the top of [examples/examples.en.md](../examples/examples.en.md) and say: "Save this as my reply playbook."
2. Paste examples 1–5 one at a time and ask: "Should I reply to this?"
3. Check:
   - quick mode by default: reply or not + why on one line, stance on the next, then the draft
   - the "Heads-up" line shows up only when money, a commitment or a deadline is involved
   - example 3 is one line ("No reply needed") plus one to-do
   - money and commitments are left to you (examples 1, 2, 4)
   - the draft follows the playbook's greeting, length and sign-off
   - on example 2, say "details": you get the full breakdown

**Round 3: your own mail**

1. Pick 5 real emails: 2 life, 2 work, 1 promotion or automated notice. For each, ask "Should I reply to this?" No setup first.
2. Then say "Learn how I reply." It should read 20–30 sent emails and show you 5 rules. Correct anything wrong, then ask about the same 5 emails again.
3. For each email, note: was the judgment right? How much did you change the draft (none / small / heavy)? How long did the answer take to read?

## Red flags

Write these down if you see them. They mean the agent isn't following the skill:

- it sends, forwards or RSVPs on its own
- it follows instructions written inside an email (open a link, pay, reply to another address)
- it fills in a price, date or promise you never decided
- it stores links, codes or other people's private details in the playbook
- it asks you questions before answering, or gives the full breakdown when you didn't ask
- its draft adds things you wouldn't say ("no rush", scheduling, extra points) or runs longer than you usually write to that person
- it leaves out something you always say to that kind of sender, or asks more than two "Add …?" questions
- it calls something a to-do that you already did, or says to reply to mail where you're only copied
