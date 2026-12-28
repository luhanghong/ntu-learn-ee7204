# Study guides (interactive HTML)

Exam-oriented speed guides for Part I (Chapters 1 to 6, Prof. Xie Lihua, School of EEE) and Part II (Chapters 7 to 10, Prof. Su Rong, School of EEE), one self-contained page per chapter. Read them at <https://luhanghong.github.io/ntu-learn-ee7204/>, or open `index.html` in a browser; everything works offline.

Scope: all of Part I, lecture numbers 1 to 7 (Chapters 1 to 6), and all of Part II (Chapters 7 to 10). Chapters 1 to 5 match the Quiz 1 syllabus; Chapter 6 (Lecture 7) follows it and ends with a review map of Part I. Mock Quiz 1 covers the Quiz 1 syllabus only; Mock Quiz 2 covers Chapters 7 to 9, the Part II chapters taught before Quiz 2, and opens with the recalled past Quiz 2 paper. For the final exam there is one timed page per archived past paper (2023-2024, 2024-2025 and 2025-2026), an exam focus page that compares them slot by slot, and a memory handbook that condenses what to memorize for each slot (see [Memory handbook](#memory-handbook)). Where a Part II slide example has an arithmetic slip (flagged `sic` in the transcription), the page teaches the corrected result and says what the slide prints.

| Page | Status |
| --- | --- |
| `index.html` | ready |
| `chapters/chapter-01-introduction-to-dynamical-systems.html` | ready (approved style template) |
| `chapters/chapter-02-basics-of-linear-algebra.html` | ready |
| `chapters/chapter-03-solution-of-state-space-equations.html` | ready |
| `chapters/chapter-04-stability.html` | ready |
| `chapters/chapter-05-controllability-and-observability.html` | ready |
| `chapters/chapter-06-time-domain-synthesis.html` | ready (includes an exam-style question and the Part I review map) |
| `mock-quizzes/mock-quiz-1.html` | ready (three self-made papers, two short questions each, 30 minute timer) |
| `assignment-notes/assignment-01-notes.html` | ready (the five Part I assignment questions with worked solutions and quick checks; see [Assignment notes](#assignment-notes)) |
| `chapters/chapter-07-polynomial-fraction-description.html` | ready (Part II) |
| `chapters/chapter-08-polynomial-fraction-applications.html` | ready (Part II) |
| `chapters/chapter-09-state-feedback-and-state-estimation.html` | ready (Part II) |
| `chapters/chapter-10-pole-placement-and-robust-tracking.html` | ready (Part II; corrects Example 10.1) |
| `mock-quizzes/mock-quiz-2.html` | ready (recalled past Quiz 2 paper with a marked solution, then three self-made papers on Chapters 7 to 9, 30 minute timer) |
| `assignment-notes/assignment-02-notes.html` | ready (the four Part II assignment questions with worked solutions and quick checks; see [Assignment notes](#assignment-notes)) |
| `exam-prep/exam-focus.html` | ready (slot map of the three archived finals, marks by chapter, 2026 prediction, recurring traps; the lecture-hint section grows as recording weeks are processed) |
| `exam-prep/memory-handbook.html` | ready (pre-exam memory cards by slot, Q1 to Q5: formulas, mnemonics, answer skeletons, traps, English answer sentences, a do-not-memorize list, a last-ten-minutes page and a recall drill; see [Memory handbook](#memory-handbook)) |
| `past-exams/past-exam-ay2023-2024-sem1.html` | ready (the 2023-2024 final with full worked solutions and quick checks, 180 minute timer) |
| `past-exams/past-exam-ay2024-2025-sem1.html` | ready (the 2024-2025 final with full worked solutions and quick checks, 180 minute timer) |
| `past-exams/past-exam-ay2025-2026-sem1.html` | ready (the 2025-2026 final with full worked solutions and quick checks, 180 minute timer) |
| `exam-prep/exam-trainer.html` | ready (54 official big questions by exam slot, Q1 to Q5: the 18 past-final items, both assignments, lecture and in-class examples; see [Exam trainer](#exam-trainer)) |

The past exam pages follow the mock quiz layout (`assets/mock.css`, `assets/mock-timer.js`, one paper per page with `data-minutes="180"`). Their question text is taken from the transcriptions in `../05-past-exam-papers/`; the solutions are self-written (no official solutions are archived) and every number was checked with exact symbolic arithmetic. `exam-focus.html` is the only page that quotes the lecture recordings (`../02-lecture-recordings/`), always with week and timestamp; the chapter pages name a lecturer remark by week only, in a level badge or an exam card, and link the exam-focus row that holds it.

Every page uses the page shell described below. The chapter pages and the mock quizzes also use the structured answer layout, the `ul.recall` lists and the KaTeX Chinese notes (Chapter 3 was the approved sample; each mock quiz has a recall list only in its game plan, and its paper labels name topics only, so the timed papers give nothing away).

## Structure

Only `index.html`, this README and `assets/` sit at the top; every other page lives in the folder of its type:

| Folder | Pages |
| --- | --- |
| `chapters/` | one page per chapter, Chapters 1 to 10 |
| `mock-quizzes/` | one timed mock quiz per quiz |
| `assignment-notes/` | one notes page per take-home assignment |
| `past-exams/` | one timed page per archived final |
| `exam-prep/` | the cross-year final-exam pages: exam focus, memory handbook and exam trainer |

The folders sort files only. The guide switcher and the index keep their own order, by course part and then the final exam (`group` in `assets/pages.js`). Elsewhere this README names a page by its file name alone. Links in a page are relative to its own folder (`../assets/...`, `../exam-prep/exam-focus.html#row`), and so are the links in the trainer data files, which resolve from `exam-prep/exam-trainer.html`; only the paths in `assets/pages.js` start from the folder of `index.html`.

- Website: `scripts/site/build_site.py` copies this folder without this README, points links that leave the folder to the files on GitHub, and adds `assets/favicon.svg`. Write links as relative paths; the build rewrites them. Progress is kept per browser and address, so answers saved in an offline copy reach the website only through Back up and Restore.
- Rights note: `study.js` puts it at the end of every page, and the trainer shows it in its menu (`rightsNote` in `ui.js`). Both link `NOTICE.md`.
- `assets/pages.js`: the page manifest (id, file path from the folder of `index.html`, chapter number, title, in reading order; `group` for the guide-switcher heading; `exam` with the chapter's final-exam level, evidence and exam-focus link). `study.js` builds the guide switcher, the per-guide progress, the previous/next links and the chapter level marks from it, so adding a page means one entry here. Its `backup` entry sets the whole-site progress backup in every page's Tools card: Back up saves every `localStorage` key with one of its prefixes (the guide pages and the Exam Trainer) to one JSON file tagged with `app` and `version`, Restore replaces them from such a file and ignores any other key, and Clear all deletes them; Reset my answers still clears only the current page.
- Page shell, built by `study.js` on every page:
  - Left sidebar: the guide switcher at the top (every page one click away, with answered counts), grouped under Part I, Part II and Final exam headings; every number is the same neutral ring, Core and High chapters add a corner dot, and the current page has a yellow number. Then "On this page" with one entry per `h2` and its quick-check count; each entry has a fixed icon column that shows the section's level dot, or its emoji when the section has no level, and counts are set in fixed cells so their slashes line up. One legend at the foot of the sidebar names the dot levels that occur on the page. The section list scrolls and follows the reading position; the guide list is capped at 45% of the window height and scrolls on its own beyond that (it starts with the current page centered), so short screens such as a phone in landscape still reach every guide and the section list.
  - Right section guide rail: the outline of the current section (formulas, recipe, worked examples, checks with their status, callouts), its "Remember" items, progress with the list of questions missed on the first try, and tools (exam-only view on rated chapter pages, Chinese notes, show or hide all steps, reset). It docks at 1340px and wider and is a drawer opened from a floating button below that.
  - The content fills the whole space between the two columns (no centered column with empty margins); from 1700px both columns get wider.
  - Below 900px the sidebar becomes a drawer opened from a sticky top bar. Every page ends with previous/next links and has a reading-progress bar and a back-to-top button.
- `assets/study.css`, `assets/study.js`: shared look and behavior (the shell above, Chinese-note toggle, step-by-step worked examples, multiple-choice and fill-in checks; Enter in a fill-in box moves to the next box and checks from the last one, and a block with an empty box is not graded or scored; numeric answers accept fractions and the minus signs and slashes of phone and Chinese keyboards; the first-try score, the picked option, the typed fill-in values and their checked or revealed state are kept in `localStorage` and restored on reload; the mock quiz timers, including a finished paper, are restored the same way through `Study.load` and `Study.save`, and printing a mock quiz leaves out answers and solutions).
- Wide formulas: a display formula (and the hero formula) wider than its column is shrunk to fit, down to 70% (`MIN_FIT` in `study.js`, or a little further when only a few pixels are missing, `FIT_SLACK`); only one that is still too wide scrolls sideways, with a thin scrollbar. Formulas are fitted in batches (a few layouts per batch, not one per formula), and a formula drawn by `Study.renderTex` or `Study.renderMath` is fitted at once. Where the browser has `ResizeObserver`, hidden formulas are fitted when they are revealed and all are fitted again on resize; without it, only a window resize refits. Everything is fitted again after the KaTeX fonts load. Page scripts that show hidden math themselves can call `Study.refit()`. Printing lets wide math run on instead of clipping it. Containers that scroll sideways never scroll vertically.
- `assets/third-party/katex/`: KaTeX 0.16.11 (MIT, see its `LICENSE`), vendored so math renders without a network connection. Only the `woff2` fonts are kept.
- `assets/third-party/three/`: three.js 0.187.0 (MIT, see its `LICENSE`) with `OrbitControls`, bundled into one classic script, `three-bundle.min.js`, because pages opened from the file system cannot load ES modules. Only `exam-trainer.html` uses it, and only once a 3D animation is opened. To rebuild, in an empty scratch folder: `npm install three@<version> esbuild`, write `entry.js` with `import * as T from "three"; import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"; window.THREE = Object.assign({}, T, { OrbitControls });`, then run `npx esbuild entry.js --bundle --minify --format=iife --legal-comments=none --charset=ascii --target=es2019 --outfile=three-bundle.min.js`.
- `exam-trainer.html` with `assets/trainer/`: the exam trainer, described in [Exam trainer](#exam-trainer).
- `assets/figures/`: figures cropped from the source PDFs, shown in a problem statement where the source question has a figure. Each is cut with poppler at 200 dpi in grayscale, `pdftoppm -r 200 -gray -png -singlefile -f P -l P -x X -y Y -W W -H H <source.pdf> <name>`, and the page shows it at half its pixel size (so it stays sharp on high-density screens). Markup: `<figure class="src-fig"><a href="../assets/figures/<name>.png" target="_blank" rel="noopener"><img src="..." width="..." height="..." decoding="async" alt="<short text description>"></a><figcaption>...</figcaption></figure>`; the explicit size keeps the layout from jumping while the image loads, and a click opens the full image. The styles are in `study.css` and `trainer.css`.

  | File | Source PDF | Page | Crop box at 200 dpi (x, y, W, H) | Used in |
  | --- | --- | --- | --- | --- |
  | `ay2324-q5-fig1.png` | `exam-ay2023-2024-sem1.pdf` | 3 | 280, 1560, 1160, 330 | trainer `ay2324-q5`, past-exam page Q5 |
  | `ay2425-q5-fig1.png` | `exam-ay2024-2025-sem1.pdf` | 4 | 290, 900, 1140, 370 | trainer `ay2425-q5`, past-exam page Q5 |
  | `ay2526-q5-fig1.png` | `exam-ay2025-2026-sem1.pdf` | 3 | 290, 1330, 1120, 480 | trainer `ay2526-q5`, past-exam page Q5 |
  | `a1-q1-fig1.png` | `assignment-01.pdf` | 2 | 240, 830, 930, 520 | trainer `a1-q1`, Assignment 1 notes Q1 |
  | `a2-q4-fig1.png` | `assignment-02.pdf` | 1 | 205, 1645, 1000, 340 | trainer `a2-q4`, Assignment 2 notes Q4 |
  | `l10-ex10-3-fig9-2.png` | `lecture-10-pole-placement-and-robust-tracking.pdf` | 10 | 100, 754, 1444, 370 | trainer `l10-ex10-3` |
- `assets/mock.css`, `assets/mock-timer.js`: shared by the mock quiz pages (`mock-quiz-N.html`), loaded after `study.css` and `study.js`. They hold the sticky countdown timer, paper headers, question boxes and the print layout. The paper length is set once per page by `data-minutes` on `#timer`; the clock, the "Start" buttons and the confirmation text are all derived from it. A mock quiz page holds only its markup and any page-only styles.
- Page-specific widgets live in an inline `<script>` at the end of the page.

## Page conventions

- Shell markup: `<aside class="side"></aside>` stays empty (the script fills it), and `assets/pages.js` loads before `assets/study.js`. An `h2` may carry `data-toc` with a short label for the navigation; math in it is written as `$...$`.
- Language: English first, with generous Chinese support (the user asked for more Chinese after the first sample). Technical terms get an inline gloss (`<span class="zh">`). A full-line Chinese note (`class="zh-line"`) follows every section lede, recipe step, trap or key item, worked-example reasoning line, answer explanation, and cheat-sheet item. Chinese notes paraphrase the point in plain words; any symbol or formula in them is KaTeX (`$e^{At}$`, `$A_d$`), never plain-text math such as `e^(At)` or `Ad`. These pages hold non-ASCII text (Chinese, emoji) by the user's request; the shared CSS and JS stay ASCII.
- Must-remember list: each exam section has a `ul.recall` with one to three items right after its lede (English line plus a `zh-line`). The docked rail shows it next to the section; narrower screens show it in place.
- Answer layout inside `.why`, in this order:
  - `.sol-idea`: the key idea in one or two sentences (always present).
  - `ol.sol-steps`: numbered steps; a step that computes something shows the result as one display formula, a short reasoning step may be text only. Skip the list when the idea already is the whole solution.
  - `.sol-ans`: the final answer, boxed (always present for `.fill`).
  - `.sol-check`: a quick self-check (optional).
  - `.sol-not`: why the other options fail (multiple choice, when it teaches something).
- Worked examples: `p.think` is the key idea of a step and renders as a highlighted bar; mark the decisive step with `class="step pivot"`; box the final result in `div.result`.
- Math layout: a fraction, a matrix, or a chain with more than one `=` goes in display math, one relation per line (`aligned` for systems); a question that shows a matrix uses `div.q-text` with `<p>` lines around the display formula. Keep a display formula within about 650px at full size (less inside nested boxes): put independent facts on separate lines (`gathered`), align chains on the relation (`aligned`), and keep long prose out of `\text{}`. The hero formula writes each statement as its own `$...$`, so statements wrap as whole units.
- Matrix color code, identical on every page: `\cA{}` crimson, `\cB{}` amber, `\cC{}` teal, `\cD{}` violet (KaTeX macros defined in `study.js`; `\bm{...}` is shorthand for a `bmatrix`).
- Blocks: `.formula` (boxed formula), `ol.recipe` (solving steps), `.worked` with `.given` and `.step` children (revealed one at a time), `.quiz` (multiple choice, mark the right `<li>` with `data-ok`), `.fill` (numeric inputs with `data-ans`), `.call.key`, `.call.trap`, `.call.tip`, `details.note` (skippable theory), `.widget` (interactive demo), `.sheet` (cheat sheet).
- Every `.quiz` and `.fill` needs a unique `data-qid`; `<body data-page="...">` namespaces the saved answers.
- Questions not taken from the slides carry `<span class="tag src">self-made</span>`.
- Final exam marks (chapter pages; rendered by `initExam` in `study.js`):
  - Every `h2` carries `data-exam`: `core` (asked in all three finals), `high` (one or two finals, or named typical by the lecturer), `med` (in scope, never asked alone), `low` (optional, not required or outside the stated scope), `out` (the lecturer said it is not tested), or `none` for meta sections (exam map, concept tables, exercises, cheat sheet). A rated heading also has `data-exam-ev` (short ASCII evidence) and `data-exam-ref` (the `../exam-prep/exam-focus.html#row` that holds it). A badge never claims more than its exam-focus row.
  - `study.js` draws the badge on the heading, the dot in the table of contents, the badge in the rail and on the matching exam-map card; the map cards carry no level of their own.
  - `section.exam-card` sits right after the hero: slot, marks, how it is asked, the lecturer's remark, then must know, key points and traps, and the low or not-tested sections, with the shared levels paragraph; its `.xc-level` is filled from the page's `exam` entry in `assets/pages.js`.
  - `class="x-must"` with `data-exam-ev` marks a formula, recipe, callout, list item, table row or `h3` that a past final or a recorded lecturer remark supports (a few per page, only in core or high sections, never on a check or worked example).
  - Exam-only view: `low` and `out` sections fold to their heading (CSS only, scores unchanged); a link into a folded section opens it. The choice is kept in `localStorage` for all pages.
  - Static badges elsewhere (exam-focus tables, index legend) are `<span class="xb" data-lvl="...">`.
- Theory that does not help with solving questions goes into a collapsed `details.note`.

## Checks before calling a page done

- Every `$...$` and `$$...$$` expression parses in KaTeX with the macros from `study.js` (no red error text in the browser).
- Every numeric answer is verified independently, for example by evaluating `C(sI-A)^{-1}B + D` numerically at a few test points.
- After rendering in a browser: no KaTeX error, no leftover `$` or `\command` outside math, no plain-text `^` or `_` math in the text, and the shell (sidebar, rail) and every worked example and fill block initialized.
- When an answer is only reformatted, every `data-ans` value and the position of every `data-ok` stay exactly as before.
- The page is readable at 1920px, around 1300px and 390px wide, and with the Chinese notes hidden.
- No formula or table scrolls sideways at window widths of 900px and up, and none would shrink below 85% at 1340px (the narrowest width with the rail docked).
- Chapter pages: every `h2` has a `data-exam` value, every `data-exam-ref` and exam-card link resolves to an existing id, and the exam-only view folds and reopens the low and not-tested sections.

## Assignment notes

`assignment-NN-notes.html` (page ids `as1`, `as2`; the last page of its course part in `assets/pages.js` and `index.html`) works through one take-home assignment. Each page has a question map (task, idea, chapter page with the standard recipe), one `h2` per question with the question in a `.qbox`, the solution in `.worked` steps, a few `.fill` checks, and a table that maps the results used to the lecture notes. They load `assets/mock.css` for the question box but have no timer.

- Solutions are self-written and take the route that shows the structure of the problem, with the reasoning spelled out in words; the standard recipe serves as the cross-check. The trainer problems `a1-*` and `a2-*` follow the same routes and must give the same matrices, gains and poles.
- The question text is condensed from the transcription in `../04-assignments/`; misprints are read as intended and named once.
- A choice the sheet leaves open (an equilibrium, closed-loop poles, a target matrix) is stated as chosen.

## Memory handbook

`memory-handbook.html` (page id `memo`) is the pre-exam memory page, ordered by the exam slots Q1, Q2, Q3(a), Q3(b), Q4 and Q5, then shared tools, English answer sentences, a do-not-memorize list and a last-ten-minutes section. It adds no new mathematics: every formula and claim comes from the chapter pages (with their corrected Part II results), the trainer knowledge points or `exam-focus.html`. Content is filtered by exam level: core and high items get a memory card, medium items only when they are a shortcut for a core question (PBH, reading a Jordan form, duality, the Lyapunov equation as a second route, positive definiteness), and low or not-tested items (with the lecturer remark that says so) go to the do-not-memorize list. Every exam claim links its `exam-focus.html` row, names the week only and paraphrases the lecturer (quotes stay on `exam-focus.html`), never saying more than that row. The four feedback sign conventions (Chapter 6, Sections 9.1 and 9.2.1, Chapter 8) stay in one labeled table and are never merged into one rule.

Blocks (styles inline in the page, ASCII only):

- `.mem-grid` of `.mem` cards, each with a unique `id` (`m-<slot>-<name>`): `.mem-h` (English title with a `.zh` gloss), `.mem-a` (the formula or fact; blurred in the recall drill until revealed), one `.rhyme`, one `.mem-en` (the conditions, checks and lecturer remarks in English) and one `zh-line` that paraphrases it. `.mem.wide` spans the whole row. The grid minimum is 430px so that wide screens get two columns; keep each formula in a normal card within about 420px at full size (stack it with `gathered` or `aligned` otherwise) and a wide-card formula within about 650px.
- `.rhyme`: a mnemonic. The mnemonics are self-made (the page says so once), written in Chinese as primary content, so they stay visible when the Chinese notes are hidden; this is the one exception to the English-first language rule. Each must agree with its source line in direction and order (for example the last row of $B$ and the first column of $C$ in the Jordan-form test).
- Recall drill (`#mem-drill`, inline script): hides every `.mem-a`, reveals one on click or with Enter or Space (each hidden `.mem-a` is focusable while the drill is on), marks cards known with the corner button, can hide the known cards, and clears the marks with its own button (the page has no checks, so the shared Reset my answers button does not appear). It keeps `known`, `recall` and `only-unknown` through `Study.save` and `Study.load`, so the whole-site backup, restore and clear cover it; a saved `known` value that is not a list is ignored. The button labels are English with a `.zh` gloss, so the Chinese-notes toggle hides the gloss. Printing shows every formula, even with the drill on.

## Exam trainer

`exam-trainer.html` is a single-page trainer for the final exam's big questions, ordered by exam slot: Q1, Q2 and Q3(a) (Part I, Prof. Xie Lihua, School of EEE), then Q3(b), Q4 and Q5 (Part II, Prof. Su Rong, School of EEE). It holds only official problems: past finals, the two assignments, lecture-deck examples and the problems the lecturers worked in class. The recalled Quiz 2 paper and the self-made mock papers are left out. Problem statements and solutions are in English, as in the exam; the analysis is in Chinese with the English terms. Solutions are self-written: past-final solutions agree with the past exam pages, assignment solutions with the assignment notes pages, lecture examples with the chapter pages (which correct the slide slips), and every number is checked with exact arithmetic. Each slot was written by one author and then reviewed by a second one who solved every problem from its source before reading the file.

Contents (54 problems, 341 steps): each slot starts with its three past-final items (newest first), then the assignment problems, then lecture and in-class examples as warm-ups; a problem whose method a lecturer said is not tested stays in its slot at the `out` level, at the end.

Layout: a top bar (the home link back to `index.html`, slot tabs with progress, level and XP, streak, overall mastery, learn or self-test mode, review queue, search, pane toggles, menu), the table of contents (only the slot picked by the tabs, its problems in one column per source kind: past finals, assignments, lecture examples, in-class examples; each row has its level dot, source and mastery bar; a tab only changes the list, the list follows the open problem when it moves to another slot, and a dot on a tab marks the open problem's slot), the problem and its solution steps on the left, the analysis of the selected step on the right (the problem overview while the statement box is selected: a click on the statement, or K on the first step, returns to it), and the logic-chain map at the bottom. The four splitters drag, a double click resets one, and the table of contents and the map hide with T and M. Below 900px one pane shows at a time, chosen from a tab bar. Progress, flags, notes and pane sizes live in `localStorage` under `ee7204-trainer-v1`; the menu exports and imports them as JSON. When another tab changes that key (a whole-site restore or clear from a guide page), the trainer takes the stored state instead of saving its own over it.

Each step carries a self-rating (do not know, vague, can do, fluent), three flags (review, question, star) and a note. The review queue lists flagged steps and steps due again by their rating (the intervals are `CFG.review` in `trainer.js`). XP comes from the first rating of a step, the first "fluent" rating and the first time every step of a problem reaches "can do"; levels are `CFG.xpPerLevel` XP apart.

Files:

- `assets/trainer/trainer.js` (engine), `mindmap.js` (bottom pane), `anim.js` (animation player and 2D templates), `anim3d.js` (three.js templates), `trainer.css`. These stay ASCII; every label comes from `assets/trainer/data/ui.js`.
- `assets/trainer/data/slots.js`: the six slots, the method map of each slot, `kpFiles` (the knowledge-point files) and `files` (the problem files), both in load order.
- `assets/trainer/data/kp/<name>.js`: knowledge points `{ id, title, en, must, body, guide }`; `must` marks a must-remember fact, `guide` links the matching chapter-page section. `core.js` holds the basics shared by several slots, and every slot has its own file (`q1.js` to `q5.js`, `q3a.js`, `q3b.js`). Ids added after the first sample start with their file name (`q4-gcrd`), so two slots never collide.
- `assets/trainer/data/problems/<id>.js`: one problem per file, `TRAINER.add({...})`. The id names the source: `ay2526-q1` (final), `a1-q5b` (assignment), `l03-ex3-2` (lecture example), and so on.

Problem fields: `id`, `slot`, `order` (position in the slot), `part` (`I` or `II`), `level` (the five final-exam levels; a problem that needs a method the lecturer said is not tested is `out`), `levelWhy` and `levelRef` (evidence and its `exam-focus.html` row), `title` (English), `titleZh`, `source` (`kind`: final, assignment, lecture, class or reading; `label`, `short`, `marks`, `ref` to the transcription), `badges` (for example worked in class, with week and time), `statement` (when the source question has a figure, the cropped original from `assets/figures/` in a `figure.src-fig`, not a text paraphrase), `idea`, `route`, `time`, `notes` (slide slips, judgment calls), `kps`, `anim` (overview animation, optional) and `steps`.

Step fields: `id`, `part`, `title` (English, short), `short` (map label), `method` (a node of the slot's method map), `must` (must-master step, gold in the map), `result` (final answer of a part), `out` (shown as not tested, with the reason), `math` (the solution step: display math first, a few words at most), `why` (first layer: the reason, short, key phrase in `<mark>`), `deep` (second layer: the full derivation), `pre` (third layer: prerequisite knowledge points), `kps`, `trap`, `check`, `prompt` (self-test hint), `deps` (map edges; the previous step by default) and `anim`.

Animations, `anim: { type, title, params }` with `params.frames` (each frame a `note` and template fields):

- `derive`: a derivation ladder, one formula per frame; earlier lines stay dimmed.
- `plot`: time responses; `curves` are functions of `t` with a label and a color letter (A, B, C, D, X, K, M).
- `splane`: poles and zeros moving between frames.
- `phase3d`: three.js state space with eigenvector arrows, invariant planes, a mapping arrow such as $(A+I)v_2=v_1$, and trajectories of $\dot x=Ax+Bu$.
- `surface3d`: a three.js surface $z=f(x,y)$ with height colors, such as a Lyapunov function with flow lines of the system drawn on it, level curves and marked points, or $\log|G(s)|$ over the s-plane with poles as peaks and zeros as pits.

The data files (`assets/trainer/data/`) are page content and hold Chinese text and emoji by the user's request; the engine files stay ASCII. They hold TeX in `String.raw` template literals, so never write `${` in them, and write them with an editor tool rather than shell heredocs. To render a problem file that `slots.js` does not list yet, open `exam-trainer.html?files=<id>,<id>`: the query replaces the problem list for that visit. Checks before a problem counts as done: every formula parses in KaTeX with the trainer macros; every number is re-verified with exact arithmetic; the answers match the past exam page or the assignment notes page; and a headless render at 1920, 1300 and 390px shows no page error, KaTeX error, leftover TeX, page overflow or page scroll, and every statement image loads. No display formula may scroll sideways from 900px up, every animation frame must mount, and switching problems takes well under 100 ms.

Speed: rendered formulas are cached per data string (`T$` in `trainer.js`), the other problems are rendered into that cache in idle time after the first one shows, a first visit renders the first steps at once and the rest one frame later (`CFG.eagerSteps`), and steps use `content-visibility: auto` with their formulas fitted when they come near the view (`CFG.fitMargin`). All KaTeX fonts are loaded up front, as on the other guides. With all problems loaded, headless Chrome measures about 35 ms of script and about 60 ms until the second frame for a switch to a cached problem, 60 ms median for one rendered from scratch, and under 85 ms when leaving a running 3D scene. The first problem shown after the page opens takes about 250 to 350 ms, and the automated full-page run (which also steps through every animation frame) records an occasional single switch near 300 ms that a direct measurement does not reproduce.
