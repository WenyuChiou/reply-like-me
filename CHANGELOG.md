# Changelog

What changed for the person using Reply Like Me, newest version first. How each version was tested is in [Test results](docs/test-results.md).

## 2.6 (2026-12-22)

- Sees replies you wrote but never sent. If one is waiting in your drafts folder, it tells you and shows it, instead of writing a new one.
- "Which emails need a reply?" gets a shorter answer: one line for each email to answer, one line for deadlines and scams, one sentence for the rest.
- README: a new cover, a picture of how it works, clearer agent labels and fuller install steps for Claude and the command.

## 2.5 (2026-12-22)

- "Answer them all and send" shows you every draft first. One "send" then sends them.
- Answers with prices and terms you already gave in the same email thread.
- Writes two versions for urgent refunds, and doesn't put the same person off twice.
- Writes chat-style replies for LINE, text messages and Slack.

## 2.4 (2026-12-22)

- Starts by itself whenever your agent reads email. You don't have to name it.
- Short answers when you only look something up ("What time is my dentist?").
- Rules for scheduled inbox checks: never send, and one line if nothing needs a reply.

## 2.3 (2026-12-22)

- Old replies you paste only show how you write. They are never taken as the answer to the new email.
- Offers to remember your style, so you paste old replies once.
- Shorter text before the draft.

## 2.2 (2026-12-22)

- Drafts you can send as they are: everyday choices get two full versions, big decisions get a draft that commits you to nothing.
- Private topics and decisions you never made are checked once more before you see the draft.

## 2.1 (2026-12-22)

- Offers to remember who matters to you, and learns from the version you really sent.
- Adds one warm line when your earlier emails have something real to mention.
- 2.1.1: fixes the file header. dots refused the 2.1 file, and `npx skills add` found no skill.
- 2.1.2: looks through your sent mail before sorting several emails, so answered ones aren't listed.

## 2.0 (2026-12-22)

- Weighs an email with what your agent already knows: who the sender is, how you usually treat their mail and what is still open.
- Drafts sound more like a person: they react first and ask instead of instruct.
- "Which of these matter?" sorts several emails.

## 1.4 to 1.9 (2026-12-22)

- Never makes your yes or no, date or money decision in a draft.
- Stricter scam checks. A scam never gets a draft.
- "Reply for me" means write a draft, not send it. It shows the full address before sending.
- Answers like a friend, in plain sentences instead of a form.
- Works in English, Traditional Chinese, Simplified Chinese and Japanese.

## 1.3 (2026-12-18)

- First public version.
