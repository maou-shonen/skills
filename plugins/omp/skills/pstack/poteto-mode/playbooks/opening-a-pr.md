### Opening a PR

Invoked at the end of every other playbook.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run the [**unslop**](skill://unslop) skill plus `omp cleanse --all` over the diff before commit.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

On GitHub, when a screenshot or short video shows the change faster than the diff (UI, rendered output, CLI behavior), publish it as a pull request artifact after the PR opens, and link it from `## Verification`: `gh pr-artifact publish <pr-url> --name <name> --body-file report.md --attach <file>` (extension `github/gh-pr-artifact`, public preview). The same `--name` updates it on a later head. Prefer before/after screenshots. Record video only for motion or interaction a still cannot show: Playwright `recordVideo` for a web UI, `vhs` for a CLI. If you cannot record, fall back to screenshots rather than installing a recording stack. If publishing fails, say so in `## Verification` and attach the files in a PR comment instead.

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.
