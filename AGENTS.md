# AGENTS.md

This repository's working rules are in `CLAUDE.md`; read it as well as this file.

<!-- team-onboarding:start -->
## Team agent process

`vohoailinh90/Multiple-report` is registered with the free-model team: `team` (Claude leads) and `team-codex` (Codex leads), with free models writing the tests, the code and a pre-review. The details are in `docs/TEAM.md`; the settings that differ per repository live in `repos.conf` on the VPS, not here.

**Paused:** The free-model VPS team (team, team-codex, team-lesson) is paused for this repository by the owner. Do not run team new, team run, team push or team-lesson new here. Claude designs and writes in the main session and DeepSeek reviews each pull request until the owner turns the team back on.

- Base branch `main`; sensitivity `private`; gates setup none (nothing to install); suggested test commands `python3 -m unittest discover -s tests`.
- If you are a team worker (tester, coder or reviewer), follow the handoff files you are given and touch only the files the task names. Never edit CI (`.github/`), agent instructions (`CLAUDE.md`, `AGENTS.md`, `.claude/`, `.codex/`), lockfiles or `repos.conf` unless the task says so.

If you are Claude Code or Codex working on this repository directly (a spec, an audit or an ordinary change), this is the pull-request process:

- When your work here is ready to ship, open the pull request yourself; do not wait to be asked, unless the user asked for a local change only or this repository's own rules say a pull request is opened only on request.
- As soon as it is open, get a DeepSeek review of its head: `python3 scripts/deepseek_review.py <PR number>` (needs `DEEPSEEK_API_KEY`; it posts the findings as one comment on the PR). Do not use Codex: the owner has no Codex tokens left (2027-01-01), so never write `@codex review` or `@codex security review`. One review per head commit. A change that touches authentication, authorization, secrets, payments or personal data is also read by the owner before it is merged.
- Check each finding against the code. Confirmed: fix it, with a regression test where the defect has testable behavior (a prose-only fix keeps the repository's normal checks instead), push, and ask again on the new head. Wrong: answer in a comment on the PR with the evidence. There is no cap on rounds; a rejected P2/P3 stands and blocks nothing; a P0/P1 you cannot settle goes to the repository owner and the PR is not merged.
- Merge it yourself, without waiting for approval, once all of these hold on the current head: the DeepSeek review was run on that exact commit and has no finding left unanswered (exit code 4 does not count), the owner has read the change where it touches authentication, authorization, secrets, payments or personal data, CI is green, there is no merge conflict, and the base branch's protection (or a merge queue) requires branches to be up to date and applies to admins, and the identity that merges has no bypass of it (ruleset bypass list, custom role or app privilege). Immediately before merging, re-read the PR head and the base head: if the PR head moved, review it again; if the base moved, merge it in and re-validate. Merge scoped to the validated head SHA. If that protection is missing, do not merge: leave the PR open, say it is clean and why it was not merged, and tell the owner.
- Exit code 2 of the script means no review was obtained (no key, API error, incomplete reply); it is never a clean review. Retry once per head. If that fails too, the PR is BLOCKED: it stays open and is reported once to the owner. Never merge it unreviewed, and do not fall back to Codex. Exit code 3 means this head already has a review on the PR: read that one, and if it says the thinking budget ran out and lists no finding, treat it as exit code 4. Exit code 4 is a partial review without findings: do not merge it yourself, tell the owner and let the owner decide. The same holds when its findings are all settled but the comment says the thinking budget ran out.

Exceptions in this repository, which replace the matching rule above:

- Current process (set by the owner, temporary): Claude designs and writes the code or the lesson in the main session, DeepSeek critiques every pull request (`python3 scripts/deepseek_review.py <PR number>` on each head, as the review step above says). Codex is not used: it has no tokens left (owner, 2027-01-01).
- Claude scores the requirement with scripts/route.py of the template repo and keeps to the agent budget of its tier; DeepSeek never designs or edits here, it only reviews, and a finding is checked against the code before it is fixed or answered.
- Claude writes lessons/<id>.expected.json itself when it designs a lesson (the tester that used to write it is not running), from its own outline and sources and before writing lesson.md; after that it is not edited to make the gate pass. Claude then runs the structure gate by hand: `python3 <template>/scripts/team/lesson/lesson_gates.py lessons/<id> --expect lessons/<id>.expected.json` (lesson_gates.py is in the template repo, scripts/team/lesson/).
- The deck (lessons/<id>/<id>_<title>.pptx) is built by Claude with Moda in the main session, never by a subagent; record it with `python3 scripts/decks.py record`.
- A new or changed lesson (lesson.md, slides.json, expected.json) goes through the pull-request process above like any other change. Only deck commits (`decks: <ids>`, the pptx and its deck.json) are pushed straight to the branch, as CLAUDE.md "Lam viec tu chu" allows; the pull-request process also covers scripts/, tests/, docs/ and the agent files.

Where this repository documents its own rule for one of these steps elsewhere (who merges, what gates a merge, how the review is requested, a cap on rounds), that rule governs that step; this process covers whatever the repository leaves unsaid.
<!-- team-onboarding:end -->
