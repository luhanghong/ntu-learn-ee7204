/* Countdown timer for the EE7204 mock quiz pages (mock-quiz-N.html), shared so that every mock quiz
   behaves the same. Each page provides the markup and the paper length:
     <div class="timer" id="timer" data-minutes="30"> with #t-clock, #t-which, #t-bar, #t-toggle, #t-reset,
     and one button per paper with data-start="<paper name>" (its label is set from data-minutes).
   One timer is shared by all papers of a page; it is saved through Study.save/Study.load (study.js),
   so a running or paused paper, or a finished one, survives a reload. Load after study.js. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var box = document.getElementById("timer");
  if (!box) { return; }
  /* Paper length comes from data-minutes on #timer; every visible duration label (the clock, the
     "Start" buttons, the confirmation) is derived from it, so one attribute sets the whole page. */
  var QUIZ_SECONDS = Math.round(60 * (Number(box.getAttribute("data-minutes")) || 30));
  var LOW_SECONDS = 5 * 60;
  var clock = document.getElementById("t-clock");
  var which = document.getElementById("t-which");
  var bar = document.getElementById("t-bar");
  var toggle = document.getElementById("t-toggle");
  var reset = document.getElementById("t-reset");

  var left = QUIZ_SECONDS;
  var handle = null;
  var paper = "";

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function mmss(t) { return two(Math.floor(t / 60)) + ":" + two(t % 60); }
  var FULL = mmss(QUIZ_SECONDS);
  document.querySelectorAll("[data-start]").forEach(function (btn) { btn.textContent = "Start " + FULL; });
  clock.textContent = FULL;

  /* The timer survives a reload: a running paper stores its deadline, a paused one its remainder. */
  function persist() {
    if (!paper) { window.Study.forget("timer"); return; }
    window.Study.save("timer", { paper: paper, endAt: handle ? Date.now() + left * 1000 : null, left: left });
  }

  function draw() {
    var shown = Math.max(left, 0);
    clock.textContent = mmss(shown);
    bar.style.width = (100 * shown / QUIZ_SECONDS) + "%";
    box.classList.toggle("low", left > 0 && left <= LOW_SECONDS);
    box.classList.toggle("over", left <= 0);
    toggle.textContent = handle ? "Pause" : "Resume";
    /* nothing to pause or resume once time is up */
    toggle.disabled = !paper || left <= 0;
    reset.disabled = !paper;
    padForTimer();
  }

  function stop() {
    if (handle) { clearInterval(handle); handle = null; }
  }

  function timeUp() {
    stop();
    left = 0;
    which.textContent = paper + ": time is up, pens down";
    draw();
    persist();
  }

  function run() {
    stop();
    /* count from a fixed deadline, so a throttled background tab cannot drift */
    var endAt = Date.now() + left * 1000;
    handle = setInterval(function () {
      left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      if (left <= 0) { timeUp(); }
      draw();
    }, 1000);
  }

  function start(name, seconds, running) {
    paper = name;
    left = seconds;
    which.textContent = paper + (running ? " running" : " paused");
    if (running) { run(); }
    draw();
  }

  document.querySelectorAll("[data-start]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-start");
      /* a paper with time already used is only replaced after a confirmation */
      if (paper && left < QUIZ_SECONDS &&
          !window.confirm("Start a fresh " + FULL + " for " + name + "? The timer of " + paper + " will be lost.")) {
        return;
      }
      start(name, QUIZ_SECONDS, true);
      persist();
    });
  });

  toggle.addEventListener("click", function () {
    if (left <= 0) { return; }
    if (handle) { stop(); which.textContent = paper + " paused"; }
    else { run(); which.textContent = paper + " running"; }
    draw();
    persist();
  });

  reset.addEventListener("click", function () {
    stop();
    paper = "";
    left = QUIZ_SECONDS;
    which.textContent = "No paper started";
    draw();
    toggle.textContent = "Pause";
    persist();
  });

  /* Keep anchored headings clear of the sticky timer, whose height changes when it wraps. */
  function padForTimer() {
    document.documentElement.style.scrollPaddingTop = "calc(var(--top-h) + " + (box.offsetHeight + 16) + "px)";
  }
  padForTimer();
  window.addEventListener("resize", padForTimer);

  /* Restore: a running paper from its deadline, a paused one from its remainder,
     and a finished one (remainder 0) straight into the time-up state. */
  var saved = window.Study.load("timer", null);
  if (saved && saved.paper) {
    var remaining = saved.endAt ? Math.round((saved.endAt - Date.now()) / 1000) : Number(saved.left);
    if (!isFinite(remaining)) {
      window.Study.forget("timer");
    } else {
      remaining = Math.min(Math.max(remaining, 0), QUIZ_SECONDS);
      start(saved.paper, remaining, Boolean(saved.endAt) && remaining > 0);
      if (remaining <= 0) { timeUp(); }
    }
  }
});
