<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.svg">
  <img alt="ntu-learn-ee7204" src=".github/assets/banner-light.svg" width="640">
</picture>

<h1>📚 NTULearn EE7204 Course Workspace</h1>

<p><b>Private archive of EE7204 course materials with page-by-page Markdown transcriptions, study summaries, and study guides</b></p>

<p>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-Proprietary-red"></a>
  <a href="https://www.python.org"><img alt="Python" src="https://img.shields.io/badge/python-3.12-3776AB?logo=python&logoColor=white"></a>
  <a href="https://agents.md"><img alt="AGENTS.md" src="https://img.shields.io/badge/AGENTS.md-ready-24292f"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-open%20format-8250df"></a>
</p>

<p>🌐 <b>English</b> | <a href="docs/i18n/README.zh-CN.md">简体中文</a></p>

</div>

Local workspace for collecting course materials, producing structured Markdown transcriptions, and organising later study notes for EE7204. Every course PDF sits next to a searchable page-by-page transcription, and the PDF stays the authoritative source for layout and diagrams.

> [!IMPORTANT]
> Course materials are for the enrolled student's own study only. Never redistribute or publish them.

## ✨ Highlights

- 📄 **Page-by-page transcriptions**: every PDF has a same-name `.md` file with LaTeX math and figures described in text.
- 🗂️ **Chapter folders**: lecture notes are grouped by chapter under `01-lecture-notes/`, each with a study summary.
- ⚡ **Study guides**: interactive HTML speed guides for exam preparation under `06-study-guides/`.
- 🧭 **Course indexes**: each course's `00-index/` holds the course map, key course facts, and source hashes.

## 🎓 Courses

| Course | Start here |
|---|---|
| 26S1 EE7204 - Linear Systems | [Course README](course-materials/README.md) |

The course has two parts. Part I, taught by Prof. Xie Lihua (School of EEE), is archived with its lecture notes (Chapters 1 to 6, Lectures 1 to 7 including Lecture 4a), the four NTULearn reading-material folders (Laplace Transform, State-space approach, modeling, simple notes on linear algebra), and take-home Assignment 1. Part II, taught by Prof. Su Rong (School of EEE), is archived with its lecture notes (Chapters 7 to 10) and take-home Assignment 2. Every chapter has a study summary. Quizzes and tutorials are not in the archive yet. The course's [Course Content map](course-materials/00-index/course-content.md) tracks the status of each item.

## 🚀 Quick Start

> [!NOTE]
> Needs conda. The environment brings Python 3.12, poppler, and pypdf.

1. Create and activate the environment:

   ```sh
   conda env create -f environment.yml
   conda activate ntu-learn-ee7204_env_py312
   ```

2. Open a study guide: `course-materials/06-study-guides/index.html` in a browser.

<details>
<summary>Tools for adding new materials</summary>

Render a page for transcription:

```sh
pdftoppm -r 150 -png -f N -l N <source.pdf> <scratch-prefix>
```

Dump a PDF's embedded text layer as a reading aid (not a final transcription):

```sh
python scripts/extract_text_pdf_to_md.py <source.pdf> <output.md> --course "<course>" --content-item "<item title>" [--course-part "<part> (<lecturer>)"] [--term-note "<note>"] [--slides]
```

The full procedure is in [docs/pdf-transcription.md](docs/pdf-transcription.md).

</details>

## 🗂️ Project Structure

| Path | Contents |
|---|---|
| `course-materials/00-index/` | Course map, key course facts, and source PDF hashes |
| `course-materials/01-lecture-notes/` | Lecture PDFs by chapter, their transcriptions, and a study summary per chapter |
| `course-materials/02-lecture-recordings/` | Weekly lecture recordings as text: caption files, cleaned transcript, screen record, study summary |
| `course-materials/03-reading-materials/` | Reading-material PDFs and their transcriptions |
| `course-materials/04-assignments/` | Assignment PDFs and their transcriptions |
| `course-materials/05-past-exam-papers/` | Past final exam papers and their transcriptions |
| `course-materials/06-study-guides/` | Interactive HTML speed guides |
| `docs/` | Transcription and lecture-recording procedures (course PDFs never go here) |
| `scripts/` | PDF text-layer extractor and caption segmenter |

## 📖 Documentation

| Document | Covers |
|---|---|
| [docs/pdf-transcription.md](docs/pdf-transcription.md) | Transcription format and procedure |
| [Study guides README](course-materials/06-study-guides/README.md) | Study-guide status and conventions |
| [AGENTS.md](AGENTS.md) | Commands and layout rules for AI agents |
| [.gitmessage](.gitmessage) | Commit and branch conventions |

## 🤝 Contributing

This is a private, single-maintainer archive, and outside contributions are not accepted. The maintainer's workflow is in [CONTRIBUTING.md](CONTRIBUTING.md).

## 🔗 Resources

- [AGENTS.md](https://agents.md): the open format for agent instructions used here.
- [Agent Skills](https://agentskills.io): the open format of the skills in `.agents/skills/`.
- [Conventional Commits](https://www.conventionalcommits.org): the basis of the commit format in `.gitmessage`.

## ⚖️ Legal

- **License**: [All rights reserved](LICENSE). Course materials are for the
  enrolled student's own study only; do not redistribute or publish them.
- **Code of Conduct**: [Contributor Covenant 3.0](CODE_OF_CONDUCT.md)
- **Security**: report problems privately per [SECURITY.md](SECURITY.md)
<!-- - Terms of Service: [TERMS.md](TERMS.md) (hosted services only) -->
