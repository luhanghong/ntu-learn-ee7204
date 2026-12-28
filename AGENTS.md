# Agent Instructions

Shared instructions for every AI agent tool working in this repository. This
file is the single source of instructions; edit it, never an adapter file.

## Project

ntu-learn-ee7204: public study archive for NTULearn course EE7204: archived course PDFs, searchable Markdown derivatives, and later study notes.

The course has two parts: Part I (Chapters 1 to 6), taught by Prof. Xie Lihua (School of EEE), and Part II (Chapters 7 to 10), taught by Prof. Su Rong (School of EEE). The reading materials and Assignment 1 belong to Part I; the Part II items collected so far are its four lecture decks and Assignment 2. New docs, transcription front matter (`course_part`), and source comments state the part and lecturer, as `"Part I (Prof. Xie Lihua, School of EEE)"` or `"Part II (Prof. Su Rong, School of EEE)"`; take the part of any other new item (quizzes, tutorials) from the item itself instead of assuming either part.

## Commands

No build. Run all four checks before every pull request; CI runs them too:

- `python scripts/checks/check_repo.py`: links with exact letter case, ASCII, source hashes against the manifest, Python syntax.
- `node scripts/checks/check_math.js`: every study-guide formula parses in KaTeX, and page scripts have valid syntax.
- `node scripts/checks/check_trainer.js`: the exam trainer data is complete, its references resolve, and its statements match the transcriptions.
- `python scripts/readme/build_readme_cards.py --check`: the README entrance cards show the current numbers of chapters, problems and past papers. Without `--check` it writes them again.

After a change to a study-guide page, also build the website and open every page in headless Chrome (Node.js 22 or later):

```
python scripts/site/build_site.py <empty folder> --repository luhanghong/ntu-learn-ee7204
node scripts/site/check_site.js <that folder>
```

`.github/workflows/site.yml` does the same on every pull request, and on `main` it then deploys to <https://luhanghong.github.io/ntu-learn-ee7204/>. The site holds only `06-study-guides/`; the build points links that leave it to the files on GitHub.

The README pictures in `.github/assets/demos/` and `.github/assets/screenshots/` are recorded from the study guides. After a change to a pictured figure, record them again and look at each one; no picture may show the statement of an NTU problem. The entrance cards in `.github/assets/cards/` come from `scripts/readme/build_readme_cards.py`; change that script, not the files. `--only` takes names such as `demos/poles`. Needs Chrome, and Pillow from the conda env:

```
node scripts/readme/capture_readme_media.js [--only <name,name>] [--python <python>]
```

The other tooling is poppler (for rendering pages), the text-layer extractor, the caption segmenter and scanner, and their conda env.

- Create the env from the root spec: `conda env create -f environment.yml`, then activate it by the `name:` in that file (currently `conda activate ntu-learn-ee7204_env_py312`).
- Render pages for transcription: `pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>` (poppler ships in the env).
- Dump a PDF's embedded text layer as a reading aid (not a final transcription; it garbles math and is empty for image-only slides):

  ```
  python scripts/materials/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--course-part "<part> (<lecturer>)"] [--term-note "<note>"] [--slides]
  ```

  - `--slides`: label each PDF page as two slides, for 2-per-page slide handouts.
  - `--course-part`: record the course part and its lecturer as `course_part` in the front matter (`"Part I (Prof. Xie Lihua, School of EEE)"` or `"Part II (Prof. Su Rong, School of EEE)"`).
  - `--term-note`: add a provenance note to the front matter and under the title.
  - Uses `pdftotext` (poppler) page by page when it is on PATH, otherwise falls back to pypdf layout extraction.
- Split a Media Gallery word-level caption JSON into transcript blocks and a screenshot plan (standard library only; every threshold is an argument, the values in use are in `docs/lecture-recordings.md`):

  ```
  python scripts/materials/caption_segments.py <week-NN-captions.json> <scratch-dir> --label "Week NN" --segment-seconds S --frame-interval S --pause-seconds S --skip-gap-seconds S --min-frame-spacing S --low-confidence N --anchor-window S --anchor-min-confidence N --anchor-min-length N --anchor-max-count N
  ```
- Scan caption JSON files for keywords (exam remarks, with time and context) and count topic terms per file:

  ```
  python scripts/materials/caption_scan.py <out.md> <week-NN-captions.json>... --keywords K1,K2 --topics T1,T2 --window N --merge-seconds S --low-confidence N
  ```

## Content layout

- `course-materials/`: the materials of this repository's single course (26S1 EE7204), split by material type, with a course `README.md` at its top:
  - `01-lecture-notes/NN-<chapter-title>/`: lecture decks renamed `lecture-NN-<topic>.pdf`. The folder `NN` is the chapter number: the order in the course overview slide for Part I, the NTULearn chapter name (Chapters 7 to 10) for Part II. The file `NN` is the printed lecture number for Part I decks (so Chapter 6 holds `lecture-07-...`) and the NTULearn chapter number for Part II decks, whose printed lecture labels are unreliable (the Chapter 8 deck prints "Lecture 9"). Decks often print a different chapter or lecture number on their first slide; record it in the "Slide label" column of `00-index/course-content.md`.
  - `02-lecture-recordings/week-NN/`: one folder per weekly Media Gallery recording (the videos are not downloadable and never archived), holding the two caption attachments unchanged as `week-NN-captions.txt` and `week-NN-captions.json` and, once the week is processed in full, the cleaned transcript `week-NN-transcript.md`, the screen record `week-NN-screen.md`, and a `README.md` study summary; a `README.md` index sits at the top of `02-lecture-recordings/`. Follow `docs/lecture-recordings.md`; exam hints go to `06-study-guides/exam-prep/exam-focus.html` with week and timestamp.
  - `03-reading-materials/NN-<topic>/`: one folder per NTULearn reading-material folder, numbered in NTULearn order.
  - `04-assignments/NN-assignment-N/`: one folder per take-home assignment, numbered in issue order, holding the sheet renamed `assignment-NN.pdf` and its transcription only; a `README.md` index sits at the top of `04-assignments/`. Worked notes go to `06-study-guides/assignment-notes/assignment-NN-notes.html`, never into this folder.
  - `05-past-exam-papers/ayYYYY-YYYY-semN/`: one folder per past final examination paper, named by academic year and semester, holding the scan renamed `exam-ayYYYY-YYYY-semN.pdf` and its transcription only; a `README.md` index with the question map sits at the top of `05-past-exam-papers/`. Worked solutions and topic analysis go to `06-study-guides/`, never into this folder.
  - `06-study-guides/`: interactive HTML speed guides, one subfolder per page type and only `index.html`, `README.md` and `assets/` at the top: `chapters/` (one page per chapter, `chapter-NN-<title>.html`), `mock-quizzes/` (one per quiz, `mock-quiz-N.html`), `assignment-notes/` (one notes page with worked solutions per assignment, `assignment-NN-notes.html`, listed last in its course part), `past-exams/` (one timed page with worked solutions per past final, `past-exam-ayYYYY-YYYY-semN.html`), and `exam-prep/` with the cross-year `exam-focus.html`, the pre-exam `memory-handbook.html` (memory cards by exam slot with self-made mnemonics), the single-page big-question trainer `exam-trainer.html` (engine in `assets/trainer/`, one problem per file in `assets/trainer/data/problems/`, official problems only, data files in Chinese and English while the engine stays ASCII, three.js vendored as a classic-script bundle under `assets/third-party/three/`), figures cropped from the source PDFs for problem statements under `assets/figures/` (crop boxes listed in the `06-study-guides` `README.md`). The pages share `assets/study.css`, `assets/study.js`, the page manifest `assets/pages.js`, the mock quiz timer and styles `assets/mock-timer.js` and `assets/mock.css`, and a vendored KaTeX under `assets/third-party/`. Follow the conventions and checks in its `README.md`; these pages may hold Chinese text and emoji by the user's request.
- File and folder names are lowercase ASCII kebab-case; the original filename of each PDF is recorded in `00-index/source-manifest.md` with its SHA-256.
- Every course PDF sits next to a same-name `.md` structured transcription (one `## Page N` section per page, LaTeX math, figures described in text), made from the rendered page images and verified page by page. Follow `docs/pdf-transcription.md` for format and procedure. Lecture chapter folders also hold a `README.md` study summary. The PDF stays the authoritative source for layout and diagrams.
- `course-materials/00-index/`: course map (`course-content.md`), key course facts (`key-information.md`), and source hashes (`source-manifest.md`); keep them in sync when adding materials.
- `README.md` links the course README (`course-materials/README.md`) and the study guides.
- Course PDFs live under `course-materials/`, never `docs/`. `tmp/` is gitignored scratch space.
- `tmp/inbox/`: gitignored drop zone where the user places raw downloads from NTULearn. Sort each item into `course-materials/`, add its structured transcription (and a study summary for lecture chapters), and update `00-index/`; leave the inbox copy for the user to clear.

## Conventions

- NTU and the respective authors keep all rights in the course materials; code
  is MIT and original text CC BY 4.0 (see `NOTICE.md`). Everything pushed is
  public: ask the user before adding a kind of material that `NOTICE.md` does
  not list, and keep `NOTICE.md` in sync.
- GitHub flow: every change to `main`, the maintainer's included, goes through
  a pull request from a short-lived branch, with the `checks` job passing, and
  is merged with a merge commit. Its title becomes that commit's subject, and
  the branch's own commits join `main` as they are, so all of them follow the
  commit format. Never force-push or rewrite `main`.
- Releases are milestones, tagged `vX.Y.Z` on the merge commit. The first is
  v1.0.0, once the study-guide website is live and verified. After that, a
  major version restructures the repository, a minor one adds a chapter or
  feature, and a patch collects corrections. A published tag never moves.
- Commit messages follow
  [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), and
  branch names follow [Conventional Branch](https://conventionalbranch.org/).
- `README.md` and `CONTRIBUTING.md` are canonical English; each
  translation (`docs/i18n/<NAME>.<locale>.md`) changes in the same change
  set. README files may use emoji; README and CONTRIBUTING files and their
  translations may use non-English text.
- When a change makes a doc inaccurate, fix the doc in the same change set.

## Layout

- `scripts/`, by purpose, with nothing at its top: `checks/` (repository checks
  that need no browser), `site/` (build and check the website), `readme/`
  (README cards and pictures), `materials/` (transcription and caption tools),
  `lib/` (modules that several scripts share).
- `.github/assets/`, the pictures of the README files, by kind: `banner/`,
  `cards/`, `demos/` (animations), `screenshots/`.
- `AGENTS.md` (this file): instructions. Tools that do not read it get a
  thin adapter that imports it, never a copy; `CLAUDE.md` holds only the
  `@AGENTS.md` import.
- `.agents/skills/<name>/SKILL.md`: project-specific skills, when the
  project has any; a tool that reads skills only from its own directory
  then gets a relative link, `.<tool>/skills -> ../.agents/skills`.
