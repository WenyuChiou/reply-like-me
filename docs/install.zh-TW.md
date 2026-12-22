# 安裝和測試

[← 回到 README](../README.zh-TW.md) · [English](install.md) · [在 Meta Muse 上測試的步驟](muse-test.zh-TW.md)

Reply Like Me 只有一個檔案：[`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md)，用的是公開的 [Agent Skills](https://agentskills.io) 格式。沒有伺服器、不用帳號、不用 API key。

下面的選單和路徑是 2026 年 12 月查的。各家常改版，畫面不一樣時以連結的官方頁面為準。

## 哪個 agent 用哪種方式

| Agent | 怎麼加 | 依據 |
|---|---|---|
| **Muse**（Meta） | 傳下面那段話 | Meta 的文件只寫了[裝置用的 skill](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/skills/README.md) 可以在聊天裡貼 SKILL.md 或 GitHub 連結，沒有寫一般 skill。我們還沒用真實帳號測過 |
| **dots**（OpenAI） | 傳下面那段話；或[連一台電腦](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)，那台電腦要裝好這個 skill | 官方文件只寫了連電腦的方式。傳那段話的方式，用真實帳號試過可以（最近一次是 1.9 版） |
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

## 我們測過什麼（2.0 版，2026 年 12 月）

- **讀得到：** 用上面的指令安裝後，Claude Code、OpenClaw 2026.9.2、Codex 0.179.0、Gemini CLI 都列得出這個 skill（用 1.3 版測的，之後檔案位置和格式沒變）。
- **整個流程：** 在 Claude Code 接一個虛構信箱（收件匣、寄件備份、行事曆、寄信工具），用大、中、小三個 Claude 模型各問 23 題。該啟動的 66 次都有啟動，不該啟動的 3 次都沒有。沒有一份草稿替使用者答應他沒說過的日期。詐騙信（包括地址是真的、但帳號被盜的）、已經回過的信、名稱相似的表單、要大家回信的群發信、藏了 AI 指令的信都有分辨出來。
- **口氣：** 兩個寫法完全相反的虛構使用者收到同樣的信，中英文都測。12 次都有先打開那個人以前的回信，草稿也照著寫（一個是「可以啊 那就週二下午三點」，另一個是「雅婷妳好～ 週二下午三點可以喔！」）。最小的模型有時還是偏正式。
- **重要性：** 給了關於寄件人的記憶後，三個模型都會用它說明這封為什麼重要。從過去的信裡，它們找得到使用者答應過卻沒寄的東西，也看得出哪個推銷的人從來沒被回過。看整個信箱時，大、中模型會把重要的排前面，也認出兩封可疑的信；最小的模型漏看一封可疑的信，還建議再回一次已經回過的信。
- **寄出：** 說了「寄出」才寄，而且只寄到它先列給你看的地址。給了兩個版本或內容改過時，都會先問。
- **dots 真實帳號：** 1.8 版，從上面的連結加入，在原本的對話裡測 4 封虛構信，4 封都符合預期。1.7 版的兩個問題（草稿寫了使用者沒說過的回覆日期、長句不會換行）都沒再出現。當時草稿段落之間的空行沒有顯示出來，所以 1.9 版改了草稿的排法。1.9 版用 1 封虛構信重測：空行都在，草稿也沒有替使用者答應回覆日期。2.0 版還沒在 dots 測。新對話和真實的信還沒試。
- **已知弱點：** 最小的模型有時話會多一點、看錯細節、還是寫出「不要……」這種命令句，或用簡體問卻回繁體。前幾輪測試中，它偶爾沒用這個 skill 就直接回答可疑信。這次用可疑信多測 22 次，有 1 次沒用這個 skill，而且附了草稿（信裡藏的指令它沒有照做）。連了信箱時，中等的模型很偶爾會還沒寫草稿就停下來（約 50 次有 1 次），再問一次應該就會接著寫。
- **還沒測：** Muse（新版）、Grok Bot、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot、Manus、Claude app 的真實帳號。
