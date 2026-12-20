---
type: prg
status: active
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

## Findings

## Lessons Learnt
