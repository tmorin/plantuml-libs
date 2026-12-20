---
title: Azure icons V25 — execution plan
status: done
owner: tcmorin@gmail.com
date: 2026-12-20
related:
  - docs/wav/wav-005-azure-simpleicons-upgrade/run/run-0020-azure-icons-v25/tdd-0020-azure-icons-v25.md
run: 0020
wave: 005
type: pln
---

# Azure icons V25 — Execution Plan

Reduced form. No PRD exists; the plan derives from the TDD alone. Gate criteria
1, 2, 3 and 5 of phase P1 of wave 005 are copied in the final manifest as written.

## 3. Execution Graph

```yaml
execution_graph:
  nodes:
    - id: task-001
      status: 'done'
      title: 'Capture the V24 baseline, then bump ICONS_VERSION to "25"'
      depends_on: []
      produces:
        - '.tmp/base-azure/library.yaml (V24 baseline)'
        - 'source/library/packages/azure/index.ts with ICONS_VERSION = "25"'
      agent_role: 'Infrastructure Agent'
      autonomy: 'autonomous'
      risk: 'low'
      confidence: 92
    - id: task-002
      status: 'done'
      title: 'Generate the V25 workdir, compare URNs and counts, record them'
      depends_on: [task-001]
      produces:
        - '.tmp/gate-azure/library.yaml'
        - 'prg Findings: icon counts before and after, renamed and removed URNs'
      agent_role: 'Infrastructure Agent'
      autonomy: 'autonomous'
      risk: 'low'
      confidence: 88
    - id: task-003
      status: 'done'
      title: 'Refresh doc/howto.upgrade-azure-package.md'
      depends_on: [task-002]
      produces:
        - 'doc/howto.upgrade-azure-package.md'
      agent_role: 'Documentation Agent'
      autonomy: 'autonomous'
      risk: 'low'
      confidence: 90
    - id: task-004
      status: 'done'
      title: 'Run lint and the test suite'
      depends_on: [task-003]
      produces:
        - 'lint and test pass confirmation'
      agent_role: 'QA Agent'
      autonomy: 'autonomous'
      risk: 'low'
      confidence: 88
```

## 4. Task Catalog

```yaml
task_catalog:
  tasks:
    - id: task-001
      title: 'Capture the V24 baseline, then bump ICONS_VERSION to "25"'
      source_requirements:
        prd: []
        tdd:
          - 'TG-1'
          - 'ASM-1'
          - 'ASM-3'
          - 'DEC-1'
          - 'IMP-1'
      outputs:
        - 'source/library/packages/azure/index.ts: ICONS_VERSION = "25"'
        - '.tmp/base-azure/library.yaml'
      verification:
        - 'exactly one line matches ICONS_VERSION = "25"'
      verification_command: 'grep -c ''ICONS_VERSION = "25"'' source/library/packages/azure/index.ts'
      risk: 'low'
      confidence: 92
      human_review: 'none'
      escalation_triggers:
        - 'node scripts/resolve-azure-icons.mjs resolves a version other than 25: stop and record, do not adopt it'
      delegation_tier: 'standard'
      results: 'tier standard, model sonnet, effort medium, profile low-cost, passed first time, inline (leaf), independently verified'
    - id: task-002
      title: 'Generate the V25 workdir, compare URNs and counts, record them'
      source_requirements:
        prd: []
        tdd:
          - 'TG-2'
          - 'TG-4'
          - 'ASM-2'
          - 'ASM-4'
          - 'DEC-2'
          - 'CTR-1'
          - 'FLOW-1'
      outputs:
        - '.tmp/gate-azure/library.yaml'
        - 'prg Findings lines with the counts and every renamed or removed URN'
      verification:
        - 'generate:workdir exits 0'
        - 'the prg lists counts before (710 unique URNs, 714 files) and after, and the URN diff'
        - 'every URN used by groups.csv and the example template still exists'
      verification_command: 'rm -rf .tmp/gate-azure && npm run generate:workdir -- -p azure -w .tmp/gate-azure'
      risk: 'low'
      confidence: 88
      human_review: 'none'
      escalation_triggers:
        - 'a URN referenced by groups.csv or a template disappeared'
        - 'an established URN is removed rather than renamed: record it for the maintainer before W-3'
        - 'the glob finds 0 files'
      delegation_tier: 'standard'
      results: 'tier standard, model sonnet, effort medium, profile low-cost, passed first time, inline (leaf), independently verified'
    - id: task-003
      title: 'Refresh doc/howto.upgrade-azure-package.md'
      source_requirements:
        prd: []
        tdd:
          - 'TG-5'
          - 'DEC-3'
          - 'IMP-2'
      outputs:
        - 'doc/howto.upgrade-azure-package.md'
      verification:
        - 'the how-to names the constants instead of line numbers, says Node.js 24, and has a troubleshooting line on an icon that moves between category folders'
      risk: 'low'
      confidence: 90
      human_review: 'none'
      escalation_triggers:
        - 'the edit would need to change the process rather than its facts'
      delegation_tier: 'cheap'
      results: 'tier cheap, model haiku, effort high, profile low-cost, passed first time, inline (leaf), no verification command, not verified by an agent'
    - id: task-004
      title: 'Run lint and the test suite'
      source_requirements:
        prd: []
        tdd:
          - 'TG-3'
      outputs:
        - 'npm run lint and npm test exit 0'
      verification:
        - 'lint exits 0'
        - 'npm test exits 0 (about two minutes, real network requests)'
      verification_command: 'npm run lint && npm test'
      risk: 'low'
      confidence: 88
      human_review: 'none'
      escalation_triggers:
        - 'a failure not caused by this change: rerun once for a network error, then escalate'
      delegation_tier: 'standard'
      results: 'tier standard, model sonnet, effort medium, profile low-cost, passed first time, inline (leaf), independently verified'
```

## 9. Agent Assignment Plan

```yaml
agent_assignment_plan:
  assignments:
    - task_id: task-001
      agent_role: 'Infrastructure Agent'
      objective: 'If .tmp/base-azure/library.yaml is missing, run npm run generate:workdir -- -p azure -w .tmp/base-azure on the V24 source. Run node scripts/resolve-azure-icons.mjs and confirm V25. Then change ICONS_VERSION from "24" to "25" in source/library/packages/azure/index.ts.'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'ASM-1: reconfirm V25 live; never adopt a later version.'
          - 'ASM-3: V24 baseline is 714 files, 710 unique item URNs, 7 groups.'
          - 'DEC-1: only the constant changes.'
      likely_files:
        - 'source/library/packages/azure/index.ts'
      acceptance_criteria:
        - 'the baseline exists before the edit'
        - 'exactly one line matches ICONS_VERSION = "25"'
      verification:
        - 'exactly one line matches ICONS_VERSION = "25"'
      escalation_triggers:
        - 'resolve-azure-icons.mjs does not resolve 25'
      suggested_subagent_type: 'general-purpose'
      suggested_model: '(default)'
      suggested_effort: 'low'
    - task_id: task-002
      agent_role: 'Infrastructure Agent'
      objective: 'Generate the V25 workdir in .tmp/gate-azure, diff the urn lines of .tmp/base-azure/library.yaml and .tmp/gate-azure/library.yaml, count items and groups, and add the figures and every renamed or removed URN to a Findings section of the run prg (create it if absent). Expected: one rename (azure/Item/Other/ServiceMicrosoftDiscovery to azure/Item/NewIcons/ServiceMicrosoftDiscovery) and seven additions.'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'ASM-2: layout unchanged, 721 SVG files in 29 category folders.'
          - 'DEC-2: the rename is accepted, no alias; it is reported in the prg and in the commit body.'
          - 'ASM-4: groups.csv refers to azure/Item/Networking/ServiceVirtualNetworks only.'
      likely_files:
        - 'docs/wav/wav-005-azure-simpleicons-upgrade/run/run-0020-azure-icons-v25/prg-0020-azure-icons-v25.md'
      acceptance_criteria:
        - 'generate:workdir exits 0'
        - 'counts before and after and the URN diff are in the prg'
      verification:
        - 'generate:workdir exits 0'
        - 'the prg lists counts before (710 unique URNs, 714 files) and after, and the URN diff'
        - 'every URN used by groups.csv and the example template still exists'
      escalation_triggers:
        - 'a URN used by groups.csv or the example template disappeared'
        - 'an established URN is removed'
      suggested_subagent_type: 'general-purpose'
      suggested_model: '(default)'
      suggested_effort: 'medium'
    - task_id: task-003
      agent_role: 'Documentation Agent'
      objective: 'In doc/howto.upgrade-azure-package.md replace the line numbers 16 and 17 by the names of the constants ICONS_VERSION and ICONS_URL, change Node.js 22+ to Node.js 24, and add a troubleshooting entry: an icon that moves between category folders changes its URN, so diff the urn lines of two workdir manifests and report renames.'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'DEC-3: minimal factual refresh, no process rewrite.'
      likely_files:
        - 'doc/howto.upgrade-azure-package.md'
      acceptance_criteria:
        - 'no "line 16" or "line 17" remains'
        - 'the troubleshooting entry exists'
      verification:
        - 'the how-to names the constants instead of line numbers, says Node.js 24, and has a troubleshooting line on an icon that moves between category folders'
      escalation_triggers:
        - 'the edit would change the process'
      suggested_subagent_type: 'general-purpose'
      suggested_model: 'haiku'
      suggested_effort: 'low'
    - task_id: task-004
      agent_role: 'QA Agent'
      objective: 'Run npm run lint, then npm test; both must exit 0.'
      context:
        prd_excerpts: []
        tdd_excerpts:
          - 'TG-3: gate criteria 1 and 2.'
      likely_files: []
      acceptance_criteria:
        - 'npm run lint exits 0'
        - 'npm test exits 0'
      verification:
        - 'lint exits 0'
        - 'npm test exits 0 (about two minutes, real network requests)'
      escalation_triggers:
        - 'a failure unrelated to the change after one rerun'
      suggested_subagent_type: 'general-purpose'
      suggested_model: '(default)'
      suggested_effort: 'low'
```

## 10. Verification Plan

```yaml
verification_plan:
  checks:
    - task_id: task-001
      methods:
        - 'grep -c ''ICONS_VERSION = "25"'' source/library/packages/azure/index.ts'
      success_criteria:
        - 'prints 1'
    - task_id: task-002
      methods:
        - 'rm -rf .tmp/gate-azure && npm run generate:workdir -- -p azure -w .tmp/gate-azure'
        - 'urn diff of the two library.yaml files'
      success_criteria:
        - 'exits 0; counts and URN changes recorded in the prg'
    - task_id: task-003
      methods:
        - 'read the diff of doc/howto.upgrade-azure-package.md'
      success_criteria:
        - 'facts refreshed, process unchanged'
    - task_id: task-004
      methods:
        - 'npm run lint'
        - 'npm test'
      success_criteria:
        - 'both exit 0'
  suite:
    command: 'npm test'
    cwd: '.'
```

## 12. Final Execution Manifest

```yaml
execution_manifest:
  status: 'done'
  recommendation: 'proceed'
  autonomy_level: 'high'
  total_tasks: 4
  autonomous_tasks: 4
  review_before_tasks: 0
  review_after_tasks: 0
  human_required_tasks: 0
  blocked_tasks: 0
  critical_path_tasks:
    - task-001
    - task-002
    - task-003
    - task-004
  parallel_groups: []
  required_human_gates: []
  highest_risk_tasks:
    - task-002
  lowest_confidence_tasks:
    - task-002
    - task-004
  next_action: 'task-001'
  criteria:
    - 'the command `npm run lint` exits 0'
    - 'the command `npm test` exits 0'
    - 'the command `rm -rf .tmp/gate-azure && npm run generate:workdir -- -p azure -w .tmp/gate-azure` exits 0'
    - 'the command `grep -c ''ICONS_VERSION = "25"'' source/library/packages/azure/index.ts` prints 1'
  suite:
    command: 'npm test'
    cwd: '.'
```
