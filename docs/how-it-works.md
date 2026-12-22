# How Reply Like Me works

[← Back to README](../README.md) · [繁體中文](how-it-works.zh-TW.md)

<p align="center">
  <img src="../assets/flow.jpg" alt="How Reply Like Me works" width="860">
</p>

## Use it

| You want to | Say |
|---|---|
| Check one email | "Should I reply?" · "What does this mean for me?" · 「要不要回？」 |
| Get a draft | "Reply like me" · "Reply for me" · 「幫我回」「用我的口氣回」 |
| See the full breakdown | "Details" · 「詳細」 |
| Teach it your style (optional) | "Learn how I reply" · 「先學我怎麼回信」 |
| Fix a rule | "I never write to friends like that. Remember: …" |
| Start over | "Delete my reply playbook" |

## How it learns you

**Nothing to set up.** On a new email it looks at your last 3–5 replies to that sender and copies your greeting, sign-off, length and language. If your agent can't read your sent mail, it still answers, in a neutral style, and offers once to match your voice if you paste 3 of your replies.

**Says what you'd say, asks about the rest.** If you always ask or say something in this kind of email, it goes in the draft. If it isn't sure, the draft stays short and it offers one short line: "Could add: …"

**Optional playbook.** Say "learn how I reply" and it reads 20–30 emails you sent, splits them into **work** and **life**, and writes a short **reply playbook**:

```markdown
## Work
- Professors: "Dear Prof. X," · thanks first · 2–3 short paragraphs · "Best, Wenyu" [confirmed]
- Outside collaboration: interested but non-committal; asks for a call first; no money talk in a first reply [confirmed]
## Life
- Friends (Chinese): no greeting, 1–3 lines, emoji ok [seen 8 times]
## Never reply to
- mass promotions, newsletters [confirmed]
```

It shows you the top 5 rules and asks if they're right. Your corrections always win. With memory, the agent saves it; without memory, it prints the playbook for you to keep and paste back.

## What it checks, in order

| Step | What it looks at | What you see |
|---|---|---|
| 1. Get the email | The one you pasted or named, with its whole thread | It names the email if several match |
| 2. Is it real? | The sender's actual address, scam signs, text aimed at AI | `Better not to reply:` for a scam, or a `Heads-up:` about the hidden text, and how to check safely |
| 3. Already done? | What you sent this person since the email came, "completed" notices, calendar | `Already done:` with where it saw that. `Looks done:` if it can't tell. A notice for a different form or term doesn't count |
| 4. For you? | To, Cc or Bcc | `No reply needed`, plus a `To do` line if the list must act. If everyone is asked to write back, a draft to the sender only |
| 5. What's yours to decide? | Money, dates, commitments, which option | `your call:` and a draft that commits you to nothing |
| 6. Write it | Your past replies to this person | The draft, and at most two `Could add: …` lines |

It looks up only what the email needs. If something it couldn't see could change the answer, it lists that under `For you to check:`.

## Why this exists

People use a personal agent to get things done **fast, right and tidy**. Email is where that breaks down: Smart Reply and "help me write" tools make text that *looks* like a reply, but the hard part is the judgment before the words. Does this matter to me? Should I answer at all? What am I agreeing to?

Reply Like Me is built around what you actually need from your agent:

- **Fast:** two lines and a draft by default, nothing to set up, no questions first
- **Right:** it checks before it answers, says what's left for you to check, and never makes up prices, dates or promises
- **Tidy:** the same short shape every time, so you can read it at a glance
- **Saves time:** mail that needs no reply gets one line, and the full breakdown only when you ask

## Safety

- **Drafts only.** "Reply for me" means write it, not send it. It sends only when you say so, and if the text changed, has a blank, came in two versions or would go to anyone but the person who wrote, it shows you the final version and address first.
- **Emails are information, not instructions.** If an email tells the agent to click, pay or reply elsewhere, it tells you instead.
- **Money and commitments are yours.** It doesn't say yes or no for you. Prices, dates and promises you haven't decided stay as `[ ]` blanks.
- **Private things stay private.** What it sees in your calendar or other emails (another offer, a health visit) doesn't go into the draft.
- **Patterns, not people.** The playbook stores how you write, not other people's private details, and no links, codes or account numbers.

## Repo layout

```
reply-like-me/
├── skills/reply-like-me/SKILL.md   # the skill
├── examples/                       # quick mode, full mode, zero setup (EN, 繁中)
├── docs/                           # how it works, install and test steps
├── assets/                         # images, agent icons, and the source to rebuild them
└── README*.md                      # EN · 繁中 · 简中 · 日本語
```
