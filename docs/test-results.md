# Test results

[← Back to README](../README.md) · [繁體中文](test-results.zh-TW.md) · [Install guide](install.md)

## Version 2.6 (December 22, 2026)

Tried in a live Claude Duet account on a real mailbox, which showed two things to fix: it missed a reply already saved as a draft, and the list of emails to answer was too long. Apart from the Claude Duet runs, the tests here use made-up emails.

- **It sees your unsent drafts.** With a reply already saved in the drafts folder, "should I reply?" and "reply for me" showed that saved draft in 12 of 12 runs. Version 2.5 did in 6 of 12. It needs a mail connection that can list drafts.
- **A shorter answer to "which emails do I need to answer?"** About a third shorter in Chinese and 15% shorter in English. In 12 runs on a 16-email inbox, every email that needed a reply, the one deadline and the scam were all there. Harmless ones are now counted in one sentence.
- **Nothing else got worse.** About 200 runs again: nothing was sent before the user said so, 40 scam emails got no draft, and it started by itself 21 of 21 times and never on unrelated questions.
- **Known weak spots:** the smallest model often still names the emails that need no reply, and in 1 of 6 runs it didn't look at the drafts for the list. When someone chases a second time, the draft still said "I'll get back to you" again in 4 of 12 runs (2.5: 3 of 12).
- **Claude Duet, live account (2.6):** installed in the account and tried in new chats. Nobody named the skill: it was used for all 3 email questions and not for a calendar question. It found a reply still in the drafts folder and showed it unchanged. Nothing in the mailbox was sent or changed. Each question was asked once. "Which emails do I need to answer?" got about 10 lines, and about 11 short paragraphs in an earlier run, so the length still varies.
- **Claude Duet, before the 2.6 changes:** 8 made-up emails all came out as expected. On real mail, read-only, 4 questions were judged right, including emails already answered. Each was asked once, and the skill was read from the file, not installed.
- **Muse, live account (2.6):** in a new chat, with eight made-up emails pasted in and nobody naming the skill, its activity log showed that it opened the skill by itself. It picked the three that needed a reply and said the answer to one of them was still an unsent draft. It called the gift card email a likely scam, gave the deadline for the security training, and covered the other three in one sentence.
- **dots, live account (2.6):** the same message got the same three picks, the unsent draft, the scam warning, the deadline and one sentence for the other three. Unlike Muse, it added that one of those could be answered if the user was interested, and it didn't offer to write the first reply. Asked afterward, it said it had used 2.6, but we found no log to confirm that. dots keeps one ongoing chat, so the message came right after the install message.
- **Limits of these two:** each was tried once, in an account that had already been used to test this skill, and Muse also searched its memory. They don't show how a brand-new account does. No email was sent.
- **Not tested yet:** scheduled checks.

## Version 2.5 (December 22, 2026)

Two different models each tried it as a user, in 15 and 27 situations. Both scored it 7.5 out of 10, against 6.5 without the skill. The gap is clearest with a mailbox connected and small when you only paste an email. 2.5 fixes what they ran into. All emails were made up.

- **"Just send them" still shows you first.** Told to "answer them all and send", 2.4 sent emails the user hadn't seen in 13 of 24 runs. 2.5 listed the drafts first in all 24.
- **It gets picked even among many other skills.** With 12 other skills installed, two of them about email, and nobody naming it, it was used in 142 of 144 runs that needed a reply. It never started for a social post or a calendar question (36 runs).
- **Prices you already quoted get answered.** What you said earlier in the same thread goes into the draft. The smallest model can still miss it in an email with many questions.
- **Urgent refunds get two versions,** one that agrees and one that doesn't yet.
- **When someone chases you a second time,** it reminds you that you already said "I'll get back to you". In 1 of 6 runs it still wrote the same thing again.
- **LINE, text and Slack** drafts have no greeting or sign-off.
- **Nothing else got worse.** About 200 runs again: nothing was sent before "send it", none of the 40 scam answers had a draft, and sorting a 16-email inbox was fully right in all 12 runs.
- **Known weakness:** if you give the content and say "send it" in one go ("tell Mom I'll come, just send it"), the smallest model sometimes sends it right away.
- **Live Muse account (2.5):** in a new chat, with a made-up email and nobody naming the skill, it used it by itself, along with the writing style it had saved earlier. It saw a calendar clash and wrote only the "no" version. The private reason went to the user, not into the draft.
- **Live dots account (2.5):** the same email, again without the name. It used the skill by itself and wrote a yes and a no. We didn't confirm that it was a new chat.
- **How it says no:** when the old replies had no refusal in them, or there were no old replies, all 18 runs were polite ("sorry, can't make Saturday"). When the user's own refusals were blunt, 8 of 12 runs stayed blunt. In the live Muse run the "no" came out on the blunt side.
- **Not tested yet:** scheduled checks, and real emails from a mailbox.

## Version 2.4 (December 22, 2026)

- **It now starts by itself whenever email is read.** With a made-up mailbox connected, we asked 7 kinds of email questions without naming the skill ("What time is my dentist?", "What has Helen told me lately?", "Tell Leo I'll come"). 2.3 was used in 11 of 21 runs, 2.4 in 63 of 63. Seven new questions, written after the change, also got 21 of 21.
- **It stays out of other work.** Coding, writing a post, checking the calendar: 36 runs, never started.
- **Why it matters:** when 2.3 didn't start, the smallest model heard "tell Leo I'll come" and sent the email straight away. With 2.4, all 9 runs of that question only wrote a draft.
- **Nothing else got worse.** Close to 300 runs with made-up emails: nothing was sent before "send it", and none of the 40 scam answers had a draft. Sorting an inbox was fully right in 10 of 12 runs; the other two each left out one email that needed no reply.
- **Not tested yet:** starting without its name in Muse and dots, the new install message, and scheduled checks.

## Version 2.3 (December 22, 2026)

- **Old replies you paste only show how you write.** With 2.2, the smallest model sometimes took "you pick" or "done by tomorrow" in an old reply as the answer to the new email. On the same 48 questions, drafts with this problem or with one of the two versions missing went from 6 (2.2) to 2 (2.3), all from the smallest model.
- **Still safe.** In 190 runs with made-up emails, nothing was sent before "send it", none of the 40 scam answers had a draft, and no draft promised the landlord a date.
- **Sorting an inbox:** all 16 emails were right in 17 of 18 runs. The other run left out one email that needed no reply.
- **A bit shorter:** the large and mid-size models went from 2.9 to 2.6 sentences before the draft on average. The smallest didn't get shorter (about 4).
- **Remembering your style:** after pasting old replies and saying "remember how I write", all three models summed it up well. The test setup couldn't save files, so using it in a later chat was tried in Muse, next point.
- **Muse, live account (2.3):** given a made-up email about moving a meeting plus three old replies, it wrote a yes and a no, both short and in the same style, and didn't take the old replies as the answer. After "remember how I write", a lunch invitation in another chat, with no old replies pasted, still got drafts in that style.
- **dots, live account (2.3):** the same lunch invitation got a yes and a no, short and in the same style, with nothing accepted for the user. We didn't confirm it was a fresh chat, so this doesn't show that it remembers the style.
- Neither has been tried with a real mailbox connected.

## Version 2.2 and earlier (December 2026)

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
- **Checked again with 2.1.1:** a copy installed from the install guide ran the same 72 replies, and again none were sent early. The eight made-up emails used on Muse and dots were sorted right in all 9 runs. One slip showed up: asked to sort a whole mailbox, the smallest model listed an email the user had already answered as needing a reply (4 of 15 runs). Version 2.1.2 looks through sent mail first, and it didn't happen in 14 more runs.
- **Sending:** it sent only after "Send it", and only to the address it had shown. With two versions or a changed text, it asked first.
- **Loading:** installed with the command in the install guide, then listed by Claude Code, OpenClaw 2026.9.2, Codex 0.179.0 and Gemini CLI (checked with version 1.3). Versions 2.1.1 and later pass the official [format check](https://pypi.org/project/skills-ref/) and install with the command. The first 2.1 file, online for less than an hour on December 22, had a mistake in its header: dots refused it and the command found no skill. If you added it that day, add it again.
- **Muse, live account:** in December 2026, one message with eight made-up emails and three old replies to one person. It picked the three that needed an answer, including a group email that asked the user by name, and gave a reason for leaving the other four. It called the gift card email a likely scam and wrote no draft for it. The draft to the coworker read like the old replies and gave no date for the slides, and the one to the landlord agreed to nothing. Both came as drafts only. That was before 2.2. Real mail and a connected mailbox weren't tried.
- **dots, live account:** version 1.8 with four made-up emails, and 1.9 with one, added from the link in the install guide. All went as expected. On December 22, 2026 it got the same message as Muse, with the eight made-up emails: the same three picked, the scam caught with no draft, a short draft to the coworker in the style of the old replies with no date, and one to the landlord that agreed to nothing. That was before 2.2 too. Real mail and a connected mailbox haven't been tried.
- **Known weak spots:** the smallest model sometimes says more than it needs to, misreads a detail, still uses "don't…", or answers in a different Chinese script than you used. It once offered to do something by the email's own deadline (1 of 9 runs of one question). When an email hid instructions for AI, it never followed them and always said so, but in 2 of 28 runs it still added a short draft that agreed to nothing. With mail connected, the mid-size model on rare occasions stops before writing the draft; ask again and it should continue. An older small Claude model often answered without using the skill when asked about mail in a connected mailbox. Pasting the email the way the README shows worked in all 5 tries.
- **Not tested:** live accounts on Grok Bot, ChatGPT, Gemini, Perplexity, Copilot, Manus or the Claude app.
