# Agent Instructions

Shared instructions for every AI agent tool working in this repository. This
file is the single source of instructions; edit it, never an adapter file.

## Project

ntu-learn-ee7204: private workspace for NTULearn course EE7204: archived course PDFs, searchable Markdown derivatives, and later study notes.

The course has two parts: Part I (Chapters 1 to 6), taught by Prof. Xie Lihua (School of EEE), and Part II (Chapters 7 to 10), taught by Prof. Su Rong (School of EEE). The reading materials and Assignment 1 belong to Part I; the Part II items collected so far are its four lecture decks and Assignment 2. New docs, transcription front matter (`course_part`), and source comments state the part and lecturer, as `"Part I (Prof. Xie Lihua, School of EEE)"` or `"Part II (Prof. Su Rong, School of EEE)"`; take the part of any other new item (quizzes, tutorials) from the item itself instead of assuming either part.

## Commands

No build or test suite. The tooling is poppler (for rendering pages), the text-layer extractor, the caption segmenter and scanner, and their conda env.

- Create the env from the root spec: `conda env create -f environment.yml`, then activate it by the `name:` in that file (currently `conda activate ntu-learn-ee7204_env_py312`).
- Render pages for transcription: `pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>` (poppler ships in the env).
- Dump a PDF's embedded text layer as a reading aid (not a final transcription; it garbles math and is empty for image-only slides):

  ```
  python scripts/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--course-part "<part> (<lecturer>)"] [--term-note "<note>"] [--slides]
  ```

  - `--slides`: label each PDF page as two slides, for 2-per-page slide handouts.
  - `--course-part`: record the course part and its lecturer as `course_part` in the front matter (`"Part I (Prof. Xie Lihua, School of EEE)"` or `"Part II (Prof. Su Rong, School of EEE)"`).
  - `--term-note`: add a provenance note to the front matter and under the title.
  - Uses `pdftotext` (poppler) page by page when it is on PATH, otherwise falls back to pypdf layout extraction.
- Split a Media Gallery word-level caption JSON into transcript blocks and a screenshot plan (standard library only; every threshold is an argument, the values in use are in `docs/lecture-recordings.md`):

  ```
  python scripts/caption_segments.py <week-NN-captions.json> <scratch-dir> --label "Week NN" --segment-seconds S --frame-interval S --pause-seconds S --skip-gap-seconds S --min-frame-spacing S --low-confidence N --anchor-window S --anchor-min-confidence N --anchor-min-length N --anchor-max-count N
  ```
- Scan caption JSON files for keywords (exam remarks, with time and context) and count topic terms per file:

  ```
  python scripts/caption_scan.py <out.md> <week-NN-captions.json>... --keywords K1,K2 --topics T1,T2 --window N --merge-seconds S --low-confidence N
  ```

## Content layout

- `course-materials/`: the materials of this repository's single course (26S1 EE7204), split by material type, with a course `README.md` at its top:
  - `01-lecture-notes/NN-<chapter-title>/`: lecture decks renamed `lecture-NN-<topic>.pdf`. The folder `NN` is the chapter number: the order in the course overview slide for Part I, the NTULearn chapter name (Chapters 7 to 10) for Part II. The file `NN` is the printed lecture number for Part I decks (so Chapter 6 holds `lecture-07-...`) and the NTULearn chapter number for Part II decks, whose printed lecture labels are unreliable (the Chapter 8 deck prints "Lecture 9"). Decks often print a different chapter or lecture number on their first slide; record it in the "Slide label" column of `00-index/course-content.md`.
  - `02-lecture-recordings/week-NN/`: one folder per weekly Media Gallery recording (the videos are not downloadable and never archived), holding the two caption attachments unchanged as `week-NN-captions.txt` and `week-NN-captions.json` and, once the week is processed in full, the cleaned transcript `week-NN-transcript.md`, the screen record `week-NN-screen.md`, and a `README.md` study summary; a `README.md` index sits at the top of `02-lecture-recordings/`. Follow `docs/lecture-recordings.md`; exam hints go to `06-study-guides/exam-focus.html` with week and timestamp.
  - `03-reading-materials/NN-<topic>/`: one folder per NTULearn reading-material folder, numbered in NTULearn order.
  - `04-assignments/NN-assignment-N/`: one folder per take-home assignment, numbered in issue order, holding the sheet renamed `assignment-NN.pdf` and a notes page `assignment-NN-notes.html` with checks and remarks; a `README.md` index sits at the top of `04-assignments/`.
  - `05-past-exam-papers/ayYYYY-YYYY-semN/`: one folder per past final examination paper, named by academic year and semester, holding the scan renamed `exam-ayYYYY-YYYY-semN.pdf` and its transcription only; a `README.md` index with the question map sits at the top of `05-past-exam-papers/`. Worked solutions and topic analysis go to `06-study-guides/`, never into this folder.
  - `06-study-guides/`: interactive HTML speed guides, one page per chapter plus one mock quiz per quiz (`mock-quiz-N.html`), one timed page with worked solutions per past final (`past-exam-ayYYYY-YYYY-semN.html`), the cross-year `exam-focus.html`, the pre-exam `memory-handbook.html` (memory cards by exam slot with self-made mnemonics), the single-page big-question trainer `exam-trainer.html` (engine in `assets/trainer/`, one problem per file in `assets/trainer/data/problems/`, official problems only, data files in Chinese and English while the engine stays ASCII, three.js vendored as a classic-script bundle under `assets/third-party/three/`), figures cropped from the source PDFs for problem statements under `assets/figures/` (crop boxes listed in the `06-study-guides` `README.md`), and `index.html`, sharing `assets/study.css`, `assets/study.js`, the page manifest `assets/pages.js`, the mock quiz timer and styles `assets/mock-timer.js` and `assets/mock.css`, and a vendored KaTeX under `assets/third-party/`. Follow the conventions and checks in its `README.md`; these pages may hold Chinese text and emoji by the user's request.
- File and folder names are lowercase ASCII kebab-case; the original filename of each PDF is recorded in `00-index/source-manifest.md` with its SHA-256.
- Every course PDF sits next to a same-name `.md` structured transcription (one `## Page N` section per page, LaTeX math, figures described in text), made from the rendered page images and verified page by page. Follow `docs/pdf-transcription.md` for format and procedure. Lecture chapter folders also hold a `README.md` study summary. The PDF stays the authoritative source for layout and diagrams.
- `course-materials/00-index/`: course map (`course-content.md`), key course facts (`key-information.md`), and source hashes (`source-manifest.md`); keep them in sync when adding materials.
- `README.md` links the course README (`course-materials/README.md`) and the study guides.
- Course PDFs live under `course-materials/`, never `docs/`. `tmp/` is gitignored scratch space.
- `tmp/inbox/`: gitignored drop zone where the user places raw downloads from NTULearn. Sort each item into `course-materials/`, add its structured transcription (and a study summary for lecture chapters), and update `00-index/`; leave the inbox copy for the user to clear.

## Conventions

- Course materials are for the enrolled student's own study only (see `LICENSE`); never redistribute or publish them.
- Commits and branching follow `.gitmessage` (see its `Workflow:` and
  `Adopted:` lines).
- Use the git-* skills for git operations. `.gitmessage` is normative for
  the repository's commit and merge messages;
  `.agents/skills/git-commit/references/message-spec.md` is the skills'
  detailed reading of it and defers to `.gitmessage` on any conflict.
- `README.md` and `CONTRIBUTING.md` are canonical English; each
  translation (`docs/i18n/<NAME>.<locale>.md`) changes in the same change
  set. The `repo-docs` skill owns the front-page documents (README,
  CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, LICENSE, and when needed TERMS,
  NOTICE, and COPYING), their translations, the header images in
  `.github/assets/`, and the settings record `.github/settings.yml`.
  README files may use emoji; README and CONTRIBUTING files and their
  translations may use non-English text.
- `.github/settings.yml` records the GitHub "About" panel (description,
  website, topics) and the template flag. GitHub does not read it: change
  the file first, then apply it on GitHub by hand; a change made on GitHub
  is copied back into the file.
- `.github/rulesets/protect-main.json` records the GitHub ruleset that
  blocks deleting and force-pushing `main`. GitHub does not read it
  either: it is imported on GitHub by hand, and only when the user asks
  for it, for example by choosing **protect** at `repo-init` step 6h. The template copy
  holds only rules that apply under every workflow variant; step 6h adds a
  pull request rule for `github-flow` and `git-flow` on request. A change
  made on GitHub is copied back into the file.

## Layout

Canonical content lives only in the two open-convention locations:

- `AGENTS.md` (this file): instructions.
- `.agents/skills/<name>/SKILL.md`: skills, one directory each.

A tool that does not read these locations gets a thin adapter, never a copy.
Add adapters only for such tools: a tool that reads both a canonical location
and an adapter may list the same content twice.

- Instruction adapter: a file in the tool's own format and location whose
  only content imports or points to `AGENTS.md` (for example, a single
  `@AGENTS.md` import line where the tool supports imports).
- Skills adapter: a relative symbolic link from the tool's skills directory to
  `.agents/skills` (for example, `.<tool>/skills -> ../.agents/skills`).

The template ships two adapters, both for Claude Code:

- `CLAUDE.md` holds only the `@AGENTS.md` import. When a `CLAUDE.md` exists,
  Claude Code loads it instead of reading `AGENTS.md` directly, so this import
  is how `AGENTS.md` reaches Claude Code; it never loads the file twice.
- `.claude/skills` is an accepted exception to the adapter rule above: Claude
  Code discovers skills only in `.claude/skills`, but several other tools read
  both `.agents/skills` and `.claude/skills`, so they may list each skill
  twice. Some of those tools offer a setting to ignore the Claude location.
  Some tools read `.claude/skills` but not `.agents/skills` (Cline, for
  example), so for them this link is the only way to the skills: when it is
  broken (see the Windows notes below), those tools find no skills.

Some tools need an adapter the template does not ship. For example, Gemini
CLI reads `GEMINI.md` by default (an instruction adapter, or its setting for
the context file name), and Kiro reads skills only from `.kiro/skills` (a
skills adapter). Add a skills adapter with a relative link where symbolic
links work:

```sh
MSYS=winsymlinks:nativestrict ln -s ../.agents/skills .<tool>/skills &&
  [ -L .<tool>/skills ]
```

The `MSYS` setting is ignored outside Git Bash. Without it, Git Bash lacking
symlink permission silently copies the directory instead of linking it; with
it, `ln` fails with `Operation not permitted`, a nonzero exit status, and no
copy left behind.

Where links do not work (Windows without symlink permission), write the
target as a plain file and register it in the index as a link, so every
symlink-aware checkout gets a real link:

```sh
printf %s ../.agents/skills > .<tool>/skills
git update-index --add --cacheinfo "120000,$(printf %s ../.agents/skills | git hash-object -w --stdin),.<tool>/skills"
```

Adding support for a tool means adding its adapters, plus its directory and
root instruction file to the AI tool `export-ignore` list in `.gitattributes`
when not already listed (commented out while the other lines there are);
nothing canonical moves or is duplicated. Adapter links are recognized by
target, not by path: a symbolic link whose target ends in `.agents/skills`.
Where a link has to be written as a plain file, its content is the target
alone, with no trailing newline.

On Windows, links need Developer Mode or administrator rights, plus
`core.symlinks`. Before a fresh clone, run `git config --global core.symlinks
true` (or clone with `git clone -c core.symlinks=true <url>`); to repair an
existing checkout, run `git config core.symlinks true` in it, then `rm <link>
&& git checkout -- <link>` for each broken link. Otherwise git writes each
link as a plain text file and the tool reading it sees nothing.

## Skill authoring

Skills must run under any agent tool, so they follow these rules:

- Frontmatter requires `name` and `description`. The only optional field
  allowed is `compatibility` (Agent Skills specification, at most 500
  characters), for environment needs such as network access or an installed
  program. Frontmatter must be valid YAML: quote a value, or use a block
  scalar such as `>-`, when it contains `: `.
- Size follows the Agent Skills specification: `name` at most 64
  characters, `description` at most 1024 characters and about 100 tokens,
  `compatibility` at most 500 characters, and SKILL.md under 500 lines
  with a body under 5000 tokens. Keep each body under 4500 tokens as the
  o200k tokenizer counts them, since other tokenizers count more. Move
  detail an agent needs only at one step into `references/`, and name the
  file at that step; gates and Hard rules stay in SKILL.md.
- Skills need git 2.22 or later (they use `git branch --show-current`) and a
  POSIX shell.
- A skill may use another skill's file only through a path relative to its
  own directory (`../<skill>/...`) and must name that dependency in its body;
  the template ships the skills as one set.
- Every SKILL.md begins its Procedure with this line: "Terms such as choice
  question, independent reads, invoke, and suggest follow AGENTS.md (Skill
  authoring); in a non-interactive session every gate ends this skill."
- Name capabilities, never a specific tool's feature or tool names. Each tool
  maps these terms to its own features:
  - **gate**: a step whose action waits on the user: a choice question used
    as a gate, a confirmation, or an explicit in-turn opt-in.
  - **choice question**: 2 to 4 options, mutually exclusive unless the
    question is multi-select, each with its tradeoff; the user may always
    answer in their own words. Use the tool's structured question interface
    when it has one, otherwise numbered options in plain text, then wait. A
    choice question used as a gate blocks the gated action until the user
    answers.
  - **explicit in-turn opt-in**: a reply in the current turn that names the
    protected action and its target, either typed or by choosing an option
    whose label states that action and target (for example `yes, merge
    directly into main`). A generic yes, or approval from an earlier turn, is
    not an opt-in.
  - **non-interactive session**: when the session cannot put a question to
    the user and receive the answer (batch, CI, or cloud runs), every gate
    ends the skill: stop, report the pending question and the current state,
    and take no gated action. Never pick an option on the user's behalf; an
    explicit in-turn opt-in can only come from the user.
  - **POSIX shell**: run commands in a POSIX shell (Git Bash on Windows);
    snippets use POSIX redirections and heredocs. When the agent's default
    shell is not POSIX (for example PowerShell on Windows), run each snippet
    through bash. From Windows PowerShell 5.1, pass the snippet verbatim in a
    single-quoted here-string on stdin:

    ```powershell
    try { $bash = (Resolve-Path -ErrorAction Stop (Join-Path (git --exec-path) '../../../bin/bash.exe')).Path } catch { throw "Git Bash not found: $_" }
    $OutputEncoding = [Console]::InputEncoding = [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
    @'
    <snippet, unchanged>
    '@ | & $bash -c "tr -d '\r' | bash /dev/fd/3 3<&0 </dev/null"
    ```

    The first line finds Git Bash next to git (a bare `bash` may be WSL's)
    and throws, ending the command, when git or Git Bash is missing, so a
    stale `$LASTEXITCODE` is never read as the snippet's status; report that
    and stop. The single-quoted here-string keeps quotes, `$`, and quoted
    heredocs literal; stdin avoids the 5.1 bug that drops double quotes from
    native arguments such as `bash -c '<snippet>'`. The encoding line stops
    5.1 from prepending a byte order mark and makes non-ASCII output decode
    as UTF-8; these settings persist for the rest of that PowerShell session.
    `tr` drops the carriage returns PowerShell adds. The inner bash reads the
    script from descriptor 3 and gives its commands an empty stdin, so a
    command that reads stdin cannot swallow the rest of the snippet (with
    `bash -s`, later lines would silently never run and the status would
    still be 0). The closing `'@` must start its line, so a snippet cannot
    contain a line that starts with `'@`. `$LASTEXITCODE` holds the snippet's
    exit status.
  - **independent reads**: commands that do not depend on each other; run
    them concurrently when the agent can, otherwise one after another in any
    order.
  - **in-place edit** / **write the file**: change part of a file while
    preserving the rest, versus create or replace a whole file.
  - **the agent**: whichever tool is executing the skill.
  - **skill directory** (`<skill-dir>`): the absolute path of the directory
    holding the running skill's SKILL.md. Paths such as `references/x.md` or
    `scripts/x.sh` in a skill resolve against it, and `../<skill>/...`
    reaches a sibling skill. When the tool does not show it, use
    `<repository toplevel>/.agents/skills/<name>`. Quote it in commands,
    since it may contain spaces.
  - **invoke `<skill>`**: the agent runs that skill now, under that skill's
    own gates, however the tool triggers skills.
  - **suggest `<skill>`**: name that skill to the user as a next step without
    running it.
