# PDF transcription conventions

Every course PDF under `course-materials/` has a same-name `.md` file next to it: a structured, page-by-page transcription made from the rendered page images and checked against them page by page. The PDF stays authoritative for figures and layout.

`scripts/materials/extract_text_pdf_to_md.py` only dumps the embedded text layer; it garbles math and returns nothing for image-only slides, so use it as a reading aid, not as the output.

## Format

```
---
course: 26S1 EE7204 Linear Systems
course_part: "<part> (<lecturer>)"
content_item: "<title>"
source_pdf: <pdf basename>
source_pages: <page count from pdfinfo>
conversion: manual transcription from rendered page images, verified page by page
---

# <title>

> Structured transcription of `<pdf basename>`. ...

## Page 1
...
```

- `course_part` names the part of the course the material belongs to and its lecturer. Part I materials (Chapters 1 to 6, the reading materials, Assignment 1) use `"Part I (Prof. Xie Lihua, School of EEE)"`; Part II materials (Chapters 7 to 10, Assignment 2) use `"Part II (Prof. Su Rong, School of EEE)"`.
- Exactly one `## Page N` section per PDF page, N = 1..source_pages, in order. Blank pages get `_[Blank page]_`.
- Inside a page, keep the page's own structure: `###` headings for slide titles and section headings, lists, numbered lists, bold labels for Theorem / Definition / Lemma / Example, Markdown tables.
- Math in LaTeX: inline `$...$`, display `$$...$$` on their own lines, source equation numbers as `\tag{...}`, matrices as `bmatrix`, derivations as `aligned`. Every non-final row ends with `\\`.
- Figures become a `> **Figure:**` blockquote describing what is drawn and listing every visible label verbatim; no invented values.
- Omit only repeated running headers/footers and bare page counters; keep printed book page numbers as `<!-- printed page N -->`.
- Transcribe verbatim. Source errors stay as printed with `<!-- sic: ... -->`; unreadable or clipped content gets `<!-- uncertain: ... -->`. Never correct or fill in.
- ASCII only: all symbols go through LaTeX.

## Procedure

1. Render pages with poppler (`pdftoppm -r 130..150 -png`, zoom dense regions at 250 to 400 dpi) into `tmp/` or another scratch location, never into `course-materials/`.
2. Transcribe page by page.
3. Verify every page again against its image and fix discrepancies.
4. Mechanical checks: page sections match `pdfinfo`; ASCII only; `$$` and inline `$` paired; `\begin`/`\end` counts match; no matrix row separator collapsed to a single backslash.

Write the Markdown with an editor or file-writing tool, not through shell heredocs, `echo`, or `printf`: some shells (Git Bash on Windows, for example) collapse `\\` to `\` and silently break LaTeX matrix rows.
