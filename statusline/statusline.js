#!/usr/bin/env node
// Statusline (2 lines):
//   Model | effort X | project | ⎇ branch
//   [ctx bar] NN% SIZE | 5h NN% (HhMM) | 7d NN% (HhMM) | $TODAY | NNNmin | +added/-removed
//
// $TODAY = spend of every session today. Each session records its own cost
// under ~/.claude/statusline-cache/costs/<YYYY-MM-DD>/<session_id>.json and
// the statusline sums that day's folder. Deltas are tracked so sessions that
// cross midnight or restart their cost counter (resume) are not double-counted.
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");

const HOME = os.homedir();
const CACHE = path.join(HOME, ".claude", "statusline-cache");
const COST_ROOT = path.join(CACHE, "costs");
const COST_KEEP_DAYS = 30;

// ---- ANSI ----
const wrap = (code) => (s) => `\x1b[${code}m${s}\x1b[0m`;
const c = {
  dim: wrap("2"),
  bold: wrap("1"),
  cyan: wrap("1;36"),
  magenta: wrap("1;35"),
  green: wrap("32"),
  yellow: wrap("33"),
  red: wrap("31"),
  gray: wrap("90"),
};
const SEP = c.gray(" | ");
const byPct = (p) => (p >= 80 ? c.red : p >= 50 ? c.yellow : c.green);

function safeJson(str) {
  try { return JSON.parse(str); } catch { return null; }
}
function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
}
function readText(file) {
  try { return fs.readFileSync(file, "utf8"); } catch { return null; }
}
function writeJsonAtomic(file, obj) {
  const tmp = `${file}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(tmp, JSON.stringify(obj));
    fs.renameSync(tmp, file);
  } catch {
    try { fs.unlinkSync(tmp); } catch {}
  }
}

// ---- stdin (statusline payload from Claude Code) ----
function readStdin() {
  const chunks = [];
  const b = Buffer.alloc(65536);
  try {
    while (true) {
      let bytes;
      try { bytes = fs.readSync(0, b, 0, b.length, null); }
      catch (e) {
        if (e.code === "EAGAIN") continue;      // pipe not ready yet (Windows)
        if (e.code === "EOF") break;            // end of stream
        throw e;
      }
      if (bytes === 0) break;
      chunks.push(Buffer.from(b.subarray(0, bytes)));
    }
  } catch { /* ignore */ }
  return Buffer.concat(chunks).toString("utf8");
}
const input = safeJson(readStdin()) || {};

const cwd = input.workspace?.current_dir || input.cwd || process.cwd();
const projectDir = input.workspace?.project_dir || cwd;

// ---- line 1 pieces ----
const modelName = input.model?.display_name || input.model?.id || "Claude";
const projectName = path.basename(projectDir.replace(/[\\/]+$/, "")) || "project";

function effortLevel() {
  const e = input.effort;
  const fromInput =
    (e && typeof e === "object" ? e.level || e.name : e) ||
    input.effort_level ||
    input.model?.effort;
  if (fromInput) return String(fromInput);
  if (process.env.CLAUDE_CODE_EFFORT_LEVEL) return process.env.CLAUDE_CODE_EFFORT_LEVEL;
  for (const f of [
    path.join(projectDir, ".claude", "settings.local.json"),
    path.join(projectDir, ".claude", "settings.json"),
    path.join(HOME, ".claude", "settings.json"),
  ]) {
    const lvl = readJson(f)?.effortLevel;
    if (lvl) return lvl;
  }
  return null;
}

function gitBranch() {
  let dir = cwd;
  for (let i = 0; i < 40; i++) {
    const dotGit = path.join(dir, ".git");
    let gitDir = null;
    try {
      const st = fs.statSync(dotGit);
      if (st.isDirectory()) gitDir = dotGit;
      else {
        const m = /gitdir:\s*(.+)/.exec(readText(dotGit) || "");
        if (m) gitDir = path.resolve(dir, m[1].trim());
      }
    } catch {}
    if (gitDir) {
      const head = (readText(path.join(gitDir, "HEAD")) || "").trim();
      const m = /^ref:\s*refs\/heads\/(.+)$/.exec(head);
      if (m) return m[1];
      return head ? head.slice(0, 7) : null;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

// ---- line 2 pieces ----
function formatK(n) {
  if (n == null) return "?";
  if (n < 1000) return String(n);
  return `${Math.round(n / 1000)}k`;
}

function contextSegment() {
  const cw = input.context_window;
  if (!cw) return null;
  const size = cw.context_window_size;
  let pct = cw.used_percentage;
  if (pct == null && size && cw.total_input_tokens != null) pct = (cw.total_input_tokens / size) * 100;
  pct = Math.max(0, Math.min(100, Math.round(pct || 0)));
  const cells = 10;
  const filled = Math.round((pct / 100) * cells);
  const col = byPct(pct);
  const bar = col("█".repeat(filled)) + c.gray("░".repeat(cells - filled));
  return `${bar} ${col(`${pct}%`)}${size ? " " + c.gray(formatK(size)) : ""}`;
}

function toMs(t) {
  if (t == null) return null;
  if (typeof t === "number") return t < 1e12 ? t * 1000 : t;
  const n = Number(t);
  if (!Number.isNaN(n)) return toMs(n);
  const d = Date.parse(t);
  return Number.isNaN(d) ? null : d;
}

function untilReset(t) {
  const ms = toMs(t);
  if (ms == null) return null;
  const mins = Math.max(0, Math.round((ms - Date.now()) / 60000));
  return `${Math.floor(mins / 60)}h${String(mins % 60).padStart(2, "0")}`;
}

function limitSegment(label, lim) {
  if (!lim || lim.used_percentage == null) return null;
  const pct = Math.round(lim.used_percentage);
  const left = untilReset(lim.resets_at);
  return `${c.gray(label)} ${byPct(pct)(`${pct}%`)}${left ? " " + c.gray(`(${left})`) : ""}`;
}

function localDate(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function pruneOldCostDirs(today) {
  const cutoff = localDate(new Date(Date.now() - COST_KEEP_DAYS * 864e5));
  try {
    for (const d of fs.readdirSync(COST_ROOT)) {
      if (d < cutoff && d !== today) fs.rmSync(path.join(COST_ROOT, d), { recursive: true, force: true });
    }
  } catch {}
}

// Records this session's spend for today and returns the sum over all sessions.
function todaysCost() {
  const now = new Date();
  const today = localDate(now);
  const yesterday = localDate(new Date(now.getTime() - 864e5));
  const dir = path.join(COST_ROOT, today);
  if (!fs.existsSync(dir)) {
    try { fs.mkdirSync(dir, { recursive: true }); } catch {}
    pruneOldCostDirs(today);
  }

  const sid = (input.session_id || "").replace(/[^\w.-]/g, "_");
  const raw = input.cost?.total_cost_usd;
  if (sid && typeof raw === "number") {
    const file = path.join(dir, `${sid}.json`);
    let rec = readJson(file);
    const fresh = !rec;
    if (fresh) {
      // Session already running yesterday: only count what it spends from now on.
      const prev = readJson(path.join(COST_ROOT, yesterday, `${sid}.json`));
      rec = { raw: prev?.raw || 0, today: 0 };
    }
    // Counter dropped (session resumed in a new process): the new counter is all new spend.
    const delta = raw >= rec.raw ? raw - rec.raw : raw;
    if (fresh || delta !== 0) {
      rec.today += delta;
      rec.raw = raw;
      writeJsonAtomic(file, rec);
    }
  }

  let total = 0;
  try {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".json")) continue;
      total += readJson(path.join(dir, f))?.today || 0;
    }
  } catch {}
  return total;
}

// ---- assemble ----
const line1 = [c.cyan(modelName)];
const effort = effortLevel();
if (effort) line1.push(`effort ${effort}`);
line1.push(c.magenta(projectName));
const branch = gitBranch();
if (branch) line1.push(`⎇ ${branch}`);

const line2 = [];
const ctx = contextSegment();
if (ctx) line2.push(ctx);
const five = limitSegment("5h", input.rate_limits?.five_hour);
if (five) line2.push(five);
const seven = limitSegment("7d", input.rate_limits?.seven_day);
if (seven) line2.push(seven);
let cost = 0;
try { cost = todaysCost(); } catch {}
line2.push(c.green(`$${cost.toFixed(2)}`));
const durMs = input.cost?.total_duration_ms;
if (durMs != null) line2.push(c.gray(`${Math.round(durMs / 60000)}min`));
const added = input.cost?.total_lines_added;
const removed = input.cost?.total_lines_removed;
if (added != null || removed != null) {
  line2.push(`${c.green(`+${added || 0}`)}${c.gray("/")}${c.red(`-${removed || 0}`)}`);
}

process.stdout.write(line1.join(SEP) + "\n" + line2.join(SEP));
