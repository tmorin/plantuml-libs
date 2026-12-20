---
type: prg
status: completed
date: 2026-12-20
related:
  - docs/wav/wav-005-azure-simpleicons-upgrade/wav-005-azure-simpleicons-upgrade.md
wave: 005
---

# Progress Log: azure-simpleicons-upgrade

## Log

- 2026-12-20: Wave drafted from the maintainer's request after an upgrade check,
  `status: proposed`, awaiting human review. Baselines on `master` (`a897d6570b`):
  `grep -c 'ICONS_VERSION = "25"' source/library/packages/azure/index.ts` prints 0,
  `grep -c 'ICONS_VERSION = "16.41.0"' source/library/packages/simpleicons/index.ts`
  prints 0, and branch `wave-005` does not exist. No push or dispatch
  authorisation recorded yet.
- 2026-12-20: **Standing authorisation recorded.** Asked in chat whether the
  wave may create and push branch `wave-005` and dispatch `package-builder.yaml`
  on it once with `pkgName=azure` and once with `pkgName=simpleicons`, with at
  most one more dispatch per package if a render fails, with nothing on `master`,
  no tag and no release, and whether to launch the wave workflow. The maintainer
  answered "Oui, dans ce périmètre, lance la vague". Wave moved to `planned`;
  branch `wave-005` created from `master` (`f2adcb7927`).
- 2026-12-20: step 1 (phase P1) = W-1 begun; start . 6a90741a; cost profile low-cost; overrides of declared tiers: settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-1 standard (sonnet, effort high); runs execute one after another in this worktree; each run through its own design workflow then implement workflow (one leaf agent per stage and per task)
- 2026-12-20: diff review of W-1: clean (3 files, 46 lines); 2 notes
- 2026-12-20: step 1 result for W-1: {"verified": true, "checks": ["suite green on this tree: npm test", "tasks: 4 of 4 done", "check_run: no miss", "judgment met"]}
- 2026-12-20: step 2 (phase P1) = W-2 begun; start . 1de998e9; cost profile low-cost; overrides of declared tiers: settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-2 standard (sonnet, effort high); runs execute one after another in this worktree; each run through its own design workflow then implement workflow (one leaf agent per stage and per task)
- 2026-12-20: diff review of W-2: clean (0 files, 0 lines); 2 notes
- 2026-12-20: result for W-2: {"verified": true, "checks": ["suite green on this tree: npm test", "check_run: no miss", "judgment met"]}; outside-scope: [M source/library/packages/simpleicons/index.ts]
- 2026-12-20: gate P1 held (verified by the replay of its commands): 6 of 6 criteria held
- 2026-12-20: step 3 (phase P2) = W-3 begun; start . 64ad7cd7; cost profile low-cost; overrides of declared tiers: settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-3 standard (sonnet, effort high); runs execute one after another in this worktree; each run through its own design workflow then implement workflow (one leaf agent per stage and per task)
- 2026-12-20: step 3 result for W-3 NOT verified: {"verified": false, "items": ["judgment unmet: the stage-11 judgment says the criteria do not hold"]}
- 2026-12-20: step 4: W-4 skipped, not started: depends on W-3, which is blocked or skipped
- 2026-12-20: workflow stopped, state blocked: run not verified completed {"blocked":[{"id":"W-3","reason":"W-3: design workflow returned blocked: stage not done {\"stage\":12,\"summary\":\"I wrote the run 0022 document body but did not run the stage. It needs a push and a dispatched CI build, which are the operator's to carry out. I did not run the suite, and I appended no \\\"Stage 12\\\" Log line. Read-only checks show branch `wave-005` is not on origin, and `gh run list --workflow package-builder.yaml --branch wave-005` returns an empty list.\",\"blocker\":\"The operator must run these in order. (1) `git push -u origin wave-005`. (2) `gh workflow run package-builder.yaml --ref wave-005 -f pkgName=azure`. Everything after that depends on the run id from step 2: wait for the run to finish with `gh run list --workflow package-builder.yaml --branch wave-005` and `gh run watch <id>`, then run `git pull --ff-only` and look at one rendered PNG under `distribution/azure`. After that, re-run Stage 12 so the suite and the criteria are checked. The wave's standing authorisation covers this push and one azure dispatch, plus one more only if the render fails.\"}"}],"skipped":[{"id":"W-4","reason":"depends on W-3, which is blocked or skipped"}]} [plugin 7.3.0; code: run-not-verified-completed; signature: blocked: stage not done]
- 2026-12-20: diff review of W-3: clean (0 files, 0 lines); 2 notes
- 2026-12-20: result for W-3: {"verified": true, "checks": ["suite green on this tree: npm test", "check_run: no miss", "judgment met"]}
- 2026-12-20: step 2 (phase P2) = W-4 begun; start . 6c00cb9e; cost profile low-cost; overrides of declared tiers: settings from .claude/run-management.yaml: repos=plantuml-libs:per-run; autonomy override: none; tiers: W-4 standard (sonnet, effort high); runs execute one after another in this worktree; each run through its own design workflow then implement workflow (one leaf agent per stage and per task)
- 2026-12-20: diff review of W-4: clean (0 files, 0 lines); 2 notes
- 2026-12-20: result for W-4: {"verified": true, "checks": ["suite green on this tree: npm test", "check_run: no miss", "judgment met"]}
- 2026-12-20: gate P2 held (verified by a fresh agent): 4 of 4 criteria held
- 2026-12-20: wave 005 closed by complete_wave.py close: 4 runs completed and verified, 2 gates held; status set to completed in wav-005-azure-simpleicons-upgrade.md, wbc-005-azure-simpleicons-upgrade.md, prg-005-azure-simpleicons-upgrade.md
- 2026-12-20: stop review: run-not-verified-completed; false; 5 (the W-3 agent could not see the chat authorisation, so it would not push or dispatch; the launching session pushed `wave-005` and dispatched azure (run 50573871649) and simpleicons (run 50576088834), both success; the CI builds had to run anyway, so only the regeneration and relaunch were lost)
- 2026-12-20: gate P2 verified by the launching session: {"criteria":[{"index":1,"held":true,"evidence":"gh run list --workflow package-builder.yaml --branch wave-005 -L 2: both success (03:07Z azure, 03:32Z simpleicons)"},{"index":2,"held":true,"evidence":"printed 0"},{"index":3,"held":true,"evidence":"git diff --quiet exited 1"},{"index":4,"held":true,"evidence":"git diff --quiet exited 1"}],"canonical_discharge":{"held":true,"evidence":"none: no canonical item in scope"}}

## Findings

- Azure V25: URNs go from 729 to 736 (7 added under `azure/Item/NewIcons/`); `azure/Item/Other/ServiceMicrosoftDiscovery` is renamed to `azure/Item/NewIcons/ServiceMicrosoftDiscovery`, no alias. That is a breaking change for any diagram that includes the old path.
- Simple Icons 16.41.0: 3464 to 3478 icons (14 added), no removal or rename.
- `eslint.config.mjs` does not ignore `.tmp/`: a leftover `.tmp/gate-*` workdir makes `npm run lint` fail.
- `doc/howto.upgrade-simpleicons-package.md` still says Node 22+ (the engines field says >=24 <25).
- Metrics (tally.py --md): launch 1 (wf_834b51b7-833) 30 agents, mostly run-0020 (Sonnet, about 1.7M cache read); launch 2 (wf_94398112-d30) 8 agents, about 150k subagent tokens, 7.8 min.

## Lessons Learnt

- A run that needs an outward action (push, CI dispatch) cannot get it from a workflow agent, even under a standing chat authorisation: the agent does not see the chat. Do the outward action from the launching session before the run that checks its result, then launch or relaunch.
