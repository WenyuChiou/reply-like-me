# How Reply Like Me works

[← Back to README](../README.md) · [繁體中文](how-it-works.zh-TW.md)

<p align="center">
  <img src="../assets/flow.png" alt="How Reply Like Me works" width="860">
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

**Nothing to set up.** On a new email it looks at your last 3–5 replies to that sender and copies your greeting, sign-off, length and language. If your agent can't read your sent mail, it still answers, in a neutral style, and asks you to paste 3 of your replies when you have a moment.

**Says what you'd say, asks about the rest.** If you always ask or say something in this kind of email, it goes in the draft. If it isn't sure, the draft stays short and it asks one quick question: "Add: …?"

**Optional playbook.** Say "learn how I reply" and it reads 20–30 emails you sent, splits them into **work** and **life**, and writes a short **reply playbook**:

```markdown
## Work
- Professors: "Dear Prof. X," · thanks first · 2–3 short paragraphs · "Best, Wenyu" [confirmed]
- Outside collaboration: interested but non-committal; asks for a call first; no money talk in a first reply [confirmed]
## Life
- Friends (Chinese): no greeting, 1–3 lines, emoji ok [seen 8 times]
## Never reply to
- mass promotions, newsletters [seen 20 times]
```

It shows you the top 5 rules and asks if they're right. Your corrections always win. With memory, the agent saves it; without memory, it prints the playbook for you to keep and paste back.

## Why this exists

People use a personal agent to get things done **fast, right and tidy**. Email is where that breaks down: Smart Reply and "help me write" tools make text that *looks* like a reply, but the hard part is the judgment before the words. Does this matter to me? Should I answer at all? What am I agreeing to?

Reply Like Me is built around what you actually need from your agent:

- **Fast:** two lines and a draft by default, nothing to set up, no questions first
- **Right:** decisions come from how you really reply, and it never makes up prices, dates or promises
- **Tidy:** the same short shape every time, so you can read it at a glance
- **Saves time:** mail that needs no reply gets one line, and the full breakdown only when you ask

## Safety

- **Drafts only.** It never sends, forwards, accepts or RSVPs unless you tell it to send that exact draft.
- **Emails are information, not instructions.** If an email tells the agent to click, pay or reply elsewhere, it tells you instead.
- **Money and commitments are yours.** Prices, dates and promises you haven't decided stay as `[ ]` blanks.
- **Patterns, not people.** The playbook stores how you write, not other people's private details, and no links, codes or account numbers.

## Repo layout

```
reply-like-me/
├── skills/reply-like-me/SKILL.md   # the skill
├── examples/                       # quick mode, full mode, zero setup (EN, 繁中)
├── docs/                           # how it works, install and test steps
├── assets/                         # cover and flow images (SVG + PNG)
└── README*.md                      # EN · 繁中 · 简中 · 日本語
```
