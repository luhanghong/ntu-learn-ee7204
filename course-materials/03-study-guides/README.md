# Study guides (interactive HTML)

Exam-oriented speed guides for Part I, one self-contained page per chapter. Open `index.html` in a browser; everything works offline.

Scope: all of Part I, lecture numbers 1 to 7 (Chapters 1 to 6). Chapters 1 to 5 match the Quiz 1 syllabus; Chapter 6 (Lecture 7) follows it and ends with a review map of Part I. The mock quiz covers the Quiz 1 syllabus only.

| Page | Status |
| --- | --- |
| `index.html` | ready |
| `chapter-01-introduction-to-dynamical-systems.html` | ready (approved style template) |
| `chapter-02-basics-of-linear-algebra.html` | ready |
| `chapter-03-solution-of-state-space-equations.html` | ready |
| `chapter-04-stability.html` | ready |
| `chapter-05-controllability-and-observability.html` | ready |
| `chapter-06-time-domain-synthesis.html` | ready (includes an exam-style question and the Part I review map) |
| `mock-quiz-1.html` | ready (three self-made papers, two short questions each, 30 minute timer) |

## Structure

- `assets/study.css`, `assets/study.js`: shared look and behavior (sidebar table of contents, Chinese-note toggle, step-by-step worked examples, multiple-choice and fill-in checks; Enter in a fill-in box moves to the next box and checks from the last one, and a block with an empty box is not graded or scored; numeric answers accept fractions and the minus signs and slashes of phone and Chinese keyboards; the first-try score, the picked option, the typed fill-in values and their checked or revealed state are kept in `localStorage` and restored on reload; the mock quiz timer, including a finished paper, is restored the same way through `Study.load` and `Study.save`, and printing the mock quiz leaves out answers and solutions).
- `assets/third-party/katex/`: KaTeX 0.16.11 (MIT, see its `LICENSE`), vendored so math renders without a network connection. Only the `woff2` fonts are kept.
- Page-specific widgets live in an inline `<script>` at the end of the page.

## Page conventions

- Language: English first, with generous Chinese support (the user asked for more Chinese after the first sample). Technical terms get an inline gloss (`<span class="zh">`). A full-line Chinese note (`class="zh-line"`) follows every section lede, recipe step, trap or key item, worked-example reasoning line, answer explanation, and cheat-sheet item. Chinese notes paraphrase the point in plain words and avoid TeX. These pages hold non-ASCII text (Chinese, emoji) by the user's request; the shared CSS and JS stay ASCII.
- Matrix color code, identical on every page: `\cA{}` crimson, `\cB{}` amber, `\cC{}` teal, `\cD{}` violet (KaTeX macros defined in `study.js`; `\bm{...}` is shorthand for a `bmatrix`).
- Blocks: `.formula` (boxed formula), `ol.recipe` (solving steps), `.worked` with `.given` and `.step` children (revealed one at a time), `.quiz` (multiple choice, mark the right `<li>` with `data-ok`), `.fill` (numeric inputs with `data-ans`), `.call.key`, `.call.trap`, `.call.tip`, `details.note` (skippable theory), `.widget` (interactive demo), `.sheet` (cheat sheet).
- Every `.quiz` and `.fill` needs a unique `data-qid`; `<body data-page="...">` namespaces the saved answers.
- Questions not taken from the slides carry `<span class="tag src">self-made</span>`.
- Theory that does not help with solving questions goes into a collapsed `details.note`.

## Checks before calling a page done

- Every `$...$` and `$$...$$` expression parses in KaTeX with the macros from `study.js` (no red error text in the browser).
- Every numeric answer is verified independently, for example by evaluating `C(sI-A)^{-1}B + D` numerically at a few test points.
- The page is readable at phone width and with the Chinese notes hidden.
