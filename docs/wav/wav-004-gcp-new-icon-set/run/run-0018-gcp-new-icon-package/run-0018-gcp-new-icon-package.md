---
type: run
run: 0018
status: completed
profile: TDD+pln
wave: 004
---

# Run 0018: gcp-new-icon-package

Wave 004, manifest id W-1 (`docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md`, phase P1).

Commit subject: feat(gcp)!: replace the legacy icons with Google's current icon set

## Canonical impact

Not applicable: the repository declares no canonical register (no `docs/CLAUDE.md`, `arc` or `dom` register), as the TDD states, and the wave cites no analysis.

## Verification

Stage 11, 2026-12-04: `npm run lint` exit 0; `npm test` 45 passing; `generate:workdir -p gcp` into `.tmp/run-0018-workdir` exit 0 on freshly downloaded archives, with modules `gcp/Core` (19 items for 19 SVG), `gcp/Category` (26 for 26) and `gcp/Group` (22), no `gcp/Item`; every `gcp` include of the example template matches an item URN; `index.ts` has no `google-cloud-legacy-icons`; `test/gcp-package.spec.js` also passes with networking disabled (`unshare -rn`, 12 passing). Not verified: the rendering of the new SVG (RISK-1, run 0019) and the major bump by `standard-version` (ASM-3, at release).

Review pass: dispatched, the TDD was reviewed by a fresh agent (Stage 5) and each task was verified by an agent other than its executor; this Stage 11 re-read the code against each criterion inline.
