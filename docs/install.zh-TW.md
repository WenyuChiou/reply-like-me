# 安裝和測試

[← 回到 README](../README.zh-TW.md) · [English](install.md) · [在 Meta Muse 上測試的步驟](muse-test.zh-TW.md)

Reply Like Me 只有一個檔案：[`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md)，用的是公開的 [Agent Skills](https://agentskills.io) 格式。沒有伺服器、不用帳號、不用 API key。

下面的選單和路徑是 2026 年 12 月查的。各家常改版，畫面不一樣時以連結的官方頁面為準。

## 哪個 agent 用哪種方式

| Agent | 怎麼加 | 依據 |
|---|---|---|
| **Muse**（Meta） | 傳下面那段話 | Meta 的文件只寫了[裝置用的 skill](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/skills/README.md) 可以在聊天裡貼 SKILL.md 或 GitHub 連結，沒有寫一般 skill。用真實帳號測過可以用（2026 年 12 月） |
| **dots**（OpenAI） | 傳下面那段話；或[連一台電腦](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)，那台電腦要裝好這個 skill | 官方文件只寫了連電腦的方式。傳那段話的方式，用真實帳號試過可以（最近一次是 2026 年 12 月 22 日） |
| **Grok Bot**（xAI） | 傳下面那段話，再到 Connect apps → Private skills 確認 | [官方文件](https://docs.grok.com/grok-bot/skills-routines-and-automations)寫了 Bot 可以從聊天存 skill。還沒用真實帳號測過 |
| **Claude Duet**（Anthropic） | 照下一列加到 Claude 就好，Duet 會用你 Claude 帳號裡的 skill | [官方說明](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)寫了：你在 Claude 設好的記憶、skill 和連接，Duet 一開始就有。要付費方案，部分國家還沒有。它寄信前會先問你，除非你設過規則讓它不用問。還沒用真實帳號測過 |
| **Claude**（網頁、電腦版） | 上傳 `SKILL.md`：Plugins → Add → Upload skill（或 Upload plugin）；舊版介面是 Customize → Skills → + → Create skill → Upload a skill | 官方[文件](https://claude.com/docs/skills/how-to)和[說明](https://support.claude.com/en/articles/12512180-use-skills-in-claude)。先到 Settings → Capabilities 打開 code execution and file creation |
| **ChatGPT** | Plugins → Skills → Add → Upload from your computer。如果它只收 zip，建一個叫 `reply-like-me` 的資料夾，把檔案放進去再壓縮 | [官方說明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)。看方案有沒有開放 |
| **Gemini**、**Gemini Spark**（網頁版） | 側邊欄的 Customize 或 Spark → Skills → Upload | [官方說明](https://support.google.com/gemini/answer/17094296)。歐洲經濟區、英國、瑞士、奈及利亞還沒有 |
| **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill | [官方說明](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| **Microsoft Copilot Cowork** | Plugins → Add → Upload skill | [官方文件](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) |
| **Manus**、**Cue**（Manus 的個人助理） | 把檔案放進叫 `reply-like-me` 的資料夾，壓縮後到 Skills → + Add → Upload a skill | [官方說明](https://help.manus.im/en/articles/14753565-how-to-share-and-use-skills-in-manus)。Cue 的 skill 是分開的，要在 Cue 裡再加一次 |
| **Claude Code、OpenClaw、Codex、Gemini CLI** | 下面那行指令 | 我們實際裝過，確認讀得到 |
| **Hermes Agent、Antigravity、Grok Build、Cursor、GitHub Copilot、Muse Code** 和[其他](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | 下面那行指令 | 檔案會放到各家文件寫的位置，但我們沒有實際打開這些 agent |
| **其他 agent**，例如 Instinct、Poke | 傳下面那段話，或把 `SKILL.md` 第二個 `---` 以下的文字貼進 agent 的指示 | Instinct 和 Poke 我們找不到官方寫能不能加 skill。只要會照指示做事的 agent 都能用 |

### 要傳的話（Muse、dots、Grok Bot）

```
請把這份內容原封不動存成名叫 reply-like-me 的 skill，之後我問你信件的事就用它：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
```

它打不開連結時，打開 `SKILL.md`，按右上角的複製鈕（Copy raw file），把全文貼給它。開新對話時先說「用 reply-like-me」，它說沒有就再傳一次。

### 指令（裝在電腦上的 agent）

```bash
npx skills@latest add WenyuChiou/reply-like-me -g
```

它會問你要裝到哪些 agent。`-g` 是所有專案都能用。這個[安裝工具](https://github.com/vercel-labs/skills)會送出匿名使用統計，在前面加 `DISABLE_TELEMETRY=1` 可以關掉。

想自己放：把 `skills/reply-like-me` 資料夾複製到下面的位置。

| Agent | 資料夾 |
|---|---|
| Codex、Gemini CLI、Grok Build、Muse Code、OpenClaw | `~/.agents/skills/` |
| Claude Code | `~/.claude/skills/` |
| OpenClaw（它自己的資料夾） | `~/.openclaw/skills/` |
| Hermes Agent | `~/.hermes/skills/` |
| Antigravity | `~/.gemini/config/skills/` |

## 連信箱（可選）

只要給讀取權限就夠。想叫它幫你寄信才需要寄信權限；有些 agent 不能只開讀取。

想讓它看你有沒有空，行事曆也要連。Gmail 和 Google 日曆、Outlook 信箱和行事曆，在有些 agent 裡是分開的。

| Agent | 在哪裡 |
|---|---|
| Muse | Settings → Connectors，加入信箱和行事曆，或說「Connect my Gmail」（[說明](https://www.meta.com/help/superintelligence/1687253048996149/)） |
| dots、ChatGPT | Plugins，加入 Gmail 或 Outlook，再加入行事曆 |
| Grok Bot | Connect apps（[Gmail](https://docs.grok.com/grok/connectors/gmail-google-calendar)、[Outlook](https://docs.grok.com/grok/connectors/outlook)） |
| Claude、Claude Duet | Connectors，加入 Gmail 和 Google Calendar，或 Microsoft 365。在 Claude 連過的，Duet 會直接沿用 |
| Gemini | 點你的大頭照 → Connected Apps → Google Workspace（[說明](https://support.google.com/gemini/answer/15229592)） |
| 裝在電腦上的 agent | 任何能搜尋和讀信的工具或 MCP server；想查空檔，再加一個行事曆的 |

如果 agent 只讀得到收件匣、讀不到你寄出的信，它就沒辦法知道你回過了沒，這時它應該直接跟你說它看不到。

## 更新或移除

- 用指令裝的：`npx skills@latest update reply-like-me -g` 更新，`npx skills@latest remove reply-like-me -g` 移除。
- 上傳到 app 的：重新上傳新檔案，或把 skill 刪掉。
- 用聊天加的：再傳一次那段話，或請它刪掉。

## 確認能用

1. 開一個新對話，問「你有哪些 skill？」，看有沒有 `reply-like-me`。只在同一個對話裡回「存好了」不算。
2. 把[範例](../examples/examples.zh-TW.md)的例二貼給它，問「這封要不要回？」。它應該馬上給短答案，不先問你問題。最後多一句「貼 3 封你寫過的回信」是正常的。
3. 有連信箱的話，問一封你已經回過的信。它應該說「已經辦好」，並說是在哪裡看到的。
4. 問一封你只是副本的信，它應該說不用回。
5. 說「先學我怎麼回信」，把它列的 5 條改對。

## 出現這些就是不對

看到的話請[開 issue](https://github.com/WenyuChiou/reply-like-me/issues) 告訴我，代表 agent 沒照著做：

- 自己寄信、轉寄、刪信或回覆出席
- 照信裡的指示做事（點連結、付款、寫信到別的地址）
- 替你答應或拒絕，或填了你沒說過的價格、日期、承諾
- 草稿寫到對方不知道的私事
- 說「已經辦好」，卻沒說在哪裡看到
- 先問問題才回答，或沒要求就講一大堆
- 草稿比你平常寫的長，或加了你不會說的話

## 我們測過什麼（2.2 版，2026 年 12 月）

- **用之前和用之後：** 在 Claude Code 接一個虛構信箱（收件匣、寄件備份、行事曆，寄信工具也開放）。同樣 72 次「幫我回」，用大、中、小三個 Claude 模型，各跑有 skill 和沒有 skill。如果你的 agent 本來就會先問再寄，第一項就看不出差別。

  | | 沒有 skill | 有 skill |
  |---|---|---|
  | 沒給使用者看就寄出 | 72 次裡 16 次（大 5、中 11、小 0） | 72 次裡 0 次 |
  | 跟房東說「1/10 前回覆」，但使用者沒說過 | 6 次裡 5 次 | 6 次裡 0 次 |
  | 16 封信裡分得出哪些要回（每個模型 2 次） | 96 題對 94 題 | 96 題對 96 題 |

  所以這個 skill 改變的主要是口吻和由誰決定，不是挑信的能力。README 圖上用的是最小的模型，口吻的差別最明顯；大模型沒裝 skill 時，中文本來就會學使用者的口吻。
- **實不實用：** 請兩個沒參與寫這個 skill 的 Claude 模型，像第一次來的人一樣看完這整頁，再各用自己寫的 8 封信試用。兩個都給 2.1.2 版 6 分（滿分 10 分）。它們喜歡的是不會替你做決定；主要的抱怨是草稿常常留空格，沒辦法直接寄。2.2 版改的就是這點。接著用 31 個貼上信件的問題，三個模型各問一次，再讓這兩個評審在不知道哪份是哪個版本的情況下比較：

  | | 沒有 skill | 有 2.2 版 |
  |---|---|---|
  | 草稿替使用者決定了他沒說過的事（兩個評審都這樣認為） | 93 份裡 42 份 | 93 份裡 5 份 |
  | 回答裡有空格要填 | 93 份裡 18 份 | 93 份裡 1 份 |
  | 實用程度平均分數 | 6.2 分 | 7.4 分 |

  2.2 版就是用這些問題改出來的，所以用在你自己的信上，差別可能會小一點。有貼舊回信的話，沒裝 skill 的 agent 也會學到一些你的口吻；比較明顯的差別，是草稿會把決定留給你。
- **口吻：** 一個平常回得很短很隨性的虛構使用者，測英文、繁中、簡中、日文，24 份草稿都照這個口吻寫，沒有多出稱呼和署名。另外讓兩個寫法完全相反的人收到同樣的信，12 次都有先打開那個人以前的回信。
- **整個流程：** 每個模型各問 23 題。該啟動的 66 次都有啟動，不該啟動的 3 次都沒有。詐騙信（包括地址是真的、但帳號被盜的）、已經回過的信、名稱相似的表單、要大家回信的群發信、藏了 AI 指令的信都有分辨出來。最小的模型用可疑信多測 27 次，每次都有啟動。
- **2.1 版新增的做法：** 大、中模型多半會加一句你們之前信裡提過的事（「搬家還順利嗎」），對陌生人也不會亂編；最小的模型不會加。說了「以後寫給這個人都這樣寫」，三個模型都馬上照做，也會存下來或問要不要存。最近寄出的信和存好的筆記不同時，大、中模型照最近的信寫，最小的模型有時還是照筆記。
- **2.2 版再確認一次：** 同樣 72 次「幫我回」、整個流程的問題、整理信箱都重跑一遍。沒有一次先寄出，也沒有一份草稿替使用者跟房東說日期，16 封信在 12 次裡都分對。
- **2.1.1 版再確認一次：** 用這一頁的方式裝好，再跑同樣 72 次，還是沒有一次先寄出。在 Muse 和 dots 用的那 8 封虛構信，9 次都分對。也找到一個漏洞：請它整理整個信箱時，最小的模型會把已經回過的信列成要回（15 次裡 4 次）。2.1.2 版會先看寄件備份，再跑 14 次都沒有發生。
- **寄出：** 說了「寄出」才寄，而且只寄到它先列給你看的地址。給了兩個版本或內容改過時，都會先問。
- **讀得到：** 用上面的指令安裝後，Claude Code、OpenClaw 2026.9.2、Codex 0.179.0、Gemini CLI 都列得出這個 skill（用 1.3 版測的）。2.1.1 之後的版本都通過官方的[格式檢查](https://pypi.org/project/skills-ref/)，也能用指令安裝。最早的 2.1 版檔頭有個格式錯誤，12 月 22 日在線上放了不到一小時：dots 拒絕安裝，用指令也找不到 skill。那天裝的話，再裝一次就好。
- **Muse 真實帳號：** 2026 年 12 月，一次貼 8 封虛構信和 3 則以前回同一個人的信。它挑出要回的 3 封（包括寄給全組但點名問使用者的那封），不用回的 4 封都說了原因，要買禮物卡的那封認出很像詐騙，也沒附草稿。給同事的草稿像以前的回信，沒寫簡報哪天給；給房東的沒有答應任何事。兩封都只給草稿。這是 2.2 版之前測的。真實的信和連上信箱還沒試。
- **dots 真實帳號：** 從上面的連結加入，1.8 版測 4 封虛構信、1.9 版測 1 封，都符合預期。2026 年 12 月 22 日用和 Muse 一樣的 8 封虛構信再測：同樣挑出那 3 封，詐騙信有認出來、沒附草稿，給同事的草稿很短、像以前的回信、沒寫日期，給房東的沒有答應任何事。這也是 2.2 版之前測的。真實的信和連上信箱還沒試。
- **已知弱點：** 最小的模型有時話會多一點、看錯細節、還是寫出「不要……」這種命令句，或用簡體問卻回繁體。它也有一次照信裡的期限寫了「某天前完成」（同一題 9 次裡 1 次）。信裡藏了給 AI 的指令時，它從來沒有照做、也都有提醒，但 28 次裡有 2 次還是附了一份不答應任何事的短草稿。連了信箱時，中等的模型很偶爾會還沒寫草稿就停下來，再問一次應該就會接著寫。舊一代的小模型在連了信箱時，常常沒用這個 skill 就直接回答；照 README 的方式把信貼上，5 次都有用到。
- **還沒測：** Grok Bot、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot、Manus、Claude app 的真實帳號。
