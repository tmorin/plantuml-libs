---
type: prg
status: active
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

## Findings

- New archives inspected on 2026-12-04: 19 core SVG, 26 category SVG; see the
  business case.

## Lessons Learnt
