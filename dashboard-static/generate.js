#!/usr/bin/env node
// Opensquad Dashboard — Data generator
// Reads squad YAML + state.json + output dirs, writes index.json and index.html

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SQUADS_DIR = path.join(ROOT, 'squads');
const OUT_JSON = path.join(__dirname, 'index.json');
const OUT_HTML = path.join(__dirname, 'index.html');
const TEMPLATE = path.join(__dirname, 'template.html');

// ── Minimal YAML parser ────────────────────────────────────────────────────
function parseYaml(text) {
  try {
    // Try js-yaml from parent node_modules
    const jsyaml = require(path.join(__dirname, '..', 'node_modules', 'js-yaml'));
    return jsyaml.load(text);
  } catch (e) {
    // Fallback: minimal key:value parser
    const obj = {};
    const lines = text.split('\n');
    let currentKey = null, currentArr = null;
    for (const raw of lines) {
      const line = raw.replace(/\r$/, '');
      if (!line.trim() || line.trim().startsWith('#')) continue;
      const arrMatch = line.match(/^(\s+)-\s+(.+)$/);
      if (arrMatch && currentKey) {
        if (!obj[currentKey]) obj[currentKey] = [];
        if (Array.isArray(obj[currentKey])) obj[currentKey].push(arrMatch[2].trim());
        continue;
      }
      const kvMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_\-]*):\s*(.*)$/);
      if (kvMatch) {
        currentKey = kvMatch[1];
        const val = kvMatch[2].trim().replace(/^["']|["']$/g, '');
        if (val === '') { obj[currentKey] = null; continue; }
        if (val === 'true') { obj[currentKey] = true; continue; }
        if (val === 'false') { obj[currentKey] = false; continue; }
        if (!isNaN(val)) { obj[currentKey] = Number(val); continue; }
        obj[currentKey] = val;
      }
    }
    return obj;
  }
}

// ── Load squad YAML ────────────────────────────────────────────────────────
function loadSquadYaml(squadDir) {
  const files = ['squad.yaml', 'squad.yml'];
  for (const f of files) {
    const p = path.join(squadDir, f);
    if (fs.existsSync(p)) return parseYaml(fs.readFileSync(p, 'utf-8'));
  }
  return null;
}

// ── Load state.json ────────────────────────────────────────────────────────
function loadState(squadDir) {
  const p = path.join(squadDir, 'state.json');
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, 'utf-8')); } catch { return null; }
}

// ── Artifact type detection ────────────────────────────────────────────────
function artifactType(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (['.md', '.markdown'].includes(ext)) return 'markdown';
  if (['.json', '.csv', '.tsv', '.xml', '.yaml', '.yml'].includes(ext)) return 'data';
  if (['.mp4', '.webm', '.mov', '.avi'].includes(ext)) return 'video';
  if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(ext)) return 'image';
  if (['.html', '.htm'].includes(ext)) return 'web';
  if (['.pdf'].includes(ext)) return 'pdf';
  if (['.txt', '.log'].includes(ext)) return 'text';
  return 'file';
}

// ── Collect artifacts recursively ─────────────────────────────────────────
function collectArtifacts(dir, baseDir, squadCode, runId) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir)) {
    if (entry.startsWith('.')) continue;
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectArtifacts(full, baseDir, squadCode, runId));
    } else {
      const rel = path.relative(baseDir, full);
      // href: /artifact/<squad>/output/<run>/<rel-from-run>
      const href = `/artifact/${squadCode}/output/${runId}/${rel}`;
      results.push({
        name: entry,
        path: rel,
        type: artifactType(entry),
        size: stat.size,
        href,
      });
    }
  }
  return results;
}

// ── Resolve pipeline ───────────────────────────────────────────────────────
function resolvePipeline(yaml, squadDir) {
  if (!yaml.pipeline) return [];
  if (Array.isArray(yaml.pipeline)) return yaml.pipeline;
  if (typeof yaml.pipeline === 'object') {
    // pipeline: { entry: "..." } or pipeline: { file: "..." }
    const ref = yaml.pipeline.entry || yaml.pipeline.file;
    if (ref) {
      const p = path.resolve(squadDir, ref);
      if (fs.existsSync(p)) {
        const ext = parseYaml(fs.readFileSync(p, 'utf-8'));
        if (ext && Array.isArray(ext.steps)) return ext.steps;
        if (ext && Array.isArray(ext.pipeline)) return ext.pipeline;
      }
    }
  }
  // pipeline: "path/to/pipeline.yaml" (string)
  if (typeof yaml.pipeline === 'string') {
    const p = path.resolve(squadDir, yaml.pipeline);
    if (fs.existsSync(p)) {
      const ext = parseYaml(fs.readFileSync(p, 'utf-8'));
      if (ext && Array.isArray(ext.steps)) return ext.steps;
      if (ext && Array.isArray(ext.pipeline)) return ext.pipeline;
    }
  }
  return [];
}

// ── Icon map for agent roles ───────────────────────────────────────────────
function agentIcon(role) {
  const map = {
    strategist: '🗺️', estrategista: '🗺️',
    researcher: '🔍', pesquisador: '🔍',
    writer: '✍️', redator: '✍️',
    editor: '✂️',
    reviewer: '✅', revisor: '✅',
    designer: '🎨',
    publisher: '📢', publicador: '📢',
    composer: '🎬',
    analyst: '📊', analista: '📊',
    creator: '✨', criador: '✨',
    hook: '🎣',
    video: '🎥',
  };
  const lower = (role || '').toLowerCase();
  for (const [k, v] of Object.entries(map)) {
    if (lower.includes(k)) return v;
  }
  return '🤖';
}

// ── Process one squad ──────────────────────────────────────────────────────
function processSquad(squadCode) {
  const squadDir = path.join(SQUADS_DIR, squadCode);
  const yaml = loadSquadYaml(squadDir);
  if (!yaml) return null;

  const state = loadState(squadDir);
  const outputDir = path.join(squadDir, 'output');

  // Status
  const status = state?.status || yaml.status || 'inactive';

  // Version
  const version = state?.version || yaml.version || '1.0';

  // Pipeline
  const pipeline = resolvePipeline(yaml, squadDir);
  const normalizedPipeline = pipeline.map((step, i) => {
    // Derive a readable name from the file path when no explicit name/id exists
    let derivedName = step.name || step.id;
    if (!derivedName && step.file) {
      derivedName = path.basename(step.file, path.extname(step.file))
        .replace(/^step-\d+-/, '')
        .replace(/-/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
    }
    return {
      step: step.step ?? (i + 1),
      name: derivedName || `Step ${i + 1}`,
      agent: step.agent || step.id || '',
      type: step.type || '',
    };
  });

  // Current step (state.json uses 'step', some use 'currentStep')
  const currentStep = state?.step || state?.currentStep || null;

  // Agents — prefer state.json agents (has desk/status), fallback to agents/ dir, then yaml
  let agents = [];
  if (state && Array.isArray(state.agents) && state.agents.length > 0) {
    // state.json has full agent list with desk, status, icon
    agents = state.agents.map((ag, i) => ({
      id: ag.id,
      name: ag.name || ag.id,
      role: ag.role || ag.id,
      icon: ag.icon || agentIcon(ag.name || ag.role || ag.id),
      status: ag.status || 'idle',
      desk: ag.desk || { col: (i % 3) + 1, row: Math.floor(i / 3) + 1 },
      lastArtifact: ag.lastArtifact || null,
    }));
  } else {
    // Fallback: read .agent.md files
    let agentList = yaml.agents || [];
    const agentsDir = path.join(squadDir, 'agents');
    if (fs.existsSync(agentsDir) && agentList.length === 0) {
      const agentFiles = fs.readdirSync(agentsDir).filter(f => f.endsWith('.agent.md'));
      agentList = agentFiles.map(f => {
        const content = fs.readFileSync(path.join(agentsDir, f), 'utf-8');
        const frontmatter = content.match(/^---\n([\s\S]*?)\n---/);
        if (frontmatter) {
          const fm = parseYaml(frontmatter[1]);
          return { id: fm.id || f.replace('.agent.md',''), name: fm.name || fm.title || fm.id, icon: fm.icon || null, role: fm.role || fm.title || fm.id };
        }
        return { id: f.replace('.agent.md',''), name: f.replace('.agent.md',''), icon: null, role: f.replace('.agent.md','') };
      });
    }
    agents = agentList.map((ag, i) => ({
      id: ag.id,
      name: ag.name || ag.id,
      role: ag.role || ag.id,
      icon: ag.icon || agentIcon(ag.name || ag.role || ag.id),
      status: ag.status || 'idle',
      desk: ag.desk || { col: (i % 3) + 1, row: Math.floor(i / 3) + 1 },
      lastArtifact: null,
    }));
  }

  // Reorder desks by pipeline order (first appearance of each agent in pipeline steps).
  // Agents not referenced by any step get appended after the pipeline agents.
  const pipelineAgentOrder = [];
  const seenInPipeline = new Set();
  for (const step of normalizedPipeline) {
    const aid = step.agent;
    if (!aid || seenInPipeline.has(aid)) continue;
    if (agents.find(a => a.id === aid)) {
      pipelineAgentOrder.push(aid);
      seenInPipeline.add(aid);
    }
  }
  for (const a of agents) {
    if (!seenInPipeline.has(a.id)) pipelineAgentOrder.push(a.id);
  }
  const orderIndex = Object.fromEntries(pipelineAgentOrder.map((id, i) => [id, i]));
  agents = agents
    .slice()
    .sort((a, b) => (orderIndex[a.id] ?? 999) - (orderIndex[b.id] ?? 999))
    .map((a, i) => ({ ...a, desk: { col: (i % 3) + 1, row: Math.floor(i / 3) + 1 } }));

  // Handoff
  const handoff = state?.handoff || null;

  // Runs
  const runs = [];
  if (fs.existsSync(outputDir)) {
    const entries = fs.readdirSync(outputDir).sort().reverse();
    for (const entry of entries) {
      const runDir = path.join(outputDir, entry);
      if (!fs.statSync(runDir).isDirectory()) continue;

      // Detect versioned sub-runs (v1, v2, ...) but always collect from the
      // whole run folder so sibling files like state.json and reports show up.
      const subDirs = fs.readdirSync(runDir).filter(d => /^v\d+$/.test(d));
      if (subDirs.length > 0) {
        const versions = subDirs.sort((a, b) => Number(b.slice(1)) - Number(a.slice(1)));
        const artifacts = collectArtifacts(runDir, runDir, squadCode, entry);
        const runState = (() => {
          const statePaths = [
            path.join(runDir, 'state.json'),
            ...versions.map(v => path.join(runDir, v, 'state.json')),
          ];
          for (const sp of statePaths) {
            if (fs.existsSync(sp)) try { return JSON.parse(fs.readFileSync(sp, 'utf-8')); } catch {}
          }
          return null;
        })();
        if (artifacts.length > 0) {
          runs.push({ date: entry, version: versions.join(', '), artifacts, state: runState });
        }
      } else {
        const artifacts = collectArtifacts(runDir, runDir, squadCode, entry);
        const runState = (() => {
          const sp = path.join(runDir, 'state.json');
          if (fs.existsSync(sp)) try { return JSON.parse(fs.readFileSync(sp, 'utf-8')); } catch {}
          return null;
        })();
        if (artifacts.length > 0) {
          runs.push({ date: entry, version: null, artifacts, state: runState });
        }
      }
    }
  }

  const totalArtifacts = runs.reduce((s, r) => s + r.artifacts.length, 0);

  console.log(`  [${squadCode}] ${yaml.name || squadCode} — ${status} — ${runs.length} runs, ${totalArtifacts} artifacts`);

  return {
    code: squadCode,
    name: yaml.display_name || yaml.name || squadCode,
    description: yaml.description || '',
    status,
    version: String(version),
    pipeline: normalizedPipeline,
    currentStep,
    agents,
    handoff,
    runs,
    totalRuns: runs.length,
    totalArtifacts,
    startedAt: state?.startedAt || null,
    updatedAt: state?.updatedAt || null,
  };
}

// ── Main ───────────────────────────────────────────────────────────────────
function main() {
  console.log(`[generate] Scanning squads in: ${SQUADS_DIR}`);

  if (!fs.existsSync(SQUADS_DIR)) {
    console.error('[generate] ERROR: squads/ directory not found');
    process.exit(1);
  }

  const squadCodes = fs.readdirSync(SQUADS_DIR)
    .filter(d => fs.statSync(path.join(SQUADS_DIR, d)).isDirectory() && !d.startsWith('.'));

  console.log(`[generate] Found ${squadCodes.length} squads: ${squadCodes.join(', ')}`);

  const squads = squadCodes.map(processSquad).filter(Boolean);

  const data = {
    generatedAt: new Date().toISOString(),
    squads,
    totalSquads: squads.length,
    totalRuns: squads.reduce((s, sq) => s + sq.totalRuns, 0),
    totalArtifacts: squads.reduce((s, sq) => s + sq.totalArtifacts, 0),
    activeSquads: squads.filter(sq => ['running', 'working', 'checkpoint'].includes(sq.status)).length,
  };

  fs.writeFileSync(OUT_JSON, JSON.stringify(data, null, 2));
  console.log(`\n[generate] Wrote ${OUT_JSON}`);

  // Inject into template
  const template = fs.readFileSync(TEMPLATE, 'utf-8');
  const injected = template.replace(
    /window\.__DASHBOARD_DATA__\s*=\s*null/,
    `window.__DASHBOARD_DATA__ = ${JSON.stringify(data)}`
  );
  fs.writeFileSync(OUT_HTML, injected);
  console.log(`[generate] Wrote ${OUT_HTML}`);
  console.log('\n[generate] Done! Open index.html in a browser.');
}

main();
