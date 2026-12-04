---
type: prg
status: completed
date: 2026-12-04
related:
  - docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md
wave: 004
---

# Progress Log: gcp-new-icon-set

## Log

- 2026-12-04: Wave drafted from issue #98, `status: proposed`, awaiting human
  review. Maintainer's choices in chat: replace the legacy set; keep product
  names through a CSV. No push or dispatch authorisation recorded yet.
  Baseline on `5df52ffcd1`: `npm run lint` clean, `npm test` 33 passing,
  `generate:workdir -p gcp` exits 0 with 216 `gcp/Item` URNs.
- 2026-12-04: Maintainer reversed the CSV choice during review: mirror the
  archives (45 icons), no support for legacy names. Plan reduced to two runs.
- 2026-12-04: **Standing authorisation recorded.** Asked in chat whether the
  wave may create and push branch `wave-004` and dispatch
  `package-builder.yaml` with `pkgName=gcp` on it, at most twice, with nothing
  on `master`, no tag and no release. The maintainer answered "Oui, dans ce
  périmètre". Wave moved to `planned`; branch `wave-004` created from `master`.
- 2026-12-04: step 1 (phase P1) = W-1; cost profile low-cost; overrides of declared tiers: gate P1: a member run is sensitive, the gate agent takes the elevated pair sonnet/high | run W-1 declared hard_judgment with a delegation_reason: verification agent raised to sonnet/high; executor kept at sonnet/high | settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-1 hard_judgment (sonnet, effort high); runs execute one after another in this worktree; one leaf agent per run (run-management:run-executor); written before dispatch by the generated workflow.
- 2026-12-04: step 1 result for W-1: [{"id":"W-1","reported":"implement: done","verified":{"run":"0018","status":"completed","check_run_exit":0,"manifest_run_ok":true,"note":"pln-0018-gcp-new-icon-package.md: execution_manifest.status is 'done' (frontmatter status is also done). I ran check_run.py --as-completed myself; it printed OK with exit 0. It only checks that required items are present, so I did not re-run lint, tests or generation, and the run's Verification claims are not independently confirmed. No files edited."}}]; run commits: [{"id":"W-1","exit":0,"action":"squashed","policy":"run-unless-pushed","commit":"a2af08f34e8891e6633b4e14382d6d60f6da9936","wip_ref":"refs/run-wip/0018","repos":[{"name":"plantuml-libs","path":".","state":"squashed","commit":"a2af08f34e","wip_ref":"refs/run-wip/0018"}]}]
- 2026-12-04: gate P1 verified by a fresh agent: {"criteria":[{"index":1,"text":"npm run lint and npm test exit 0","held":true,"kind":"replayed","evidence":"Ran both in this gate on Node v24.12.0 at the repository root. `npm run lint` (eslint .) exited 0. `npm test` (mocha) exited 0 with 45 passing and no failure reported. prg-0018 records a 2026-12-04 'Full suite: command npm test; tree 6de5277a41b9856e2664395dc338f677ccc0892c; outcome pass', and that tree equals the current one computed here. I reran anyway because the suite makes network requests (AWS and Azure specs). git status showed the same three wave-folder entries afterwards."},{"index":2,"text":"npm run generate:workdir -- -p gcp -w <empty scratch dir> exits 0, with modules gcp/Core, gcp/Category and gcp/Group and no gcp/Item","held":true,"kind":"replayed","evidence":"Ran it with -w set to a newly made empty directory (scratchpad/gate-wd.5XWcyR, 0 entries before the run). Exit 0, both archives downloaded fresh from services.google.com. The generated library.yaml has module urns gcp/Core, gcp/Category and gcp/Group. Item urn counts are Core 19, Category 26, Group 22 and gcp/Item 0. The downloaded core.zip and category.zip list 19 and 26 .svg entries, matching the item counts."},{"index":3,"text":"source/library/packages/gcp/index.ts no longer references google-cloud-legacy-icons","held":true,"kind":"read","evidence":"Read the whole of source/library/packages/gcp/index.ts: it declares only the core-products-icons.zip and category-icons.zip URLs. `grep -c google-cloud-legacy-icons` on the file printed 0, and `grep -n legacy` on it printed nothing."}],"canonical_discharge":{"held":true,"evidence":"Phase P1 has one run, W-1 (run 0018). Its TDD's Canonical Impact section reads 'Not applicable — no canonical registers declared (the repository has no docs/CLAUDE.md, arc or dom register)', and the run document's 'Canonical impact' section says the same and adds that the wave cites no analysis. This is a 'none' with a stated reason, not silence or a bare 'none'. I checked the reason: docs/ holds only wav/, docs/CLAUDE.md, docs/arc and docs/dom do not exist, and a find (excluding node_modules and distribution) showed no arc or dom register. The wave manifest has sources: []."}}
- 2026-12-04: step 2 (phase P2) = W-2; cost profile low-cost; overrides of declared tiers: gate P1: a member run is sensitive, the gate agent takes the elevated pair sonnet/high | run W-1 declared hard_judgment with a delegation_reason: verification agent raised to sonnet/high; executor kept at sonnet/high | settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-2 standard (sonnet, effort high); runs execute one after another in this worktree; one leaf agent per run (run-management:run-executor); written before dispatch by the generated workflow.
- 2026-12-04: step 2 result for W-2: [{"id":"W-2","reported":"implement: done","verified":{"run":"0019","status":"completed","check_run_exit":0,"note":"pln-0019 execution_manifest status: done"}}]; run commits: [{"id":"W-2","exit":0,"action":"committed","policy":"run-unless-pushed","commit":"417bf8d002","wip_ref":"null","detail":"on-remote: commits of the run are already on a remote-tracking branch; do not rewrite them, keep the commits as they are (ace1a8468a64), 7 file(s) committed by path","repos":[{"name":"plantuml-libs","path":".","state":"committed","commit":"417bf8d002","detail":"on-remote: commits of the run are already on a remote-tracking branch; do not rewrite them, keep the commits as they are (ace1a8468a64), 7 file(s) committed by path"}]}]
- 2026-12-04: gate P2 verified by a fresh agent: {"criteria":[],"canonical_discharge":{"held":true,"evidence":"Read, not replayed. Phase P2 has one run, W-2 (run 0019). Its TDD's Canonical Impact section says 'Not applicable — no canonical registers declared (the repository has no docs/CLAUDE.md, arc or dom register)'. The run document's 'Canonical impact' section says the same and adds that the wave cites no analysis. This is a 'none' with a stated reason. I checked the reason: docs/ holds only wav/, and docs/CLAUDE.md does not exist. A find under docs/ for names containing arc, dom or adr matched only wave-003 'archive-integrity' files, which are not registers. The wave manifest has sources: []. The P2 gate lists no criteria (criteria: []), so the criteria array is empty and W-2's exit evidence was not verified here."}}
- 2026-12-04: wave 004 closed by complete_wave.py close: 2 runs completed and verified, 2 gates held; status set to completed in wav-004-gcp-new-icon-set.md, wbc-004-gcp-new-icon-set.md, prg-004-gcp-new-icon-set.md

## Findings

- New archives inspected on 2026-12-04: 19 core SVG, 26 category SVG; see the
  business case.

Metrics (tally.py --md; agent-seconds overlap, effort is not recorded, replayed agents are not this launch's cost):

**Live agents by role**

| role | model | agents | agent-s | calls | out | in | cache read | cache write |
|---|---|---|---|---|---|---|---|---|
| stage | claude-sonnet-5-5 | 12 | 1356 | 159 | 189552 | 322 | 14797209 | 1177525 |
| task | claude-sonnet-5-5 | 3 | 575 | 35 | 32691 | 70 | 2540689 | 339633 |
| verify | claude-sonnet-5-5 | 11 | 281 | 49 | 33418 | 98 | 1091542 | 456277 |
| bookkeeping | claude-haiku-5-5 | 19 | 155 | 55 | 23738 | 110 | 369876 | 185958 |
| other | claude-haiku-5-5 | 3 | 18 | 6 | 2452 | 12 | 18773 | 20484 |

**Live agents by run**

| run | model | agents | agent-s | calls | out | in | cache read | cache write |
|---|---|---|---|---|---|---|---|---|
| run-0018 | claude-sonnet-5-5 | 12 | 1087 | 133 | 152598 | 270 | 11123158 | 1002478 |
| run-0019 | claude-sonnet-5-5 | 10 | 1064 | 96 | 96803 | 192 | 7068497 | 819143 |
| wave | claude-haiku-5-5 | 15 | 124 | 40 | 18331 | 80 | 240356 | 137992 |
| wave | claude-sonnet-5-5 | 4 | 61 | 14 | 6260 | 28 | 237785 | 151814 |
| run-0018 | claude-haiku-5-5 | 4 | 28 | 13 | 4283 | 26 | 91047 | 34851 |
| run-0019 | claude-haiku-5-5 | 3 | 21 | 8 | 3576 | 16 | 57246 | 33599 |

**Turns and first-turn size, live agents by role**

| role | agents | turns median | turns p90 | first turn median | first turn p90 |
|---|---|---|---|---|---|
| bookkeeping | 19 | 3 | 4 | 8670 | 9084 |
| other | 3 | 2 | 2 | 7325 | 7339 |
| stage | 12 | 15 | 18 | 51305 | 51770 |
| task | 3 | 7 | 22 | 52779 | 53086 |
| verify | 11 | 4 | 7 | 9765 | 35680 |

**First turn by tool set (live agents)**

| tools | of which mcp | agent type | agents | first turn median |
|---|---|---|---|---|
| 43 | 29 | workflow-subagent | 12 | 51305 |
| 2 | 0 | run-management:leaf-script | 11 | 7338 |
| 5 | 0 | run-management:leaf-entry | 10 | 8872 |
| 4 | 0 | run-management:leaf-check | 7 | 9724 |
| 40 | 29 | Explore | 4 | 35680 |
| 43 | 29 | general-purpose | 3 | 52779 |
| 2 | 0 | web-fetch | 1 | 4115 |

Three longest live agents: task (run-0019) 447s; stage-5 (run-0018) 204s; stage-8 (run-0018) 169s

## Lessons Learnt
