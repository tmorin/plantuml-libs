---
title: Azure icons V25
status: active
owner: tcmorin@gmail.com
date: 2026-12-20
related:
  - docs/wav/wav-005-azure-simpleicons-upgrade/wav-005-azure-simpleicons-upgrade.md
  - docs/wav/wav-005-azure-simpleicons-upgrade/wbc-005-azure-simpleicons-upgrade.md
  - doc/howto.upgrade-azure-package.md
run: 0020
wave: 005
type: tdd
---

# Title

Azure icons V25 for `@tmorin/plantuml-libs` (wave 005, run W-1)

# Summary

Move the `azure` package from icon set V24 to V25 by changing `ICONS_VERSION`
in `source/library/packages/azure/index.ts`, following
`doc/howto.upgrade-azure-package.md` (skill `azure-package-upgrading`) with
branch `wave-005` in place of the how-to's feature branch. The distribution
is regenerated later by CI (W-3), not here. No PRD exists: **traceability is
incomplete**; requirements come from the wave plan (run W-1, phase P1, its
gate) and the business case.

# Scope

In scope: `ICONS_VERSION` in `source/library/packages/azure/index.ts`;
`source/library/packages/azure/groups.csv` and `source/templates/azure/**` only
if the V25 layout requires it; `doc/howto.upgrade-azure-package.md` where out
of date; the run's own documents. Out of scope: Simple Icons (W-2), npm
dependencies, `distribution/`, any push, dispatch, tag or pull request, any
Podman render.

# PRD Traceability

No PRD. Sourced directly from the wave plan: W-1 scope "ICONS_VERSION ... ;
groups.csv and source/templates/azure/ if the folder structure changed;
doc/howto.upgrade-azure-package.md if out of date", exit evidence "lint, tests
and generate:workdir -p azure pass; the run records the icon counts before and
after and any renamed or removed URN", and the six criteria of the P1 gate
(this run makes 1, 2, 3 and 5 hold; 4 and 6 belong to W-2, which has no edge to
this run). All are addressed; none is unresolved.

# Technical Goals

- `TG-1` ICONS_VERSION is `"25"` and `ICONS_URL` (derived from it) resolves to
  `Azure_Public_Service_Icons_V25.zip`. Gate criterion 5.
- `TG-2` `npm run generate:workdir -- -p azure` succeeds against V25. Gate criterion 3.
- `TG-3` `npm run lint` and `npm test` exit 0. Gate criteria 1 and 2.
- `TG-4` Icon counts before and after, and every renamed or removed item URN,
  are recorded in the run's prg.
- `TG-5` The how-to is accurate for the next upgrade.

# Non-Goals

- No change to `package.json`, `package-lock.json`, or any other package.
- No version later than V25.
- No backward-compatibility alias for a renamed URN (`DEC-2`).
- No rendering, no `distribution/` edit.

# Assumptions

- `ASM-1` V25 is the latest set. Validated: `node scripts/resolve-azure-icons.mjs`
  resolved V25 on 2026-12-20 during this design. The implementer reruns it
  before the edit; a later version is not adopted (wave non-goal).
- `ASM-2` The archive layout is unchanged: all 721 SVG files of V25 sit under
  `Azure_Public_Service_Icons/Icons/<category>/`, with the same 29 category
  folders as V24 and none added or removed. Validated by downloading the V25
  zip and diffing the category listing against the extracted V24
  (`.tmp/base-azure`); so `discover()` (`*/Icons/**/*.svg`) and `getItemUrn()`
  need no change.
- `ASM-3` The baseline of V24 is 714 SVG files discovered, 710 unique item
  URNs after `unifyItems`, 7 groups (measured with
  `npm run generate:workdir -- -p azure -w .tmp/base-azure`).
- `ASM-4` `groups.csv` needs no change: its only item reference is
  `azure/Item/Networking/ServiceVirtualNetworks`. To be re-checked against the
  V25 `library.yaml` (the URN must still exist).

# Constraints

- `CON-1` Wave non-goals: no `package.json` change, no local Podman render, no
  commit outside `wave-005`.
- `CON-2` Commit subject `feat(azure): update icons to V25`, as the `Commit
  subject:` line of the run document, so `standard-version` lists it.
- `CON-3` `.workdir`, `distribution`, `public` are generated: not edited.
- `CON-4` Scratch output under `.tmp/` (git-ignored), with `-w` so the shared
  `.workdir/library.yaml` is not rewritten.
- `CON-5` Gate criteria are copied as written (see Observability).

# Current State

`source/library/packages/azure/index.ts` holds `const ICONS_VERSION = "24"`
and derives `ICONS_URL` from it. `create()` downloads and extracts the zip
through `fetchArchive`, discovers `*/Icons/**/*.svg`, builds URNs from the path
below `Icons/` (`getItemUrn`: category folder, then file name stripped of its
numeric prefix, `icon-`, parentheses and extension), and adds 7 groups from
`groups.csv`. V25 measured against V24:

- 721 SVG files versus 714 (+7 raw); same 29 category folders.
- Per-category change: `new icons` 11 to 19 (+8), `other` 137 to 136 (-1).
- 8 files added to `new icons`; 1 file removed from `other`. The removed file
  `other/032869111-icon-service-Microsoft-Discovery.svg` reappears as
  `new icons/032869111-icon-service-Microsoft-Discovery.svg`: Microsoft
  Discovery moves from category Other to New icons. The 7 other additions
  are new icons (Confidential Clean Rooms, ACA Sandboxes, HorizonDB, Encrypted
  Transport, AI Manager, App Service Builder, Device Registry).
- Predicted item URN effect: one URN renamed, `azure/Item/Other/ServiceMicrosoftDiscovery`
  to `azure/Item/NewIcons/ServiceMicrosoftDiscovery`, and 7 URNs added; to be
  confirmed by diffing the two `library.yaml` files (the 4 duplicate-URN files of
  V24 make the raw count differ from the unique count).
- `doc/howto.upgrade-azure-package.md` says "Node.js 22+" (engines is `>=24 <25`)
  and cites lines 16 and 17 for the two constants (correct today, in
  `source/library/packages/azure/index.ts`, but they break at the next edit above them).

# Proposed Design

- `DEC-1` Bump only the constant.
  - Decision: change `ICONS_VERSION` from `"24"` to `"25"`; touch no other source file.
  - Rationale: `ASM-2` shows an unchanged layout; the how-to calls for template
    and CSV edits only when the structure changed.
  - Alternatives considered: pre-emptively editing `groups.csv` or templates; rejected, nothing to fix.
  - Tradeoffs: none.
  - Linked PRD IDs: none (wave W-1 scope).
- `DEC-2` Accept the Microsoft Discovery URN move, no alias.
  - Decision: keep the path-derived URN; record the rename in the run's prg
    (Findings) and in the commit body, naming old and new URN.
  - Rationale: URNs come from upstream folders by design; an alias would need a
    new mechanism in a package that has none. The wave asks to report renamed
    and removed URNs and sends a removal to the maintainer before the
    regeneration; this URN is replaced by a new one for the same icon (a move
    between categories, not a removal), and the prg entry makes it visible to the
    maintainer before W-3.
  - Alternatives considered: stop and ask the maintainer (the wave's rule for
    removals); rejected for a rename that keeps the icon available under the
    new URN, resolved by this design as a bounded judgment.
  - Tradeoffs: a diagram using `azure/Item/Other/ServiceMicrosoftDiscovery` breaks.
  - Linked PRD IDs: none.
- `DEC-3` Refresh the how-to minimally.
  - Decision: replace "line 16/17" (accurate now, fragile) by the constant names, "Node.js 22+" by "Node.js 24",
    and add one troubleshooting line about an icon that moves between category folders
    (its URN changes).
  - Rationale: the skill says a run that finds the how-to out of date improves it.
  - Alternatives considered: leave it; rejected (TG-5).
  - Tradeoffs: none.

```plantuml
@startuml
start
:run baseline workdir (V24) to .tmp/base-azure;
:edit ICONS_VERSION to "25";
:generate:workdir -p azure -w .tmp/gate-azure;
:diff item URNs V24 vs V25, record counts;
:howto refresh;
:lint and test;
stop
@enduml
```

The reviewer validates that the baseline is taken before the edit and that the
URN diff compares two `library.yaml` files produced by the same command.

# Repository Impact

- `IMP-1` Package source
  - Path(s): `source/library/packages/azure/index.ts`
  - Change type: modify (one literal)
  - Why impacted: pins the upstream icon set (`TG-1`).
  - Risks / notes: `ICONS_URL` is derived, no second literal.
- `IMP-2` How-to
  - Path(s): `doc/howto.upgrade-azure-package.md`
  - Change type: modify
  - Why impacted: `DEC-3`.
  - Risks / notes: keep its shape; no process rewrite.
- `IMP-3` Run record
  - Path(s): `docs/wav/wav-005-azure-simpleicons-upgrade/run/run-0020-azure-icons-v25/prg-0020-azure-icons-v25.md`
  - Change type: modify
  - Why impacted: counts and URN changes (`TG-4`).
  - Risks / notes: the wave's own prg and manifest are not written by this run.
- `IMP-4` Conditional: `source/library/packages/azure/groups.csv`, `source/templates/azure/**`: not expected to change (`ASM-4`).

# Canonical Impact

Not applicable: no canonical registers declared (`docs/CLAUDE.md` does not exist).

# Data Model and Contracts

- `CTR-1` Item URN set of module `azure/Item`
  - Current contract: 710 unique URNs from V24.
  - Proposed contract: URNs from V25, derived by the unchanged `getItemUrn`;
    expected delta is +7 added and 1 renamed (`DEC-2`), to be confirmed.
  - Compatibility: removal of the old URN is a breaking change for a diagram
    that includes it.
- `CTR-2` Upstream archive: `https://arch-center.azureedge.net/icons/Azure_Public_Service_Icons_V25.zip`,
  layout `Azure_Public_Service_Icons/Icons/<category>/<file>.svg` (`ASM-2`).

# Interfaces and Behavior

`npm run generate:workdir -- -p azure -w <dir>` downloads and extracts the zip
and writes `<dir>/library.yaml`; it logs "discovered N pictures". A failed
download or an empty glob fails the run.

# Flows and Processing Logic

- `FLOW-1` Baseline workdir (V24, skipped if `.tmp/base-azure/library.yaml`
  exists) -> resolve script reconfirms V25 -> edit constant -> workdir to
  `.tmp/gate-azure` -> compare `urn:` lines of the two files and counts ->
  record in prg -> how-to refresh -> lint and test. If the glob finds 0 files
  or a URN used by `groups.csv` disappeared, stop and escalate (`RISK-2`).

# Reliability, Performance, and Scalability

Workdir generation takes seconds. `npm test` makes real network requests and
takes about two minutes (wave risk).

# Security and Privacy

The archive is downloaded from the Microsoft CDN and extracted by the
repository's `fetchArchive`, which does not create symbolic links (commit
`cc1fe76b8a`). Nothing else.

# Observability and Verification

Gate criteria of phase P1, in order; this run makes 1, 2, 3 and 5 hold, W-2 makes 4 and 6:

1. the command `npm run lint` exits 0
2. the command `npm test` exits 0
3. the command `rm -rf .tmp/gate-azure && npm run generate:workdir -- -p azure -w .tmp/gate-azure` exits 0
4. the command `rm -rf .tmp/gate-simpleicons && npm run generate:workdir -- -p simpleicons -w .tmp/gate-simpleicons` exits 0 (W-2)
5. the command `grep -c 'ICONS_VERSION = "25"' source/library/packages/azure/index.ts` prints 1
6. the command `grep -c 'ICONS_VERSION = "16.41.0"' source/library/packages/simpleicons/index.ts` prints 1 (W-2)

No decision of this design makes a criterion fail: the edit leaves exactly one
`ICONS_VERSION = "25"` line (the URL line reads `ICONS_VERSION}`), and the layout is
unchanged. No GATE-CONFLICT. Suite: `npm test`.

# Deployment and Rollout

Code-only change on branch `wave-005`; committed by the run with the subject of
`CON-2`; nothing is pushed here. Rollback: revert the commit. The distribution is
regenerated by W-3.

# Risks and Tradeoffs

- `RISK-1` The V25 archive on the CDN changes after this measurement. Mitigation:
  `ASM-1` rerun; the URL is versioned.
- `RISK-2` A URN referenced by `groups.csv` or the example template disappears.
  Mitigation: check them against the new `library.yaml` (task-002).
- `RISK-3` `npm test` fails on network. Mitigation: rerun once; a persistent failure is escalated.
- `RISK-4` The renamed URN (`DEC-2`) breaks a user diagram; accepted, reported.

# Open Questions

- `Q-1` Is renaming `azure/Item/Other/ServiceMicrosoftDiscovery` to `azure/Item/NewIcons/ServiceMicrosoftDiscovery`
  acceptable without an alias? Resolved (hard_judgment, by this design agent): accepted,
  see `DEC-2`; resolved from the measured diff of V24 and V25, no external fact needed.

# Deferred Work

- `DEF-1` An alias mechanism for renamed URNs across packages; not needed now.

# File Placement and Frontmatter

Saved as `docs/wav/wav-005-azure-simpleicons-upgrade/run/run-0020-azure-icons-v25/tdd-0020-azure-icons-v25.md`,
frontmatter `type: tdd`, `run: 0020`, `wave: 005`.
