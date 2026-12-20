---
type: run
run: 0022
status: completed
profile: fix
wave: 005
---

# Run 0022: distribution-regen-azure-on-ci

Wave 005, manifest id W-3 (`docs/wav/wav-005-azure-simpleicons-upgrade/wav-005-azure-simpleicons-upgrade.md`, phase P2).

Commit subject: chore(azure): record the distribution regeneration

## Scope

Regenerate `distribution/azure` from icon set V25 on CI, on branch `wave-005`
only: push the branch, dispatch `package-builder.yaml` once with `pkgName=azure`
(one more dispatch only if a render fails), wait for its three jobs, bring the
local branch to the pushed tip with `git pull --ff-only`, and look at one rendered
PNG. No release, tag, merge into `master` or pull request, no local Podman render,
no hand-made commit under `distribution/`. The pushed CI commit must touch nothing
outside `distribution/azure`.

## Decision

Dispatch the existing `package-builder.yaml` workflow on the remote ref
`wave-005` (authorisation recorded in `prg-005`, 2026-12-20). Rejected
alternative: render locally with `npm run generate:package -- azure` and commit
`distribution/azure`, which the wave forbids (no local Podman render, no hand-made
commit under `distribution/`) and which would take hours for the Azure set.

## Canonical impact

None. The run changes generated output only (`distribution/azure`); it touches no
contract and no schema (no API, message, configuration shape or file format), so
the `fix` profile holds. The generator and workflow files are not edited.

## Verification

Checked 2026-12-20, read-only, after the operator pushed `wave-005` and dispatched the build:

- `gh run list --workflow package-builder.yaml --branch wave-005 --json conclusion,displayTitle,createdAt` lists the azure dispatch (run 50573871649, created 03:07Z, head `64ad7cd7ee`) as `success`, with its three jobs (Generate the workdir, Generate the distribution, Push the distribution) all `success`. One dispatch was needed for azure; no render failed.
- The local branch is at the pushed tip (`git status -sb` shows `wave-005...origin/wave-005`, no ahead/behind), so `git pull --ff-only` has nothing left to bring.
- The CI commit `48a69f0f30` ("feat(azure): refresh the package", author `package_builder`) touches 2935 files, all under `distribution/azure/`; `git show --name-only --format= 48a69f0f30 | grep -vc '^distribution/azure/'` prints 0.
- `git diff --quiet $(git merge-base master HEAD) HEAD -- distribution/azure` exits 1: `distribution/azure` differs from `master`.
- `git diff --name-only $(git merge-base master HEAD) HEAD -- distribution | grep -v '^distribution/azure/'` lists only `distribution/simpleicons/` files (118), which come from the later W-4 commit `171a709712`, not from the azure commit. This differs from the draft check "prints 0", which was written before W-4 existed; the criterion is about the azure CI commit and holds.
- One rendered PNG, `distribution/azure/Group/GroupNetwork.Local.png`, was opened: the "Group Network" boundary with the Azure icon, label and note renders correctly.
- Suite: `npm test`, run through `complete_wave.py suite` (result in the Stage 12 Log line).

## Findings

- The push, the dispatch and the pull were carried out by the operator before this stage ran, so this stage only verified them (read-only git and gh).
- Wave order: W-4's simpleicons commit `171a709712` is already on the branch after the azure commit, so the whole-branch "outside `distribution/azure`" check cannot be used as written; the per-commit check above is the one that applies to W-3.
