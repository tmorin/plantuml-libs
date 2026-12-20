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

## Findings

## Lessons Learnt
