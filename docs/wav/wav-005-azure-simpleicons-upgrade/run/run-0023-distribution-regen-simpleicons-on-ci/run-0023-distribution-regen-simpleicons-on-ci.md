---
type: run
run: 0023
status: completed
profile: fix
wave: 005
---

# Run 0023: distribution-regen-simpleicons-on-ci

Wave 005, manifest id W-4 (`docs/wav/wav-005-azure-simpleicons-upgrade/wav-005-azure-simpleicons-upgrade.md`, phase P2).

Commit subject: chore(simpleicons): record the distribution regeneration

## Scope

Regenerate `distribution/simpleicons` from Simple Icons 16.41.0 on CI, on branch
`wave-005` only: dispatch `package-builder.yaml` once with `pkgName=simpleicons`
(one more dispatch only if a render fails), after W-3's pull, wait for its three
jobs, bring the local branch to the pushed tip, and look at one rendered PNG. No
release, tag, merge into `master` or pull request, no local Podman render, no
hand-made commit under `distribution/`. The pushed CI commit must touch nothing
outside `distribution/simpleicons`, and `distribution/azure` must still equal W-3's
result.

## Decision

Dispatch the existing `package-builder.yaml` workflow on the remote ref
`wave-005` (authorisation recorded in `prg-005`, 2026-12-20). Rejected
alternative: render locally with `npm run generate:package -- simpleicons` and
commit `distribution/simpleicons`, which the wave forbids (no local Podman render,
no hand-made commit under `distribution/`) and which would load the host for a long
time on a large package.

## Canonical impact

None. The run changes generated output only (`distribution/simpleicons`); it touches
no contract and no schema (no API, message, configuration shape or file format), so
the `fix` profile holds. The generator and workflow files are not edited, and the
Simple Icons archive layout did not change (W-2 bumped `ICONS_VERSION` only).

## Verification

Checked 2026-12-20, read-only (the push and the dispatch were carried out before this stage ran):

- `gh run list --workflow package-builder.yaml --branch wave-005 --json databaseId,conclusion,displayTitle,createdAt,status` lists two completed runs, both `success`: azure (50573871649, 03:07Z) and the later simpleicons dispatch (50576088834, 03:32Z). `gh run view 50576088834` shows its three jobs (Generate the workdir, Generate the distribution, Push the distribution) all `success`; its head sha `48a69f0f30` already contains W-2's version bump `64ad7cd7ee`. One dispatch was needed; no render failed.
- The CI commit `171a709712` ("feat(simpleicons): refresh the package", author `package_builder`) touches 118 files (84 added, 34 modified), all under `distribution/simpleicons/`: `git show --name-only --format= 171a709712 | grep -vc '^distribution/simpleicons/'` prints 0.
- `git diff --quiet $(git merge-base master HEAD) HEAD -- distribution/simpleicons` exits 1: `distribution/simpleicons` differs from `master`.
- `git diff --quiet 48a69f0f30 HEAD -- distribution/azure` exits 0: `distribution/azure` still equals W-3's CI result.
- `grep -c 'ICONS_VERSION = "16.41.0"' source/library/packages/simpleicons/index.ts` prints 1.
- The local branch contains the pushed tip `171a709712` (`git ls-remote --heads origin wave-005` returns it), so `git pull --ff-only` has nothing left to bring.
- One rendered PNG, `distribution/simpleicons/A/Aisdk.Local.png` (a brand new in 16.41.0, added by the CI commit), was opened: the "AI SDK" logo, label, tech label and description render correctly.
- Targeted test: none exists for generated output; the checks above are the targeted ones.
- Suite: `npm test`, run through `complete_wave.py suite ... --command "npm test"` (result in the Stage 12 Log line).

## Findings

- The dispatch and the pull were carried out by the operator before this stage ran, so this stage only verified them (read-only git and gh).
- The CI commit `171a709712` adds 84 files and changes 34 on a package whose icon count grew with 16.41.0; the new icons render and nothing outside `distribution/simpleicons` was touched, so the `bootstrap.puml`/`README.md` risk named in the wave did not occur.
- The local branch is one commit ahead of `origin/wave-005` (`6c00cb9ed0`, W-3's documentation commit); pushing it is not part of this run.
