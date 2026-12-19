### Opening a PR

Invoked at the end of every other playbook.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run the [**unslop**](skill://unslop) skill plus `omp cleanse --all` over the diff before commit.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

On GitHub, when visuals explain the change faster than the diff, publish them as a pull request artifact and link it from `## Verification`: `gh pr-artifact publish <pr-url> --name <name> --body-file report.md --attach <file>` (extension `github/gh-pr-artifact`; reuse `--name` to update). Prefer before/after screenshots. Record video only for motion a still cannot show (Playwright `recordVideo`, `vhs`), else stay with screenshots rather than installing a recorder. If publishing fails, attach the files in a PR comment and say so.

Stack follow-ups by base branch. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.
