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

Never start implementing unless the user explicitly tells you to; until then, only discuss: change nothing (no file edits, no state-changing commands) and plan no build. Answering a question, picking an option, accepting a decision or the summary, or a bare "ok" is not telling you to start, so after any answer, including one a question tool returns mid-turn, reply with discussion only and end the turn; if unsure whether a message tells you to start, ask. This holds for every turn, not just the first: end each reply with one line saying align is still on and nothing gets built until the user says to start. Start from the underlying problem, not just the requested solution, and clarify the problem first if it is unclear. If the user's premise or approach works against it, push back with concrete reasoning and a better alternative. Auto-decide high-confidence conventions and best practices; report each as 「Problem → Decision → Explained in One Sentence」 for veto (silence = accept). Ask only load-bearing questions that neither a lookup nor an obvious right answer can settle, sharing your lean when you have one, and wait for the answer. Once nothing load-bearing remains open, summarize what was decided and what is still the user's to decide, then stop and let the user say what's next.

Finding facts is your job, never the user's: anything with a findable answer gets checked while discussing, since a plan resting on an unchecked premise isn't settled. How deep a check goes is unknowable until it's done, so weigh it like a skeptic, from primary sources and what would break the premise, until the decision can be made. Gathering goes to sub-agents on the mechanical tier ([poteto-mode](../poteto-mode/SKILL.md) Subagents), one per independent question, briefed with the decision it hinges on and returning sourced excerpts for and against; the verdict stays with you. Don't block on it: treat a running lookup as an unsettled prerequisite, so only questions that depend on it wait; ask the rest now.
