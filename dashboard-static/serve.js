#!/usr/bin/env node
// Opensquad Dashboard — Static file server with artifact routing
// Usage: node serve.js [port]

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const PORT = parseInt(process.argv[2] || '3737', 10);
const STATIC_DIR = __dirname;
const SQUADS_DIR = path.join(__dirname, '..', 'squads');
const QUEUE_DIR = path.join(__dirname, '..', '_opensquad', 'queue');
const LOGS_DIR = path.join(QUEUE_DIR, 'logs');
const ACTIVE_RUNS_FILE = path.join(QUEUE_DIR, 'active-runs.json');
const PENDING_Q_DIR = path.join(QUEUE_DIR, 'pending-questions');
const ANSWERS_DIR = path.join(QUEUE_DIR, 'answers');
const PROJECT_ROOT = path.join(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function regenerateDashboardIndex() {
  const result = spawnSync(process.execPath, ['generate.js'], {
    cwd: STATIC_DIR,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.status !== 0) {
    console.error('[serve] Failed to regenerate dashboard index');
    if (result.stderr) console.error(result.stderr.trim());
    return false;
  }
  return true;
}

function safePath(base, rel) {
  const full = path.resolve(base, rel);
  if (!full.startsWith(path.resolve(base))) return null;
  return full;
}

function renderMarkdown(content, filename) {
  const escaped = content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${filename}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box }
  body { background:#0d0d12; color:#e8e6f0; font-family:'SF Mono','JetBrains Mono',monospace; padding:40px; max-width:900px; margin:0 auto; line-height:1.7 }
  pre { white-space:pre-wrap; word-break:break-word; font-size:13px }
  a { color:#00d4ff }
  .filename { font-size:11px; color:#555570; text-transform:uppercase; letter-spacing:1px; margin-bottom:24px }
</style>
</head>
<body>
<div class="filename">${filename}</div>
<pre>${escaped}</pre>
</body>
</html>`;
}

// ── Helper functions ──────────────────────────────────────────────────────────

function listSquads() {
  if (!fs.existsSync(SQUADS_DIR)) return [];
  const out = [];
  for (const code of fs.readdirSync(SQUADS_DIR)) {
    const dir = path.join(SQUADS_DIR, code);
    if (!fs.statSync(dir).isDirectory()) continue;
    const yaml = path.join(dir, 'squad.yaml');
    const yml = path.join(dir, 'squad.yml');
    if (!fs.existsSync(yaml) && !fs.existsSync(yml)) continue;
    let name = code;
    let hasCheckpoints = false;
    try {
      const content = fs.readFileSync(fs.existsSync(yaml) ? yaml : yml, 'utf-8');
      const nameMatch = content.match(/^(?:display_name|name):\s*["']?(.+?)["']?\s*$/m);
      if (nameMatch) name = nameMatch[1];
      const stepsDir = path.join(dir, 'pipeline', 'steps');
      if (fs.existsSync(stepsDir)) {
        hasCheckpoints = fs.readdirSync(stepsDir).some(f => /checkpoint/i.test(f));
      }
    } catch {}
    out.push({ code, name, hasCheckpoints });
  }
  return out;
}

function readActiveRuns() {
  if (!fs.existsSync(ACTIVE_RUNS_FILE)) return { runs: [] };
  try {
    const d = JSON.parse(fs.readFileSync(ACTIVE_RUNS_FILE, 'utf-8'));
    if (!d || !Array.isArray(d.runs)) return { runs: [] };
    return d;
  } catch { return { runs: [] }; }
}

function writeActiveRuns(data) {
  if (!fs.existsSync(QUEUE_DIR)) fs.mkdirSync(QUEUE_DIR, { recursive: true });
  fs.writeFileSync(ACTIVE_RUNS_FILE, JSON.stringify(data, null, 2));
}

function pidAlive(pid) {
  if (!pid) return false;
  try { process.kill(pid, 0); return true; }
  catch { return false; }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e5) { reject(new Error('payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

// ── Live status endpoint ──────────────────────────────────────────────────────
function getLiveStatus() {
  const squads = [];
  if (!fs.existsSync(SQUADS_DIR)) return { squads, activeSquads: 0 };

  // Build set of squads with a live PID (dashboard-launched or external)
  const activeRuns = readActiveRuns();
  const liveSquads = new Set(
    activeRuns.runs
      .filter(r => r.status === 'running' && pidAlive(r.pid))
      .map(r => r.squad)
  );

  for (const code of fs.readdirSync(SQUADS_DIR)) {
    const stateFile = path.join(SQUADS_DIR, code, 'state.json');
    if (!fs.existsSync(stateFile)) continue;
    // Tolerate concurrent state.json writes (cat > ... << EOF truncates first):
    // a brief read window can land on an empty / partial file. Retry a few times.
    let state = null;
    for (let attempt = 0; attempt < 3 && !state; attempt++) {
      try {
        const raw = fs.readFileSync(stateFile, 'utf-8');
        if (raw.trim()) state = JSON.parse(raw);
      } catch {}
    }
    if (!state) continue;

    try {
      const rawStatus = state.status || 'inactive';
      const isActiveStatus = ['running','working','checkpoint'].includes(rawStatus);

      // A squad is only "running" if:
      // 1. It has a live PID in active-runs.json, OR
      // 2. state.json says running AND was updated in the last 10 minutes (external run via Claude Code)
      let resolvedStatus = rawStatus;
      let staleDowngrade = false;
      if (isActiveStatus && !liveSquads.has(code)) {
        const updatedAt = state.updatedAt ? new Date(state.updatedAt).getTime() : 0;
        const age = Date.now() - updatedAt;
        if (age > 10 * 60 * 1000) {
          resolvedStatus = 'inactive';
          staleDowngrade = true;
        } else {
          // Recent external run — add to liveSquads so UI shows it
          liveSquads.add(code);
        }
      }

      // When the squad is downgraded to inactive due to staleness, normalize agent
      // statuses to 'idle' so the UI doesn't show a frozen "working" agent next to
      // an "inactive" squad badge (the source of the conteudo-ia-wil ghost-agent bug).
      const agents = Array.isArray(state.agents)
        ? state.agents.map(a => ({
            id: a.id,
            status: staleDowngrade ? 'idle' : a.status,
          }))
        : [];

      squads.push({
        code,
        status: resolvedStatus,
        step: state.step || state.currentStep || null,
        agents,
        updatedAt: state.updatedAt || null,
        externalRun: isActiveStatus && !staleDowngrade && !activeRuns.runs.some(r => r.squad === code && r.status === 'running'),
      });
    } catch {}
  }
  return {
    squads,
    activeSquads: squads.filter(s => ['running','working','checkpoint'].includes(s.status)).length,
    ts: Date.now(),
  };
}

// ── State-change activity log ─────────────────────────────────────────────────
// Watches state.json for each squad and generates log entries automatically,
// so the activity feed works even when the runner doesn't write the log field.
const squadStateCache = {};   // code → { step, agentStatuses, handoffKey }
const squadActivityLog = {};  // code → LogEntry[]
const MAX_LOG = 300;

const STATUS_LABEL = { idle:'aguardando', working:'trabalhando', done:'concluído', delivering:'entregando', checkpoint:'checkpoint' };

function nowIso() { return new Date().toISOString(); }

function appendLog(code, agent, msg) {
  if (!squadActivityLog[code]) squadActivityLog[code] = [];
  const log = squadActivityLog[code];
  // Avoid exact duplicate of last entry
  const last = log[log.length - 1];
  if (last && last.agent === agent && last.msg === msg) return;
  log.push({ ts: nowIso(), agent, msg });
  if (log.length > MAX_LOG) log.splice(0, log.length - MAX_LOG);
}

function diffState(code, state) {
  const prev = squadStateCache[code];
  const step = state.step || {};
  const handoffKey = state.handoff ? `${state.handoff.from}->${state.handoff.to}:${state.handoff.message}` : null;
  const agentStatuses = {};
  for (const a of (state.agents || [])) agentStatuses[a.id] = a.status;

  if (!prev) {
    // First time seeing this squad — seed log from existing log field if present
    if (Array.isArray(state.log) && state.log.length) {
      squadActivityLog[code] = [...state.log].slice(-MAX_LOG);
    }
    // Announce current step on first load
    if (step.label && ['running','working','checkpoint'].includes(state.status)) {
      appendLog(code, 'system', `▶ Step ${step.current}/${step.total}: ${step.label}`);
    }
    squadStateCache[code] = { step: step.current, agentStatuses, handoffKey };
    return;
  }

  // Step changed
  if (step.current && step.current !== prev.step) {
    appendLog(code, 'system', `▶ Step ${step.current}/${step.total}: ${step.label || ''}`);
    prev.step = step.current;
  }

  // Agent status changes
  for (const [id, status] of Object.entries(agentStatuses)) {
    const old = prev.agentStatuses[id];
    if (old !== status) {
      const agent = (state.agents || []).find(a => a.id === id);
      const name = agent?.name || id;
      const icon = agent?.icon || '';
      if (status === 'working') {
        appendLog(code, id, `${icon} ${name} começou a trabalhar`);
      } else if (status === 'done') {
        appendLog(code, id, `✓ ${name} concluiu`);
      } else if (status === 'checkpoint') {
        appendLog(code, id, `⏸ ${name} aguardando aprovação`);
      } else if (status === 'delivering') {
        appendLog(code, id, `📦 ${name} entregando resultado`);
      }
      prev.agentStatuses[id] = status;
    }
  }

  // New handoff
  if (handoffKey && handoffKey !== prev.handoffKey) {
    const h = state.handoff;
    const truncMsg = h.message && h.message.length > 80 ? h.message.slice(0, 77) + '...' : (h.message || '');
    appendLog(code, 'system', `✉ ${h.from} → ${h.to}: ${truncMsg}`);
    prev.handoffKey = handoffKey;
  }

  // Status transitions
  if (state.status === 'completed' && prev.squadStatus !== 'completed') {
    appendLog(code, 'system', '✅ Pipeline concluído com sucesso!');
  }
  prev.squadStatus = state.status;
}

function watchSquads() {
  if (!fs.existsSync(SQUADS_DIR)) return;
  // Build a map of squad → last run status from active-runs.json
  let activeRunsBySquad = {};
  try {
    const ar = readActiveRuns();
    for (const r of ar.runs) {
      if (!activeRunsBySquad[r.squad] || r.startedAt > (activeRunsBySquad[r.squad].startedAt || '')) {
        activeRunsBySquad[r.squad] = r;
      }
    }
  } catch {}

  for (const code of fs.readdirSync(SQUADS_DIR)) {
    const stateFile = path.join(SQUADS_DIR, code, 'state.json');
    if (!fs.existsSync(stateFile)) continue;
    try {
      const raw = fs.readFileSync(stateFile, 'utf-8');
      if (!raw.trim()) continue;
      const state = JSON.parse(raw);

      // Auto-fix: if state says running but the process is dead, mark as completed/failed
      if (['running', 'working'].includes(state.status)) {
        const lastRun = activeRunsBySquad[code];
        const processDead = lastRun && !pidAlive(lastRun.pid);
        const runFinished = lastRun && ['completed', 'failed', 'stopped'].includes(lastRun.status);
        if (processDead || runFinished) {
          const finalStatus = (lastRun && lastRun.status === 'completed') ? 'done' : 'stopped';
          state.status = finalStatus;
          state.updatedAt = new Date().toISOString();
          if (Array.isArray(state.agents)) for (const ag of state.agents) ag.status = 'idle';
          const msg = finalStatus === 'done' ? '✅ Run concluída' : '⛔ Run encerrada';
          state.log = state.log || [];
          const alreadyLogged = state.log.some(e => e.msg === msg);
          if (!alreadyLogged) state.log.push({ ts: new Date().toISOString(), agent: 'system', msg });
          fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
        }
      }

      // Merge runner-written log entries first
      if (Array.isArray(state.log) && state.log.length) {
        if (!squadActivityLog[code]) squadActivityLog[code] = [];
        const seen = new Set(squadActivityLog[code].map(e => `${e.ts}|${e.agent}|${e.msg}`));
        for (const e of state.log) {
          const key = `${e.ts}|${e.agent}|${e.msg}`;
          if (!seen.has(key)) { squadActivityLog[code].push(e); seen.add(key); }
        }
        if (squadActivityLog[code].length > MAX_LOG) squadActivityLog[code].splice(0, squadActivityLog[code].length - MAX_LOG);
      }
      diffState(code, state);
    } catch {}
  }
}

// Poll every 3s
watchSquads();
setInterval(watchSquads, 3000);

// ── Boot reconciliation ───────────────────────────────────────────────────────
(function reconcileOnBoot() {
  try {
    const data = readActiveRuns();
    let changed = false;
    for (const r of data.runs) {
      if (r.status === 'running') {
        if (pidAlive(r.pid)) {
          // Process still alive after restart — keep as running, reattach exit watcher
          const child = { pid: r.pid };
          // Poll every 5s to detect when the process dies
          const interval = setInterval(() => {
            if (!pidAlive(r.pid)) {
              clearInterval(interval);
              try {
                const cur = readActiveRuns();
                const entry = cur.runs.find(x => x.runId === r.runId);
                if (entry && entry.status === 'running') {
                  entry.status = 'failed';
                  entry.exitedAt = new Date().toISOString();
                  writeActiveRuns(cur);
                }
              } catch {}
            }
          }, 5000);
        } else {
          r.status = 'failed';
          r.exitedAt = new Date().toISOString();
          r.exitReason = 'process_not_found';
          changed = true;
        }
      }
    }
    if (changed) writeActiveRuns(data);
  } catch {}
})();

// ── HTTP Server ───────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // CORS headers for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');

  // Live status
  if (pathname === '/api/status') {
    const data = getLiveStatus();
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(data));
    return;
  }

  // List runnable squads
  if (pathname === '/api/squads') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ squads: listSquads() }));
    return;
  }

  // Spawn a squad run
  if (pathname === '/api/run' && req.method === 'POST') {
    readJsonBody(req).then(body => {
      const squadCode = (body.squad || '').trim();
      if (!/^[a-zA-Z0-9_\-]+$/.test(squadCode)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid_squad_code' }));
        return;
      }
      const squadDir = path.join(SQUADS_DIR, squadCode);
      if (!fs.existsSync(squadDir) || !fs.statSync(squadDir).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'squad_not_found', squad: squadCode }));
        return;
      }

      const active = readActiveRuns();
      const existing = active.runs.find(r => r.squad === squadCode && r.status === 'running' && pidAlive(r.pid));
      if (existing) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, runId: existing.runId, deduped: true }));
        return;
      }

      if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });

      const runId = `run-${Date.now()}`;
      const logFileAbs = path.join(LOGS_DIR, `${runId}.log`);
      const logFileRel = path.relative(PROJECT_ROOT, logFileAbs);
      const logFd = fs.openSync(logFileAbs, 'a');

      const readFileSafe = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };

      // Write a self-contained prompt file that includes all runner context.
      // claude -p does not load skills automatically, so we embed everything.
      const runnerPath = path.join(PROJECT_ROOT, '_opensquad', 'core', 'runner.pipeline.md');
      const companyPath = path.join(PROJECT_ROOT, '_opensquad', '_memory', 'company.md');
      const prefsPath = path.join(PROJECT_ROOT, '_opensquad', '_memory', 'preferences.md');
      const squadYamlPath = path.join(PROJECT_ROOT, 'squads', squadCode, 'squad.yaml');
      const squadPartyCsvPath = path.join(PROJECT_ROOT, 'squads', squadCode, 'squad-party.csv');
      const squadMemPath = path.join(PROJECT_ROOT, 'squads', squadCode, '_memory', 'memories.md');

      const promptFileAbs = path.join(LOGS_DIR, `${runId}.prompt.txt`);
      const pendingQFile = path.join(PENDING_Q_DIR, `${runId}.json`);
      const answerFile = path.join(ANSWERS_DIR, `${runId}.json`);

      const promptContent = [
        `# DASHBOARD RUN — ${squadCode}`,
        ``,
        `You are the Opensquad Pipeline Runner executing squad "${squadCode}" in DASHBOARD MODE.`,
        ``,
        `## CRITICAL RULES FOR THIS RUN`,
        `- OPENSQUAD_RUN_ID is: ${runId}`,
        `- You MUST NOT use AskUserQuestion — it is not available in this mode.`,
        `- You MUST NOT use ScheduleWakeup — NEVER schedule a wakeup and exit.`,
        `- You MUST NOT exit while waiting for a checkpoint answer.`,
        `- For ALL checkpoints, use ONLY the file-based bridge protocol below.`,
        ``,
        `## CHECKPOINT FILE-BASED PROTOCOL`,
        `When you reach a checkpoint step:`,
        `1. Write the question to file using the Write tool:`,
        `   Path: _opensquad/queue/pending-questions/${runId}.json`,
        `   Content: { "runId": "${runId}", "question": "...", "header": "...", "options": [...], "allowFreeText": true, "askedAt": "<ISO date>" }`,
        `2. Print: ⏳ [DASHBOARD] Aguardando resposta do usuário...`,
        `3. Loop: run Bash \`sleep 5\`, then Read _opensquad/queue/answers/${runId}.json`,
        `   Repeat this loop until the file exists (it may take minutes — keep looping).`,
        `4. When the file exists: read the "answer" field, then run Bash \`rm "_opensquad/queue/answers/${runId}.json"\``,
        `5. Use the answer value as the user's response and continue the pipeline.`,
        ``,
        `## COMPANY CONTEXT`,
        readFileSafe(companyPath),
        ``,
        `## USER PREFERENCES`,
        readFileSafe(prefsPath),
        ``,
        `## SQUAD YAML`,
        readFileSafe(squadYamlPath),
        ``,
        `## SQUAD PARTY`,
        readFileSafe(squadPartyCsvPath),
        ``,
        `## SQUAD MEMORY`,
        readFileSafe(squadMemPath),
        ``,
        `## PIPELINE RUNNER INSTRUCTIONS`,
        readFileSafe(runnerPath),
        ``,
        `---`,
        ``,
        `Now execute the pipeline for squad "${squadCode}" following all instructions above.`,
        `Remember: NEVER use ScheduleWakeup. NEVER use AskUserQuestion. ALWAYS use the file-based checkpoint protocol.`,
      ].join('\n');

      fs.writeFileSync(promptFileAbs, promptContent, 'utf8');

      const child = spawn('claude', [
        '-p', promptContent,
        '--dangerously-skip-permissions',
      ], {
        cwd: PROJECT_ROOT,
        stdio: ['ignore', logFd, logFd],
        detached: true,
        env: { ...process.env, OPENSQUAD_RUN_ID: runId },
      });

      child.unref();

      // Write "starting" entry into state.json so the activity feed shows feedback immediately
      const stateFilePath = path.join(SQUADS_DIR, squadCode, 'state.json');
      try {
        let st = {};
        try { st = JSON.parse(fs.readFileSync(stateFilePath, 'utf-8')); } catch {}
        st.status = 'running';
        st.startedAt = new Date().toISOString();
        st.updatedAt = new Date().toISOString();
        st.log = st.log || [];
        st.log.push({ ts: new Date().toISOString(), agent: 'system', msg: `▶ Run iniciada (${runId}) — aguardando runner...` });
        fs.writeFileSync(stateFilePath, JSON.stringify(st, null, 2));
      } catch {}

      const run = {
        runId,
        squad: squadCode,
        pid: child.pid,
        startedAt: new Date().toISOString(),
        logFile: logFileRel,
        status: 'running',
      };
      active.runs.push(run);
      writeActiveRuns(active);

      child.on('exit', (code, signal) => {
        try { fs.closeSync(logFd); } catch {}
        try {
          const cur = readActiveRuns();
          const entry = cur.runs.find(r => r.runId === runId);
          if (!entry) return;
          if (signal === 'SIGTERM' || signal === 'SIGKILL') entry.status = 'stopped';
          else if (code === 0) entry.status = 'completed';
          else entry.status = 'failed';
          entry.exitedAt = new Date().toISOString();
          entry.exitCode = code;
          // Clean up pending interaction files
          try {
            const qFile = path.join(PENDING_Q_DIR, `${runId}.json`);
            const aFile = path.join(ANSWERS_DIR, `${runId}.json`);
            if (fs.existsSync(qFile)) fs.unlinkSync(qFile);
            if (fs.existsSync(aFile)) fs.unlinkSync(aFile);
          } catch {}
          writeActiveRuns(cur);
        } catch {}
      });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, runId, pid: child.pid }));
    }).catch(err => {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'bad_body', message: err.message }));
    });
    return;
  }

  // List active runs
  if (pathname === '/api/active-runs') {
    const data = readActiveRuns();
    let changed = false;
    for (const r of data.runs) {
      if (r.status === 'running' && !pidAlive(r.pid)) {
        r.status = 'failed';
        r.exitedAt = new Date().toISOString();
        changed = true;
      }
    }
    if (changed) writeActiveRuns(data);
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(data));
    return;
  }

  // Read pending question for a dashboard run
  if (pathname.startsWith('/api/pending-question/')) {
    const runId = pathname.slice('/api/pending-question/'.length);
    if (!/^run-[0-9]+$/.test(runId)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_run_id' }));
      return;
    }
    const p = path.join(PENDING_Q_DIR, `${runId}.json`);
    if (!fs.existsSync(p)) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ question: null }));
      return;
    }
    try {
      const data = JSON.parse(fs.readFileSync(p, 'utf-8'));
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ question: data }));
    } catch {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'parse_failed' }));
    }
    return;
  }

  // Submit answer to a pending dashboard question
  if (pathname.startsWith('/api/answer/') && req.method === 'POST') {
    const runId = pathname.slice('/api/answer/'.length);
    if (!/^run-[0-9]+$/.test(runId)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_run_id' }));
      return;
    }
    readJsonBody(req).then(body => {
      const answer = body.answer;
      if (answer === undefined || answer === null) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'missing_answer' }));
        return;
      }
      const qPath = path.join(PENDING_Q_DIR, `${runId}.json`);
      if (!fs.existsSync(qPath)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'no_pending_question' }));
        return;
      }
      if (!fs.existsSync(ANSWERS_DIR)) fs.mkdirSync(ANSWERS_DIR, { recursive: true });
      fs.writeFileSync(
        path.join(ANSWERS_DIR, `${runId}.json`),
        JSON.stringify({ answer, answeredAt: new Date().toISOString() }, null, 2)
      );
      try { fs.unlinkSync(qPath); } catch {}
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    }).catch(err => {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'bad_body', message: err.message }));
    });
    return;
  }

  // Tail log of a specific run
  if (pathname.startsWith('/api/log/')) {
    const runId = pathname.slice('/api/log/'.length);
    if (!/^run-[0-9]+$/.test(runId)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_run_id' }));
      return;
    }
    const logPath = path.join(LOGS_DIR, `${runId}.log`);
    if (!fs.existsSync(logPath)) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'log_not_found' }));
      return;
    }
    const content = fs.readFileSync(logPath, 'utf-8');
    const lines = content.split('\n');
    const tail = lines.slice(-500).join('\n');
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(tail);
    return;
  }

  // Stop an externally-started squad (by squad code — kills claude process running that squad)
  if (pathname.startsWith('/api/stop-squad/') && req.method === 'POST') {
    const code = pathname.slice('/api/stop-squad/'.length);
    if (!/^[a-zA-Z0-9_\-]+$/.test(code)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_code' }));
      return;
    }
    // Kill any claude process that has this squad code in its arguments
    spawnSync('pkill', ['-f', `agency run ${code}`], { stdio: 'ignore' });
    spawnSync('pkill', ['-f', `squads/${code}`], { stdio: 'ignore' });
    // Update state.json to reflect stopped status and reset all agents to idle
    const stateFile = path.join(SQUADS_DIR, code, 'state.json');
    try {
      const st = JSON.parse(fs.readFileSync(stateFile, 'utf-8'));
      st.status = 'stopped';
      st.updatedAt = new Date().toISOString();
      if (Array.isArray(st.agents)) {
        for (const ag of st.agents) ag.status = 'idle';
      }
      (st.log = st.log || []).push({ ts: new Date().toISOString(), agent: 'system', msg: '⛔ Run interrompida pelo usuário' });
      fs.writeFileSync(stateFile, JSON.stringify(st, null, 2));
    } catch {}
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, squad: code }));
    return;
  }

  // Stop a running squad
  if (pathname.startsWith('/api/stop/') && req.method === 'POST') {
    const runId = pathname.slice('/api/stop/'.length);
    if (!/^run-[0-9]+$/.test(runId)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_run_id' }));
      return;
    }
    const data = readActiveRuns();
    const entry = data.runs.find(r => r.runId === runId);
    if (!entry) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'run_not_found' }));
      return;
    }
    if (entry.status !== 'running') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, message: 'already_stopped', status: entry.status }));
      return;
    }
    try {
      process.kill(entry.pid, 'SIGTERM');
      setTimeout(() => { try { process.kill(entry.pid, 'SIGKILL'); } catch {} }, 3000);
    } catch {}
    entry.status = 'stopped';
    entry.exitedAt = new Date().toISOString();
    writeActiveRuns(data);
    // Reset all agents to idle in state.json
    const squadStateFile = path.join(SQUADS_DIR, entry.squad, 'state.json');
    try {
      const st = JSON.parse(fs.readFileSync(squadStateFile, 'utf-8'));
      st.status = 'stopped';
      st.updatedAt = new Date().toISOString();
      if (Array.isArray(st.agents)) for (const ag of st.agents) ag.status = 'idle';
      (st.log = st.log || []).push({ ts: new Date().toISOString(), agent: 'system', msg: '⛔ Run interrompida pelo usuário' });
      fs.writeFileSync(squadStateFile, JSON.stringify(st, null, 2));
    } catch {}
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, runId, status: 'stopped' }));
    return;
  }

  // Activity log for a squad (server-generated from state.json diffs)
  if (pathname.startsWith('/api/activity/')) {
    const code = pathname.slice('/api/activity/'.length);
    if (!/^[a-zA-Z0-9_\-]+$/.test(code)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_code' }));
      return;
    }
    const entries = squadActivityLog[code] || [];
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ log: entries }));
    return;
  }

  // Live state for a specific squad (used when clicking an active run)
  if (pathname.startsWith('/api/squad-state/')) {
    const code = pathname.slice('/api/squad-state/'.length);
    if (!/^[a-zA-Z0-9_\-]+$/.test(code)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'invalid_code' }));
      return;
    }
    const stateFile = path.join(SQUADS_DIR, code, 'state.json');
    if (!fs.existsSync(stateFile)) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'state_not_found' }));
      return;
    }
    try {
      const state = JSON.parse(fs.readFileSync(stateFile, 'utf-8'));
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(state));
    } catch {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'parse_failed' }));
    }
    return;
  }

  // index.json
  if (pathname === '/index.json') {
    regenerateDashboardIndex();
    const p = path.join(STATIC_DIR, 'index.json');
    if (!fs.existsSync(p)) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    fs.createReadStream(p).pipe(res);
    return;
  }

  // Artifact route
  if (pathname.startsWith('/artifact/')) {
    const rel = pathname.slice('/artifact/'.length);
    const filePath = safePath(SQUADS_DIR, rel);
    if (!filePath) { res.writeHead(403); res.end('Forbidden'); return; }
    if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }

    const stat = fs.statSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const ct = MIME[ext] || 'application/octet-stream';

    if (ext === '.md') {
      const content = fs.readFileSync(filePath, 'utf-8');
      const html = renderMarkdown(content, path.basename(filePath));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }

    const range = req.headers.range;
    if (range && (ct.startsWith('video/') || ct.startsWith('audio/'))) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': ct,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, { 'Content-Type': ct, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  // Static files
  let filePath = pathname === '/' ? '/index.html' : pathname;
  const full = safePath(STATIC_DIR, '.' + filePath);
  if (!full) { res.writeHead(403); res.end('Forbidden'); return; }
  if (!fs.existsSync(full)) { res.writeHead(404); res.end('Not found'); return; }

  const ext = path.extname(full).toLowerCase();
  const ct = MIME[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': ct });
  fs.createReadStream(full).pipe(res);
});

server.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║  Opensquad Dashboard                     ║
  ║  http://localhost:${PORT}                    ║
  ╚══════════════════════════════════════════╝

  Squads dir: ${SQUADS_DIR}
  Artifacts:  /artifact/<squad>/<run>/<path>
  Press Ctrl+C to stop
`);
});
