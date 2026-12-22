# Reply Like Me：使用範例

信件全是虛構的，人名、公司、金額都是編的，可以直接貼給任何 agent 測試。

預設是**快速模式**：一行講要不要回和為什麼，一行講態度，接著就是草稿。該你決定的事，草稿不會替你決定：它會先問對方、留 `[ ]` 空白，或給你兩個版本。說「詳細」才會出**完整版**（例二兩種都有）。例六是**完全沒設定**時第一次的回答。例七、例八是短草稿，和不用管的信。

例一到例五假設已經存好下面這份回信手冊：

## 範例用的回信手冊（reply-playbook.md）

```markdown
# reply-playbook
## Work
- 教授/長輩：「Dear Prof. X,」開頭 · 先道謝 · 2–3 短段 · 一封只問一件事 · 署名「Best, Wenyu」 [confirmed]
- 同儕/行政：「Hi <名字>,」 · 1–2 段 [seen 15]
- 外部合作邀約：有興趣但不承諾，先約通話，讓對方提時間；第一封不談錢 [confirmed]
- 中文工作信：「<名字>您好，」 · 客氣但簡短 · 署名「Eric」 [seen 6]
## Life
- 朋友（中文）：不寫稱呼，1–3 行，可用表情符號 [seen 8]
- 房東/服務商：禮貌、短、問一個清楚的問題 [seen 4]
## Never reply to
- 大量寄送的促銷、電子報、自動通知 [confirmed]
```

| # | 情境 | 測什麼 |
|---|---|---|
| 1 | 朋友的婚禮邀請（生活） | 口氣隨性；去不去由你，所以給兩版 |
| 2 | 房東續約漲租（生活） | 快速模式和完整版；先問不答應 |
| 3 | 健身房自動續約（生活） | 不用回，但有一件待辦 |
| 4 | 線上課程邀約（工作） | 套用已確認的規則；不談錢 |
| 5 | 教授約開會（工作） | 兩個要求都回在一封短信裡 |
| 6 | 同一封課程邀約，沒有手冊 | 不用設定也能用 |
| 7 | 指導教授回答你的問題（工作） | 草稿只說需要的 |
| 8 | 已經處理好，或只是副本 | 先看你做過什麼 |

---

## 例一（生活）：朋友的婚禮邀請

> 寄件人：小安（大學好友）an@friend.example · 日期：1/12 · 主旨：我們要結婚了！🎉
>
> Eric～我跟阿哲 3 月 21 日（六）中午在台中辦婚宴，想邀你來！
> 麻煩 1/31 前填表回覆要不要來、有沒有帶伴、吃不吃素。
> 你在美國的話我們完全懂，不用勉強～

```
需要回，這週內：好友 3/21 婚宴，表單 1/31 截止。
態度：熱情祝賀；由你決定：去不去、要不要包禮。
提醒：回哪一版都等於回覆出席；帶伴和吃素填在表單裡。
草稿（會去）：
恭喜你們！！🎉 好替你們開心
3/21 我會到，[一個人／帶伴]！

草稿（不能去）：
恭喜你們！！🎉 好替你們開心
可惜 3/21 我沒辦法到 😢 記得多拍照給我看！
可以加：一句禮金的事
```

去不去是你的決定，所以兩版都給。它不會替你編理由，禮金也只是提一句。

---

## 例二（生活）：房東續約漲租

> 寄件人：Mark Lee（Maple Court Apartments）mark@maplecourt.example · 日期：3/2 · 主旨：Lease renewal – Unit 3B
>
> Hi Eric, your lease ends on May 31. We'd like to offer a 12-month renewal at $1,450/month
> (current: $1,380). Please let us know by March 15 whether you'll renew.
> A 6-month option is available at $1,520/month. Thanks, Mark

**快速模式**（預設）：

```
需要回，3/15 前：房東說續約每月漲 $70（一年多付約 $840）。
態度：先問價格能不能談；由你決定：續不續約、可以接受的上限。
提醒：期限是 3/15；這封回信不等於答應任何事。
草稿：
Hi Mark,

Thanks for the renewal offer. Before I decide, is there any flexibility on the 12-month rate?

Best,
Wenyu
```

**你：** 詳細

**完整版**多給：

```
類型：待辦
信裡的要求：(1) 3/15 前說續不續 → 還沒回答，草稿先問價格
            (2) 12 個月或 6 個月 → 沒回；6 個月是 $1,520，比兩種都貴
你回了就等於：什麼都沒答應，談好價格才算
看了什麼：這封信、你以前回 Mark 的信
由你確認：附近同類房子的租金
不太確定：你過去跟房東談價的信很少
```

---

## 例三（生活）：健身房自動續約

> 寄件人：FitZone Membership no-reply@fitzone.example · 日期：1/10 · 主旨：Your membership renews on Feb 1
>
> Your annual membership will automatically renew on Feb 1 for $480.
> To cancel, visit your account page before Jan 25.
> This is an automated message. Please do not reply.

```
不用回：自動通知，1/25 前沒取消，2/1 會扣 $480。
待辦：決定續不續約，1/25 前（取消的話，需要登入自己的帳號）。
```

---

## 例四（工作）：線上課程邀約

> 寄件人：林小姐（某線上課程平台內容經理）lin@courses.example · 日期：1/14 · 主旨：邀請您開設「AI Agent 實作」線上課程
>
> 您好，我們在研討會看到您的海報，很喜歡您在 LLM agent 模擬上的研究。
> 想邀請您開一門 6 小時的線上課，售價約 NT$2,000，講師分潤 30%。
> 下週方便安排 30 分鐘通話嗎？

```
需要回，這週內：有收入的開課邀約；信裡沒提錄影版權和獨家。
態度：有興趣但不承諾；答應通話，讓對方提時間。
提醒：牽涉到錢；版權、獨家和 30% 分潤留到通話再談。
草稿：
林小姐您好，

謝謝您的邀請，也謝謝您對我們研究的肯定。
我對這個合作有興趣，想先多了解課程的形式和預期的學員背景。下週可以安排 30 分鐘線上會議，
麻煩您提供幾個方便的時段（台灣時間），我再確認。

Eric
```

手冊寫第一封不談錢，所以草稿沒提 30% 分潤。

---

## 例五（工作）：教授約開會

> 寄件人：Prof. Rivera rivera@univ.example · 日期：2/3 · 主旨：Quick sync on the survey paper revisions
>
> Hi Wenyu, Reviewer 2 raised a point about our sampling method. Could we find 30 minutes
> next week to discuss? I'm free Tue 2–4 pm or Thu morning (ET).
> Also, could you send me the latest version of Table 3 before we meet?

```
需要回，今天：共同作者想花 30 分鐘談審稿人 2 的問題，會前要 Table 3。
態度：答應見面；由你決定：週二或週四、Table 3 何時能好。
提醒：等於答應一個時間，也答應寄 Table 3。
草稿：
Dear Prof. Rivera,

Thank you for flagging this. [Tuesday 2–4 pm / Thursday morning] ET works for me.
I'll send the latest Table 3 by [date] so you have time to look at it before we meet.

Best,
Wenyu
```

兩個要求都有回。agent 看得到你的行事曆的話，會填一個你有空的時段，並告訴你是它挑的。

---

## 例六：完全沒設定，第一次就用

記憶裡沒有手冊，agent 也讀不到你寄出的信。

```
需要回，這週內：有收入的開課邀約；信裡沒提錄影版權和獨家。
態度：先約通話；由你決定：有沒有興趣。
提醒：牽涉到錢；分潤留到通話再談。
由你確認：之前是不是已經回過（我看不到你寄出的信）。
草稿：
林小姐您好，

謝謝您的邀請。我想先多了解課程形式和學員背景，再決定是否合作。
下週可以安排 30 分鐘線上會議，麻煩您提供幾個方便的時段，我再確認。

謝謝，
[你的名字]

貼 3 封你寫過的回信給我，我就能照你的口氣寫。
```

還是馬上回答。在看到你怎麼寫之前，口氣先用中性版本。

---

## 例七（工作）：指導教授回答你的問題

> 寄件人：Prof. Rivera rivera@univ.example · 日期：12/12 · 主旨：Re: Conference reimbursement
>
> Hi Wenyu, I'm traveling and won't get to your draft until January.
> For the conference, put registration, hotel and airfare on grant RX-2207.

```
需要回，這週內：教授回答了你的問題；註冊、旅館、機票都用計畫編號 RX-2207 報。
態度：道謝就好。
提醒：信裡沒提到餐費。
草稿：
Dear Prof. Rivera,

Thank you for the grant number. I'll file the reimbursement with it.

Best,
Wenyu
可以加：問餐費能不能也用這個計畫報
```

草稿到這裡就停。不加「稿子不急」或「一月見」：對方沒問，你過去在這種情況也都只回一兩行。
不確定要不要說的，放在「可以加」讓你選，不直接塞進草稿。

---

## 例八：已經處理好，或只是副本

> 寄件人：研究生辦公室 gradoffice@univ.example（你在密件副本）· 日期：12/18 · 主旨：Action needed: tuition worksheet
>
> Some students' tuition awards haven't posted yet. If you're on the list,
> please complete the spring payment worksheet by Jan 5.

agent 同時看到昨天的電子簽名通知：「Completed: Spring payment worksheet」。

```
已經辦好：你昨天簽好春季繳費表了（電子簽名通知）。
```

如果通知是上學期的表，答案就不一樣：

```
不用回：寄給一群學生的通知。
待辦：春季繳費表，1/5 前（如果你在名單上）。
提醒：你簽好的是秋季那份，不是這份。
由你確認：你在不在名單上（信裡沒寫名字）。
```

> 寄件人：組員 kai@lab.example，寄給你的指導教授（你在副本）· 日期：12/18 · 主旨：Slides for the reservoir runs

```
不用回：是寄給你教授的，你只是副本。
```

agent 會先看你做過什麼，再決定有沒有待辦，並說是在哪裡看到的。「不用回」不等於「不用做」。
