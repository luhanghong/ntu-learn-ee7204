// Record the README pictures from the study guides, so they can be made again after a page
// changes: two short animations and three screenshots, written to .github/assets/.
//
// The animations run on virtual time: the page's animation clock moves only when a frame is
// taken, so a slow computer gives the same motion. With the same Chrome, Pillow and fonts, a
// second run gives the same files byte for byte. Only self-made figures are framed; keep
// statements of NTU problems out of every picture.
//
// Usage: node scripts/capture_readme_media.js [--only name,name] [--python python] [Chrome executable]
// Needs Chrome, and Pillow in the given Python (it is in environment.yml).
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { withChrome } = require("./chrome.js");

const ROOT = path.resolve(__dirname, "..");
const GUIDES = path.join(ROOT, "course-materials/06-study-guides");
const OUT = path.join(ROOT, ".github/assets");
const PAGE_TIMEOUT = 20000;
const TICK_MS = 1000 / 60;
// Software rendering: a graphics card gives slightly different pixels from run to run.
const FLAGS = ["--disable-gpu", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"];

// Animations share one canvas and screenshots another, so they line up in a row.
const CLIP = { width: 480, height: 270, scale: 5 / 3 };
const STILL = { width: 880, height: 550, scale: 15 / 11 };

// ---------- page helpers ----------
const CLOCK = `(() => {
  const native = window.requestAnimationFrame.bind(window);
  const clock = window.__clock = { on: false, now: 0, queue: [] };
  window.requestAnimationFrame = (f) => {
    if (clock.on) { clock.queue.push(f); return 0; }
    return native((t) => { if (clock.on) { clock.queue.push(f); } else { f(t); } });
  };
  clock.start = () => { clock.now = 1000; clock.on = true; };
  clock.tick = (ms) => { clock.now += ms; const due = clock.queue; clock.queue = []; due.forEach((f) => f(clock.now)); };
})()`;

// Put the framed elements on an empty canvas over the page; their event handlers stay attached.
const frameScript = (size) => `window.__frame = (css, html = "") => {
  const style = document.createElement("style");
  style.textContent = "html { overflow: hidden !important; } #shot { position: fixed; left: 0; top: 0; z-index: 99999; box-sizing: border-box; " +
    "width: ${size.width}px; height: ${size.height}px; background: #fbfcfe; overflow: hidden; color: #14213d; } " + css;
  document.head.appendChild(style);
  document.body.classList.add("no-zh");
  const shot = document.createElement("div");
  shot.id = "shot";
  shot.innerHTML = html;
  document.body.appendChild(shot);
  return shot;
}`;

// ---------- pictures ----------
const POLE_PATH = [];
for (let tenth = -10; tenth <= 3; tenth += 1) { POLE_PATH.push(tenth / 10); }

const PICTURES = {
  // Drag the pole pair across the imaginary axis: decay, constant oscillation, growth.
  "demo-poles": {
    page: "chapters/chapter-04-stability.html",
    ready: "!!document.querySelector('#pm-read .badge') && !!document.querySelector('#pm-read .katex')",
    setup: `(() => {
      const shot = __frame(
        "#shot { font-family: 'Segoe UI', system-ui, sans-serif; } #shot svg { position: absolute; left: 14px; top: 10px; width: 452px; height: auto; } #shot svg text { font-size: 15px; } " +
        "#shot #pm-poles text { font-size: 32px; } #shot #pm-ymax { display: none; } " +
        "#shot .row { position: absolute; left: 32px; right: 27px; bottom: 16px; height: 28px; display: flex; align-items: center; justify-content: space-between; } " +
        "#shot .row label { display: flex; align-items: center; gap: 10px; font-size: 17px; } #shot .row input { width: 150px; accent-color: #1d5fd0; } " +
        "#shot .verdict { font-size: 16px; font-weight: 600; } #shot .verdict .badge { margin: 0; font-size: 16px; }",
        "<div class='row'><label></label><span class='verdict'></span></div>");
      shot.prepend(document.getElementById("pm-svg"));
      const slider = document.getElementById("pm-sigma");
      const label = shot.querySelector("label");
      label.textContent = "\\u03c3";
      label.append(slider);
      window.__pole = (sigma) => {
        slider.value = sigma;
        slider.dispatchEvent(new Event("input"));
        shot.querySelector(".verdict").replaceChildren(document.querySelector("#pm-read .badge").cloneNode(true));
      };
    })()`,
    frames: POLE_PATH.map((sigma) => ({
      run: "__pole(" + sigma + ")",
      ms: sigma === POLE_PATH[0] ? 700 : sigma === 0 ? 900 : 200
    }))
  },
  // Inside the unit circle every trajectory slides to the equilibrium; outside, it escapes.
  // The scene is the page's own (lecture Example 5.11). Only the look is set for a small
  // picture: camera, a brighter bowl, line colors that stand out on it, and thicker lines.
  "demo-attraction": {
    page: "exam-prep/exam-trainer.html#p=l05-ex5-11",
    ready: "!!(window.TRAINER_ANIM && window.TRAINER && TRAINER.reg.problems['l05-ex5-11'])",
    setup: `(async () => {
      Object.defineProperty(window, "devicePixelRatio", { get: () => 1 });
      const shot = __frame(
        "#shot .an { border: 0; margin: 0; } #shot .an-stage { height: ${CLIP.height}px; background: none; } " +
        "#shot .t3 canvas { filter: saturate(1.25) brightness(1.18); } #shot .an-cap, #shot .an-ctl { display: none; } #shot .t3-lab { font-size: 16px; } #shot .t3-lab.vec { background: rgba(251, 252, 254, .85); }", "<div></div>");
      const step = TRAINER.reg.problems["l05-ex5-11"].steps.find((s) => s.anim && s.anim.type === "surface3d");
      const params = Object.assign({}, step.anim.params, { cam: [0.55, -3.05, 2.5], target: [0, 0, 0.98] });
      params.trajs = { inside: Object.assign({}, params.trajs.inside, { color: "#ffffff" }), outside: params.trajs.outside };
      params.curves = { ring: Object.assign({}, params.curves.ring, { color: "#f5c518" }) };
      await TRAINER_ANIM.loadThree();
      __clock.start();
      TRAINER_ANIM.mount(shot.firstChild, { type: "surface3d", params }, {
        ui: () => "",
        renderMath: (e) => { e.innerHTML = e.textContent.replace(/\\$([^$]+)\\$/g, (_, tex) => katex.renderToString(tex)); }
      });
      while (!shot.querySelector(".t3 canvas")) { await new Promise((r) => setTimeout(r, 50)); }
      window.__show = (i) => shot.querySelector("[data-f='" + i + "']").click();
    })()`,
    frames: [
      ...Array.from({ length: 8 }, () => ({ run: "__clock.tick(" + TICK_MS + ")", repeat: 6, ms: 100 })),
      { run: "__show(2)", ms: 0 },
      ...Array.from({ length: 31 }, () => ({ run: "__clock.tick(" + TICK_MS + ")", repeat: 6, ms: 100 }))
    ]
  },
  // The recipe of one question type: the way every chapter page is built.
  "shot-chapter": {
    page: "chapters/chapter-05-controllability-and-observability.html",
    ready: "document.querySelectorAll('ol.recipe .katex').length > 5",
    setup: `(() => {
      const shot = __frame("#shot { background: #f2f5f9; padding: 22px 26px; display: flex; flex-direction: column; justify-content: center; } " +
        "#shot h2 { margin: 0 0 14px; font-size: 28px; } #shot ol.recipe { margin: 0; } #shot ol.recipe > li { font-size: 17px; } #shot ol.recipe > li:last-child { margin-bottom: 0; }");
      const recipe = document.querySelectorAll("ol.recipe")[1];
      const title = [...document.querySelectorAll("main h2")].filter((h) => h.compareDocumentPosition(recipe) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
      shot.append(title);
      shot.append(recipe);
    })()`
  },
  // The method map alone: the pane beside it on the page shows the problem statement.
  "shot-map": {
    page: "exam-prep/exam-trainer.html#p=l05-ex5-11",
    ready: "document.querySelectorAll('.mm-node').length > 3",
    setup: `(async () => {
      const shot = __frame("#shot .map { height: 100%; visibility: visible; display: flex; background: #f2f5f9; } #shot .mm-bar { position: absolute; visibility: hidden; } #shot .mm-info { display: none; }");
      shot.append(document.querySelector(".map"));
      const [, method, fit] = shot.querySelectorAll(".mm-bar button");
      for (const button of [method, fit]) { button.click(); await new Promise((r) => setTimeout(r, 300)); }
    })()`
  },
  "shot-home": {
    page: "index.html",
    ready: "document.querySelectorAll('main .map a').length > 6",
    setup: `(() => {
      const shot = __frame("#shot { background: #f2f5f9; padding: 24px 26px; display: flex; align-items: center; } " +
        "#shot .map { margin: 0; width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; height: 100%; } #shot .map .t { font-size: 20px; } #shot .map .d { font-size: 16.5px; }");
      const cards = document.querySelector("main .map");
      [...cards.children].slice(6).forEach((card) => card.remove());
      shot.append(cards);
    })()`
  }
};

// ---------- capture ----------
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function capture(browser, name, folder) {
  const picture = PICTURES[name];
  const size = picture.frames ? CLIP : STILL;
  const view = picture.view || (picture.frames ? { width: 1340, height: 900 } : size);
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
  const send = (method, params) => browser.send(method, params, sessionId);
  const run = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (exceptionDetails) { throw new Error(name + ": " + ((exceptionDetails.exception || {}).description || exceptionDetails.text)); }
    return result.value;
  };
  await send("Page.enable");
  await send("Page.addScriptToEvaluateOnNewDocument", { source: CLOCK });
  await send("Emulation.setDeviceMetricsOverride", { width: view.width, height: view.height, deviceScaleFactor: size.scale, mobile: false });
  const [file, hash] = picture.page.split("#");
  await send("Page.navigate", { url: pathToFileURL(path.join(GUIDES, file)).href + (hash ? "#" + hash : "") });
  const deadline = Date.now() + PAGE_TIMEOUT;
  while (!(await run("document.readyState === 'complete' && (" + picture.ready + ")").catch(() => false))) {
    if (Date.now() > deadline) { throw new Error(name + ": the page was not ready in " + PAGE_TIMEOUT / 1000 + " s"); }
    await sleep(100);
  }
  await run("document.fonts.ready.then(() => 0)");
  await send("Emulation.setScrollbarsHidden", { hidden: true });
  await run(frameScript(size) + "; 0");
  if (picture.setup) { await run(picture.setup); }
  await sleep(400);

  const frames = [];
  const clip = Object.assign({ x: 0, y: 0, width: size.width, height: size.height }, picture.clip, { scale: 1 });
  for (const step of picture.frames || [{ ms: 0, still: true }]) {
    for (let i = 0; i < (step.run ? step.repeat || 1 : 0); i += 1) { await run(step.run + "; 0"); }
    if (!step.ms && !step.still) { continue; }
    const { data } = await send("Page.captureScreenshot", { format: "png", clip });
    const file = path.join(folder, name + "-" + String(frames.length).padStart(3, "0") + ".png");
    fs.writeFileSync(file, Buffer.from(data, "base64"));
    frames.push({ file, ms: step.ms });
  }
  await browser.send("Target.closeTarget", { targetId });
  return frames;
}

async function main() {
  const args = process.argv.slice(2);
  const option = (flag, fallback) => { const i = args.indexOf(flag); return i < 0 ? fallback : args.splice(i, 2)[1]; };
  const names = option("--only", Object.keys(PICTURES).join(",")).split(",");
  const python = option("--python", "python");
  const unknown = names.filter((name) => !PICTURES[name]);
  if (unknown.length) { throw new Error("unknown picture: " + unknown.join(", ")); }
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "readme-media-"));
  try {
    const plan = {};
    await withChrome(args[0], async (browser) => {
      for (const name of names) { plan[path.join(OUT, name + (PICTURES[name].frames ? ".gif" : ".png"))] = await capture(browser, name, folder); }
    }, FLAGS);
    fs.writeFileSync(path.join(folder, "plan.json"), JSON.stringify(plan));
    execFileSync(python, [path.join(__dirname, "encode_readme_media.py"), path.join(folder, "plan.json")], { stdio: "inherit" });
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

main().then(() => { process.exit(0); }, (error) => { console.error(error.message); process.exit(1); });
