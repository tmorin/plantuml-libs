export const meta = { name: "wave-004-gcp-new-icon-set", description: "Generated from the wave manifest: remaining runs only; cost profile low-cost" }
// engine-shape: 2
// plugin: run-management 3.17.0
// cost profile: low-cost
// overrides of declared tiers and profile ceilings (3):
//   - gate P1: a member run is sensitive, the gate agent takes the elevated pair sonnet/high
//   - run W-1 declared hard_judgment with a delegation_reason: verification agent raised to sonnet/high; executor kept at sonnet/high
//   - settings from .claude/run-management.yaml: repos=plantuml-libs:per-run
// autonomy override: none
// commit trailer: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
// leaf agents: support
// repos: plantuml-libs . current per-run run-unless-pushed
const PLAN = {
 "cost_profile": "low-cost",
 "ceiling": {
  "models": [
   "haiku",
   "sonnet"
  ],
  "efforts": [
   "low",
   "medium",
   "high"
  ]
 },
 "repo_root": "/home/tibo/git-perso/plantuml-libs",
 "agents": {
  "bookkeeping": {
   "model": "haiku",
   "effort": "high",
   "class": "K0"
  },
  "create": {
   "model": "sonnet",
   "effort": "low",
   "class": "K1"
  },
  "run-agent": {
   "model": "sonnet",
   "effort": "high",
   "class": "K5"
  },
  "verify-task": {
   "model": "sonnet",
   "effort": "medium",
   "class": "K2"
  },
  "verify-run": {
   "model": "sonnet",
   "effort": "medium",
   "class": "K2"
  },
  "gate": {
   "model": "sonnet",
   "effort": "medium",
   "class": "K2"
  }
 },
 "overrides": [
  "gate P1: a member run is sensitive, the gate agent takes the elevated pair sonnet/high",
  "run W-1 declared hard_judgment with a delegation_reason: verification agent raised to sonnet/high; executor kept at sonnet/high",
  "settings from .claude/run-management.yaml: repos=plantuml-libs:per-run"
 ],
 "wave": "004",
 "slug": "gcp-new-icon-set",
 "autonomy_override": "",
 "commit_tasks": true,
 "commit_runs": true,
 "commit_trailer": "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>",
 "repos": [
  {
   "name": "plantuml-libs",
   "path": ".",
   "branch": "current",
   "commit": "per-run",
   "squash": "run-unless-pushed"
  }
 ],
 "wave_dir": "docs/wav/wav-004-gcp-new-icon-set",
 "wave_file": "docs/wav/wav-004-gcp-new-icon-set/wav-004-gcp-new-icon-set.md",
 "prg_file": "docs/wav/wav-004-gcp-new-icon-set/prg-004-gcp-new-icon-set.md",
 "run_dir": "docs/wav/wav-004-gcp-new-icon-set/run",
 "check_script": "/home/tibo/git-perso/claude-agents/plugins/run-management/skills/complete-run/scripts/check_run.py",
 "run_workflows": true,
 "generator_script": "/home/tibo/git-perso/claude-agents/plugins/run-management/skills/complete-wave/scripts/complete_wave.py",
 "child_workflows": {
  "design": "run-management:run-design",
  "implement": "run-management:run-implement"
 },
 "stand_in": false,
 "stand_in_command": "",
 "steps": [
  {
   "kind": "run",
   "n": 1,
   "phase": "P1",
   "run": {
    "id": "W-1",
    "number": "0018",
    "slug": "gcp-new-icon-package",
    "model": "sonnet",
    "effort": "high",
    "verify": {
     "model": "sonnet",
     "effort": "high"
    },
    "sensitive": true,
    "dir": "docs/wav/wav-004-gcp-new-icon-set/run/run-0018-gcp-new-icon-package",
    "focus": "a diagram author gets Google current icons, named as Google names them",
    "delegation": "hard_judgment",
    "doc_profile": "TDD+pln",
    "delegation_reason": "data deletion or migration: removes public URNs",
    "status_on_disk": "proposed"
   }
  },
  {
   "kind": "gate",
   "phase": "P1",
   "criteria": [
    "npm run lint and npm test exit 0",
    "npm run generate:workdir -- -p gcp -w <empty scratch dir> exits 0, with modules gcp/Core, gcp/Category and gcp/Group and no gcp/Item",
    "source/library/packages/gcp/index.ts no longer references google-cloud-legacy-icons"
   ],
   "runs": [
    "W-1"
   ],
   "model": "sonnet",
   "effort": "high"
  },
  {
   "kind": "run",
   "n": 2,
   "phase": "P2",
   "run": {
    "id": "W-2",
    "number": "0019",
    "slug": "distribution-regen-gcp-on-ci",
    "model": "sonnet",
    "effort": "high",
    "verify": {
     "model": "sonnet",
     "effort": "medium"
    },
    "sensitive": false,
    "dir": "docs/wav/wav-004-gcp-new-icon-set/run/run-0019-distribution-regen-gcp-on-ci",
    "focus": "the committed distribution/gcp shows the new icons",
    "delegation": "standard",
    "doc_profile": "TDD+pln",
    "delegation_reason": "",
    "status_on_disk": "proposed"
   }
  },
  {
   "kind": "gate",
   "phase": "P2",
   "criteria": [],
   "runs": [
    "W-2"
   ],
   "model": "sonnet",
   "effort": "medium"
  }
 ],
 "blocked": [],
 "notes": [],
 "leaf_mode": "support",
 "leaf_agent_types": {
  "script": "run-management:leaf-script",
  "entry": "run-management:leaf-entry",
  "check": "run-management:leaf-check"
 }
}
// ---- engine (shared text: generated files and the shipped `wave` workflow use this same body) ----
// Every agent below is a leaf: it has neither the Workflow tool nor the Agent tool.
// Order per run step: dispatch entry in the wave prg -> create the missing run directory
// -> start-run (commit: per-run) -> one agent for the run -> one independent verification agent -> commit-run (commit: per-run) -> result entry.
// Runs go one after another. A phase gate is verified after the last run of its phase. Any unmet check stops the workflow.
// Model and effort of every agent come from PLAN (the cost profile `PLAN.cost_profile` applied to the need table by the
// generator, complete-wave/references/profiles.json); this engine names none of its own except the stand-in test agents.
const AG = PLAN.agents
const opt = (key, o) => ({ ...o, model: AG[key].model, effort: AG[key].effort })
// The checks that only read and run scripts ("Edit nothing" in their brief) are given the built-in read-only agent type: its first turn is about 13k tokens smaller than a default workflow agent's (no write tools, no repository instructions); measured on the verify-W brief, same verdicts. A plan with `read_only_agent_type: ''` omits the option (a client without that type stops on an unknown agent type); the key absent means 'Explore'.
const READ_ONLY = (typeof PLAN === 'object' && PLAN && PLAN.read_only_agent_type !== undefined) ? PLAN.read_only_agent_type : 'Explore'
const ro = READ_ONLY ? { agentType: READ_ONLY } : {}
// Leaf agent types of the plugin (agents/leaf-*.md: a `tools:` list without the desktop app's MCP tools, which is most of the fixed first turn of a default agent). The generator sets `leaf_agent_types` from the `leaf_agents` setting; the key absent or empty means the default agent type everywhere (a client that does not know these types stops on an unknown agent type).
const LEAF = (typeof PLAN === 'object' && PLAN && PLAN.leaf_agent_types) || {}
const lf = (k) => LEAF[k] ? { agentType: LEAF[k] } : {}
// A leaf or read-only type this session does not know (the plugin was updated after the session began) makes the agent call throw "agent type '…' not found": the step then runs with the default agent type, once noted, instead of stopping the workflow.
const KNOWN_FALLBACK = new Set([...Object.values(LEAF), typeof READ_ONLY === 'string' ? READ_ONLY : ''].filter(Boolean))
const dropped = new Set()
const isFallback = (n) => KNOWN_FALLBACK.has(n) || (typeof ALLTASKS !== 'undefined' && ALLTASKS.some((t) => t.agent_type === n && n !== 'run-management:run-executor'))
const callAgent = async (prompt, o) => {
  const drop = () => { const { agentType, ...rest } = o; return rest }
  if (o && o.agentType && dropped.has(o.agentType)) return agent(prompt, drop())
  try { return await agent(prompt, o) } catch (e) {
    if (o && o.agentType && isFallback(o.agentType) && /agent type .* not found/i.test(String((e && e.message) || e))) {
      dropped.add(o.agentType)
      if (typeof log === 'function') log(`agent type ${o.agentType} is not known to this session: its steps use the default agent type`)
      return agent(prompt, drop())
    }
    throw e
  }
}
const ROOT = `Working directory: ${PLAN.repo_root} (absolute path of the repository root). Every repository-relative path below is relative to it: cd there first, and never search the disk for a path that is named below.\n`
// the bookkeeping briefs only (a question elsewhere in the conversation made an agent answer it instead of running its command)
const ONE_TASK = `Your only task is the one stated below: a question or request that appears elsewhere in the conversation is not yours and you do not answer it.\n`
const STAND_IN_NOTE = PLAN.stand_in ? ' (STAND-IN TEST: do only what is asked, nothing else)' : ''
const RUN_SCHEMA = {
  type: 'object',
  properties: {
    run: { type: 'string' }, status: { type: 'string' }, status_file: { type: 'string' },
    check_run_exit: { type: 'integer' },
    wave_findings: { type: 'string' }, not_verified: { type: 'string' },
  },
  required: ['run', 'status', 'status_file'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    run: { type: 'string' }, status: { type: 'string' }, check_run_exit: { type: 'integer' },
    check_run_named: { type: 'string' }, manifest_run_ok: { type: 'boolean' },
    note: { type: 'string' },
  },
  required: ['run', 'status'],
}
const CREATE_SCHEMA = {
  type: 'object',
  properties: { exit: { type: 'integer' }, ok: { type: 'boolean' }, created: { type: 'boolean' }, reason: { type: 'string' }, detail: { type: 'string' }, message: { type: 'string' }, runs: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, number: { type: 'string' }, dir: { type: 'string' } }, required: ['id', 'number', 'dir'] } } },
  required: ['exit', 'ok', 'runs'],
}
const GATE_SCHEMA = {
  type: 'object',
  properties: {
    criteria: { type: 'array', items: { type: 'object', properties: { index: { type: 'integer' }, text: { type: 'string' }, held: { type: 'boolean' }, evidence: { type: 'string' }, cause: { type: 'string', enum: ['environment', 'criterion'] }, baseline: { type: 'string' }, kind: { type: 'string', enum: ['replayed', 'recorded', 'read', 'interpretive'] } }, required: ['index', 'text', 'held', 'evidence'] } },
    canonical_discharge: { type: 'object', properties: { held: { type: 'boolean' }, evidence: { type: 'string' } }, required: ['held', 'evidence'] },
  },
  required: ['criteria', 'canonical_discharge'],
}
const PATH_SCHEMA = {
  type: 'object',
  properties: { exit: { type: 'integer' }, path: { type: 'string' }, message: { type: 'string' } },
  required: ['exit'],
}
const PREP_SCHEMA = {
  type: 'object',
  properties: { exit: { type: 'integer' }, plan: { type: 'object' }, digest: { type: 'string' }, message: { type: 'string' } },
  required: ['exit'],
}
// The plan of a child crosses a model hop (the bookkeeping agent returns it), so the script checks it against the digest
// the generator printed: sorted keys, no whitespace, FNV-1a over the UTF-16 code units. Same function as complete_wave.py's
// canonical_json() and digest_of(); a test plays both on the same plan.
const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v !== null && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v)
const digestOf = (text) => {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0 }
  return h.toString(16).padStart(8, '0')
}
const PRG = PLAN.prg_file
const WAVE = PLAN.wave_file
// numbered progress groups (2.22.0): every agent is created under a phase whose title starts with a zero-padded number, so a UI that sorts groups
// alphabetically shows them in execution order. `PH` is the default group; a call that runs in parallel with others passes its own.
const pad = (n, w = 2) => String(n).padStart(w, '0')
let PH = null
const ag = (prompt, o, ph) => { const p = ph === undefined ? PH : ph; return callAgent(prompt, p ? { ...o, phase: p } : o) }
const phaseTitle = (pid) => { const m = /(\d+)/.exec(String(pid)); return `${m ? pad(m[1]) : '00'} · phase ${pid}` }
const results = []
const findings = []

// every stop writes an escalation entry first (complete-wave, 'Record'), then returns the blocked state
const stop = async (reason, detail) => {
  await ag(entryPrompt('escalation', `workflow stopped, state blocked: ${reason} ` + JSON.stringify(detail)), opt('bookkeeping', { ...lf('entry'), label: 'prg-escalation' }))
  return { state: 'blocked', reason, detail, results, findings }
}
function entryPrompt(what, text) {
  return (ROOT +
  `Append one dated line to the Log section of ${PRG} (use today's date from \`date +%F\`; add it after the last Log line, before "## Findings"). ` +
  `Write exactly this text after "- <date>: " and change nothing else in the file:\n\n${text}\n\n` +
  `Return the word done.${STAND_IN_NOTE}`)
}

const runBrief = (r) => ROOT +
  `Execute run ${r.number} of wave ${PLAN.wave} (${PLAN.slug}) end to end by invoking the run-management:complete-run skill.\n` +
  `Run: ${r.number}, slug ${r.slug}, directory ${r.dir} (it already exists; use it as given, never allocate a number).\n` +
  `Focus: ${r.focus}\n` +
  `Read the wave plan ${WAVE}, your run's documents and the repository yourself; the files win over this brief.\n` +
  `FIRST read ${r.dir}/run-${r.number}-${r.slug}.md. If its status is completed, cancelled or superseded, change nothing and return it. Otherwise continue from the documents already there; never draft over finished work.\n` +
  `You are a leaf agent: you have no Agent tool and no Workflow tool, so every task of the run executes inline in you; a task's results line in the pln says "inline (leaf)". ` +
  `A hard_judgment task stays inline in you regardless.\n` +
  `You must NOT write these wave files: ${WAVE} and ${PRG}. Findings that belong to the wave go in your result (wave_findings).\n` +
  `Carry wave: ${PLAN.wave} into the frontmatter of every prd, tdd, pln and prg file you draft.\n` +
  `Non-negotiables of complete-run: every stage of your document profile runs, including the review passes and Stage 11; never report success you have not checked; ` +
  `run \`python3 "${PLAN.check_script}" --as-completed ${r.dir}\` before declaring completed and return its exit code in check_run_exit. Stay within the repository and its safety rules (no commit, no destructive git, no secrets).\n` +
  `Return status as read from ${r.dir}/run-${r.number}-${r.slug}.md and status_file as that path.`

// run scope (PLAN.run_workflows): instead of one run-executor agent, a fresh leaf agent runs the generator for the run's design
// workflow, the wave script runs the generated file with workflow({scriptPath}) (one level), then the same for implement once a pln
// exists. The agent returns only the PATH of the file the generator wrote: no plan crosses a model hop (a 15-task plan is ~40 KB and a
// copy by a haiku agent failed its digest three times in a row, wave 005). A scriptPath is refused from a session whose working
// directory is elsewhere (workflow() reads a path only from the working directory or an added directory, issue #34); then the child is
// handed over BY NAME (PLAN.child_workflows) with the plan as args, copied by the agent and checked against its digest, up to three
// tries. Exit 3 of the generator means nothing to generate (all stages logged, no pln, all tasks done).
// the commit trailer (PLAN.commit_trailer, resolved at generation) goes to every command below that commits and to each child generation, which carries it into its own commits
const shq = (x) => `'${String(x).replaceAll("'", "'\\''")}'`
const trailerFlag = () => PLAN.commit_trailer ? ` --commit-trailer ${shq(PLAN.commit_trailer)}` : ''
const runFlags = (r) => `--profile ${PLAN.cost_profile}${r.delegation === 'hard_judgment' ? ' --hard' : ''}${PLAN.commit_tasks ? ' --commit-tasks' : ''}${trailerFlag()}${PLAN.leaf_mode ? ' --leaf-agents ' + PLAN.leaf_mode : ''}${PLAN.autonomy_override ? " --autonomy-override '" + PLAN.autonomy_override.replaceAll("'", "'\\''") + "'" : ''}${PLAN.stand_in ? ' --stand-in' + (PLAN.stand_in_command ? ` --stand-in-command '${PLAN.stand_in_command}'` : '') : ''}`
const pathBrief = (r, stage) => ROOT +
  `Run exactly this command from the repository root and report its result; do nothing else and edit nothing yourself:\n` +
  `python3 "${PLAN.generator_script}" run ${r.dir} --stage ${stage} ${runFlags(r)}\n` +
  `Exit 0: stdout is one line, the absolute path of the file it wrote; return exit 0 and that path in path, exactly as printed. ` +
  `Exit 3: nothing to generate; return exit 3 and its message. Any other exit: return the exit code and its stderr in message.`
const prepBrief = (r, stage) => ROOT +
  `Run exactly this command from the repository root and report its result; do nothing else and edit nothing yourself:\n` +
  `python3 "${PLAN.generator_script}" run ${r.dir} --stage ${stage} ${runFlags(r)} --args\n` +
  `Exit 0: stdout has two lines. Line 1 is the plan as one line of JSON; return it, parsed, in plan, copied exactly (change nothing, drop nothing). Line 2 reads "digest " and 8 hex digits; return those 8 digits in digest. Return exit 0 with them. ` +
  `Exit 3: nothing to generate; return exit 3 and its message. Any other exit: return the exit code and its stderr in message.`
// the plan by name, copied by an agent and checked against its digest; returns {plan} or {failed}
async function planByCopy(r, stage) {
  const name = (PLAN.child_workflows || {})[stage]
  let p = null, got = null, first = null
  for (let attempt = 1; attempt <= 3; attempt++) {
    p = await ag(prepBrief(r, stage), opt('bookkeeping', { ...lf('script'), label: `prepare-${stage}-${r.id}${attempt > 1 ? '-try' + attempt : ''}`, schema: PREP_SCHEMA }))
    if (!p || (p.exit !== 0 && p.exit !== 3) || p.exit === 3) break
    got = p.plan && typeof p.plan === 'object' ? digestOf(canon(p.plan)) : null
    if (!name || (got !== null && got === p.digest)) break
  }
  if (!p || (p.exit !== 0 && p.exit !== 3)) { findings.push({ run: r.id, stage, prepare_failed: p ? { exit: p.exit, message: p.message } : null }); return { failed: `${stage}: the plan could not be prepared (exit ${p ? p.exit : 'none'}) ${p && p.message ? p.message : ''}`.trim() } }
  if (p.exit === 3) return { nothing: true }
  if (!name || got === null || got !== p.digest) {
    findings.push({ run: r.id, stage, prepare_failed: { reason: !name ? 'no child workflow name in the plan' : 'plan digest mismatch after 3 tries', expected: p.digest || null, got } })
    return { failed: `${stage}: ${!name ? 'no child workflow name in the plan' : 'plan digest mismatch after 3 tries'}` }
  }
  return { name, plan: p.plan }
}
async function runViaWorkflows(r) {
  let state = ''
  for (const stage of ['design', 'implement']) {
    const q = await ag(pathBrief(r, stage), opt('bookkeeping', { ...lf('script'), label: `prepare-${stage}-${r.id}`, schema: PATH_SCHEMA }))
    if (!q || (q.exit !== 0 && q.exit !== 3)) { findings.push({ run: r.id, stage, prepare_failed: q ? { exit: q.exit, message: q.message } : null }); return { failed: `${stage}: the generator failed (exit ${q ? q.exit : 'none'}) ${q && q.message ? q.message : ''}`.trim() } }
    if (q.exit === 3) continue
    let res = null
    if (q.path) {
      try { res = await workflow({ scriptPath: q.path }) } catch (e) {
        const msg = String((e && e.message) || e)
        if (!/scriptPath/.test(msg)) { findings.push({ run: r.id, stage, child_error: msg }); return { failed: `${stage} workflow threw: ${msg}` } }
        res = null  // the path was refused: by name below
      }
    }
    if (res === null) {
      const c = await planByCopy(r, stage)
      if (c.nothing) continue
      if (c.failed) return { failed: c.failed }
      try { res = await workflow(c.name, c.plan) } catch (e) { findings.push({ run: r.id, stage, child_error: String((e && e.message) || e) }); return { failed: `${stage} workflow threw: ${String((e && e.message) || e)}` } }
    }
    if (res && (res.state === 'awaiting-commit' || res.state === 'awaiting-operator')) { findings.push({ run: r.id, stage, [res.state.replace('-', '_')]: res }); return { awaiting: res.state.slice(9), run: r.number, stage, tasks: res.tasks } }
    if (res && res.state === 'awaiting-human') { findings.push({ run: r.id, stage, awaiting_human: res }); return { awaiting: true, run: r.number, stage, tasks: res.tasks } }
    if (!res || (res.state !== 'done' && res.state !== 'nothing-to-do')) {
      findings.push({ run: r.id, stage, child: res || null })
      return { failed: res ? `${stage} workflow returned ${res.state}: ${res.reason || ''} ${JSON.stringify(res.detail === undefined ? '' : res.detail)}`.trim() : `${stage} workflow returned nothing` }
    }
    state = `${stage}: ${res.state}`
  }
  return { run: r.number, status: state || 'nothing-to-do', status_file: `${r.dir}/run-${r.number}-${r.slug}.md` }
}

const standInBrief = (r) => ROOT +
  `STAND-IN TEST run ${r.number} of wave ${PLAN.wave}. Do only this: in the file ${r.dir}/run-${r.number}-${r.slug}.md ` +
  (PLAN.stand_in_command ? `first run the shell command \`${PLAN.stand_in_command.replaceAll('{n}', r.number)}\`, then ` : '') +
  `if its status line already reads completed change nothing, otherwise set the frontmatter line "status:" to "completed". ` +
  `Return run, the status now in the file, and status_file.`

const verifyBrief = (r) => ROOT + (
  PLAN.stand_in
    ? `STAND-IN TEST. Read ${r.dir}/run-${r.number}-${r.slug}.md and return run ${r.number} and the value of its frontmatter status line. Do not edit anything.`
    : `Independent verification of run ${r.number} (wave ${PLAN.wave}); you did not execute it and must not trust any report of it.\n` +
      `1. Read ${r.dir}/run-${r.number}-${r.slug}.md and return its frontmatter status.\n` +
      `2. Run \`python3 "${PLAN.check_script}" --as-completed ${r.dir}\` yourself; return its exit code in check_run_exit and, if it is not 0, the item it names in check_run_named.\n` +
      `3. If the run has a pln-${r.number}-*.md, add the pln's execution_manifest status to note.\n` +
      (r.created ? `4. This run was just created by the workflow: confirm the directory exists and that the manifest ${WAVE} holds \`run: ${r.number}\` on this run's line; return manifest_run_ok.\n` : '') +
      `Edit nothing.`)

const COMMIT_RUN_SCHEMA = {
  type: 'object',
  properties: { run: { type: 'string' }, committed: { type: 'boolean' }, nothing: { type: 'boolean' }, commit: { type: 'string' }, files: { type: 'array', items: { type: 'string' } },
    action: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' }, wip_ref: { type: 'string' }, reason: { type: 'string' }, detail: { type: 'string' },
    left_out: { type: 'array', items: {} }, absorbed: { type: 'array', items: {} }, kept: { type: 'array', items: {} }, policy: { type: 'string' },
    repos: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, path: { type: 'string' }, state: { type: 'string' }, commit: { type: 'string' }, wip_ref: { type: 'string' }, branch: { type: 'string' }, ref: { type: 'string' }, sha: { type: 'string' }, reason: { type: 'string' }, detail: { type: 'string' } } } },
    exit: { type: 'integer' }, message: { type: 'string' } },
  required: ['run', 'exit'],
}
const START_SCHEMA = {
  type: 'object',
  properties: { exit: { type: 'integer' }, ok: { type: 'boolean' }, recorded: { type: 'boolean' }, reason: { type: 'string' }, detail: { type: 'string' }, already_recorded: { type: 'boolean' }, repos: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, path: { type: 'string' }, state: { type: 'string' }, commit: { type: 'string' }, wip_ref: { type: 'string' }, branch: { type: 'string' }, ref: { type: 'string' }, sha: { type: 'string' }, reason: { type: 'string' }, detail: { type: 'string' } } } }, message: { type: 'string' } },
  required: ['exit', 'ok'],
}
// only with PLAN.commit_runs: records where the run begins (HEAD and branch) before any agent of the run writes outside the wave folder
const startRunBrief = (r) => ROOT + ONE_TASK +
  `Run this command from the repository root and return what it printed as JSON: \`python3 "${PLAN.generator_script}" start-run ${PLAN.wave_dir} --run ${r.id} --json\`. ` +
  `Return exit (the command's exit code), ok, recorded, already_recorded, reason, detail, repos exactly as printed (recorded or already_recorded is true when the command recorded or kept a start point); if the exit code is not 0 and nothing was printed as JSON put the command's error output in message. ` +
  `Do not run any other git command and do not edit anything.`
const commitRunCommand = (r) => `python3 "${PLAN.generator_script}" commit-run ${PLAN.wave_dir} --run ${r.id}${trailerFlag()} --apply`
// a run commit is a success when the command exited 0 and either made a commit (committed, squashed) or found nothing to commit
const commitRunOk = (c) => c.exit === 0 && (c.committed || c.nothing || c.action === 'squashed' || c.action === 'committed')
// the per-repository report of start-run, commit-lane and commit-run (a repos map in the settings): name, path, state and, when present, the commit, the wip ref and the reason of each repository, in map order
const reposLog = (repos) => (Array.isArray(repos) ? repos : []).map((x) => {
  const o = {}
  for (const k of ['name', 'path', 'state', 'branch', 'ref', 'sha', 'commit', 'wip_ref', 'reason', 'detail']) if (x && x[k] !== undefined && x[k] !== null && x[k] !== '') o[k] = x[k]
  return o
})
// ' Repositories: repo-a committed, repo-b refused, ...' when the report lists any, else nothing
const reposText = (repos) => {
  const l = reposLog(repos)
  return l.length ? ` Repositories: ${l.map((x) => `${x.name || x.path} ${x.state || 'unknown'}`).join(', ')}.` : ''
}
// what the prg keeps of a run commit report: the action, the policy, the hash, the wip ref and, when present, what was absorbed or left out
const commitRunLog = (c) => {
  const o = { id: c.id, exit: c.exit }
  for (const k of ['action', 'policy', 'commit', 'wip_ref', 'reason', 'detail', 'message']) if (c[k] !== undefined && c[k] !== null && c[k] !== '') o[k] = c[k]
  for (const k of ['absorbed', 'left_out']) if (Array.isArray(c[k]) && c[k].length) o[k] = c[k]
  const rl = reposLog(c.repos)
  if (rl.length) o.repos = rl
  return o
}
const commitRunStopText = (r, c) => `wave workflow stopped, state awaiting-commit: ` + JSON.stringify(commitRunLog(c)) +
  `. Reason ${c.reason || 'none given'}${c.detail ? ' (' + c.detail + ')' : c.message ? ' (' + c.message + ')' : ''}.${reposText(c.repos)} This run is completed and verified; the workflow did not change its files or its commits beyond what is listed. ` +
  `The commit can be retried with \`${commitRunCommand(r)}\`; a rerun of the workflow is safe and does not execute the run again.`
// only with PLAN.commit_runs (commit: per-run): the script decides the files and the refusals, this agent runs one command and reports it
const commitRunBrief = (r) => ROOT + ONE_TASK +
  `Run this command from the repository root and return what it printed as JSON: \`python3 "${PLAN.generator_script}" commit-run ${PLAN.wave_dir} --run ${r.id}${trailerFlag()} --apply --json\`. ` +
  `Return run ${r.id}, exit (the command's exit code), committed, nothing, commit, files, action, before, after, wip_ref, reason, detail, left_out, absorbed, kept, policy, repos exactly as printed; if the exit code is not 0 put the command's error output in message. ` +
  `The command writes the commit message, trailer included: do not amend, rewrite or add to it, and do not change a trailer to match your own session. Do not run any other git command and do not edit anything.`
const commitRunOf = async (r) => {
  const c = await ag(commitRunBrief(r), opt('bookkeeping', { ...lf('script'), label: `commit-run-${r.id}`, schema: COMMIT_RUN_SCHEMA }))
  return { id: r.id, ...(c || { exit: -1, message: 'the commit agent returned nothing' }) }
}

// the script numbers the run, makes its directory and status file and writes the number into the manifest, then reads both back; the agent only runs it
const createBrief = (r) => ROOT + ONE_TASK +
  `Run this command from the repository root and return what it printed as JSON: \`python3 "${PLAN.generator_script}" create-run "${PLAN.wave_dir}" --run ${r.id} --json\`. ` +
  `Return exit (the command's exit code), ok, created (true or false, always), reason, detail and runs exactly as printed; if the exit code is not 0 and nothing was printed as JSON put the command's error output in message and return runs as an empty list. ` +
  `Do not create or edit any file yourself and do not run any other command.${STAND_IN_NOTE}`

// the tree identifier of Stage 11 (complete-run/SKILL.md owns the recipe): the working tree as it stands, read through a temporary index, without the wave's folder
const TREE_REPOS = (PLAN.repos || []).filter((e) => e && e.path)
const TREE_MULTI = TREE_REPOS.length > 0 && !(TREE_REPOS.length === 1 && TREE_REPOS[0].path === '.')
// with a repos map the recipe runs once per listed repository (a change in any of them changes the identifier), the root one without the folder
// the pathspec that leaves the wave's folder out of one repository's tree: its path from that repository's root, nothing when the folder lives in another repository
const treeExclude = (e, folder) => { const f = String(folder).replace(/\/+$/, ''), p = e.path.replace(/\/+$/, ''); const rel = p === '.' ? f : (f.startsWith(p + '/') ? f.slice(p.length + 1) : ''); return rel ? ` ${shq(':(exclude)' + rel)}` : '' }
const TREE_ONE = (e) => `T=$(mktemp -d) && GIT_INDEX_FILE=$T/index git -C ${shq(e.path)} add -A -- .${treeExclude(e, PLAN.wave_dir)} && echo ${e.name}=$(GIT_INDEX_FILE=$T/index git -C ${shq(e.path)} write-tree)`
const TREE_NOTE = TREE_MULTI ? ` The tree of this run is one hash per listed repository (${TREE_REPOS.map((e) => e.name).join(', ')}), written <name>=<40 hex> and joined by commas without spaces; a recorded line equals the current tree only when every repository's hash is equal.` : ''
const TREE_CMD = TREE_MULTI ? TREE_REPOS.map(TREE_ONE).join(' ; ') : `T=$(mktemp -d) && GIT_INDEX_FILE=$T/index git add -A -- .${treeExclude({ path: '.' }, PLAN.wave_dir)} && GIT_INDEX_FILE=$T/index git write-tree`

const gateBrief = (g) => ROOT +
  `Verify the gate of phase ${g.phase} of wave ${PLAN.wave} against real evidence, per complete-wave 'Verify the gate'. Plan: ${WAVE}. You did not execute the runs.\n` +
  `For each criterion run the command, read the file or inspect the artifact, and say in evidence what you actually did; a criterion you cannot check mechanically is verified by inspection and the evidence says so. ` +
  `Also set kind in the same entry as held and evidence, naming how you checked that criterion: "replayed" when you ran the command or check in this gate and read its result now; "recorded" when you accepted a result from a line already in a prg in place of a rerun; "read" when you read a file, a diff, a grep output or a list of test names without running what the criterion states (a test whose name you read is read, not replayed); "interpretive" when it is your own judgment from text or code that no mechanical check settles. When you checked one criterion two ways, set the weaker kind and name both in evidence. The kind classifies, it does not replace the account in evidence, and it changes nothing about held. ` +
  `held is true only if the criterion holds as written. Return exactly one entry per criterion in criteria, each carrying the number of its criterion in index (1 to ${g.criteria.length}); the canonical discharge goes only in canonical_discharge, never as a further entry. ` +
  `When a command fails, rerun an unchanged existing check of the same project as a baseline and say in evidence the result per project and the baseline; set cause to "environment" when the baseline fails the same way or the set of failing tests changes between reruns, "criterion" when the criterion itself does not hold, and baseline to the check you ran. ` +
  `A criterion that is a run of the repository's full test suite may be met by a green already recorded: each run of the phase (${g.runs.join(', ')}) may hold in its prg under ${PLAN.wave_dir}/run/ a line "- <date>: Full suite: command <command>; tree <40 hex>; outcome <pass|fail>; duration <n>s". Compute the current tree with \`${TREE_CMD}\` (the wave's folder is left out of the tree on purpose).${TREE_NOTE} ` +
  `Accept a recorded line whose command covers the criterion's command and whose tree equals the current one, with outcome pass: cite its date, command and tree in evidence in place of a rerun. A command covers the criterion's when it is the same command or when it lists the criterion's command, unchanged and with the same flags, as one of its steps (a recorded command may chain several, joined by && or ;), so a longer recorded command is not a reason to rerun; a narrower one (fewer targets, a filter, a skipped step) does not cover it. Rerun the command yourself when the tree differs, when the command is live (it calls a paid or remote service), networked, seeded (a random or clock seed) or known to be unstable, when the recorded outcome is not pass, or when no line matches. End-to-end, byte-identity and live criteria are yours to run unless a recorded line lists that command as a step. ` +
  `Criteria, in order:\n` + g.criteria.map((c, i) => `${i + 1}. ${c}`).join('\n') + '\n' +
  `Then the canonical discharge of this phase's runs (${g.runs.join(', ')}): each either discharged its CI-arc-n/CI-dom-n items or answered "none" with a reason, in the TDD's Canonical Impact section or, for a single-document run, in its own body. ` +
  `Silence or a bare "none" is not held. Edit nothing.${STAND_IN_NOTE}` +
  (PLAN.stand_in ? ` For this stand-in test the runs carry no documents: report the canonical discharge as held true with the evidence "stand-in test, not assessed".` : '')

if (PLAN.steps.length === 0) {
  return PLAN.blocked.length
    ? await stop('nothing can run: unsatisfied dependencies', PLAN.blocked)
    : { state: 'nothing-to-do', note: 'every run of this scope is completed', results }
}

for (const step of PLAN.steps) {
  PH = phaseTitle(step.phase)
  if (!['run', 'verify', 'gate', 'commit'].includes(step.kind)) return await stop('unknown step kind', `${step.kind}`)
  if (step.kind === 'commit') {
    // a run completed and verified whose run commit was not made (a cut after its verification entry): commit it, never run or verify it again
    const commits = []
    for (const r of step.runs) commits.push(await commitRunOf(r))
    const text = `commit step for ${step.runs.map((r) => r.id).join('+')} (completed and logged earlier, run commit not yet made): run commits: ${JSON.stringify(commits.map(commitRunLog))}`
    const logged = await ag(entryPrompt('commit', text.replace(/result/gi, 'outcome').replace(/verif/gi, 'check')), opt('bookkeeping', { ...lf('entry'), label: `prg-commit-${step.phase}` }))
    if (!logged) return await stop('commit entry not written to the prg', step.phase)
    const refused = commits.findIndex((c) => !commitRunOk(c))
    if (refused >= 0) {
      findings.push({ phase: step.phase, run_commit: [commits[refused]] })
      await ag(entryPrompt('awaiting', commitRunStopText(step.runs[refused], commits[refused])), opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-commit-${step.phase}` }))
      return { state: 'awaiting-commit', waiting: [commits[refused]], results, findings }
    }
    continue
  }
  if (step.kind === 'verify') {
    // runs recorded completed whose verification entry is missing from the prg (a cut): verify only, never re-run
    const checked = await parallel(step.runs.map((r) => () => ag(verifyBrief(r), PLAN.stand_in
      ? { label: `verify-${r.id}`, schema: VERIFY_SCHEMA, model: 'haiku', effort: 'low' }
      : { label: `verify-${r.id}`, schema: VERIFY_SCHEMA, model: r.verify.model, effort: r.verify.effort, ...ro })))
    const bad = []
    step.runs.forEach((r, i) => {
      const v = checked[i]
      results.push({ run: r.id, number: r.number, reported: 'completed (earlier session)', verified: v })
      if (!v) bad.push(`${r.id}: verification agent returned nothing`)
      else if (v.status !== 'completed') bad.push(`${r.id}: status on disk is ${v.status}`)
      else if (!PLAN.stand_in && v.check_run_exit !== 0) bad.push(`${r.id}: check_run exit ${v.check_run_exit} ${v.check_run_named || ''}`)
    })
    if (bad.length) return await stop('completed run not verified', bad)  // no result entry on failure: a regeneration retries it
    // commit: per-run: a run cut between its verification and its commit is committed here (nothing to commit is success), one after the other
    const commits = []
    if (PLAN.commit_runs) for (const r of step.runs) commits.push(await commitRunOf(r))
    const logged = await ag(entryPrompt('result', `verification-only result for ${step.runs.map((r) => r.id).join('+')} (completed before a cut, no verification entry in this log): ` + JSON.stringify(step.runs.map((r, i) => ({ id: r.id, verified: checked[i] }))) + (PLAN.commit_runs ? `; run commits: ${JSON.stringify(commits.map(commitRunLog))}` : '')),
      opt('bookkeeping', { ...lf('entry'), label: `prg-verify-${step.phase}` }))
    if (!logged) return await stop('verification entry not written to the prg', step.phase)
    const refused = commits.findIndex((c) => !commitRunOk(c))
    if (refused >= 0) {
      findings.push({ phase: step.phase, run_commit: [commits[refused]] })
      await ag(entryPrompt('awaiting', commitRunStopText(step.runs[refused], commits[refused])), opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-commit-${step.phase}` }))
      return { state: 'awaiting-commit', waiting: [commits[refused]], results, findings }
    }
    continue
  }
  if (step.kind === 'gate') {
    const g = await ag(gateBrief(step), { ...lf('check'), label: `gate-${step.phase}`, schema: GATE_SCHEMA, model: step.model, effort: step.effort })
    if (!g) return await stop('gate agent returned nothing', step.phase)
    results.push({ gate: step.phase, result: g })
    const logged = await ag(entryPrompt('gate', `gate ${step.phase} verified by a fresh agent: ` + JSON.stringify(g)), opt('bookkeeping', { ...lf('entry'), label: `prg-gate-${step.phase}` }))
    // criteria are compared by position and count, never by the text the agent returned (it may reword; it stays in the prg entry as display)
    // matched by the index the agent gives each entry; an entry with no index, one above the count or a repeated one is ignored (it stays in the prg entry)
    const byIdx = {}
    for (const c of g.criteria) if (Number.isInteger(c.index) && c.index >= 1 && c.index <= step.criteria.length && !byIdx[c.index]) byIdx[c.index] = c
    const unmet = []
    step.criteria.forEach((text, i) => {
      const c = byIdx[i + 1]
      if (!c) unmet.push(`criterion ${i + 1} not returned by the gate agent: ${text}`)
      else if (!c.held) unmet.push(`criterion ${i + 1} not held (${c.cause || 'cause not given'}): ${text}. ${c.evidence}${c.baseline ? ' Baseline: ' + c.baseline : ''}`)
    })
    if (!logged) unmet.push('gate entry not written to the prg')
    if (!g.canonical_discharge.held) unmet.push('canonical discharge')
    if (unmet.length) return await stop('gate unmet', { phase: step.phase, unmet })
    continue
  }
  const r = step.run
  const entered = await ag(entryPrompt('dispatch', `step ${step.n} (phase ${step.phase}) = ${r.id}; cost profile ${PLAN.cost_profile}; overrides of declared tiers: ${(PLAN.overrides || []).length ? PLAN.overrides.join(' | ') : 'none'}; autonomy override: ${PLAN.autonomy_override ? PLAN.autonomy_override : 'none'}; tiers: ${r.id} ${r.delegation} (${r.model}, effort ${r.effort}); runs execute one after another in this worktree; one leaf agent per run (${PLAN.stand_in ? 'stand-in' : 'run-management:run-executor'}); written before dispatch by the generated workflow.`),
    opt('bookkeeping', { ...lf('entry'), label: `prg-dispatch-${step.n}` }))
  if (!entered) return await stop('dispatch entry not written; nothing was dispatched', step.n)
  if (!r.number) {
    const c = await ag(createBrief(r), opt('create', { ...lf('script'), label: `create-${step.n}-${r.id}`, schema: CREATE_SCHEMA }))
    if (!c) return await stop('run creation returned nothing', [r.id])
    if (c.exit !== 0 || !c.ok || typeof c.created !== 'boolean') return await stop('run creation refused', [{ id: r.id, exit: c.exit, reason: c.reason || (typeof c.created !== 'boolean' ? 'created-not-reported' : ''), detail: c.detail || c.message || '' }])
    const m = (c.runs || []).find((x) => x.id === r.id)
    if (m) { r.number = m.number; r.dir = m.dir; r.created = c.created === true }
    if (!r.number) return await stop('run creation incomplete', [r.id])
  }
  // commit: per-run: the start point of the run is recorded before any agent of the run executes; a refusal stops the wave and the run is not executed
  if (PLAN.commit_runs) {
    const s = await ag(startRunBrief(r), opt('bookkeeping', { ...lf('script'), label: `start-run-${r.id}`, schema: START_SCHEMA }))
    // the command prints recorded or already_recorded when it ran and succeeded: an agent that returned exit 0 and ok without either did not run it
    if (!s || s.exit !== 0 || !s.ok || !(s.recorded || s.already_recorded)) {
      const refusal = { id: r.id, exit: s ? s.exit : -1, reason: (s && s.reason) || (s ? (s.exit === 0 && s.ok ? 'start-run-not-run' : '') : 'the start agent returned nothing'), detail: (s && (s.detail || s.message)) || '' }
      const startRepos = reposLog(s && s.repos)
      if (startRepos.length) refusal.repos = startRepos
      findings.push({ step: step.n, start_run: refusal })
      await ag(entryPrompt('awaiting', `wave workflow stopped, state awaiting-operator: start-run refused for ${r.id}: ` + JSON.stringify(refusal) +
        `. The run was not executed and nothing was written but this entry.${reposText(refusal.repos)}` +
        (refusal.reason === 'dirty-tree' ? ` The tree holds changes outside the wave folder (partial work of this run, or a change made after the workflow was generated): commit them by hand by path, then regenerate.` : ` Fix the cause named above, then regenerate.`)),
        opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-operator-${step.n}` }))
      return { state: 'awaiting-operator', waiting: [refusal], results, findings }
    }
  }
  const ran = await (PLAN.run_workflows
    ? runViaWorkflows(r)
    : PLAN.stand_in
    ? ag(standInBrief(r), { label: `run-${r.id}`, schema: RUN_SCHEMA, model: 'haiku', effort: 'low' })
    : ag(runBrief(r), { label: `run-${r.id}`, schema: RUN_SCHEMA, agentType: 'run-management:run-executor', model: r.model, effort: r.effort }))
  // a run that stopped for a human, an operator or a commit: logged before any verification agent is dispatched, the wave stops with the same state
  const waitingOf = () => [{ run: r.id, number: ran.run, stage: ran.stage, tasks: ran.tasks }]
  if (ran && ran.awaiting === 'operator') {
    const waiting = waitingOf()
    await ag(entryPrompt('awaiting', `wave workflow stopped, state awaiting-operator: ` + JSON.stringify(waiting) + `. A task agent did not start its task and wrote nothing; the tasks are still pending. Read the reasons in the run's prg, fix the cause (often: launch right after a neutral message), then regenerate.`),
      opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-operator-${step.n}` }))
    return { state: 'awaiting-operator', waiting, results, findings }
  }
  if (ran && ran.awaiting === 'commit') {
    const waiting = waitingOf()
    await ag(entryPrompt('awaiting', `wave workflow stopped, state awaiting-commit: ` + JSON.stringify(waiting) + `. The tasks' work is on disk and a check needs it committed: the lane commit was refused or not made (the reason is in each task's entry of the run's prg), and the workflow commits nothing else by itself. ` +
        `Commit the pending tasks' files by path with \`python3 "${PLAN.generator_script}" commit-lane ${PLAN.wave_dir} --run ${r.id} --label 'tasks …'${trailerFlag()} --apply\` (add one --path per file), then regenerate; the tasks are still pending and the next generation resumes them.`),
      opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-commit-${step.n}` }))
    return { state: 'awaiting-commit', waiting, results, findings }
  }
  if (ran && ran.awaiting) {
    const waiting = waitingOf()
    await ag(entryPrompt('awaiting', `wave workflow stopped, state awaiting-human: ` + JSON.stringify(waiting) + `. The run's own prg names the tasks and how to lift the gate (--autonomy-override with a reason, or provide the validation); regenerate after the decision.`),
      opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-${step.n}` }))
    return { state: 'awaiting-human', waiting, results, findings }
  }
  const v = await ag(verifyBrief(r), PLAN.stand_in
    ? { label: `verify-${r.id}`, schema: VERIFY_SCHEMA, model: 'haiku', effort: 'low' }
    : { label: `verify-${r.id}`, schema: VERIFY_SCHEMA, model: r.verify.model, effort: r.verify.effort, ...ro })
  results.push({ run: r.id, number: r.number, reported: ran && ran.status, verified: v })
  let bad = null
  if (!ran) bad = `${r.id}: run agent returned nothing`
  else if (ran.failed) bad = `${r.id}: ${ran.failed}`
  else if (!v) bad = `${r.id}: verification agent returned nothing`
  else if (v.status !== 'completed') bad = `${r.id}: status on disk is ${v.status}`
  else if (!PLAN.stand_in && v.check_run_exit !== 0) bad = `${r.id}: check_run exit ${v.check_run_exit} ${v.check_run_named || ''}`
  else if (r.created && !PLAN.stand_in && v.manifest_run_ok !== true) bad = `${r.id}: the manifest does not hold the created run number`
  // commit: per-run: a run verified completed is committed by path before its result is logged
  let commitRun = null
  if (PLAN.commit_runs && !bad) {
    commitRun = await commitRunOf(r)
  }
  // a verified run is logged as `step N result for W-x: [...]`; a run whose verification failed is logged as `step N: W-x NOT verified (<why>): [...]`
  // with the word "result" replaced everywhere, so no reader that looks for "result" and "verif" takes it for a verification entry (wave 016, W-1)
  const entryJson = JSON.stringify([{ id: r.id, reported: ran && ran.status, verified: v }]) + (PLAN.commit_runs ? `; run commits: ${JSON.stringify(commitRun ? [commitRunLog(commitRun)] : [])}` : '')
  await ag(entryPrompt('result', bad
    ? `step ${step.n}: ${r.id} NOT verified (${bad}): ${entryJson}`.replace(/result/gi, 'outcome')
    : `step ${step.n} result for ${r.id}: ${entryJson}`),
    opt('bookkeeping', { ...lf('entry'), label: `prg-result-${step.n}-${r.id}` }))
  if (bad) return await stop('run not verified completed', [bad])
  if (commitRun && !commitRunOk(commitRun)) {
    findings.push({ step: step.n, run_commit: [commitRun] })
    await ag(entryPrompt('awaiting', commitRunStopText(r, commitRun)),
      opt('bookkeeping', { ...lf('entry'), label: `prg-awaiting-commit-${step.n}` }))
    return { state: 'awaiting-commit', waiting: [commitRun], results, findings }
  }
}
return PLAN.blocked.length
  ? await stop('remaining runs blocked', PLAN.blocked)
  : { state: 'done', ready_to_close: true, note: 'close-out (complete-wave, Close out) is done by the launching session', results, findings }
