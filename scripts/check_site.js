// Open every page of the built website in headless Chrome, at a desktop and a phone width,
// served under the same subpath as on GitHub Pages. A page fails on a missing resource, a
// script error, a formula KaTeX cannot render, sideways scrolling of the whole page, a shell
// that was not built, or a link that leaves the site for a local path. The exam trainer must
// also open a problem from its address. Needs Node.js 22 or later and Chrome; no packages.
//
// Usage: node scripts/check_site.js <site folder> [Chrome executable]
"use strict";
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const PREFIX = "/ntu-learn-ee7204/";
const WIDTHS = [1340, 390];
const TABS = Math.min(8, Math.max(2, os.availableParallelism()));
const PAGE_TIMEOUT = 20000;
const TRAINER = "exam-prep/exam-trainer.html";
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2"
};

const site = path.resolve(process.argv[2] || ".");
const chromePath = process.argv[3] || [
  "/usr/bin/google-chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
].find((p) => fs.existsSync(p));
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

function listFiles(dir, base = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(path.join(dir, e.name), base + e.name + "/") : [base + e.name]);
}
const files = new Set(listFiles(site));

// Looking names up in a list keeps letter case significant on every system, as on Pages.
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(request.url.split("?")[0]);
  const name = url.startsWith(PREFIX) ? url.slice(PREFIX.length) || "index.html" : null;
  if (name === null || !files.has(name)) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { "content-type": TYPES[path.extname(name)] || "application/octet-stream" });
  fs.createReadStream(path.join(site, name)).pipe(response);
});

async function connect(chrome) {
  const address = await new Promise((resolve, reject) => {
    let log = "";
    chrome.stderr.on("data", (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) { resolve(m[0]); } });
    chrome.on("exit", () => reject(new Error("Chrome did not start:\n" + log)));
  });
  const socket = new WebSocket(address);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  const waiting = new Map();
  const listeners = new Map();
  let last = 0;
  socket.onmessage = (event) => {
    const m = JSON.parse(event.data);
    if (!m.id) { const f = listeners.get(m.sessionId); if (f) { f(m); } return; }
    const w = waiting.get(m.id);
    waiting.delete(m.id);
    if (m.error) { w.reject(new Error(m.error.message)); } else { w.resolve(m.result); }
  };
  return {
    listeners,
    send: (method, params = {}, sessionId) => new Promise((resolve, reject) => {
      last += 1;
      waiting.set(last, { resolve, reject });
      socket.send(JSON.stringify({ id: last, method, params, sessionId }));
    })
  };
}

const PROBE = `({
  complete: document.readyState === "complete",
  formulas: document.querySelectorAll(".katex").length,
  broken: document.querySelectorAll(".katex-error").length,
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  shell: !!document.querySelector(".side a, .app"),
  note: !!document.querySelector(".site-note, .app"),
  left: [...document.querySelectorAll("a[href]")].filter((a) => a.origin === location.origin && !a.pathname.startsWith("${PREFIX}")).length,
  targets: [...new Set([...document.querySelectorAll("a[href]")].filter((a) => a.origin === location.origin).map((a) => a.pathname.slice(${PREFIX.length}) || "index.html"))],
  heading: (document.querySelector(".app") || document.body).innerText.length
})`;

async function visit(browser, origin, page, width) {
  const problems = [];
  const { browserContextId } = await browser.send("Target.createBrowserContext");
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
  browser.listeners.set(sessionId, ({ method, params }) => {
    if (method === "Network.responseReceived" && params.response.status >= 400) { problems.push(params.response.status + " " + params.response.url); }
    if (method === "Network.loadingFailed" && !params.canceled) { problems.push("request failed: " + params.errorText); }
    if (method === "Runtime.exceptionThrown") { problems.push("script error: " + ((params.exceptionDetails.exception || {}).description || params.exceptionDetails.text).split("\n")[0]); }
  });
  for (const domain of ["Network", "Runtime", "Page"]) { await browser.send(domain + ".enable", {}, sessionId); }
  await browser.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 }, sessionId);
  await browser.send("Page.navigate", { url: origin + PREFIX + page }, sessionId);

  // Ready when the page has loaded and its formulas and text have stopped changing.
  const deadline = Date.now() + PAGE_TIMEOUT;
  let state = {};
  let previous = "";
  let settled = 0;
  while (settled < 3 && Date.now() < deadline) {
    await sleep(250);
    const { result } = await browser.send("Runtime.evaluate", { expression: PROBE, returnByValue: true }, sessionId);
    state = result.value || {};
    const now = JSON.stringify(state);
    settled = state.complete && state.formulas && now === previous ? settled + 1 : 0;
    previous = now;
  }
  if (settled < 3) { problems.push("did not finish rendering in " + PAGE_TIMEOUT / 1000 + " s"); }
  if (state.broken) { problems.push(state.broken + " formula(s) not rendered"); }
  if (state.overflow > 0) { problems.push("page scrolls sideways by " + state.overflow + " px"); }
  if (!state.shell) { problems.push("page shell missing"); }
  if (!state.note) { problems.push("rights note missing"); }
  if (state.left) { problems.push(state.left + " link(s) leave the site for a local path"); }
  for (const target of state.targets || []) { if (!files.has(target)) { problems.push("link to a missing page: " + target); } }
  await browser.send("Target.disposeBrowserContext", { browserContextId });
  browser.listeners.delete(sessionId);
  return problems;
}

async function main() {
  if (!chromePath) { throw new Error("Chrome not found; pass its path as the second argument"); }
  await new Promise((resolve) => { server.listen(0, "127.0.0.1", resolve); });
  const origin = "http://127.0.0.1:" + server.address().port;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
  const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  let failed = 0;
  let count = 0;
  try {
    const browser = await connect(chrome);
    const pages = [...files].filter((f) => f.endsWith(".html")).sort();
    if (!pages.includes("index.html") || !pages.includes(TRAINER)) { throw new Error("index.html or " + TRAINER + " is missing"); }
    const queue = [...pages, TRAINER + "#p=ay2425-q4"].flatMap((page) => WIDTHS.map((width) => [page, width]));
    await Promise.all(Array.from({ length: TABS }, async () => {
      while (queue.length) {
        const [page, width] = queue.shift();
        const problems = await visit(browser, origin, page, width);
        count += 1;
        for (const problem of new Set(problems)) { failed += 1; console.log("ERROR " + page + " at " + width + " px: " + problem); }
      }
    }));
    await browser.send("Browser.close").catch(() => {});
  } finally {
    chrome.kill();
    server.closeAllConnections();
    server.close();
  }
  console.log(count + " page views");
  console.log(failed ? "FAIL: " + failed + " problem(s)" : "PASS");
  return failed ? 1 : 0;
}

main().then((code) => { process.exit(code); }, (error) => { console.error(error); process.exit(1); });
