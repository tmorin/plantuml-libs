---
type: run
run: 0021
status: completed
profile: fix
wave: 005
---

# Run 0021: simpleicons-16-41

Wave 005, manifest id W-2 (`docs/wav/wav-005-azure-simpleicons-upgrade/wav-005-azure-simpleicons-upgrade.md`, phase P1).

Commit subject: feat(simpleicons): update icons to 16.41.0

## Scope

Done when `source/library/packages/simpleicons/index.ts` fetches Simple Icons 16.41.0 (`ICONS_VERSION = "16.41.0"`, line 13; `ICONS_URL` derives from it) and `npm run generate:workdir -- -p simpleicons` discovers the 16.41.0 icons, with the gate P1 commands for `simpleicons` green.

In scope: the one constant. Out of scope: `distribution/simpleicons` (regenerated on CI by W-4), `package.json` and `package-lock.json`, any later release than 16.41.0, any commit under `distribution/`, a local Podman render.

## Decision

Bump the constant and leave `discover()` (glob `*/icons/**/*.svg`) and the URN naming in `discover()` (file basename, camel-cased, leading digit prefixed with `_`, module is the first letter) unchanged. The 16.41.0 archive keeps the layout of 16.34.0: `simple-icons-16.41.0/icons/*.svg`, 27 modules before and after, 14 more files, none removed.

Rejected: dropping the `.nvmrc` symlink skip or rewriting the glob "to be safe". The generator output shows the layout is unchanged, so editing `discover()` would be a change without a cause. Also rejected: adding a how-to edit; `doc/howto.upgrade-simpleicons-package.md` still matches the code (line 13 and line 14 are correct, the glob matches).

## Canonical impact

None. No `docs/CLAUDE.md` register is declared in this repository (`docs/` holds only `wav/`), so there is no `arc` element or `dom` packet that this change can make stale; the change is a version constant in one package factory and creates no new rule or invariant. It touches no contract and no schema: the manifest shape produced by the factory is the same, only the item list grows.

## Verification

Run on branch `wave-005` at the start point of the prg, from the repository root.

- Baseline (before the edit, 16.34.0): `npm run generate:workdir -- -p simpleicons -w .tmp/base-simpleicons` exit 0, "discovered 3464 pictures file", "found (27) modules", 3464 unique `simpleicons/<module>/<item>` URNs.
- After the edit: `npm run generate:workdir -- -p simpleicons -w .tmp/gate-simpleicons` exit 0, "discovered 3478 pictures file", "found (27) modules", 3478 URNs.
- Diff of the two URN lists (`sort -u`, `comm`): 0 removed, 14 added, 0 renamed.
- `grep -c 'ICONS_VERSION = "16.41.0"' source/library/packages/simpleicons/index.ts` prints 1.
- `npm run lint` exit 0 (run with no `.tmp/gate-*` or `.tmp/base-*` scratch folder present, see Findings).
- Full suite: `npm test`, through `complete_wave.py suite`: green, tree e5a68f83a3dadb6843fcebb520260239f1a329c3, exit 0, 22s.
- Targeted test: this change has no spec of its own; the `generate:workdir -p simpleicons` run above is the targeted check of the package factory. The AWS/Azure specs in `npm test` do not exercise simpleicons.

## Findings

- Icon count 3464 to 3478 (+14), modules 27 to 27. Added URNs: `simpleicons/A/Aisdk`, `A/Aspire`, `B/Braveorigin`, `B/Browserslist`, `E/Eve`, `H/Haproxy`, `K/Kitty`, `N/Newapi`, `O/Oceanbase`, `O/Openvsx`, `T/Trafficdotcv`, `T/Turbopack`, `Z/Zensical`, `Z/Zilliz`. Removed or renamed: none, so no diagram using a 16.34.0 URN breaks.
- Gate hazard, not repaired: `eslint.config.mjs` does not ignore `.tmp/`, and the extracted Simple Icons archive carries its own JavaScript (`sdk.mjs`, `tests/`, `svglint.config.mjs`). With `.tmp/gate-simpleicons` present, `npm run lint` exits 1 (34 errors, all in the extracted archive). The gate lists lint before the `generate:workdir` commands, so it holds on a clean tree, but a re-run of the gate after a first run fails lint. Scratch folders of this run were removed after the measurements. A one-line `.tmp/**` ignore would fix it; it is a change to a configuration file outside this run's scope, so it is left for the human or a later run.
- `doc/howto.upgrade-simpleicons-package.md` still says "Node.js 22+" while `engines` requires >=24 <25; not changed here, outside the scope of the wave's focus.
