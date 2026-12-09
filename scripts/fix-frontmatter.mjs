// One-off repair: translate frontmatter title/description/sidebar_label values
// that silently stayed English (translate-batch's translateFrontmatter kept
// English on a single failed model call, while the body retried forever).
// Scans every content file, collects still-English values, translates each
// with infinite retry, and splices them back YAML-safely.
//
//   node scripts/fix-frontmatter.mjs
//   env: LLM_API_URL, LLM_API_KEY, LLM_MODEL, LLM_REASONING=omit
//        DRY_RUN=1  CONCURRENCY=2  STATE_FILE=scripts/fm-state.json

import { readFile, writeFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";

const API_URL = (process.env.LLM_API_URL || "").replace(/\/$/, "");
const API_KEY = process.env.LLM_API_KEY || "";
const MODEL = process.env.LLM_MODEL || "nvidia";
// The nvidia endpoint always spends thinking tokens from the same budget —
// even one-line values need the full headroom or they come back truncated.
const MAX_TOKENS = Number(process.env.MAX_TOKENS || 32000);
const CONCURRENCY = Number(process.env.CONCURRENCY || 2);
const STATE_FILE = process.env.STATE_FILE || "scripts/fm-state.json";
const DRY_RUN = !!process.env.DRY_RUN;

if (!API_URL) {
  console.error("LLM_API_URL required");
  process.exit(1);
}

// Brand / kept-English phrases that must not count as "translatable".
const BRANDS = [
  "Home Assistant", "What the Heck", "Year of the Voice", "Voice Preview Edition",
  "State of the Open Home", "Sysadmin", "Development Things", "Release-Notes",
];
const hasWordPair = (s) => {
  let t = s;
  for (const b of BRANDS) t = t.split(b).join(" ");
  return /[A-Za-z]{3,}[ \t'’\-]+[A-Za-z]{3,}/.test(t);
};

const SYSTEM_PROMPT = `You translate Home Assistant website metadata from English into Simplified Chinese (zh-Hans). Return ONLY the translation — no explanations, no quotes around the whole answer.

These are short frontmatter values: page/post titles, descriptions, sidebar labels.
Rules:
1. Translate naturally and concisely, like a professional Chinese tech website.
2. Keep brand/product names in English: Home Assistant, ESPHome, Zigbee, Z-Wave, Matter, Raspberry Pi, Docker, Python, YAML, MQTT, Wi-Fi, Bluetooth, Google, Android, iOS, Amazon Alexa, Google Assistant.
3. Keep version numbers, release names, dates and abbreviations exactly: 2026.9, 0.115, WTH, RSS, API.
4. Keep proper nouns of people and projects untranslated.
5. Keep the [[number]] line markers at the start of each translated line, same order, same count.
6. Use full-width Chinese punctuation（，。：；？！）.`;

let backoff = 30_000;
async function translateOnce(payload) {
  const params = {
    model: MODEL,
    temperature: 0,
    stream: false,
    max_tokens: MAX_TOKENS,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: payload },
    ],
  };
  const res = await fetch(`${API_URL}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.choices?.[0]?.finish_reason === "length") throw new Error("truncated (length)");
  let text = (data.choices?.[0]?.message?.content || "").trim();
  if (/^```[^\n]*\n/.test(text)) text = text.replace(/^```[^\n]*\n/, "");
  if (/\n```$/.test(text)) text = text.replace(/\n```$/, "");
  text = text.replace(/^(?:以下是翻译[：:]?|翻译如下[：:]?)\s*/, "").trim();
  if (!text) throw new Error("empty content");
  text = text.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
  return text;
}

async function translateWithRetry(payload, label) {
  for (let round = 1; ; round++) {
    try {
      return await translateOnce(payload);
    } catch (e) {
      const wait = Math.min(backoff * Math.pow(2, Math.min(round - 1, 5)), 600_000);
      console.error(`  ! ${label} round ${round}: ${String(e.message || e).slice(0, 90)} — retry in ${Math.round(wait / 1000)}s`);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
}

// ---- collect work ----
// Walk the tree directly: git pathspec globs proved unreliable here.
import { readdir } from "node:fs/promises";
const EXT = new Set([".markdown", ".md", ".html"]);
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = `${dir}/${e.name}`;
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.has(e.name.slice(e.name.lastIndexOf(".")))) out.push(p);
  }
  return out;
}
const listing = await walk("source");

const KEY_RE = /^(title|description|sidebar_label):[ \t]*(.+?)\r?$/;
let jobs = [];for (const f of listing) {
  let text;
  try {
    text = await readFile(f, "utf8");
  } catch {
    continue;
  }
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) continue;
  const fmLines = m[1].split(/\r?\n/);
  const targets = [];
  fmLines.forEach((line, i) => {
    const km = line.match(KEY_RE);
    if (km && !/[\u4e00-\u9fff]/.test(km[2]) && hasWordPair(km[2])) {
      targets.push({ lineIdx: i, key: km[1], raw: km[2] });
    }
  });
  if (targets.length) jobs.push({ file: f, fmLines, targets });
}

// Optional sharding for parallel runs: SHARDS=N SHARD=i processes only the
// i-th modulo slice (walk order is deterministic, so slices are stable).
{
  const SHARDS = Number(process.env.SHARDS || 1);
  const SHARD = Number(process.env.SHARD || 0);
  if (SHARDS > 1) {
    const before = jobs.length;
    jobs = jobs.filter((_, i) => i % SHARDS === SHARD);
    console.log(`shard ${SHARD}/${SHARDS}: ${jobs.length}/${before} job(s)`);
  }
}

// Resume: drop entries already fixed (re-scan state by checking current text).
console.log(`${jobs.length} file(s) with English frontmatter values`);

let state = {};
if (existsSync(STATE_FILE)) {
  try {
    state = JSON.parse(readFileSync(STATE_FILE, "utf8"));
  } catch {
    state = {};
  }
}

let done = 0;
const queue = jobs.filter((j) => !state[j.file]);
console.log(`${queue.length} left to fix (rest done in previous runs)`);
if (DRY_RUN) {
  for (const j of queue.slice(0, 30)) console.log("  would fix:", j.file);
  console.log(`DRY_RUN: scan only, ${queue.length} file(s) need fixes`);
  process.exit(0);
}

async function fixJob(job) {
  const { file, targets } = job;
  // Re-read fresh (file may have changed since scan).
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch {
    return false;
  }
  const fmMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!fmMatch) return false;
  const EOL = fmMatch[1].includes("\r\n") ? "\r\n" : "\n";
  const lines = fmMatch[1].split(/\r?\n/);
  const live = [];
  targets.forEach(({ lineIdx, key, raw }) => {
    const line = lines[lineIdx];
    const km = line && line.match(KEY_RE);
    if (km && km[1] === key && km[2] === raw && !/[\u4e00-\u9fff]/.test(km[2])) {
      live.push({ lineIdx, key, raw });
    }
  });
  if (!live.length) return false;
  const payload = live
    .map(({ raw }, i) => `[[${i}]] ${raw.replace(/^["'](.*)["']$/, "$1")}`)
    .join("\n");
  const out = await translateWithRetry(payload, file.split("/").pop());
  const parts = out.split(/\[\[(\d+)\]\]/);
  const map = new Map();
  for (let i = 1; i < parts.length; i += 2) {
    map.set(Number(parts[i]), parts[i + 1].replace(/^\s+|\s+$/g, "").replace(/\s*\n\s*/g, " "));
  }
  if (!live.every((_, k) => map.has(k))) {
    console.error(`  ! ${file}: model lost markers, retrying from scratch`);
    return fixJob(job); // infinite retry
  }
  live.forEach(({ lineIdx, key }, k) => {
    const v = String(map.get(k)).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    lines[lineIdx] = `${key}: "${v}"`;
  });
  const fixed = text.replace(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/, `---${EOL}${lines.join(EOL)}${EOL}---${EOL}`);
  if (fixed === text) return false;
  if (!DRY_RUN) await writeFile(file, fixed, "utf8");
  return true;
}

const workers = Array.from({ length: CONCURRENCY }, async function worker() {
  while (queue.length) {
    const job = queue.shift();
    if (!job) break;
    try {
      const ok = await fixJob(job);
      if (ok) {
        done++;
        state[job.file] = 1;
        if (done % 10 === 0 || queue.length === 0) {
          console.log(`progress: ${done} fixed, ${queue.length} left`);
          if (!DRY_RUN) await writeFile(STATE_FILE, JSON.stringify(state), "utf8").catch(() => {});
        }
      }
    } catch (e) {
      console.error(`  !! ${job.file}: ${String(e.message || e).slice(0, 120)}`);
      queue.push(job); // never give up
      await new Promise((r) => setTimeout(r, 60_000));
    }
  }
});
await Promise.all(workers);
if (!DRY_RUN) await writeFile(STATE_FILE, JSON.stringify(state), "utf8").catch(() => {});
console.log(`DONE: ${done} file(s) fixed`);
