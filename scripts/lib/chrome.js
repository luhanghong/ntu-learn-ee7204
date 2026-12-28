// Drive headless Chrome over the DevTools protocol, for check_site.js and
// capture_readme_media.js. Needs Node.js 22 or later (built-in WebSocket); no packages.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const CHROME = [
  "/usr/bin/google-chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
];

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

// Start Chrome with an empty profile, run the task with the connection, and stop Chrome.
async function withChrome(chromePath, task, flags = []) {
  const executable = chromePath || CHROME.find((p) => fs.existsSync(p));
  if (!executable) { throw new Error("Chrome not found; pass its path as the last argument"); }
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "headless-chrome-"));
  const chrome = spawn(executable, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--no-first-run", ...flags, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const browser = await connect(chrome);
    const result = await task(browser);
    await browser.send("Browser.close").catch(() => {});
    return result;
  } finally {
    chrome.kill();
  }
}

module.exports = { withChrome };
