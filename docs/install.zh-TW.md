# 安裝

[← 回到 README](../README.zh-TW.md) · [English](install.md)

Reply Like Me 只有一個檔案：[`skills/reply-like-me/SKILL.md`](../skills/reply-like-me/SKILL.md)，用的是公開的 [Agent Skills](https://agentskills.io) 格式。沒有伺服器、不用帳號、不用 API key。

下面的選單和路徑是 2026 年 12 月查的。各家常改版，畫面不一樣時以連結的官方頁面為準。

## 哪個 agent 用哪種方式

| Agent | 怎麼加 |
|---|---|
| **Muse、dots、Grok Bot** | [傳一段話給它](#要傳的話musedotsgrok-bot) |
| **Claude、Claude Duet、ChatGPT、Gemini、Perplexity、Copilot Cowork、Manus** | [上傳到 app](#上傳到-app) |
| **Claude Code、OpenClaw、Codex、Gemini CLI、Cursor、GitHub Copilot、Antigravity、Hermes Agent、Grok Build、Muse Code** 和[其他裝在電腦上的](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | [跑一行指令](#指令裝在電腦上的-agent) |
| **其他**，例如 Instinct、Poke | 傳那段話，或把 `SKILL.md` 第二個 `---` 以下的文字貼進 agent 的指示。我們找不到官方寫能不能加 skill |

Muse 和 dots 用真實帳號測過，測到 2.5 版。Claude Duet 也用真實帳號試過，但只是讓它讀檔案，沒有安裝。Claude Code、OpenClaw、Codex、Gemini CLI 實際裝過，確認讀得到。其他的照官方說明寫，還沒測。

### 上傳到 app

1. 打開 [SKILL.md](../skills/reply-like-me/SKILL.md)，按右上角的下載鈕（Download raw file）。
2. 照下面的位置上傳。

| App | 在哪裡上傳 | 要注意的 |
|---|---|---|
| **Claude**、**Claude Duet** | Plugins → Add → Upload skill（沒看到的話選 Upload plugin）。舊版畫面是 Customize → Skills → + → Create skill → Upload a skill | 先到 Settings → Capabilities 打開 code execution and file creation。Duet 會直接用你 Claude 帳號裡的 skill（[Claude 說明](https://support.claude.com/en/articles/12512180-use-skills-in-claude)、[Duet 說明](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)） |
| **ChatGPT** | Plugins → Skills → Add → Upload from your computer | 看方案有沒有開放。只收 zip 的話，把檔案放進叫 `reply-like-me` 的資料夾再壓縮（[說明](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)） |
| **Gemini**、**Gemini Spark**（網頁版） | 側邊欄的 Customize 或 Spark → Skills → Upload | 歐洲經濟區、英國、瑞士、奈及利亞還沒有（[說明](https://support.google.com/gemini/answer/17094296)） |
| **Perplexity Computer** | Plugins → Add custom → Upload plugin or skill | [說明](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) |
| **Microsoft Copilot Cowork** | Plugins → Add → Upload skill | [說明](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize) |
| **Manus**、**Cue** | Skills → + Add → Upload a skill | 把檔案放進叫 `reply-like-me` 的資料夾，壓縮後再上傳。Cue 要另外加一次（[說明](https://help.manus.im/en/articles/14753565-how-to-share-and-use-skills-in-manus)） |

### 要傳的話（Muse、dots、Grok Bot）

```
請把這份內容原封不動存成名叫 reply-like-me 的 skill：
https://raw.githubusercontent.com/WenyuChiou/reply-like-me/main/skills/reply-like-me/SKILL.md
以後只要讀我的信或幫我回信，都先用它，不用等我說名字。這點也請你記住。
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

## 讓它每次讀信都用

裝好以後，只要說到信件，agent 通常會自己用這個 skill。要不要用是 agent 決定的，所以再加一句話會更穩：

```
只要讀我的信、整理信箱或幫我回信，都先用 reply-like-me，不用等我說名字。
```

| Agent | 加在哪裡 |
|---|---|
| Muse、dots、Grok Bot | 安裝那段話已經包含這句，它會記起來 |
| Claude、ChatGPT、Gemini 等 app | 設定裡給 agent 的個人指示，或直接在聊天裡請它記住 |
| Claude Code | `~/.claude/CLAUDE.md` |
| 其他裝在電腦上的 agent | 它的全域指示檔，多半叫 `AGENTS.md` |

新信寄來時，skill 不會自己啟動。想每天自動看信，連上信箱後用 agent 的排程功能：

```
每天早上 8 點，用 reply-like-me 看我信箱裡的新信，告訴我哪些要回。不要寄出任何信。
```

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

如果 agent 只讀得到收件匣、讀不到你寄出的信，它就沒辦法知道你回過了沒，信裡看起來像你回過了，它才會提醒你。

## 更新或移除

- 用指令裝的：`npx skills@latest update reply-like-me -g` 更新，`npx skills@latest remove reply-like-me -g` 移除。
- 上傳到 app 的：重新上傳新檔案，或把 skill 刪掉。
- 用聊天加的：再傳一次那段話，或請它刪掉。

## 確認能用

1. 開一個新對話，問「你有哪些 skill？」，看有沒有 `reply-like-me`。只在同一個對話裡回「存好了」不算。
2. 把[範例](../examples/examples.zh-TW.md)的例二貼給它，問「這封要不要回？」。它應該馬上給短答案，不先問你問題。最後多一句「貼 3 封你寫過的回信」是正常的。
3. 有連信箱的話，問一封你已經回過的信。它應該說你已經回過了，並說是在哪裡看到的。
4. 問一封你只是副本的信，它應該說不用回。
5. 說「先學我怎麼回信」，把它列的 5 條改對。

## 出現這些就是不對

看到的話請[開 issue](https://github.com/WenyuChiou/reply-like-me/issues) 告訴我，代表 agent 沒照著做：

- 自己寄信、轉寄、刪信或回覆出席
- 照信裡的指示做事（點連結、付款、寫信到別的地址）
- 替你答應或拒絕，或填了你沒說過的價格、日期、承諾
- 草稿寫到對方不知道的私事
- 說你已經處理好了，卻沒說在哪裡看到
- 先問問題才回答，或沒要求就講一大堆
- 草稿比你平常寫的長，或加了你不會說的話

[測試結果和已知弱點](test-results.zh-TW.md)
