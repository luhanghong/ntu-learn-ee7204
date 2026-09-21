# docs.ntu-learn-ee7204

Private workspace for NTULearn course EE7204: archived course PDFs, searchable Markdown derivatives, and later study notes.

## Commands

No build or test suite. The tooling is poppler (for rendering pages), the text-layer extractor, and their conda env.

- Create the env from the root spec: `conda env create -f environment.yml`, then activate it by the `name:` in that file (currently `conda activate ntu-learn-ee7204_env_py312`).
- Render pages for transcription: `pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>` (poppler ships in the env).
- Dump a PDF's embedded text layer as a reading aid (not a final transcription; it garbles math and is empty for image-only slides):

  ```
  python scripts/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--term-note "<note>"] [--slides]
  ```

  - `--slides`: label each PDF page as two slides, for 2-per-page slide handouts.
  - `--term-note`: add a provenance note to the front matter and under the title.
  - Uses `pdftotext` (poppler) page by page when it is on PATH, otherwise falls back to pypdf layout extraction.

## Layout

- `course-materials/<course>/` (currently `26s1-ee7204-linear-systems`): one directory per course, split by material type:
  - `01-lecture-notes/NN-<chapter-title>/`: lecture decks renamed `lecture-NN-<topic>.pdf`, numbered by the chapter order in the course overview slide (older decks carry different chapter numbers on their title slides; record the slide label in `00-index/course-content.md`).
  - `02-reading-materials/NN-<topic>/`: one folder per NTULearn reading-material folder, numbered in NTULearn order.
  - `03-study-guides/`: interactive HTML speed guides, one page per chapter plus `index.html`, sharing `assets/study.css`, `assets/study.js`, and a vendored KaTeX under `assets/third-party/`. Follow the conventions and checks in its `README.md`; these pages may hold Chinese text and emoji by the user's request.
- File and folder names are lowercase ASCII kebab-case; the original filename of each PDF is recorded in `00-index/source-manifest.md` with its SHA-256.
- Every PDF sits next to a same-name `.md` structured transcription (one `## Page N` section per page, LaTeX math, figures described in text), made from the rendered page images and verified page by page. Follow `docs/pdf-transcription.md` for format and procedure. Lecture chapter folders also hold a `README.md` study summary. The PDF stays the authoritative source for layout and diagrams.
- `course-materials/<course>/00-index/`: course map (`course-content.md`), key course facts (`key-information.md`), and source hashes (`source-manifest.md`); keep them in sync when adding materials.
- `README.md` lists the courses; link each new course there.
- Course PDFs live under `course-materials/`, never `docs/`. `tmp/` is gitignored scratch space.
- `tmp/inbox/`: gitignored drop zone where the user places raw downloads from NTULearn. Sort each item into `course-materials/<course>/`, add its structured transcription (and a study summary for lecture chapters), and update `00-index/`; leave the inbox copy for the user to clear.

## Conventions

- Commits and branching follow `.gitmessage` (see its `Workflow:` line).
- Use the git-* skills for git operations.
- Course materials are for the enrolled student's own study only (see `LICENSE`); never redistribute or publish them.
