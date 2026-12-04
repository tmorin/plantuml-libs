---
title: GCP new icon package, execution plan
status: done
owner: tmorin
date: 2026-12-04
type: pln
run: 0018
wave: 004
related:
  - docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md
  - docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/tdd-0018-gcp-new-icon-package.md
  - docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/run-0018-gcp-new-icon-package.md
  - docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package/prg-0018-gcp-new-icon-package.md
---

# GCP new icon package, execution plan

No PRD exists for this run (profile `TDD+pln`). Requirements are `REQ-1` to
`REQ-8` of the TDD, taken from the wave plan.

# 1. Executive Summary

```yaml
summary:
  status: 'done'
  product_goal: 'the gcp package mirrors the two current Google archives as gcp/Core and gcp/Category, named as the archive folders are, and gcp/Item disappears'
  technical_approach: 'GcpFactory fetches two zips and runs one strict discovery per module; offline factory test; example template on the new URNs; howto and skill rewritten'
  total_tasks: 2
  parallel_groups: 0
  high_risk_tasks: 1
  human_review_gates: 0
  autonomy_level: 'medium'
  recommendation: 'proceed_with_review'
  criteria:
    - 'generate:workdir -p gcp yields modules gcp/Core, gcp/Category and gcp/Group and no gcp/Item (REQ-1, REQ-8)'
    - 'item names come from the archive folder names, and an unexpected layout, a duplicate URN or 0 icons rejects (REQ-2, REQ-3, REQ-4)'
    - 'the number of gcp/Core and gcp/Category items equals the number of SVG entries of the matching archive (REQ-8)'
    - 'every gcp include of the example template matches an item URN (REQ-5)'
    - 'test/gcp-package.spec.js passes without network, and the howto and the skill describe the two archives (REQ-6)'
    - 'source/library/packages/gcp/index.ts no longer contains google-cloud-legacy-icons (REQ-8)'
    - 'npm run lint and npm test exit 0 (REQ-8)'
```

# 2. PRD/TDD Consistency Assessment

```yaml
consistency_assessment:
  aligned_items:
    - 'no PRD; REQ-1 to REQ-8 of the TDD match the design constraints, W-1 scope and P1 gate of the wave plan'
    - 'task-001 covers DEC-1, DEC-2, DEC-3, IMP-1, IMP-2, IMP-3, CTR-1, CTR-2 and IF-1'
    - 'task-002 covers IMP-4 and IMP-5'
    - 'REQ-7 (commit subject) is carried by the Commit subject line of the run document, not by a task'
  gaps:
    - id: gap-001
      type: 'risk'
      description: 'rendering of SVG styled with CSS classes is unverified in this run (ASM-2, RISK-1)'
      impact: 'medium'
      recommendation: 'observe it in run 0019; a blank or black render reopens this run'
    - id: gap-002
      type: 'risk'
      description: 'the item counts can only be checked against the live archives, which carry no version (CON-2, RISK-2)'
      impact: 'medium'
      recommendation: 'run that check at the run verification, never in a task; a download failure is reported, not worked around'
    - id: gap-003
      type: 'risk'
      description: 'editing .claude/skills/gcp-package-upgrading/SKILL.md may need a permission prompt (IMP-5)'
      impact: 'low'
      recommendation: 'if refused, finish the howto, mark task-002 blocked and report the skill edit as left to the human'
  blocking_gaps: []
```

# 3. Execution Graph

```yaml
execution_graph:
  nodes:
    - id: task-001
      status: 'done'
      title: 'Mirror the two archives in the gcp factory, with its offline test and the example template'
      depends_on: []
      produces:
        - 'source/library/packages/gcp/index.ts'
        - 'test/gcp-package.spec.js'
        - 'source/templates/gcp/examples/diagram_elements_overview.tera'
      agent_role: 'Backend Implementation Agent'
      autonomy: 'review_before'
      risk: 'high'
      confidence: 88
    - id: task-002
      status: 'done'
      title: 'Rewrite the upgrade howto and adjust the upgrade skill'
      depends_on: [task-001]
      produces:
        - 'doc/howto.upgrade-gcp-package.md'
        - '.claude/skills/gcp-package-upgrading/SKILL.md'
      agent_role: 'Documentation Agent'
      autonomy: 'autonomous'
      risk: 'low'
      confidence: 85
  edges:
    - from: task-001
      to: task-002
      reason: 'the howto explains the failure messages the factory throws'
```

# 4. Task Catalog

```yaml
task_catalog:
  tasks:
    - id: task-001
      title: 'Mirror the two archives in the gcp factory, with its offline test and the example template'
      source_requirements:
        prd: []
        tdd:
          - 'REQ-1'
          - 'REQ-2'
          - 'REQ-3'
          - 'REQ-4'
          - 'REQ-5'
          - 'REQ-6'
          - 'REQ-8'
          - 'DEC-1'
          - 'DEC-2'
          - 'DEC-3'
          - 'IMP-1'
          - 'IMP-2'
          - 'IMP-3'
      outputs:
        - 'GcpFactory returning gcp/Core, gcp/Category and gcp/Group'
        - 'test/gcp-package.spec.js'
        - 'example template on the new URNs'
      verification:
        - 'npm test -- test/gcp-package.spec.js'
        - 'npm run lint'
        - '! grep -q google-cloud-legacy-icons source/library/packages/gcp/index.ts'
        - '! grep -qE "gcp/Item|CloudDns\(|CloudLoadBalancing\(" source/templates/gcp/examples/diagram_elements_overview.tera'
        - 'grep -q "gcp/Core/ComputeEngine" source/templates/gcp/examples/diagram_elements_overview.tera'
        - 'grep -q "gcp/Category/Networking" source/templates/gcp/examples/diagram_elements_overview.tera'
      risk: 'high'
      confidence: 88
      human_review: 'before'
      escalation_triggers:
        - 'the design would need a change to unifyItems, archive.ts, the shared generator or another package'
        - 'a name would need a mapping, an alias or a hand-written table'
        - 'gcp/Group URNs, groups.csv or bootstrap.tera would have to change'
      delegation_tier: 'hard_judgment'
      results: 'tier hard_judgment, model sonnet, effort high, profile low-cost, passed first time, inline (leaf), independently verified'
    - id: task-002
      title: 'Rewrite the upgrade howto and adjust the upgrade skill'
      source_requirements:
        prd: []
        tdd:
          - 'REQ-6'
          - 'IMP-4'
          - 'IMP-5'
          - 'RISK-3'
      outputs:
        - 'doc/howto.upgrade-gcp-package.md'
        - '.claude/skills/gcp-package-upgrading/SKILL.md'
      verification:
        - '! grep -qE "google-cloud-legacy-icons|distribution/gcp/Item|repository_dispatch|create_dispatch_event|Node\.js 22" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "core-products-icons.zip" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "category-icons.zip" doc/howto.upgrade-gcp-package.md'
        - 'grep -qF "npm run generate:workdir -- -p gcp -c -w" doc/howto.upgrade-gcp-package.md'
        - 'grep -qF "gh workflow run package-builder.yaml" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "gcp/Core" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "gcp/Category" doc/howto.upgrade-gcp-package.md'
        - 'grep -qi "archives" .claude/skills/gcp-package-upgrading/SKILL.md'
        - 'grep -qF "doc/howto.upgrade-gcp-package.md" .claude/skills/gcp-package-upgrading/SKILL.md'
      risk: 'low'
      confidence: 85
      human_review: 'none'
      escalation_triggers:
        - 'the edit of the file under .claude/ is refused by a permission prompt'
        - 'the howto would have to describe behaviour the factory does not have'
      delegation_tier: 'standard'
      results: 'tier standard, model sonnet, effort medium, profile low-cost, passed first time, inline (leaf), independently verified'
```

# 5. Parallelization Plan

task-002 follows task-001, so nothing runs in parallel.

```yaml
parallelization_plan:
  groups: []
```

# 6. Human Review Gates

No gate stops the implement workflow. This run operates under the autonomy
override of `complete-run` ("Explicit autonomy override"): a `review_before`
or `human_required` category does not stop it by itself. task-001 removes
public URNs (the wave declares it `hard_judgment` for that reason) and is
flagged `review_before`: it is executed without a stop, because the maintainer
already decided the removal (wave business case, 2026-12-04), the change is
reverted by reverting its commit, and it is verified independently. It does not
push, dispatch or release anything.

```yaml
human_review_gates:
  gates: []
```

Human steps outside this plan: pushing and dispatching belong to run 0019 under
its recorded authorisation; the brand and licence review, pull request, merge
and release come after the wave.

# 7. Risk Assessment

```yaml
risk_assessment:
  by_task:
    - id: task-001
      risk: 'high'
      rationale: 'removes every gcp/Item public URN; a loose discovery could drop icons silently, and a strict one blocks the full generate:workdir (RISK-4)'
    - id: task-002
      risk: 'low'
      rationale: 'documentation only'
  by_area:
    - area: 'api'
      risk: 'high'
      rationale: 'breaking change of public URNs, released as a major version'
    - area: 'security'
      risk: 'low'
      rationale: 'untrusted archives are only extracted and read as images; names pass through toCamelCase'
    - area: 'infra'
      risk: 'medium'
      rationale: 'an upstream layout change fails the generation the publication job runs on a tag (RISK-4)'
    - area: 'docs'
      risk: 'low'
      rationale: 'maintainer guide and skill'
```

# 8. Confidence Assessment

```yaml
confidence_assessment:
  by_task:
    - id: task-001
      score: 88
      rationale: 'design is precise and the factory is small; the offline test covers the rules, the live layout is only checked at the run verification'
    - id: task-002
      score: 85
      rationale: 'content is listed in IMP-4 and IMP-5; the checks only prove presence and absence of strings, and the .claude edit may be refused'
```

# 9. Agent Assignment Plan

```yaml
agent_assignment_plan:
  assignments:
    - task_id: task-001
      agent_role: 'Backend Implementation Agent'
      objective: 'Make GcpFactory mirror the core products and category archives (DEC-1 to DEC-3 of the TDD), add the offline factory test and move the example template to the new URNs.'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'Read tdd-0018-gcp-new-icon-package.md in the run directory; it is the design of record.'
          - 'DEC-1: two constants, https://services.google.com/fh/files/misc/core-products-icons.zip and https://services.google.com/fh/files/misc/category-icons.zip; cached as core.zip and core/, category.zip and category/ under pkgTmpDirPath; modules returned in the order gcp/Core, gcp/Category, gcp/Group.'
          - 'DEC-2: URN is gcp/<Module>/<toCamelCase(folder)>, folder being the second path segment; keep the _ prefix for a name starting with a digit; remove the &, -512 and -color replacements.'
          - 'DEC-3: glob **/*.svg, sorted, default options; every match must be exactly <root>/<folder>/SVG/<file>.svg, else throw; two files giving one URN throw naming the URN and both files; 0 icons in an archive throws; every message names the archive URL and doc/howto.upgrade-gcp-package.md; icon items no longer go through unifyItems, group items still do.'
          - 'IMP-1: rewrite the header comment with the two URLs, the last verified date 2026-12-04 and the counts 19 and 26; it must not contain the string google-cloud-legacy-icons. The element set Icon, IconCard, IconGroup is unchanged; one icon count is logged per module (IF-2).'
          - 'IMP-2: include gcp/Core/ComputeEngine and gcp/Category/Networking instead of the three gcp/Item includes; Networking("dns", "Cloud DNS") and Networking("lb", "Cloud Load Balancing") replace CloudDns and CloudLoadBalancing, written with single quotes as the template does; aliases, groups, links and material includes stay; do not add gcp/Category/Storage.'
          - 'IMP-3: test/gcp-package.spec.js (Mocha, assert.strict, require("ts-node/register") as the other specs) calls new GcpFactory().create(context) with a DefaultPackageContext for gcp whose tmpDirPath, dstYamlPath and absoluteDstYamlDirPath are under .tmp/; seed <tmpDirPath>/gcp/ with core.zip and category.zip holding only the zip signature plus extracted core/ and category/ trees, so nothing is downloaded.'
      likely_files:
        - 'source/library/packages/gcp/index.ts'
        - 'test/gcp-package.spec.js'
        - 'source/templates/gcp/examples/diagram_elements_overview.tera'
      acceptance_criteria:
        - 'create() returns the modules gcp/Core, gcp/Category and gcp/Group in that order, and no gcp/Item'
        - 'the test shows names taken from folders: Security Operations holding a SecOps file, Hybrid & Multicloud, AI _ Machine Learning'
        - 'the test shows PNG, .ai and .DS_Store files are ignored'
        - 'the test shows an archive without SVG rejects, for each of the two modules'
        - 'the test shows two SVGs in one folder, and two folders collapsing to one name, reject'
        - 'the test shows an SVG outside <root>/<folder>/SVG/ rejects'
        - 'the test needs no network access'
        - 'the example template includes only gcp URNs of the new modules, gcp/Group and the bootstrap'
        - 'groups.csv, bootstrap.tera, source/generator/ and other packages are unchanged; nothing is committed'
      verification:
        - 'npm test -- test/gcp-package.spec.js'
        - 'npm run lint'
        - '! grep -q google-cloud-legacy-icons source/library/packages/gcp/index.ts'
        - '! grep -qE "gcp/Item|CloudDns\(|CloudLoadBalancing\(" source/templates/gcp/examples/diagram_elements_overview.tera'
        - 'grep -q "gcp/Core/ComputeEngine" source/templates/gcp/examples/diagram_elements_overview.tera'
        - 'grep -q "gcp/Category/Networking" source/templates/gcp/examples/diagram_elements_overview.tera'
      escalation_triggers:
        - 'the design would need a change to unifyItems, archive.ts, the shared generator or another package'
        - 'a name would need a mapping, an alias or a hand-written table'
        - 'gcp/Group URNs, groups.csv or bootstrap.tera would have to change'
      suggested_subagent_type: '(inline)'
      suggested_model: '(default)'
      suggested_effort: '(inline)'
    - task_id: task-002
      agent_role: 'Documentation Agent'
      objective: 'Rewrite doc/howto.upgrade-gcp-package.md for the two archives and adjust the gcp upgrade skill (IMP-4, IMP-5 of the TDD).'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'Read tdd-0018-gcp-new-icon-package.md in the run directory and the factory as task-001 left it; the failure messages explained must be the ones it throws.'
          - 'IMP-4: state the two URLs; the expected layout and naming rule; run npm run generate:workdir -- -p gcp -c -w <scratch dir> (-c forces a new download); compare item counts with the SVG counts; what each failure message means.'
          - 'IMP-4 and RISK-3: PlantUML names are global, a name present in both Core and Category is not detected and must be looked for after an upgrade.'
          - 'IMP-4: distribution/ is regenerated only through gh workflow run package-builder.yaml --ref <branch> -f pkgName=gcp; drop the Node 22 prerequisite and the repository_dispatch method; keep the branch, commit, dispatch, pull, output check and pull request sequence, updated to the new paths.'
          - 'IMP-5: the skill states that the package mirrors the two archives and that URNs are never hand-mapped, and keeps delegating the steps to the howto.'
          - 'Out of scope: any user-facing note on name clashes (DEF-3).'
      likely_files:
        - 'doc/howto.upgrade-gcp-package.md'
        - '.claude/skills/gcp-package-upgrading/SKILL.md'
      acceptance_criteria:
        - 'the howto covers every item of IMP-4 and names no legacy URL, module or dispatch method'
        - 'the skill states the mirroring rule and the no hand-mapping rule and still points to the howto'
        - 'no other file is changed and nothing is committed, pushed or dispatched'
      verification:
        - '! grep -qE "google-cloud-legacy-icons|distribution/gcp/Item|repository_dispatch|create_dispatch_event|Node\.js 22" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "core-products-icons.zip" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "category-icons.zip" doc/howto.upgrade-gcp-package.md'
        - 'grep -qF "npm run generate:workdir -- -p gcp -c -w" doc/howto.upgrade-gcp-package.md'
        - 'grep -qF "gh workflow run package-builder.yaml" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "gcp/Core" doc/howto.upgrade-gcp-package.md'
        - 'grep -q "gcp/Category" doc/howto.upgrade-gcp-package.md'
        - 'grep -qi "archives" .claude/skills/gcp-package-upgrading/SKILL.md'
        - 'grep -qF "doc/howto.upgrade-gcp-package.md" .claude/skills/gcp-package-upgrading/SKILL.md'
      escalation_triggers:
        - 'the edit of the file under .claude/ is refused by a permission prompt: do not write it by another route'
        - 'the howto would have to describe behaviour the factory does not have'
      suggested_subagent_type: 'general-purpose'
      suggested_model: '(default)'
      suggested_effort: 'medium'
```

# 10. Verification Plan

The commands under `run_checks` run once, at the run verification, from the
repository root, in this order. `.tmp/` is ignored by git. The
`generate:workdir` command downloads the two Google archives. On the starting
tree `npm run lint` exits 0 and `npm test` had 33 passing tests (wave log,
2026-12-04).

```yaml
verification_plan:
  checks:
    - task_id: task-001
      methods:
        - 'unit tests'
        - 'linting'
        - 'string checks on the factory and the example template'
      success_criteria:
        - 'test/gcp-package.spec.js passes and npm run lint exits 0'
    - task_id: task-002
      methods:
        - 'string checks on the howto and the skill'
        - 'reading the howto against IMP-4'
      success_criteria:
        - 'every verification command of task-002 exits 0'
  run_checks:
    - 'npm run lint'
    - 'npm test'
    - 'rm -rf .tmp/run-0018-workdir && npm run generate:workdir -- -p gcp -w .tmp/run-0018-workdir'
    - 'grep -qE "urn: gcp/Core$" .tmp/run-0018-workdir/library.yaml && grep -qE "urn: gcp/Category$" .tmp/run-0018-workdir/library.yaml && grep -qE "urn: gcp/Group$" .tmp/run-0018-workdir/library.yaml'
    - '! grep -q "urn: gcp/Item" .tmp/run-0018-workdir/library.yaml'
    - 'test "$(grep -c "urn: gcp/Core/" .tmp/run-0018-workdir/library.yaml)" -eq "$(unzip -Z1 .tmp/run-0018-workdir/.tmp/gcp/core.zip | grep -ci "\.svg$")"'
    - 'test "$(grep -c "urn: gcp/Category/" .tmp/run-0018-workdir/library.yaml)" -eq "$(unzip -Z1 .tmp/run-0018-workdir/.tmp/gcp/category.zip | grep -ci "\.svg$")"'
    - 'grep -oE "gcp/(Core|Category|Group)/[A-Za-z0-9_]+" source/templates/gcp/examples/diagram_elements_overview.tera | while read -r u; do grep -qE "urn: $u$" .tmp/run-0018-workdir/library.yaml || exit 1; done'
    - '! grep -q google-cloud-legacy-icons source/library/packages/gcp/index.ts'
```

# 11. Escalation Rules

This run operates under the `complete-run` autonomy override: category alone
(`review_before`, `human_required`) does not stop it. The rules below do. The
override covers no push, workflow dispatch, release or destructive git
operation.

```yaml
escalation_rules:
  rules:
    - condition: 'the live archives do not have the layout of ASM-1, or the counts differ from the SVG entries'
      action: 'do not loosen the discovery rules; mark the run blocked and report the archive entries that differ'
    - condition: 'an archive cannot be downloaded'
      action: 'report the check as not run; never replace it by a local or legacy copy'
    - condition: 'a requirement would need legacy URN support, a name table or a change outside the TDD scope'
      action: 'stop that task and report it as a product decision'
    - condition: 'an edit under .claude/ is refused'
      action: 'finish the rest, mark the task blocked and name the edit left to the human'
    - condition: 'a task fails its verification twice'
      action: 'mark it blocked and log the finding in the prg'
```

# 12. Final Execution Manifest

```yaml
execution_manifest:
  status: 'done'
  recommendation: 'proceed_with_review'
  autonomy_level: 'medium'
  total_tasks: 2
  autonomous_tasks: 1
  review_before_tasks: 1
  review_after_tasks: 0
  human_required_tasks: 0
  blocked_tasks: 0
  critical_path_tasks: [task-001, task-002]
  parallel_groups: []
  required_human_gates: []
  highest_risk_tasks: [task-001]
  lowest_confidence_tasks: [task-002]
  next_action: 'none in this run; the render of the new icons is observed in run 0019'
  criteria:
    - 'generate:workdir -p gcp yields modules gcp/Core, gcp/Category and gcp/Group and no gcp/Item (REQ-1, REQ-8)'
    - 'item names come from the archive folder names, and an unexpected layout, a duplicate URN or 0 icons rejects (REQ-2, REQ-3, REQ-4)'
    - 'the number of gcp/Core and gcp/Category items equals the number of SVG entries of the matching archive (REQ-8)'
    - 'every gcp include of the example template matches an item URN (REQ-5)'
    - 'test/gcp-package.spec.js passes without network, and the howto and the skill describe the two archives (REQ-6)'
    - 'source/library/packages/gcp/index.ts no longer contains google-cloud-legacy-icons (REQ-8)'
    - 'npm run lint and npm test exit 0 (REQ-8)'
  untouchable:
    - 'test/archive.spec.js'
    - 'test/aws-families.spec.js'
    - 'test/gdiag.spec.js'
    - 'test/resolve-aws-icons.spec.mjs'
    - 'test/resolve-azure-icons.spec.mjs'
    - 'test/workdir-validation.spec.js'
    - 'test/fixtures/**'
```
