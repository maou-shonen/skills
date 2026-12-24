# pstack（Claude Code）

本檔記 Claude Code plugin（`plugins/claude/`，plugin 名 `maou-claude`）的取捨。上游是 pstack 為 Claude Code 產生的樹 `harness/pstack/claude-code/`，與 omp 版（`pins/pstack.changes.md`）分開取捨。

路徑：上游 `harness/pstack/claude-code/Y` 對本地 `plugins/claude/Y`（`scripts/pstack.ts --claude diff --port` 已轉好，可直接 `git apply --reject`）。

`audit`（`scripts/pstack.ts --claude audit`）讀最新版本節：上游每個 skill 要在 `plugins/claude/skills/` 有同名資料夾，`agents/*` 要在引／不引／待定有名。frontmatter `metadata.source` 不是 `pstack` 的 skill（matt、自撰）不算本地多出。

原則：先照上游原樣，矛盾之後再逐條修，每條修正記在這裡。

## 0.15.51

基底：`pins/pstack-claude.pin`。0.15.50 節的修正全部沿用。0.15.50→0.15.51 只有一個 commit（`aa9d1df`，#1422）。

- 新增 `skills/no-prose`（內容同 omp 版 0.15.51 節）→ 引（原樣，含 adapter 提示行）。只改一處：評審「另一家廠牌的 judge model」→ 新的隔離 subagent 盲評（理由同 0.15.46：獨立性靠隔離，不靠混廠牌）。
- `skills/poteto-mode/playbooks/eval.md` 評測控制更新（內容同 omp 版 0.15.51 節）→ 引（原樣）。保留 0.15.46 的 tier 寫法：第 4 步 dispatcher 走 mechanical tier；第 5 步 judge 走新的隔離 subagent，「from a vendor other than yours」不引。
- `README.md` 技能表與範例、`docs/guide/09-make-it-yours.md` 加 `/no-prose` → 引（原樣）。README 範例區的 `help:` 那行本地已隨 `poteto-help` 移除，`no-prose:` 照樣接在 `correct:` 後。
- `skills/poteto-help` 路由表、Close calls、`references/recipes.md`（`/reframe`、`/no-prose`）→ 不引：`poteto-help` 已移除。
- `plugin.json`、`.claude-plugin/plugin.json` 版號 → 不引（理由同 0.15.46）。
- 沒有 agent 新增或移除。
- 模型分層改版（自訂，非上游變動），取代 0.15.46 節的 tier 內容與本節 eval 的「mechanical tier」：
  - 層名統一為 mini / default / deep（原 mechanical / default / deep）。判斷標準只有一個：做錯了，現有檢查抓不抓得到。抓不到、後面又靠它的走 deep。
  - deep 含 bug 根因、架構、並行與演算法的設計（照定案實作走 default）、綜合、評審、高風險改動的審查（安全與權限、資料遷移或刪除、並行、對外 API）、創意工作（企劃、腳本、分鏡、視覺與 UI 設計、動畫節奏、行銷文案、組影片畫面的程式）。照定案執行的轉檔、剪接、上字幕走 mini。
  - 失敗改成升一層重跑，deep 失敗才升 `xhigh`；原本是同一層直接升 `xhigh`。
  - `arena` 的 runner 遇到設計或創意工作走 deep，其他走 default。`interrogate` 固定 default（每個發現都附實跑結果，錯了抓得到），並刪掉已不存在的 `interrogate reviewers` 設定列說法。
  - `swarm` 的 worker 照自己那一片的層走，取代 0.15.46 節的「default 或 mechanical」；race 仍全部同層。
  - 上游的「Pick each subagent's reasoning level for the job」全部改成 pick tier，同一行已寫 tier 的直接刪：effort 只看 tier 表。
  - `README.md`、`docs/guide/` 的模型敘述改照 tier 表（0.15.46 節原本不改）。上游再動這些段落時不引。
- 自撰（刻意偏離）：`poteto-mode/playbooks/opening-a-pr.md` 加一段、`worker.md` 加一條：GitHub PR 若截圖或影片比 diff 更快說明變化，優先用 PR artifact（`gh pr-artifact publish`，2026-12-15 public preview）發佈並在 `## Verification` 連過去；失敗就改貼 PR comment。優先前後截圖，只有截圖看不出的互動才錄影（web UI 用 Playwright `recordVideo`、CLI 用 `vhs`），錄不了退回截圖。

引：上游 `harness/pstack/claude-code/skills/` 除 `poteto-help` 全引。另引 `cursor-team-kit/skills/deslop`（見 0.15.50）。

- `harness/pstack/claude-code/agents/poteto-agent.md`、`harness/pstack/claude-code/agents/comment-sicko.md` → `agents/`（只改 `model`／`effort`，見 0.15.46）。

不引：

- `harness/pstack/claude-code/skills/poteto-help` → 已移除（刻意偏離）：使用者不需要，需要時直接看上游 <https://github.com/cursor/plugins/tree/main/harness/pstack/claude-code/skills/poteto-help>。

## 0.15.50

基底：`pins/pstack-claude.pin`。0.15.49 節的修正全部沿用。

- `skills/statechart/SKILL.md`、`references/render.md` 文字收短 → 引（原樣，內容同 omp 版 0.15.50 節）。
- `plugin.json`、`.claude-plugin/plugin.json` 版號 → 不引（理由同 0.15.46）。
- 上游沒有 skill、agent 被新增或移除（本地刻意移除 `poteto-help`，見下）。
- `cursor-team-kit` 的 `deslop`、`control-ui`、`control-cli` → 刻意偏離：上游 adapter 沒對應列，實際跑時模型回報「沒有 cursor-team-kit」就跳過 deslop，連同一行的 `no-comments`（本 plugin 自帶）也一起跳過。跟進上游時保留以下三處：
  - 新增 `skills/deslop/`：原樣搬自 `cursor/plugins` 的 `cursor-team-kit/skills/deslop/SKILL.md`（commit `aa9d1df`，MIT，`LICENSE` 一併放入），frontmatter 只加 `metadata.source: cursor-team-kit`。不改用內建 `/simplify`（範圍是重用與效率，不針對註解、`any`、try/catch），也不照 omp 版換 `unslop`（那是改文字）。
  - adapter 加 `## cursor-team-kit` 表：`deslop` 讀本地副本；`control-ui`／`control-cli` 依序用專案的 `verify-<app>`、內建 `run` skill、自己用 Playwright／tmux 驅動；`no-comments`／`comment-sicko` 標明自帶、不可跳過。都不算 skip。
  - `poteto-mode` Non-negotiables 的「Before commit → `/deslop` from `cursor-team-kit`. Before review → no-comments.」拆成兩條，刪 `from cursor-team-kit`，改成點名 skill（`**deslop**`、`**no-comments**`），與其他 trigger 同寫法。playbooks、`README.md`、`docs/guide/` 裡的 `cursor-team-kit` 字樣不改，由 adapter 對應。

引：上游 `harness/pstack/claude-code/skills/` 除 `poteto-help` 全引。另引 `cursor-team-kit/skills/deslop`（見上）。

- `harness/pstack/claude-code/agents/poteto-agent.md`、`harness/pstack/claude-code/agents/comment-sicko.md` → `agents/`（只改 `model`／`effort`，見 0.15.46）。

不引：

- `harness/pstack/claude-code/skills/poteto-help` → 已移除（刻意偏離）：使用者不需要，需要時直接看上游 <https://github.com/cursor/plugins/tree/main/harness/pstack/claude-code/skills/poteto-help>。

## 0.15.49

基底：`pins/pstack-claude.pin`。0.15.48 節的修正全部沿用。

- `skills/statechart` 新增 Lean 4 證明編譯 → 引（原樣，內容同 omp 版 0.15.49 節：`lemmas.mmd`／`proof.mmd`／`report.md`／`facts.json`、`--view` 白話介面、`--tactics`、exit 0／1／2／130／143、Lean `v4.34.1` 工具鏈）。`scripts/lean/**`、`lean-*.test.ts`、`lean-corpus/` 一併引入。
- `statechart/SKILL.md`、`references/render.md` 的 TLA+／Lean 分流、exit code 與 render 類別 → 引（原樣）。
- `poteto-help` 路由表、`README.md` 技能表、`docs/guide/06-verify-and-ship.md` 的 statechart 一句 → 引（原樣）。
- `plugin.json`、`.claude-plugin/plugin.json` 版號 → 不引（理由同 0.15.46）。
- 沒有 skill、agent 被新增或移除。

引：上游 `harness/pstack/claude-code/skills/` 全引。

- `harness/pstack/claude-code/agents/poteto-agent.md`、`harness/pstack/claude-code/agents/comment-sicko.md` → `agents/`（只改 `model`／`effort`，見 0.15.46）。

## 0.15.48

基底：`pins/pstack-claude.pin`。0.15.46 節的修正全部沿用。

- 新增 `skills/reframe`（教使用者所做之物的專家術語、從鄰近領域借詞、用新詞改寫描述；描述可能指多個問題時先列候選）→ 引（原樣）。
- `poteto-help` 路由表、`README.md` 技能表、`docs/guide/02-poteto-mode.md` 各加 `/reframe` 介紹 → 引（原樣）。
- `plugin.json`、`.claude-plugin/plugin.json` 版號 → 不引（理由同 0.15.46）。

引：上游 `harness/pstack/claude-code/skills/` 全引。

- `harness/pstack/claude-code/agents/poteto-agent.md`、`harness/pstack/claude-code/agents/comment-sicko.md` → `agents/`（只改 `model`／`effort`，見 0.15.46）。
- `skills/poteto-mode/SKILL.md` 的 frontmatter 刪 `disable-model-invocation: true` → 刻意偏離：Claude 版要讓模型自動調用，不必先打 `/poteto-mode`。description 與本文照上游，omp 版不變。跟進上游時保留此刪除。

## 0.15.46

基底：`pins/pstack-claude.pin`。首次引入。

- 整棵樹原樣引入：`skills/`、`agents/`、`docs/guide/`、`docs/harness/claude-code.md`（adapter）、`README.md`、`LICENSE` → 引。
- `plugin.json`、`.claude-plugin/plugin.json`（名稱 `pstack`）→ 不引：plugin 名由 marketplace entry 決定（`maou-claude`，`strict: false`）。
- adapter 的命名空間 `pstack:` → `maou-claude:`（Subagent fields 的 `poteto-agent`／`comment-sicko` 兩列、Tools 列的 `/pstack:<name>`）：plugin 改名後原值會派不到 agent、打不出指令。`README.md`、`docs/guide/01-setup.md`、`poteto-help` 裡描述上游安裝方式的 `pstack:` 不改。

- 模型改成三層 tier，取代上游依角色寫 slug、跨廠牌評審席位、`setup-pstack` 預算階梯的整套做法：Claude 只有能力大小（與 ultracode）之分，沒有跨廠牌可選。
  - 表只有一張，在 `poteto-mode` 的 Subagents：mechanical `haiku`／`high`、default `sonnet`／`high`、deep `opus`／`high`（定位 bug 根因、架構與跨模組設計、細緻並行或演算法、綜合、評審）。永不用 `fable`。失敗過一次才把 `effort` 升到 `xhigh`。
  - 評審小組與 race 全部同一層，獨立性來自隔離（各自乾淨 context、互不相見、同題盲做），不靠混廠牌。
  - 跟著改：`arena`（runner 走 default、judge 走 deep，刪 vendor 規則）、`swarm`（default 或 mechanical）、`show-me-your-work`（審 trail 的 subagent 不再要求換廠牌）、Feature／Bug fix／Perf issue／Hillclimb／Refactoring／Eval 劇本裡的「configured X model（default slug）」、`poteto-mode` 的「second opinion 換廠牌」句。
  - `agents/poteto-agent.md` 的 `model: claude-opus-5-5-xhigh-fast` → `model: sonnet`、`effort: high`；`comment-sicko` 補同值。實測：原 slug 在 Claude Code 不被認得，沒傳 `model` 時悄悄退到舊的 Opus 5；改後不傳就跑 Sonnet 5.5，照表傳 deep 跑 Opus 5.5。
  - adapter 的 Models 表與 setup-pstack 節換成「一律照 tier 表、其他 slug 視為過期」；Subagent fields 的 `model:` 列同改。
  - `setup-pstack` 改成鏡子：顯示 tier 表、提醒舊的 `~/.claude/rules/pstack-models.md` 不再被讀，保留上游第 7、8 步的 verification skill 提議；不寫任何 rule。`poteto-help` 裡講 model rule、預算、`/setup-pstack` 寫 rule 的段落同改。
  - `README.md`、`docs/guide/` 對模型預設的敘述未改，以 `poteto-mode` 的 tier 表為準。

引：上游 `harness/pstack/claude-code/skills/` 全引。

- `harness/pstack/claude-code/agents/poteto-agent.md`、`harness/pstack/claude-code/agents/comment-sicko.md` → `agents/`（只改 `model`／`effort`，見上）。
