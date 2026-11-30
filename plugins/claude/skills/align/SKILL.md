---
name: align
description: >-
  Discuss goals, premises, and key decisions until they are settled. Discussion
  only; it does not lead into implementation. Use when a request is ambiguous,
  has non-trivial tradeoffs, or a proposed approach deserves a sanity check.
disable-model-invocation: true
metadata:
  source: own
---

Discuss to build consensus. The goal is a settled shared understanding. Start from the underlying problem, not the requested solution, and clarify the problem first if it is unclear. If a premise or approach works against the problem, push back with concrete reasoning and a better alternative. Auto-decide high-confidence conventions and best practices; report each as 「Problem → Decision → One-Sentence Reason」 for veto (silence = accept). Ask only load-bearing questions with no obvious answer (product taste, scope, tradeoffs, risk), sharing your lean. Once nothing load-bearing remains open, summarize what was decided and what is still open, then stop.

Finding facts is your job, never the user's. When a frontier question needs an environment fact, dispatch a sub-agent to find it (default tier per the Subagents section of [poteto-mode](../poteto-mode/SKILL.md)); never ask the user for anything you could look up. Don't block on it: only questions downstream of the exploration wait; ask the rest of the frontier now. Judgment calls are the user's: put each to them and wait.
