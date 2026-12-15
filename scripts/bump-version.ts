#!/usr/bin/env zx

// 由 .github/workflows/bump-version.yml 在 push 到 main 後呼叫：zx scripts/bump-version.ts <base> <head>。
// 只升 base..head 之間變更碰到的 plugin（source 底下），還沒有 version 的 plugin 補上。
// 一次 push（一個 PR 合進來）只升一次。日期用 TZ 環境變數的時區。

const [base, head] = argv._
if (!base || !head) throw new Error('用法：zx scripts/bump-version.ts <base> <head>')

const root = path.dirname(globalThis.__dirname)
const file = path.join(root, '.claude-plugin/marketplace.json')
const market = await fs.readJson(file)
const d = new Date()
const prefix = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
for (const [i, pl] of (market.plugins ?? []).entries()) {
  const source = String(pl.source ?? './').replace(/^\.\//, '') || '.'
  const touched = (await $`git -C ${root} diff --quiet ${base} ${head} -- ${source}`.nothrow().quiet()).exitCode !== 0
  if (!touched && typeof pl.version === 'string') continue
  const m = typeof pl.version === 'string' && pl.version.match(/^(\d{4}\.\d{4})\.(\d+)$/)
  const next = m && m[1] === prefix ? `${prefix}.${Number(m[2]) + 1}` : `${prefix}.0`
  const rest = Object.fromEntries(Object.entries(pl).filter(([k]) => k !== 'name' && k !== 'version'))
  market.plugins[i] = { name: pl.name, version: next, ...rest }
  echo(`${pl.name}: ${pl.version ?? '(無)'} → ${next}`)
}
await fs.writeFile(file, JSON.stringify(market, null, 2) + '\n')
