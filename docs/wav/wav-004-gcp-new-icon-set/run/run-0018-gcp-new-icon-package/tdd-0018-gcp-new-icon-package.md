---
title: GCP new icon package
status: draft
owner: tmorin
date: 2026-12-04
type: tdd
run: 0018
wave: 004
related:
  - docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md
  - docs/wav/wav-004-gcp-new-icon-set/wbc-004-gcp-new-icon-set.md
  - docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/run-0018-gcp-new-icon-package.md
  - docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/prg-0018-gcp-new-icon-package.md
---

# GCP new icon package

# Summary

`gcp` stops building from Google's legacy console icons and mirrors the two
current archives, core products and categories. The module `gcp/Item` is
replaced by `gcp/Core` and `gcp/Category`. The change removes public URNs and
is released as a major version.

# Scope

In scope: `source/library/packages/gcp/index.ts`, the `gcp` example template, a
new offline test, `doc/howto.upgrade-gcp-package.md` and
`.claude/skills/gcp-package-upgrading/SKILL.md`.

Out of scope: regenerating `distribution/gcp` (run 0019, wave id W-2),
`gcp/Group` and `groups.csv`, `source/templates/gcp/bootstrap.tera`, the shared
generator under `source/generator/`, every other package.

# PRD Traceability

There is no PRD (profile TDD+pln), so there are no PRD IDs. The requirements
come from the wave plan and are numbered here for reference.

| ID | Requirement | Source in the wave plan | Design |
|---|---|---|---|
| REQ-1 | Two modules, `gcp/Core/<Name>` and `gcp/Category/<Name>`; `gcp/Item` disappears | Design constraints | DEC-1, CTR-1 |
| REQ-2 | `<Name>` is the archive's folder name in the repository's camel case; no renaming, no hand-written table | Design constraints | DEC-2 |
| REQ-3 | Only SVG files are read | Design constraints | DEC-3 |
| REQ-4 | 0 icons in either archive, or two files collapsing into one URN, fails `generate:workdir` | Design constraints | DEC-3 |
| REQ-5 | The example template uses the new URNs | Design constraints | IMP-2 |
| REQ-6 | The howto is rewritten, the skill adjusted, tests added | Phase P1, W-1 scope | IMP-3, IMP-4, IMP-5 |
| REQ-7 | Commit subject `feat(gcp)!: replace the legacy icons with Google's current icon set` | Design constraints | Deployment and Rollout |
| REQ-8 | Lint, tests and `generate:workdir -p gcp` pass; item counts equal the SVG counts; no reference to `google-cloud-legacy-icons` in `index.ts` | P1 gate and exit evidence | Observability and Verification |

All are addressed. REQ-8's counts are 19 and 26 on 2026-12-04. Correct sprite
rendering is not covered by this run (RISK-1).

# Technical Goals

- TG-1: the `gcp` item list is a function of the two archives only.
- TG-2: a change of upstream layout, or two files reaching one URN, stops the
  build instead of dropping icons. A renamed or removed folder does not
  (RISK-2).
- TG-3: the discovery rules are tested without network access.

# Non-Goals

- No alias, mapping table or migration guide for legacy URNs.
- No change to `gcp/Group/*` URNs and no restyling of the bootstrap.
- No local Podman render, no commit to `distribution/`.
- No change to `unifyItems` or to other factories.

# Assumptions

- ASM-1: both archive URLs keep the layout
  `<root>/<Name>/SVG/<file>.svg`. Checked against the entry lists of copies
  fetched on 2026-12-04: 19 and 26 SVG, all at that depth, with 19 and 26
  distinct camel-case folder names and none starting with a digit. Validated
  again by every `generate:workdir` run (DEC-3).
- ASM-2: `plantuml-generator` renders SVG that styles shapes with CSS classes
  (13 of 19 core files and 3 of 26 category files have a `<style>` block).
  Not validated until run 0019.
- ASM-3: `standard-version` treats `!` after the scope as a major bump.
  Validate at release time with `npm run release -- --dry-run` (human, after
  the wave).

# Constraints

- CON-1: CommonJS TypeScript, house style (no semicolons, double quotes,
  aliased imports).
- CON-2: the archive URLs carry no version; nothing can be pinned.
- CON-3: tests must not depend on the two archive URLs.
- CON-4: no licence file was seen with the new icons; checking Google's brand
  terms is the maintainer's task before release.

# Current State

- `source/library/packages/gcp/index.ts` fetches one zip
  (`google-cloud-legacy-icons.zip`) into `icons.zip` / `icons/` under the
  package tmp directory, globs `**/*.svg`, derives
  `gcp/Item/<Name>` from the path, and passes the list through `unifyItems`,
  which silently drops duplicate URNs.
- It throws when discovery returns 0 icons.
- It returns modules `gcp/Item` (216 items) and `gcp/Group` (22 items, from
  `groups.csv`) and one example, `Diagram Elements Overview`.
- `source/templates/gcp/examples/diagram_elements_overview.tera` includes
  `gcp/Item/CloudDns`, `CloudLoadBalancing` and `ComputeEngine`.
- `validatePackage` checks that example templates exist, not what they
  include.
- `download` and `extractArchive` (`source/generator/workdir/archive.ts`) skip
  work when the zip file or the destination directory already exists.

# Proposed Design

The factory fetches two archives and runs one discovery function over each,
with the module name as parameter.

```plantuml
@startuml
component "core-products-icons.zip" as CZ
component "category-icons.zip" as KZ
component "groups.csv" as CSV
component "GcpFactory" as F
component "gcp/Core" as C
component "gcp/Category" as K
component "gcp/Group" as G
CZ --> F
KZ --> F
CSV --> F
F --> C
F --> K
F --> G
@enduml
```

Check that each archive feeds exactly one module, that `gcp/Item` is absent and
that `gcp/Group` still comes only from `groups.csv`. Text fallback: core zip ->
`gcp/Core`; category zip -> `gcp/Category`; `groups.csv` -> `gcp/Group`.

- `DEC-1 — one module per archive`
  - `Decision:` replace `ICONS_URL` with two constants,
    `https://services.google.com/fh/files/misc/core-products-icons.zip` and
    `https://services.google.com/fh/files/misc/category-icons.zip`. Cache them
    as `core.zip` / `core/` and `category.zip` / `category/`. Modules are
    returned in the order `Core`, `Category`, `Group`.
  - `Rationale:` the URN shows which Google set an icon belongs to. New cache
    names prevent an existing `icons.zip` (legacy content) from being reused.
  - `Alternatives considered:` a single merged `gcp/Item` module (hides the
    two icon systems).
  - `Tradeoffs:` every legacy `include('gcp/Item/...')` breaks; accepted by the
    wave. Two modules separate URNs, not PlantUML names (RISK-3).
  - `Linked IDs:` REQ-1

- `DEC-2 — the name comes from the folder, not the file`
  - `Decision:` URN is `gcp/<Module>/<toCamelCase(folder)>`, where `folder` is
    the second path segment. Keep the existing rule that prefixes `_` to a
    name starting with a digit. Remove the `&`, `-512` and `-color`
    replacements: they are unneeded (`toCamelCase` already drops `&`).
  - `Rationale:` file names are irregular (`SecOps-512-color-rgb.svg` in
    `Security Operations`, `Cloud_Storage-512-color.svg`).
  - `Alternatives considered:` file-name based names (would publish `SecOps`);
    a CSV of names (excluded by the wave).
  - `Tradeoffs:` names follow `lodash` casing, for example `AiHypercomputer`,
    `CloudSql`, `Gke`, `AlloyDb`, `VertexAi`.
  - `Linked IDs:` REQ-2

- `DEC-3 — read every SVG, fail on anything unexpected`
  - `Decision:` glob `**/*.svg` (sorted). Each match must have exactly the
    shape `<root>/<folder>/SVG/<file>.svg`, otherwise throw. Throw when two
    files give the same URN, naming the URN and both files. Throw when an
    archive yields 0 icons. Every message names the archive URL and
    `doc/howto.upgrade-gcp-package.md`. Icon items no longer go through
    `unifyItems`; group items still do. The glob keeps its defaults: hidden
    entries and an upper-case `.SVG` extension are not matched (neither archive
    had an upper-case one on 2026-12-04).
  - `Rationale:` a moved or added SVG must never be skipped or merged
    silently, so that item count always equals SVG count.
  - `Alternatives considered:` a narrow glob `*/*/SVG/*.svg` (skips moved
    files silently); a change to `unifyItems` (affects every package).
  - `Tradeoffs:` a harmless upstream addition, such as a second colour variant
    in one folder, stops the `gcp` build, and also the full
    `generate:workdir` that the npm publication job runs on a tag.
  - `Linked IDs:` REQ-3, REQ-4

# Repository Impact

- `IMP-1 — factory`
  - `Path(s):` `source/library/packages/gcp/index.ts`
  - `Change type:` modify, schema-affecting
  - `Why impacted:` DEC-1 to DEC-3. Rewrite the header comment: the two URLs,
    "last verified" date and counts. It must not contain the string
    `google-cloud-legacy-icons` (gate criterion).
  - `Linked IDs:` REQ-1 to REQ-4, REQ-8
  - `Risks / notes:` the icon element set (`Icon`, `IconCard`, `IconGroup`)
    is unchanged.

- `IMP-2 — example`
  - `Path(s):` `source/templates/gcp/examples/diagram_elements_overview.tera`
  - `Change type:` modify
  - `Why impacted:` its three `gcp/Item` includes no longer exist. Use
    `gcp/Core/ComputeEngine` (calls to `ComputeEngineCard` unchanged) and
    `gcp/Category/Networking`. `Networking('dns', 'Cloud DNS')` and
    `Networking('lb', 'Cloud Load Balancing')` replace `CloudDns('dns')` and
    `CloudLoadBalancing('lb')`. Aliases, groups, links and the `material`
    includes stay.
  - `Linked IDs:` REQ-5
  - `Risks / notes:` do not add `gcp/Category/Storage` here: the example
    already calls `material`'s `Storage` (RISK-3).

- `IMP-3 — test`
  - `Path(s):` `test/gcp-package.spec.js` (new)
  - `Change type:` additive
  - `Why impacted:` see Observability and Verification.
  - `Linked IDs:` REQ-6, REQ-8

- `IMP-4 — howto`
  - `Path(s):` `doc/howto.upgrade-gcp-package.md`
  - `Change type:` modify (rewrite)
  - `Why impacted:` it describes the legacy URL and `distribution/gcp/Item`.
    The new text states: the two URLs; the expected layout and naming rule;
    run `npm run generate:workdir -- -p gcp -c -w <scratch dir>` (`-c` forces a
    new download); compare item counts with the SVG counts; what each failure
    message means; that PlantUML names are global, so a name present in both
    `Core` and `Category` is not detected and must be looked for after an
    upgrade (RISK-3); regenerate `distribution/` only through
    `gh workflow run package-builder.yaml --ref <branch> -f pkgName=gcp`. Drop
    the outdated Node 22 prerequisite and the `repository_dispatch` method
    (the workflow only accepts `workflow_dispatch`). Keep the branch, commit,
    dispatch, pull, output check and pull request sequence, updated to the new
    paths.
  - `Linked IDs:` REQ-6

- `IMP-5 — skill`
  - `Path(s):` `.claude/skills/gcp-package-upgrading/SKILL.md`
  - `Change type:` modify
  - `Why impacted:` state that the package mirrors the two archives and that
    URNs are never hand-mapped; keep delegating the steps to the howto.
  - `Linked IDs:` REQ-6
  - `Risks / notes:` a file under `.claude/`; editing it may require a
    permission prompt.

# Canonical Impact

Not applicable — no canonical registers declared (the repository has no
`docs/CLAUDE.md`, `arc` or `dom` register).

# Data Model and Contracts

- `CTR-1 — public gcp URNs`
  - `Current contract:` `gcp/Item/<Name>` (216), `gcp/Group/<Name>` (22).
  - `Proposed contract:` `gcp/Core/<Name>` (19), `gcp/Category/<Name>` (26),
    `gcp/Group/<Name>` (22, unchanged). PlantUML procedures keep the form
    `<Name>`, `<Name>Card`, `<Name>Group`; sprites `$<Name>Xs|Sm|Md|Lg`.
  - `Affected files:` `.workdir/library.yaml` (generated), later
    `distribution/gcp` (run 0019).
  - `Migration or compatibility notes:` none provided; breaking.
  - `Linked IDs:` REQ-1, REQ-2

- `CTR-2 — upstream archive layout`
  - `Current contract:` one zip, `<name>/<name>.svg`.
  - `Proposed contract:` two zips, `Unique Icons/<Product>/SVG/*.svg` and
    `Category Icons/<Category>/SVG/*.svg`. The top folder name is not checked.
    PNG, `.ai` and `.DS_Store` entries are ignored.
  - `Affected files:` `source/library/packages/gcp/index.ts`.
  - `Migration or compatibility notes:` a breach fails the build (DEC-3).
  - `Linked IDs:` REQ-3, REQ-4

# Interfaces and Behavior

- IF-1: the instance method `create(context: PackageContext)` of `GcpFactory`
  keeps its signature. It returns the modules of DEC-1 or throws.
- IF-2: `npm run generate:workdir -- -p gcp` logs one icon count per module
  and exits non-zero on any throw (existing behavior of
  `source/generator/workdir/index.ts`).

# Flows and Processing Logic

- `FLOW-1 — gcp discovery`
  - `Trigger:` `generate:workdir` with `gcp` selected.
  - `Steps:` for `Core` then `Category`: fetch and extract; glob SVG; check
    layout; derive URNs; check uniqueness and count. Then build `Group` and
    the example.
  - `Branches / failure paths:` HTTP error or non-zip body (existing
    `download`); unexpected path; duplicate URN; 0 icons.
  - `Final output / rendered result:` `gcp` entry of `library.yaml`.
  - `Linked IDs:` REQ-1 to REQ-4

```plantuml
@startuml
start
repeat
  :take next archive (Core, then Category);
  :fetchArchive;
  :glob **/*.svg;
  if (every path is root/folder/SVG/file?) then (no)
    :throw;
    end
  endif
  if (URNs unique and count > 0?) then (no)
    :throw;
    end
  endif
  :add module;
repeat while (another archive?) is (yes)
:add gcp/Group and the example;
stop
@enduml
```

Check that no branch skips a file: each SVG ends as an item or as an error.

# Reliability, Performance, and Scalability

- A cached archive is reused until `-c` is passed; CI starts from an empty tmp
  directory.
- 45 icons replace 216, so the render in run 0019 is shorter than before.

# Security and Privacy

- Both archives come over HTTPS from `services.google.com` and are untrusted
  input: they are only extracted (`extract-zip`) and read as images. Item names
  come from folder names through `toCamelCase`, which strips path and
  punctuation characters.

# Observability and Verification

`test/gcp-package.spec.js` (Mocha, `assert.strict`) calls
`new GcpFactory().create(context)`. `context` is a `DefaultPackageContext` for
`gcp` whose `tmpDirPath`, `dstYamlPath` and `absoluteDstYamlDirPath` point
under `.tmp/`. The test seeds `<tmpDirPath>/gcp/` with `core.zip` and
`category.zip` holding only the zip signature, plus already extracted `core/`
and `category/` trees, so nothing is downloaded. Cases:

1. modules are `gcp/Core`, `gcp/Category`, `gcp/Group`;
2. names come from folders (`Security Operations` with a `SecOps` file,
   `Hybrid & Multicloud`, `AI _ Machine Learning`);
3. PNG, `.ai` and `.DS_Store` files are ignored;
4. an archive without SVG rejects (tested for each module);
5. two SVGs in one folder, and two folders collapsing to one name, reject;
6. an SVG outside `<root>/<folder>/SVG/` rejects.

Run checks, from the repository root:

```bash
npm run lint
npm test
npm run generate:workdir -- -p gcp -w <empty scratch dir>
```

Then, on `<scratch dir>/library.yaml` and the two zips under
`<scratch dir>/.tmp/gcp/`:

- the number of `urn: gcp/Core/` items equals the number of `.svg` entries of
  `core.zip`, counted ignoring case, and the same for `Category` (19 and 26 on
  2026-12-04);
- no `gcp/Item` URN remains;
- every `include('gcp/...')` of the example template, `bootstrap` aside,
  matches an item URN, and no `CloudDns(` or `CloudLoadBalancing(` call
  remains in it (nothing automated checks this);
- `grep -c google-cloud-legacy-icons source/library/packages/gcp/index.ts`
  prints 0.

# Deployment and Rollout

- Code, template and documentation change, with removal of public URNs.
- Commit subject, exactly:
  `feat(gcp)!: replace the legacy icons with Google's current icon set`. A
  later squash must keep it, because CI's own commit in run 0019 carries no
  breaking marker.
- Until run 0019, `distribution/gcp` on branch `wave-004` still holds the
  legacy files and does not match the sources.
- Rollback: revert the commit (and, after run 0019, the CI commit).
- Planning guidance only: no permission to push, dispatch or release.

# Risks and Tradeoffs

- RISK-1: CSS-class styling may give blank or black PNGs or sprites. Only the
  render of run 0019 shows it; such a result is a defect of this run, reopened.
- RISK-2: Google can change content or layout at any time. DEC-3 makes layout
  changes visible; added or removed icons change URNs without any failure.
- RISK-3: PlantUML names are global. By the file names in `distribution/`,
  `Compute`, `Containers`, `Databases`, `DeveloperTools`, `ManagementTools`,
  `MediaServices`, `SecurityIdentity` and `Storage` also exist in
  `aws/Category`, `Storage` in `material/Device`, and `Looker` in
  `simpleicons/L`. A diagram including both gets the later definition. This
  follows from REQ-2 (no renaming). The same holds inside `gcp`: a name present
  in both `Core` and `Category` would give two URNs, pass DEC-3, and one would
  override the other in `gcp/full` and `gcp/single`. No name was shared on
  2026-12-04. No check is added: the wave asks for a failure on a URN collision
  only, and a further check would widen RISK-4.
- RISK-4: the strict layout check can block the npm publication of every
  package until `gcp` is fixed (DEC-3). On a tag, the GitHub release and Pages
  jobs do not depend on that generation, so they would publish while npm does
  not.

# Open Questions

None open.

- Q-1 (resolved, Stage 6): should the name clashes of RISK-3 be told to users,
  and if so where?
  - Decision: no user-facing note in this run. The howto tells maintainers
    (IMP-4). A user-facing note is deferred (DEF-3).
  - Basis, checked on 2026-12-04: clashes between packages already exist
    (`aws/Category/Storage` and `material/Device/Storage` declare the same
    `Storage` procedure signature in `distribution/`), and a search of
    `README.md`, `doc/` and the sources found no user-facing note about them.
    A redefined procedure replaces the first one without an error (tried with a
    local PlantUML 1.2022.6, which may not be the generator's version). A list
    written for `gcp` alone would be maintained by hand and drift with the
    archives. The W-1 scope does not include the generated README.
  - If wanted later: the generated README can carry free text through a
    `source/templates/gcp/documentation.tera` header block, as 9 of the 12
    packages do.

# Deferred Work

- DEF-1: an automated check that example templates only include existing item
  URNs, for all packages.
- DEF-2: brand and licence review of the new icons before release
  (maintainer).
- DEF-3: a user-facing note that PlantUML names are global across packages
  (library-wide, not specific to `gcp`; see Q-1).

# File Placement and Frontmatter

Saved as
`docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/tdd-0018-gcp-new-icon-package.md`,
with the frontmatter above.

Review pass: dispatched. The KDMLLC review (Stage 5) ran in a fresh leaf agent
other than the drafter, which keeps it independent of the drafting; that agent
has no Agent tool, so it reviewed inline and applied its own findings (the
edits have had no second reading). Applied: `TG-2`, `DEC-1`, `DEC-3`, `IMP-4`,
`IF-1`, the `FLOW-1` diagram, `RISK-3`, `RISK-4` and Observability and
Verification.
