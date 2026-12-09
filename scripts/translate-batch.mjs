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

import { readFile, writeFile, appendFile, unlink, mkdir } from "node:fs/promises";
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
// Thinking models spend reasoning tokens out of the same budget; long
// chunks then truncate (finish_reason=length). MAX_TOKENS=32000 covers a
// 12 KB chunk plus reasoning headroom.
const MAX_TOKENS = Number(process.env.MAX_TOKENS || 16000);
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
// Brand / kept-English phrases that must not count as translatable prose.
const KEEP_EN = [
  "Home Assistant", "What the Heck", "Year of the Voice",
  "Voice Preview Edition", "State of the Open Home",
];

// True when the text still holds translatable English prose (2+ consecutive
// English words outside code/tags/URLs). Used to (a) re-translate files where
// an upstream hunk was merged into an already-translated file, and (b) skip
// already-Chinese chunks of such mixed files.
function hasTranslatableEnglish(text) {
  if (!/[A-Za-z]{3,}/.test(text)) return false;
  let t = text;
  t = t.replace(/<!--[\s\S]*?-->/g, " ");
  t = t.replace(/```[\s\S]*?```/g, " ");
  t = t.replace(/`[^`\n]+`/g, " ");
  t = t.replace(/{%[\s\S]*?%}/g, " ").replace(/\{\{[\s\S]*?\}\}/g, " ");
  t = t.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
  t = t.replace(/<\/?[A-Za-z][^>\n]*>/g, " ");
  t = t.replace(/https?:\/\/\S+/g, " ");
  t = t.replace(/[\s(（"'\]）>]\/[A-Za-z0-9_][^\s]*/g, " ");
  t = t.replace(/&[a-zA-Z]+;|&#\d+;/g, " ");
  if (process.env.YAML_MODE) {
    t = t.replace(/^[ \t]*(?:- )?[A-Za-z_][\w.-]*:(?=[ \t]|$)/gm, " ");
  }
  for (const b of KEEP_EN) t = t.split(b).join(" ");
  return /[A-Za-z]{3,}[ \t'’\-]+[A-Za-z]{3,}/.test(t);
}

// Skip files that already carry Chinese (resume) — but only in markdown mode;
// in HTML chrome mode the same check applies (text nodes would hold CJK).
const pending = [];
for (const f of files) {
  try {
    const text = await readFile(f, "utf8");
    // A file with Chinese AND translatable English is pending: upstream hunks
    // merged into an already-translated file arrive as English.
    if (/[\u4e00-\u9fff]/.test(text) && !hasTranslatableEnglish(text)) continue;
  } catch {
    continue; // missing
  }
  pending.push(f);
}

const LISTNAME = (process.env.LIST_FILE || "inline").split("/").pop().replace(/\.txt$/, "");
const FAILED_LOG = `scripts/failed-${LISTNAME}.txt`;

console.log(`${pending.length}/${files.length} file(s) still to translate (rest already Chinese or missing)`);

const MD_PROMPT = `You translate Home Assistant documentation from English into Simplified Chinese (zh-Hans). Return ONLY the translated text — never explanations, never a code fence around the whole output.

The text contains protected placeholder tokens shaped like ZQ0QZ, ZQ1QZ, ZQ42QZ. Each token stands for a fragment (a URL, a link target, a Liquid tag, an HTML tag, or an inline code span) that MUST stay byte-identical:
- Copy every ZQ...QZ token exactly as it is: never translate it, never remove it, never merge two tokens, never move it out of its sentence.
- Translate the prose around the tokens naturally: "See ZQ7QZ for details" becomes "详见 ZQ7QZ"。

Rules:
1. Translate visible prose only: paragraphs, list items, table cells, heading text, blockquotes.
2. Keep the Markdown structure identical: same headings in the same order, same list/table/paragraph structure, same blank-line rhythm. Never merge, split, add or drop lines or elements.
3. A line holding only a token like ZZCODEBLOCK3ZZ represents a whole fenced code block: keep it alone on its own line, in the same position. Never wrap such a token in backticks or bold, never merge it into a paragraph, never put text on that line.
4. Terminology (use consistently): entity 实体, device 设备, service 服务, state 状态, automation 自动化, script 脚本, scene 场景, area 区域, helper 辅助元素, blueprint 蓝图, dashboard 仪表盘, integration 集成, trigger 触发器, condition 条件, action 动作, add-on 附加组件, zone 地理位置区域. Keep "Supervisor" in English.
5. Keep brand, product and file names in English: Home Assistant, ESPHome, Zigbee, Z-Wave, Matter, Raspberry Pi, Docker, Python, YAML, ...
6. Use full-width Chinese punctuation（，。：；）. Never invent, drop, merge or split content.`;

const HTML_PROMPT = `You translate an HTML fragment of the Home Assistant website from English into Simplified Chinese (zh-Hans). You return ONLY the translated fragment.

The text may contain protected placeholder tokens shaped like ZQ0QZ, ZQ1QZ: each stands for a Liquid tag or inline code that MUST stay byte-identical. Copy every ZQ...QZ token exactly as it is — never translate, remove, merge or move it.

Strict rules:
1. Translate ONLY visible text: text between HTML tags, the value of title="", alt="", placeholder="" and aria-label="" attributes.
2. Do NOT translate or alter: HTML tags, other attributes, class names, ids, URLs, Liquid ({{ ... }} / {% ... %}), inline code, comments.
3. Keep the element structure byte-identical apart from translated text: same tags in the same order, same attributes.
4. Home Assistant terms: entity 实体, service 服务, state 状态, automation 自动化, device 设备, integration 集成, dashboard 仪表盘, area 区域, add-on 加载项. Keep brand names in English.
5. Never add or remove tags, attributes, or whitespace around tags.`;

const YAML_PROMPT = `You translate a YAML data file of the Home Assistant website from English into Simplified Chinese (zh-Hans). You return ONLY the translated YAML.

The text may contain protected placeholder tokens shaped like ZQ0QZ, ZQ1QZ: each stands for a URL, path, Liquid tag or code fragment that MUST stay byte-identical. Copy every ZQ...QZ token exactly as it is — never translate, remove, merge or move it.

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
  // Models sometimes wrap a token line in backticks/bold ("`ZZCODEBLOCK3ZZ`")
  // or merge it with punctuation; unwrap before restoring so the block is not
  // silently dropped (a dropped block shifts the whole-file fingerprint).
  const normalized = text.replace(
    /^[ \t>*_-]*(`{1,3}|_\*?){0,2}\s*ZZCODEBLOCK(\d+)ZZ\s*(\1|[`_*]{1,3})?[ \t>*_-]*$/gm,
    "ZZCODEBLOCK$2ZZ",
  );
  return normalized.replace(/^ZZCODEBLOCK(\d+)ZZ$/gm, (_, n) => blocks[Number(n)] ?? "");
}

// ---- placeholder masking: the model never sees structural tokens ----
// Liquid tags, HTML tags, inline code, URLs and link targets leave the file
// as ASCII tokens ([[0]], [[1]], ...) that every model tested so far copies
// verbatim, and are restored byte-exactly afterwards. Nothing the model
// cannot see can be broken, which makes the pipeline model-agnostic.
function maskStructural(text, { liquidOnly = false } = {}) {
  // ZQ...QZ survived 35/35 on a dense 4 KB chunk with Hunyuan-MT-7B, where
  // [[n]]-style tokens got dropped; alphanumeric tokens read as untranslatable
  // codes to MT engines. The X-variant is the fallback if a file already
  // contains a ZQnQZ-shaped string.
  const collision = /ZQ\d+QZ/.test(text);
  const open = collision ? "ZQX" : "ZQ";
  const close = collision ? "XQZ" : "QZ";
  const saved = [];
  const stash = (m) => {
    saved.push(m);
    return `${open}${saved.length - 1}${close}`;
  };
  let out = text;
  // HTML comments (incl. IE conditional comments, which wrap REAL tags) must
  // be inert: masking the tags inside a comment leaves bare `<!--`/`-->`
  // fragments that the model mangles — it once turned IE conditionals into
  // nested <html> tags and dropped the doctype on every page. Stash whole
  // comments before anything else.
  out = out.replace(/<!--[\s\S]*?-->/g, stash);
  // Script/style bodies must never reach a model: translated JS string
  // literals break code, and the HTML fingerprint cannot see it. Masked
  // first so their inner Liquid/tags vanish too.
  out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, stash);
  out = out.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, stash);
  if (!liquidOnly) {
    // Markdown link/image targets: keep the text visible, hide the target.
    out = out.replace(/(\]\()([^)\s]+)(\))/g, (_, a, u, c) => a + stash(u) + c);
    // Bare URLs and site-absolute paths in prose.
    out = out.replace(/https?:\/\/[^\s)\]}>"']+/g, stash);
    out = out.replace(/(?<=[\s(（"'])\/[A-Za-z0-9_][A-Za-z0-9_\-./#]*/g, stash);
  }
  // Liquid tags and mustaches (both modes).
  out = out.replace(/\{%[^%]*?%\}/g, stash).replace(/\{\{[^}]*?\}\}/g, stash);
  if (!liquidOnly) {
    // Inline code spans and HTML tags.
    out = out.replace(/`[^`\n]+`/g, stash);
    out = out.replace(/<\/?[A-Za-z][^>\n]*>/g, stash);
  }
  return { masked: out, saved, open, close };
}

// Restores stashed fragments. Returns null when the model lost or mangled a
// placeholder — the caller then retries or keeps the English source.
function unmaskStructural(text, saved, open, close) {
  // MT engines "normalize" formatting around opaque tokens: they add
  // backticks or bold markers, use full-width brackets, or insert spaces.
  // The stashed fragments already carry their own formatting (inline code
  // spans are stashed WITH their backticks), so strip one decoration layer
  // before restoring — otherwise `` `X` `` would restore to double backticks.
  // All patterns are LINE-LOCAL ([ \t]*, never \s*): a cross-line match would
  // swallow everything between a token and a backtick that happens to sit on
  // a nearby ``` fence line, deleting fences and their surroundings.
  const core = "ZQ[ \\t]*X?(\\d+)X?[ \\t]*QZ";
  text = text.replace(new RegExp("`[ \\t]*" + core + "[ \\t]*`", "g"), (m, n) => `ZQ${n}QZ`);
  text = text.replace(new RegExp("\\*\\*[ \\t]*" + core + "[ \\t]*\\*\\*", "g"), (m, n) => `ZQ${n}QZ`);
  text = text.replace(new RegExp("【[ \\t]*" + core + "[ \\t]*】", "g"), (m, n) => `ZQ${n}QZ`);
  text = text.replace(new RegExp("［[ \\t]*" + core + "[ \\t]*］", "g"), (m, n) => `ZQ${n}QZ`);
  // Full-width parens around a token become ASCII parens (link targets).
  text = text.replace(/（[ \t]*(ZQX?\d+X?QZ)[ \t]*）/g, "($1)");
  // Canonicalize spacing / X-variant into the exact token form.
  text = text.replace(new RegExp(core, "g"), (m, n) => `${open}${n}${close}`);
  for (let i = saved.length - 1; i >= 0; i--) {
    const tok = `${open}${i}${close}`;
    if (!text.includes(tok)) return null;
    text = text.split(tok).join(saved[i]);
  }
  return text;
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
    // Category 3 counts quoted spans; models flip single→double quotes on
    // attributes they re-emit, which is semantically inert in HTML. Tag and
    // Liquid counts (categories 0-2) stay strict, so real structural breaks
    // are still caught.
    if (HTML_MODE) return i === 3 ? Math.abs(value - b[i]) <= 20 : value === b[i];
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
  if (process.env.DEBUG_DUMP) {
    await writeFile("scripts/debug-last-response.txt", bodyObject.messages.map((m) => `=== ${m.role} ===\n${m.content.slice(0, 3000)}`).join("\n") + "\n\n=== RAW RESPONSE ===\n" + (await readFile(responseFile, "utf8").catch(() => "(gone)")).slice(0, 6000), "utf8").catch(() => {});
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
      const json = JSON.parse(body);
      text = json?.choices?.[0]?.message?.content ?? "";
      // A "length" stop means the output was cut off mid-file: saving a
      // truncated translation would fail the fingerprint anyway, so fail
      // fast with a clear error.
      if (json?.choices?.[0]?.finish_reason === "length") {
        throw new Error("output truncated (finish_reason=length), lower MAX_CHUNK");
      }
    } catch (error) {
      if (/truncated/.test(error?.message || "")) throw error;
    }
  }
  return text.trim();
}

async function translateOnce(userPrompt, sysSuffix = "") {
  const reasoning = process.env.LLM_REASONING;
  const params = {
    model: MODEL,
    temperature: 0,
    // Non-streaming: the SSE parser below is only a fallback, and one JSON
    // body lets us check finish_reason (a "length" stop means the model was
    // cut off mid-file, which must be treated as a failure, not saved).
    stream: false,
    // Long pages exceed provider default budgets; thinking models spend
    // reasoning tokens out of the same budget.
    max_tokens: MAX_TOKENS,
    messages: [
      { role: "system", content: SYSTEM_PROMPT + sysSuffix },
      { role: "user", content: userPrompt },
    ],
  };
  // LLM_REASONING=omit sends no thinking parameter at all — some endpoint
  // models (e.g. "nvidia") reject enable_thinking/reasoning_effort outright.
  if (reasoning === "omit") {
    // no thinking parameter
  } else if (!reasoning || reasoning === "none") {
    params.enable_thinking = false;
  } else {
    params.reasoning_effort = reasoning;
  }
  const data = await chatCompletion(params);
  let text = data.trim();
  if (/^```[^\n]*\n/.test(text)) text = text.replace(/^```[^\n]*\n/, "");
  if (/\n```$/.test(text)) text = text.replace(/\n```$/, "");
  // Strip preambles some models add: an echoed/translated "--- SOURCE ---"
  // marker ("--- 源文件 ---"), "以下是翻译：" lead-ins, or a wrapped code
  // fence around the whole answer.
  text = text.replace(/^---\s*[^\n-][^\n]*?---\s*/, "").trim();
  text = text.replace(/^(?:以下是翻译[：:]?|翻译如下[：:]?|翻译后的中文文本[：:]?)\s*/, "").trim();
  if (!text) throw new Error("empty content from model");
  // Curly quotes break YAML frontmatter parsing; normalize them.
  text = text.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
  return text;
}

// Frontmatter is never sent to the model as YAML: keys and non-prose values
// (layout, permalink, date, tags...) must survive byte-exactly. Only the
// title/description/sidebar_label values are translated, via a separate
// marker-based plain-text call, and spliced back into the original block.
async function translateFrontmatter(fm, path) {
  const EOL = fm.includes("\r\n") ? "\r\n" : "\n";
  const lines = fm.split(/\r?\n/);
  const idx = [];
  lines.forEach((line, i) => {
    const m = line.match(/^(title|description|sidebar_label):[ \t]*(.+?)\r?$/);
    if (m && !/[\u4e00-\u9fff]/.test(m[2])) idx.push([i, m[2]]);
  });
  if (!idx.length) return fm;
  const stripped = idx.map(([, v]) => v.replace(/^["'](.*)["']$/, "$1"));
  const payload = stripped.map((v, i) => `[[${i}]] ${v}`).join("\n");
  // The endpoint fails often; one failed call must not silently keep the
  // English values (that is how hundreds of posts ended up with English
  // titles). Retry with backoff before giving up for this file.
  let map = null;
  for (let attempt = 1; attempt <= 5 && !map; attempt++) {
    try {
      const out = await translateOnce(
        `Translate each numbered line into Simplified Chinese. Lines start with a [[number]] marker: repeat the marker at the start of its translated line, keep the same order and the same number of lines. Output only the marked lines.\n${payload}`,
      );
      const parts = out.split(/\[\[(\d+)\]\]/);
      map = new Map();
      for (let i = 1; i < parts.length; i += 2) {
        map.set(Number(parts[i]), parts[i + 1].replace(/^\s+|\s+$/g, "").replace(/\s*\n\s*/g, " "));
      }
      if (!idx.every((_, k) => map.has(k))) {
        console.error(`    frontmatter ${path}: markers lost (attempt ${attempt})`);
        map = null;
      }
    } catch (e) {
      console.error(`    frontmatter ${path}: attempt ${attempt}: ${String(e.message || e).slice(0, 60)}`);
      map = null;
    }
    if (!map) await new Promise((r) => setTimeout(r, Math.min(30_000 * 2 ** (attempt - 1), 300_000)));
  }
  if (!map) return fm; // keep the English values rather than risk the file
  idx.forEach(([lineIdx], k) => {
    const key = lines[lineIdx].match(/^(title|description|sidebar_label):/)[1];
    lines[lineIdx] = `${key}: "${String(map.get(k)).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  });
  return lines.join(EOL);
}

async function translateFile(path) {
  const original = await readFile(path, "utf8");
  const fingerprint = structuralFingerprint(original);

  // Split off the frontmatter so no model ever sees it (markdown and HTML
  // pages both carry Jekyll frontmatter; YAML data files have none).
  let fm = "";
  let body = original;
  if (!YAML_MODE) {
    const fmMatch = original.match(/^---\r?\n[\s\S]*?\r?\n---(\r?\n|$)/);
    if (fmMatch) {
      fm = fmMatch[0];
      body = original.slice(fmMatch[0].length);
    }
  }
  const { source: protectedSource, blocks } =
    HTML_MODE ? { source: body, blocks: [] } : extractCodeBlocks(body);
  const { masked, saved, open, close } = maskStructural(protectedSource, {
    liquidOnly: HTML_MODE || YAML_MODE,
  });

  const chunks = splitChunks(masked);
  const RETRY_NOTE =
    "Your previous translation did not preserve the structure exactly: copy every [[number]] placeholder token unchanged, keep every heading, list, table, paragraph and line one-to-one with the source, translate only the prose, and never merge, split, add or drop elements.";

  const attemptTranslate = async (extra) => {
    const out = [];
    for (let i = 0; i < chunks.length; i++) {
      // Mixed files (upstream hunks merged into translated files): chunks that
      // are already Chinese and hold no translatable English pass through
      // unchanged — re-sending them risks drift on finished prose and wastes
      // tokens on a slow endpoint.
      if (/[\u4e00-\u9fff]/.test(chunks[i]) && !hasTranslatableEnglish(chunks[i])) {
        out.push(chunks[i]);
        continue;
      }
      // Instructions go in the system message: models tend to echo-translate
      // instructions found in the user message ("Part 2 of 2" → 中文).
      const sysSuffix = chunks.length > 1
        ? `\n\nYou receive part ${i + 1} of ${chunks.length} of one file ("${path}"). Translate this part fully, from beginning to end, exactly as you would if it were the whole file. Output only the translation of this part, no preamble.${extra ? `\n${extra}` : ""}`
        : `\n\nTranslate the whole text from beginning to end; output only the translation, no preamble.${extra ? `\n${extra}` : ""}`;
      const part = await translateOnce(chunks[i], sysSuffix);
      // Fail fast when this part lost placeholder tokens instead of wasting
      // the rest of a doomed attempt.
      const want = new Set(chunks[i].match(/ZQX?\d+X?QZ/g) || []);
      if (want.size) {
        const have = new Set(part.match(/ZQX?\d+X?QZ/g) || []);
        const lost = [...want].filter((t) => !have.has(t));
        if (lost.length) {
          console.error(`    part ${i + 1}/${chunks.length} lost ${lost.length} placeholder(s): ${lost.slice(0, 5).join(" ")}`);
          return null;
        }
      }
      out.push(part);
    }
    const joined = chunks.length > 1 ? out.join("\n") : out[0];
    if (process.env.DEBUG_DUMP) {
      const dumpDir = "scripts/debug-dump";
      await mkdir(dumpDir, { recursive: true });
      const base = path.split("/").pop().replace(/[^\w.-]/g, "_");
      await writeFile(`${dumpDir}/${base}.raw.txt`, joined, "utf8").catch(() => {});
      await writeFile(`${dumpDir}/${base}.masked.txt`, masked, "utf8").catch(() => {});
    }
    const restored = HTML_MODE ? joined : restoreCodeBlocks(joined, blocks);
    const un = unmaskStructural(restored, saved, open, close);
    if (un === null) {
      const missing = saved
        .map((_, i) => i)
        .filter((i) => !restored.includes(`${open}${i}${close}`));
      console.error(
        `    raw head: ${JSON.stringify(restored.slice(0, 160))}\n    missing tokens [${missing.length}/${saved.length}]: ${missing.slice(0, 10).join(",")}`,
      );
    }
    return un;
  };

  let translated = await attemptTranslate();
  let mismatch = translated === null || !fingerprintsMatch(structuralFingerprint(fm + translated), fingerprint);
  if (mismatch) {
    console.error(`  fingerprint ${path}\n    source:      ${JSON.stringify(fingerprint)}\n    1st attempt: ${translated === null ? "placeholder lost" : JSON.stringify(structuralFingerprint(fm + translated))}\n    1st head:    ${translated === null ? "" : JSON.stringify(translated.slice(0, 120))}`);
    if (translated !== null && process.env.DEBUG_DUMP) {
      const dumpDir = "scripts/debug-dump";
      await mkdir(dumpDir, { recursive: true });
      const base = path.split("/").pop().replace(/[^\w.-]/g, "_");
      await writeFile(`${dumpDir}/${base}.bad.txt`, fm + translated, "utf8").catch(() => {});
      await writeFile(`${dumpDir}/${base}.src.txt`, original, "utf8").catch(() => {});
    }
    translated = await attemptTranslate(RETRY_NOTE);
    mismatch = translated === null || !fingerprintsMatch(structuralFingerprint(fm + translated), fingerprint);
    if (mismatch) {
      console.error(`    2nd attempt: ${translated === null ? "placeholder lost" : JSON.stringify(structuralFingerprint(fm + translated))}`);
      // Keep the English source: a partially wrong translation is worse than none.
      return { path, status: "skipped, structure mismatch" };
    }
  }
  // Frontmatter values are translated only after the body passed, in a
  // separate call that cannot touch the keys.
  const fmOut = fm ? await translateFrontmatter(fm, path) : fm;
  await writeFile(path, `${(fmOut + translated).replace(/\s+$/, "")}\n`, "utf8");
  return { path, status: "translated" };
}

const failures = [];
let index = 0;
let done = 0;
const startedAt = Date.now();

const INFINITE_RETRY = process.env.INFINITE_RETRY === "1";

async function runner() {
  while (index < pending.length) {
    const path = pending[index++];
    let ok = false;
    let deferred = false;
    let round = 0;
    while (!ok) {
      round++;
      try {
        const t0 = Date.now();
        const result = await translateFile(path);
        if (result.status === "translated") {
          done++;
          const rate = done / ((Date.now() - startedAt) / 3600000);
          console.log(`${result.status}: ${path} (${((Date.now() - t0) / 1000) | 0}s, ${rate.toFixed(1)}/h, ${done}/${pending.length})`);
          ok = true;
          break;
        }
        // Structure mismatch: translateFile already re-attempted twice
        // internally. Non-infinite mode leaves the file English for a later
        // run after 3 rounds; infinite-retry mode defers the file to the
        // back of the queue so starved files get airtime instead of
        // head-of-line blocking — the file comes back when the queue
        // wraps around, so it is still retried forever.
        if (!INFINITE_RETRY && round >= 3) break;
        if (INFINITE_RETRY && round >= 3) {
          deferred = true;
          break;
        }
        console.error(`round ${round} failed (${path}), retrying`);
      } catch (error) {
        console.error(`${error.message} (${path}, round ${round})`);
        if (!INFINITE_RETRY && round >= 3) break;
        if (INFINITE_RETRY && round >= 3) {
          deferred = true;
          break;
        }
      }
      await new Promise((r) => setTimeout(r, Math.min(round * 30000, 600000)));
    }
    if (deferred) {
      pending.push(path);
      console.error(`deferred to queue end after ${round} rounds (${path})`);
    } else if (!ok) {
      failures.push(path);
      await appendFile(FAILED_LOG, `${path}\n`, "utf8").catch(() => {});
    }
  }
}

await Promise.all(Array.from({ length: Math.max(1, Math.min(CONCURRENCY, pending.length)) }, runner));
console.log(`done: ${done} translated, ${failures.length} failed -> ${FAILED_LOG}`);
