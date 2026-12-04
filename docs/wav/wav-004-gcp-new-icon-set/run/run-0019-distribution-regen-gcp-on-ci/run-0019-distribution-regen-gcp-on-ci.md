---
type: run
run: 0019
status: completed
profile: TDD+pln
wave: 004
---

# Run 0019: distribution-regen-gcp-on-ci

Wave 004, manifest id W-2 (`docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md`, phase P2).

Commit subject: chore(gcp): record the distribution regeneration

## Canonical impact

Not applicable: the repository declares no canonical register (no `docs/CLAUDE.md`, `arc` or `dom` register), as the TDD states, and the wave cites no analysis.

## Verification

Stage 11, 2026-12-04: `npm test` 45 passing (run once; the Verification Plan names no suite, as the run changes no source). Package Builder run 47354380967 (`workflow_dispatch`, head `a2af08f34e`) concluded success and is the only dispatch on `wave-004`. `origin/wave-004` is the `package_builder` commit `ace1a8468a`, with no pull request; `origin/master` is `5df52ffcd1` and the remote tags equal the logged baseline. `generate:workdir -p gcp` into `.tmp/run-0019-check` exit 0, and the published names match its item URNs (Core 19, Category 26, Group 22). `distribution/gcp/Item` is gone and nothing under `distribution/` names `gcp/Item`. The CI commit changes no path outside `distribution/gcp/`. The DEC-3 images were opened again beside an inkscape render of the source SVG and show the same shapes and colours. Not verified: the other icons by eye (a pixel statistic found no blank or near-black PNG among the 180 under `Core` and `Category`), the remote (`.Remote.puml`) includes, which resolve only after a merge or release, and the licence and brand terms (DEF-1).

Review pass: dispatched, the TDD was reviewed by a fresh agent (Stage 5) and task-001 was verified by an agent other than its executor; this Stage 11 re-checked each criterion inline.
