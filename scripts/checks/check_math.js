// Check the study guides without a browser: every formula parses in the vendored KaTeX
// with the macros the pages use, and every script (inline ones included) has valid syntax.
// Formulas that a page script builds at run time are not covered.
//
// Usage: node scripts/checks/check_math.js    (exit code 1 when a check fails)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const GUIDES = path.resolve(__dirname, "../../course-materials/06-study-guides");
const ASSETS = path.join(GUIDES, "assets");
const katex = require(path.join(ASSETS, "third-party/katex/katex.min.js"));

const errors = [];
let formulas = 0;
let scripts = 0;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { return entry.name === "third-party" ? [] : walk(full); }
    return [full];
  });
}

// The macros come from the page scripts themselves, so there is no second copy to update.
function macrosOf(file) {
  const found = fs.readFileSync(path.join(ASSETS, file), "utf8").match(/MACROS\s*=\s*(\{[\s\S]*?\n\s*\})/);
  if (!found) { throw new Error("no MACROS object in " + file); }
  return vm.runInNewContext("(" + found[1] + ")");
}

function checkText(where, text, macros) {
  let i = 0;
  while (i < text.length) {
    if (text[i] === "\\" && text[i + 1] === "$") { i += 2; continue; }
    if (text[i] !== "$") { i += 1; continue; }
    const mark = text.startsWith("$$", i) ? "$$" : "$";
    let end = i + mark.length;
    while (end < text.length && !(text.startsWith(mark, end) && text[end - 1] !== "\\")) { end += 1; }
    const tex = text.slice(i + mark.length, end);
    if (end >= text.length) { errors.push(where + ": unclosed " + mark + " before: " + tex.slice(0, 60)); return; }
    formulas += 1;
    try {
      katex.renderToString(tex, { displayMode: mark === "$$", macros: Object.assign({}, macros), throwOnError: true, strict: "ignore" });
    } catch (e) {
      errors.push(where + ": " + e.message.slice(0, 200));
    }
    i = end + mark.length;
  }
}

function checkScript(where, code) {
  scripts += 1;
  try { new vm.Script(code, { filename: where }); } catch (e) { errors.push(where + ": " + e.message); }
}

const ENTITIES = { lt: "<", gt: ">", amp: "&", quot: "\"", nbsp: " " };
const decode = (s) => s.replace(/&(lt|gt|amp|quot|nbsp);/g, (_, name) => ENTITIES[name]);

// KaTeX's auto-render looks for formulas inside one text node, so each text node is
// checked on its own.
function checkHtml(where, html, macros) {
  const body = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/gi, "<$1>");
  for (const text of body.split(/<\/?[A-Za-z!][^>]*>/)) { checkText(where, decode(text), macros); }
  for (const label of body.matchAll(/\bdata-toc="([^"]*)"/g)) { checkText(where + " data-toc", decode(label[1]), macros); }
}

function checkData(where, value, macros) {
  if (typeof value === "string") { checkHtml(where, value, macros); return; }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) { checkData(where + "." + key, value[key], macros); }
  }
}

const files = walk(GUIDES);
const pageMacros = macrosOf("study.js");
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const where = path.relative(GUIDES, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  checkHtml(where, html, pageMacros);
  for (const block of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) { checkScript(where, block[1]); }
}

const trainerMacros = macrosOf("trainer/trainer.js");
const collected = [];
const collect = (value) => { collected.push(value); };
const sandbox = vm.createContext({ window: {}, TRAINER: { slots: collect, kp: collect, add: collect } });
for (const file of files.filter((f) => f.endsWith(".js"))) {
  const where = path.relative(GUIDES, file).replace(/\\/g, "/");
  const code = fs.readFileSync(file, "utf8");
  checkScript(where, code);
  if (/^assets\/trainer\/data\/(kp|problems|slots)/.test(where)) {
    collected.length = 0;
    try { vm.runInContext(code, sandbox, { filename: where }); } catch (e) { errors.push(where + ": " + e.message); }
    if (!collected.length) { errors.push(where + ": registers no data"); }
    for (const value of collected) { checkData(where, value, trainerMacros); }
  }
}

console.log("formulas: " + formulas + " parsed, scripts: " + scripts + " checked");
for (const error of errors) { console.log("ERROR " + error); }
console.log(errors.length ? "FAIL: " + errors.length + " problem(s)" : "PASS");
process.exitCode = errors.length ? 1 : 0;
