# docs.ntu-learn-ee7204

Private workspace for NTULearn course EE7204: archived course PDFs, searchable Markdown derivatives, and later study notes.

## Commands

No build or test suite. The only tooling is the PDF extractor and its conda env.

- Create the env from the root spec: `conda env create -f environment.yml`, then activate it by the `name:` in that file (currently `conda activate ntu-learn-ee7204_env_py312`).
- Extract a text-layer PDF into its Markdown derivative:

  ```
  python scripts/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--term-note "<note>"] [--slides]
  ```

  - `--slides`: label each PDF page as two slides, for 2-per-page slide handouts.
  - `--term-note`: add a provenance note to the front matter and under the title.
  - Uses `pdftotext` (poppler) page by page when it is on PATH, otherwise falls back to pypdf layout extraction.

## Layout

- `course-materials/<course>/` (for example `<term>-ee7204-<short-title>`): one directory per course; its numbered `NN-<section>/` subdirectories follow the order on the NTULearn Course Content page.
- Each source PDF sits next to a same-name `.md` derivative. The PDF stays the authoritative source for layout, diagrams, and visual details.
- `course-materials/<course>/00-index/`: course map, provenance notes, and consolidated summary; keep it in sync when adding materials.
- `README.md` lists the courses; link each new course there.
- Course PDFs live under `course-materials/`, never `docs/`. `tmp/` is gitignored scratch space.

## Conventions

- Commits and branching follow `.gitmessage` (see its `Workflow:` line).
- Use the git-* skills for git operations.
- Course materials are for the enrolled student's own study only (see `LICENSE`); never redistribute or publish them.
