#!/usr/bin/env node
// Debug: mask a file exactly like translate-batch.mjs, send one chunk to the
// model, and show which placeholders came back mangled/lost.
import { readFile } from "node:fs/promises";

const file = process.argv[2];
const original = await readFile(file, "utf8");

let src = "";
for (let i = 1; i < process.argv.length; i++) if (process.argv[i].endsWith(".mjs")) src = await readFile(process.argv[i], "utf8");
if (!src) src = await readFile("scripts/translate-batch.mjs", "utf8");
// eval the mask functions out of the script by importing is impossible (side
// effects), so re-implement the same mask here (kept in sync manually).
const CODE_PLACEHOLDER = (n) => `ZZCODEBLOCK${n}ZZ`;
function extractCodeBlocks(text) {
  const blocks = [];
  const source = text.replace(/^([`~]{3,})[^\n]*\n([\s\S]*?)^\1[^\n]*$/gm, (fence) => { blocks.push(fence); return CODE_PLACEHOLDER(blocks.length - 1); });
  return { source, blocks };
}
function maskStructural(text, { liquidOnly = false } = {}) {
  const collision = /\[\[\d+\]\]/.test(text);
  const wrap = (n) => (collision ? `[[X${n}]]` : `[[${n}]]`);
  const open = collision ? "[[X" : "[[";
  const close = collision ? "X]]" : "]]";
  const saved = [];
  const stash = (m) => { saved.push(m); return wrap(saved.length - 1); };
  let out = text;
  if (!liquidOnly) {
    out = out.replace(/(\]\()([^)\s]+)(\))/g, (_, a, u, c) => a + stash(u) + c);
    out = out.replace(/https?:\/\/[^\s)\]}>"']+/g, stash);
    out = out.replace(/(?<=[\s(（"'])\/[A-Za-z0-9_][A-Za-z0-9_\-./#]*/g, stash);
  }
  out = out.replace(/\{%[^%]*?%\}/g, stash).replace(/\{\{[^}]*?\}\}/g, stash);
  if (!liquidOnly) {
    out = out.replace(/`[^`\n]+`/g, stash);
    out = out.replace(/<\/?[A-Za-z][^>\n]*>/g, stash);
  }
  return { masked: out, saved, open, close };
}

let fm = "", body = original;
const fmMatch = original.match(/^---\r?\n[\s\S]*?\r?\n---(\r?\n|$)/);
if (fmMatch) { fm = fmMatch[0]; body = original.slice(fmMatch[0].length); }
const { source, blocks } = extractCodeBlocks(body);
const { masked, saved } = maskStructural(source);
console.log(`placeholders: ${saved.length}`);
console.log(`--- masked sample (first 500) ---`);
console.log(masked.slice(0, 500));
console.log(`--- saved fragments (first 10) ---`);
saved.slice(0, 10).forEach((s, i) => console.log(`[[${i}]] = ${JSON.stringify(s.slice(0, 90))}`));
