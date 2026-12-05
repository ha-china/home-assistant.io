#!/usr/bin/env node
/**
 * Batch machine translation of Jekyll content for the "Chinese" mirror of
 * www.home-assistant.io. Adapted from the music-assistant.io mirror scripts.
 *
 * Usage:
 *   LIST_FILE=scripts/lists/docs.txt node scripts/translate-batch.mjs
 *   (or FILE_LIST="a.markdown\nb.markdown" for small inline lists)
 *
 * Env:
 *   LLM_API_URL / LLM_API_KEY / LLM_MODEL   OpenAI-compatible endpoint
 *   LLM_REASONING                           "low" for openclaw-text (required)
 *   LIST_FILE   file with one repo-relative path per line (also accepts
 *               "# comments" and blank lines)
 *   FILE_LIST   inline "\n"-separated list
 *   CONCURRENCY parallel requests (default 2)
 *   MAX_CHUNK   max characters sent per request (default 24000)
 *   TRANSLATION_TIMEOUT_MS / TRANSLATION_PROXY
 *
 * Resume: files that already contain CJK are skipped, so re-running the same
 * list only translates what is still English. Failed files are logged to
 * scripts/failed-<listname>.txt for a later retry run.
 */

import { readFile, writeFile, appendFile, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { execFile } from "node:child_process";

let API_BASE = process.env.LLM_API_URL || "https://api.siliconflow.cn/v1";
API_BASE = API_BASE.replace(/\/$/, "");
if (API_BASE.endsWith("/chat/completions")) {
  API_BASE = API_BASE.slice(0, -"/chat/completions".length);
} else if (!API_BASE.endsWith("/v1")) {
  API_BASE = API_BASE + "/v1";
}
const API_KEY = process.env.LLM_API_KEY || "";
const MODEL = process.env.LLM_MODEL || "gpt-4o-mini";
const PROXY = process.env.TRANSLATION_PROXY || "";
const CONCURRENCY = Number(process.env.CONCURRENCY || 2);
const REQUEST_TIMEOUT_MS = Number(process.env.TRANSLATION_TIMEOUT_MS || 900000);
const MAX_CHUNK = Number(process.env.MAX_CHUNK || 24000);
const HTML_MODE = process.env.HTML_MODE === "1";
const YAML_MODE = process.env.YAML_MODE === "1";

if (!API_KEY) {
  console.error("LLM_API_KEY is not set");
  process.exit(1);
}

let files = [];
if (process.env.LIST_FILE) {
  const raw = await readFile(process.env.LIST_FILE, "utf8");
  files = raw
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
} else if (process.env.FILE_LIST) {
  files = process.env.FILE_LIST.split("\n").map((l) => l.trim()).filter(Boolean);
} else {
  console.error("LIST_FILE or FILE_LIST required");
  process.exit(1);
}
// Skip files that already carry Chinese (resume) — but only in markdown mode;
// in HTML chrome mode the same check applies (text nodes would hold CJK).
const pending = [];
for (const f of files) {
  try {
    const text = await readFile(f, "utf8");
    if (/[\u4e00-\u9fff]/.test(text)) continue;
  } catch {
    continue; // missing
  }
  pending.push(f);
}

const LISTNAME = (process.env.LIST_FILE || "inline").split("/").pop().replace(/\.txt$/, "");
const FAILED_LOG = `scripts/failed-${LISTNAME}.txt`;

console.log(`${pending.length}/${files.length} file(s) still to translate (rest already Chinese or missing)`);

const MD_PROMPT = `You translate Home Assistant documentation from English into Simplified Chinese (zh-Hans). You return ONLY the translated text, never explanations and never a code fence around the output.

Strict rules:
1. Translate visible prose only: paragraphs, list items, table cells, heading text, blockquotes, and the "title" and "description" values in the YAML frontmatter (between the opening --- and the closing ---).
2. Do NOT translate or alter anything else:
   - Fenced code blocks (a line holding only a token like ZZCODEBLOCK3ZZ stands for a whole code block: keep it exactly as is, on its own line, same position).
   - Inline code in single backticks.
   - URLs, link targets, anchor fragments [#...].
   - YAML frontmatter keys and values other than title/description (layout, permalink, date, tags, ids, file paths).
   - Liquid tags: keep every {{ ... }} and {% ... %} block EXACTLY as-is, including attributes inside them, e.g. keep {% my automations title="**Settings**" %} untouched.
   - HTML tags and their attributes (translate only text between tags).
3. Keep the Markdown structure identical: same number and order of headings, lists, tables, images, blank lines. Tables keep their column count.
4. Use the established Home Assistant translations: entity 实体, service 服务, state 状态, automation 自动化, device 设备, integration 集成, helper 辅助元素, blueprint 蓝图, dashboard 仪表盘, area 区域, zone 地理位置区域, scene 场景, script 脚本, trigger 触发器, condition 条件, action 动作, add-on 加载项, supervisor 仰制器... use 附加组件 for add-on and Supervisor 保持英文. On first ambiguous use, add English in parentheses, e.g. 实体（entity）.
5. Keep brands, product names, file names in English: Home Assistant, ESPHome, Zigbee, Matter, YAML, Python, Raspberry Pi, Home Assistant Operating System, etc.
6. Keep backtick counts identical to the source. Never invent, drop, merge, or split content.`;

const HTML_PROMPT = `You translate an HTML fragment of the Home Assistant website from English into Simplified Chinese (zh-Hans). You return ONLY the translated fragment.

Strict rules:
1. Translate ONLY visible text: text between HTML tags, the value of title="", alt="", placeholder="" and aria-label="" attributes.
2. Do NOT translate or alter: HTML tags, other attributes, class names, ids, URLs, Liquid ({{ ... }} / {% ... %}), inline code, comments.
3. Keep the element structure byte-identical apart from translated text: same tags in the same order, same attributes.
4. Home Assistant terms: entity 实体, service 服务, state 状态, automation 自动化, device 设备, integration 集成, dashboard 仪表盘, area 区域, add-on 加载项. Keep brand names in English.
5. Never add or remove tags, attributes, or whitespace around tags.`;

const YAML_PROMPT = `You translate a YAML data file of the Home Assistant website from English into Simplified Chinese (zh-Hans). You return ONLY the translated YAML.

Strict rules:
1. Translate ONLY human-readable string values that contain English prose: descriptions, titles, names, questions, answers, labels, bios. Keep every key, URL, path, id, slug, date, number, version, code sample, and non-prose value (e.g. "hue", true, 2023, icons) EXACTLY as-is.
2. Keep the YAML structure byte-identical: same keys in the same order, same indentation, same quoting style (add quotes only when the translated text contains YAML-special characters like : or #).
3. Keep the total number of lines identical to the source. Never merge, split, add or drop entries.
4. Home Assistant terms: entity 实体, service 服务, state 状态, automation 自动化, device 设备, integration 集成, dashboard 仪表盘, area 区域, blueprint 蓝图. Keep brand names in English.
5. Do not wrap the output in a code fence.`;

const SYSTEM_PROMPT = YAML_MODE ? YAML_PROMPT : HTML_MODE ? HTML_PROMPT : MD_PROMPT;

// ---- code-block protection (markdown mode only) ----
const CODE_PLACEHOLDER = (n) => `ZZCODEBLOCK${n}ZZ`;

function extractCodeBlocks(text) {
  const blocks = [];
  const source = text.replace(
    /^([`~]{3,})[^\n]*\n([\s\S]*?)^\1[^\n]*$/gm,
    (fence) => {
      blocks.push(fence);
      return CODE_PLACEHOLDER(blocks.length - 1);
    },
  );
  return { source, blocks };
}

function restoreCodeBlocks(text, blocks) {
  return text.replace(/^ZZCODEBLOCK(\d+)ZZ$/gm, (_, n) => blocks[Number(n)] ?? "");
}

// ---- chunking for oversized files (changelogs reach ~1 MB) ----
function splitChunks(text) {
  if (text.length <= MAX_CHUNK) return [text];
  const lines = text.split("\n");
  const chunks = [];
  let current = [];
  let size = 0;
  // Preferred break points: ## / ### headings, then blank-line paragraph edges.
  const isHeading = (l) => /^#{2,3} /.test(l);
  const isBlank = (l) => l.trim() === "";
  for (const line of lines) {
    const lineTooBig = line.length > MAX_CHUNK;
    if (size + line.length > MAX_CHUNK && current.length) {
      chunks.push(current.join("\n"));
      current = [];
      size = 0;
    }
    current.push(line);
    size += line.length + 1;
    if (!lineTooBig && size > MAX_CHUNK * 0.6 && (isHeading(line) || (isBlank(line) && size > MAX_CHUNK * 0.85))) {
      chunks.push(current.join("\n"));
      current = [];
      size = 0;
    }
  }
  if (current.length) chunks.push(current.join("\n"));
  return chunks;
}

// ---- transport (curl, streaming) ----
function countOf(text, re) {
  return (text.match(re) || []).length;
}

function structuralFingerprint(text) {
  if (YAML_MODE) {
    const stripped = stripBlockScalars(text);
    return [
      // Not /^/gm: JavaScript's multiline ^ also matches after \r, which
      // double-counts every line in CRLF files.
      text.split("\n").length,
      countOf(stripped, /^[\s-]*[\w."-]+:/gm), // key lines
      countOf(stripped, /^[\s]*- /gm), // list entries
    ];
  }
  if (HTML_MODE) {
    return [
      countOf(text, /<[a-zA-Z][^>]*>/g),
      countOf(text, /\{\{[^}]*\}\}/g),
      countOf(text, /\{%[^%]*%\}/g),
      countOf(text, /"[^"]*"/g),
    ];
  }
  return [
    countOf(text, /^```/gm) + countOf(text, /^~~~/gm),
    countOf(text, /`(?=[^\s`])|(?<=[^\s`])`/g) - countOf(text, /^[`~]{3,}/gm) * 2,
    countOf(text, /^#{1,6} /gm),
    countOf(text, /^[-*+] /gm),
    countOf(text, /^\|.*\|/gm),
    countOf(text, /\{\{[^}]*\}\}|\{%[^%]*%\}/g),
    // Frontmatter keys must survive a translation (a dropped `title:` fails
    // the build's content checks that the other counters cannot see).
    frontmatterKeyCount(text),
  ];
}

// Number of top-level keys inside the frontmatter block, 0 when absent.
function frontmatterKeyCount(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return 0;
  return countOf(match[1], /^[\w.-]+:/gm);
}

// Removes the bodies of YAML block scalars (`key: |` / `key: >` and the
// more-indented lines that follow). Prose inside those blocks often contains
// "Word:" lines that look like keys but are content; counting them makes the
// fingerprint reject valid translations that reflow the block.
function stripBlockScalars(text) {
  return text.replace(
    /^([ \t]*[\w."-]+:[ \t]*[|>][+-]?[ \t]*)\r?\n((?:[ \t]+[^\n]*\n|[ \t]*\r?\n)*)/gm,
    "$1\n",
  );
}

const fingerprintsMatch = (a, b) =>
  a.every((value, i) => {
    if (YAML_MODE) return i === 0 ? Math.abs(value - b[i]) <= 8 : value === b[i];
    if (HTML_MODE) return i === 3 ? Math.abs(value - b[i]) <= 8 : value === b[i];
    if (i === 0 || i === 2 || i === 5 || i === 6) return value === b[i];
    return Math.abs(value - b[i]) <= 2;
  });

async function cleanup(path) {
  await unlink(path).catch(() => {});
}

async function chatCompletion(bodyObject) {
  const id = randomBytes(6).toString("hex");
  const requestFile = join(tmpdir(), `tr-req-${id}.json`);
  const responseFile = join(tmpdir(), `tr-res-${id}.json`);
  await writeFile(requestFile, JSON.stringify(bodyObject), "utf8");
  const args = [
    "-sS", "-N",
    "--max-time", String(Math.ceil(REQUEST_TIMEOUT_MS / 1000)),
    "--keepalive-time", "25",
    ...(PROXY ? ["--proxy", PROXY] : []),
    `${API_BASE}/chat/completions`,
    "-H", `Authorization: Bearer ${API_KEY}`,
    "-H", "Content-Type: application/json",
    "-d", `@${requestFile}`,
    "-o", responseFile,
    "-w", "%{http_code}",
  ];
  let stdout;
  try {
    stdout = await new Promise((resolve, reject) => {
      execFile("curl", args, { timeout: REQUEST_TIMEOUT_MS + 15000, windowsHide: true, maxBuffer: 256 * 1024 * 1024 }, (error, out, errOut) => {
        if (error) reject(new Error((errOut || error.message).slice(0, 300)));
        else resolve(out.trim());
      });
    });
  } finally {
    await cleanup(requestFile);
  }
  const body = await readFile(responseFile, "utf8").catch(() => "");
  await cleanup(responseFile);
  if (stdout !== "200") throw new Error(`HTTP ${stdout || "?"}: ${body.slice(0, 200)}`);
  let text = "";
  for (const rawLine of body.split("\n")) {
    const line = rawLine.trim();
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (payload === "[DONE]") continue;
    try {
      text += JSON.parse(payload).choices?.[0]?.delta?.content ?? "";
    } catch {}
  }
  if (!text.trim()) {
    try {
      text = JSON.parse(body)?.choices?.[0]?.message?.content ?? "";
    } catch {}
  }
  return text.trim();
}

async function translateOnce(userPrompt) {
  const reasoning = process.env.LLM_REASONING;
  const params = {
    model: MODEL,
    temperature: 0,
    stream: true,
    // Long pages exceed provider default budgets (thinking models share the
    // same budget); set it explicitly to avoid truncated fragments.
    max_tokens: 16000,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
  };
  if (!reasoning || reasoning === "none") params.enable_thinking = false;
  else params.reasoning_effort = reasoning;
  const data = await chatCompletion(params);
  let text = data.trim();
  if (/^```[^\n]*\n/.test(text)) text = text.replace(/^```[^\n]*\n/, "");
  if (/\n```$/.test(text)) text = text.replace(/\n```$/, "");
  // Strip preambles some models add ("--- 翻译后的中文文本 ---", 以下是翻译：)
  if (/^---\s*翻译后的中文文本\s*---/.test(text)) {
    text = text.replace(/^---\s*翻译后的中文文本\s*---\s*/, "").trim();
  }
  if (!text) throw new Error("empty content from model");
  // Curly quotes break YAML frontmatter parsing; normalize them.
  text = text.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
  return text;
}

async function translateFile(path) {
  const original = await readFile(path, "utf8");
  const fingerprint = structuralFingerprint(original);
  const { source: protectedSource, blocks } =
    HTML_MODE ? { source: original, blocks: [] } : extractCodeBlocks(original);

  const chunks = splitChunks(protectedSource);
  const RETRY_NOTE =
    "Your previous translation did not preserve the structure exactly: keep every heading, list, table, paragraph, tag and inline code one-to-one with the source, translate only the prose, and never merge, split, add or drop elements.";

  const attemptTranslate = async (extra) => {
    const out = [];
    for (let i = 0; i < chunks.length; i++) {
      const header =
        chunks.length > 1
          ? `Part ${i + 1} of ${chunks.length} of the file "${path}". Translate this part the same way you would translate the whole file; return only the translation of this part.`
          : `Translate this file (${path}).`;
      out.push(await translateOnce(`${header}${extra ? `\n--- ${extra}` : ""}\n--- SOURCE ---\n${chunks[i]}`));
    }
    const joined = chunks.length > 1 ? out.join("\n") : out[0];
    return HTML_MODE ? joined : restoreCodeBlocks(joined, blocks);
  };

  let translated = await attemptTranslate();
  if (!fingerprintsMatch(structuralFingerprint(translated), fingerprint)) {
    console.error(`  fingerprint ${path}\n    source:      ${JSON.stringify(fingerprint)}\n    1st attempt: ${JSON.stringify(structuralFingerprint(translated))}`);
    translated = await attemptTranslate(RETRY_NOTE);
    if (!fingerprintsMatch(structuralFingerprint(translated), fingerprint)) {
      console.error(`    2nd attempt: ${JSON.stringify(structuralFingerprint(translated))}`);
      return { path, status: "skipped, structure mismatch" };
    }
  }
  await writeFile(path, `${translated.replace(/\s+$/, "")}\n`, "utf8");
  return { path, status: "translated" };
}

const failures = [];
let index = 0;
let done = 0;
const startedAt = Date.now();

async function runner() {
  while (index < pending.length) {
    const path = pending[index++];
    let ok = false;
    for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
      try {
        const t0 = Date.now();
        const result = await translateFile(path);
        done++;
        const rate = done / ((Date.now() - startedAt) / 3600000);
        console.log(`${result.status}: ${path} (${((Date.now() - t0) / 1000) | 0}s, ${rate.toFixed(1)}/h, ${done}/${pending.length})`);
        // translateFile already retries once internally on structure
        // mismatch; a third outer attempt is the last chance, then the
        // file is left English for a later run.
        ok = result.status === "translated";
        if (!ok) break;
      } catch (error) {
        console.error(`${error.message} (${path}, attempt ${attempt}/5)`);
        await new Promise((r) => setTimeout(r, attempt * 15000));
      }
    }
    if (!ok) {
      failures.push(path);
      await appendFile(FAILED_LOG, `${path}\n`, "utf8").catch(() => {});
    }
  }
}

await Promise.all(Array.from({ length: Math.max(1, Math.min(CONCURRENCY, pending.length)) }, runner));
console.log(`done: ${done} translated, ${failures.length} failed -> ${FAILED_LOG}`);
