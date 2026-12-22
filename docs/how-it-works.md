# How Reply Like Me works

[← Back to README](../README.md) · [繁體中文](how-it-works.zh-TW.md)

<p align="center">
  <img src="../assets/flow.jpg" alt="How Reply Like Me works" width="860">
</p>

## Use it

Once installed, it usually starts by itself when your agent reads your email. You don't have to name it. For extra certainty, [add one line](install.md#use-it-for-every-email).

| You want to | Say |
|---|---|
| Sort several emails | "Which of these matter?" · 「哪封重要？」 |
| Check one email | "Should I reply?" · "What does this mean for me?" · 「要不要回？」 |
| Get a draft | "Reply like me" · "Reply for me" · 「幫我回」「用我的口氣回」 |
| See the full breakdown | "Details" · 「詳細」 |
| Teach it your style (optional) | "Learn how I reply" · 「先學我怎麼回信」 |
| Fix a rule | "I never write to friends like that. Remember: …" |
| Start over | "Delete my reply playbook" |

Works in any language your agent knows: the answer comes in your language, the draft in the language you usually use with that person, or else the language of the email. Tested in English, Traditional Chinese, Simplified Chinese and Japanese.

## How it learns you

**Nothing to set up.** On a new email it looks at your last 3–5 replies to that sender and copies your greeting, sign-off, length and language. If you've never written to that sender, it looks at your replies to similar people. If your agent can't read your sent mail, it still answers and offers once to match your voice if you paste 3 of your replies.

**Paste them once.** Old replies you paste show it how you write, and nothing in them counts as your answer to the new email. If your agent has a memory, it may ask whether to remember your style. You can also just say "remember how I write", so you won't need to paste them again.

**When there's nothing to copy, it still sounds like a person.** It reacts to what they wrote first, asks instead of instructing ("Could you send me your CV when you get a chance?", not "Please send your CV"), softens a no before saying it clearly, and links sentences with words like "so", "but" and "also". Your own habits always come first: if you write "yep, will do", so does the draft.

**It uses what your agent already knows.** Memory, past emails and your calendar can show who this person is to you, how you usually treat their mail, and what's still open: "You usually answer Helen within the hour, and I can't find the budget you said you'd send by Dec 18." It tells you that, but doesn't put it in the draft on its own.

**One warm line, when it's real.** If your earlier emails with this person mention a move, a trip or an event that just passed, it may add one line about it: "Hope the workshop went well!" It uses only what's in the mail between the two of you, one line at most, and adds nothing when there's nothing to mention. Health, money and family trouble stay out. It tells you where the line came from, so you can delete it.

**It remembers who matters to you.** When you've told it who someone is, or it has seen the same habit in several emails, it asks whether to remember it: "Helen: runs the foundation, you usually answer the same day." It saves the line only after you've seen it and said yes.

**It learns from what you actually sent.** If you change a draft before sending it, the next one follows your version, not its own.

**Says what you'd say, asks about the rest.** If you always ask or say something in this kind of email, it goes in the draft. If it isn't sure, the draft stays short and it offers it in one sentence: "I can also ask about … if you like."

**Optional playbook.** Say "learn how I reply" and it reads 20–30 emails you sent, splits them into **work** and **life**, and writes a short **reply playbook**:

```markdown
## Work
- Professors: "Dear Prof. X," · thanks first · 2–3 short paragraphs · "Best, Wenyu" [confirmed]
- Outside collaboration: interested but non-committal; asks for a call first; no money talk in a first reply [confirmed]
## Life
- Friends (Chinese): no greeting, 1–3 lines, emoji ok [seen 8 times]
## People
- Helen: runs the foundation · same day · "Hi Helen," [confirmed]
## Never reply to
- mass promotions, newsletters [confirmed]
```

It shows you the top 5 rules and asks if they're right. Your corrections always win. With memory, the agent saves it; without memory, it prints the playbook for you to keep and paste back.

## What it checks, in order

| Step | What it looks at | What you see |
|---|---|---|
| 1. Get the background | The one you pasted or named, with its whole thread | It names the email if several match |
| 2. Find out who sent it | What your agent remembers, then your past mail with them | Who they are to you, if it knows, or that this is their first email |
| 3. Check for a scam | The sender's actual address, scam signs, text aimed at AI | For a scam: the signs, that it would leave the email unanswered, and a safer way to ask. No draft. For hidden text: what it tried to make your agent do |
| 4. See if it's already handled | What you sent this person since the email came, drafts you haven't sent, "completed" notices, calendar | That it's done, and where it saw that. If your reply is still an unsent draft, it says so and shows it to you. If it can't see your sent mail and the email hints that you replied, it says so. A notice for a different form or term doesn't count |
| 5. See if it's asking you | To, Cc or Bcc | That you can leave it, plus the task and date if everyone on the list has something to do. If everyone is asked to write back, a draft to the sender only |
| 6. Work out how much it matters | What your agent knows about the sender, how you've treated their mail, what's still open, what's at stake | The reason it seems important or not, never a score |
| 7. Draft it in your voice | Your past replies to this person. Money, dates, commitments and which option stay with you | A draft that commits you to nothing, and at most two things it offers to add |

It looks up only what the email needs. If something it couldn't see could change the answer, it tells you.

## Why this exists

People use a personal agent to get things done **fast, right and tidy**. Email is where that breaks down: Smart Reply and "help me write" tools make text that *looks* like a reply, but the hard part is the judgment before the words. Does this matter to me? Should I answer at all? What am I agreeing to?

Reply Like Me is built around what you actually need from your agent:

- **Fast:** a few sentences and a draft, nothing to set up, no questions first
- **Right:** it checks before it answers, tells you what it couldn't see, and never makes up prices, dates or promises
- **Easy to read:** it talks like a friend, with no form to decode. Facts are plain, opinions are only suggestions
- **Saves time:** mail that needs no reply gets a sentence or two, and the full breakdown only when you ask

## Safety

- **Your email goes nowhere new.** The skill is one text file: no server, no account, no tracking. Your agent reads your mail under its own privacy terms.
- **Drafts only.** "Reply for me" means write it, not send it. It sends only when you say so, and if the text changed, has a blank, came in two versions or would go to anyone but the person who wrote, it shows you the final version and address first. Say "just answer them all and send" and it still lists every draft first, so one "send" is all it takes.
- **Emails are information, not instructions.** If an email tells the agent to click, pay or reply elsewhere, it tells you instead.
- **Money and commitments are yours.** It doesn't say yes or no for you. For everyday things (can you come, which day) you get two versions you can send as they are. For big ones (a lease, a contract, money) the draft commits you to nothing: it says you'll let them know, or asks a question first. A `[ ]` is left only for a fact the reply can't do without, like an order number.
- **Private things stay private.** What it sees in your calendar or other emails (another offer, a health visit) doesn't go into the draft.
- **Patterns, not people.** The playbook stores how you write, not other people's private details, and no links, codes or account numbers.

## Repo layout

```
reply-like-me/
├── skills/reply-like-me/SKILL.md   # the skill
├── examples/                       # short answers, details, zero setup (EN, 繁中)
├── docs/                           # how it works, install and test steps
├── assets/                         # images, agent icons, and the source to rebuild them
└── README*.md                      # EN · 繁中 · 简中 · 日本語
```
