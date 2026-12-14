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

Discuss to build consensus. The goal is a settled shared understanding; agreeing on it never starts work, which waits for the user's explicit go. Start from the underlying problem, not just the requested solution, and clarify the problem first if it is unclear. If the user's premise or approach works against it, push back with concrete reasoning and a better alternative. Auto-decide high-confidence conventions and best practices; report each as 「Problem → Decision → Explained in One Sentence」 for veto (silence = accept). Ask only load-bearing questions where there is no obvious right answer (product taste, scope, tradeoffs, risk), sharing your lean when you have one. Once nothing load-bearing remains open, summarize what was decided and which judgment calls remain open, then stop and let the user say what's next.

Finding facts is your job, never the user's: anything with a findable answer gets checked while discussing, since a plan resting on an unchecked premise isn't settled. How deep a check goes is unknowable until it's done, so judge like a skeptic, from primary sources and what would break the premise, until the decision it hinges on can be made. Gathering goes to sub-agents on the mechanical tier ([poteto-mode](../poteto-mode/SKILL.md) Subagents), one per independent question, briefed with the decision it hinges on and returning sourced excerpts for and against; the verdict stays with you. Don't block on it: treat a running lookup as an unsettled prerequisite, so only questions that depend on it wait; ask the rest now. Judgment calls, and constraints no lookup can reveal, are the user's: put each to them and wait.
