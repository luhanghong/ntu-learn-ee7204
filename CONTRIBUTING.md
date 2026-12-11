# Contributing

<p><b>English</b> | <a href="docs/i18n/CONTRIBUTING.zh-CN.md">简体中文</a></p>

This is a private, single-maintainer archive of course materials, and outside contributions are not accepted. This guide records how the maintainer adds and changes material, so every change follows the same rules.

Everyone with access follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems as described in [SECURITY.md](SECURITY.md), never with details in an issue.

## Ways to Contribute

- **Report a problem**: collaborators with access may open an issue for a wrong transcription, a broken link, or a study-guide bug; name the file and the page or section.
- **Pull requests**: not accepted from outside the repository.

## Development Setup

1. Create and activate the environment: `conda env create -f environment.yml`, then `conda activate ntu-learn-ee7204_env_py312`.
2. Wire up the commit template: `git config commit.template .gitmessage`.

The commands for rendering pages and dumping a PDF's text layer are in `AGENTS.md` (Commands).

## Workflow

1. Place raw NTULearn downloads in `tmp/inbox/` (git-ignored).
2. Sort each item into `course-materials/`, following `AGENTS.md` (Content layout).
3. Add its structured transcription per [docs/pdf-transcription.md](docs/pdf-transcription.md), and a study summary for a lecture chapter.
4. Update the course's `00-index/` files.
5. Commit on `main`: the repository uses the `trunk-solo` workflow, so branches are optional; when used, they follow Branch Naming Variant B (`<type>/<scope>/<short-desc>`) in `.gitmessage`. Commits use the `.gitmessage` format, `<type>(<scope>): <subject>`, one logical change per commit.

## Change Rules

- **No redistribution**: course materials are for the enrolled student's own study only; never publish them.
- **Artifacts**: code, comments, and in-repo docs are English and ASCII only. The exceptions are the README and CONTRIBUTING files and their translations, and the study-guide pages, which may hold Chinese text and emoji.
- **Names**: file and folder names are lowercase ASCII kebab-case; record each PDF's original filename and SHA-256 in `00-index/source-manifest.md`.
- **Transcriptions**: every PDF sits next to a same-name `.md` transcription, verified page by page against the rendered pages.
- **Docs move with the change**: when a change makes a doc inaccurate, fix it in the same commit, including `README.md` and every translation in `docs/i18n/`.

## Before You Commit

- [ ] Each new PDF has its transcription, and its hash is in `00-index/source-manifest.md`.
- [ ] `00-index/course-content.md` reflects the new status.
- [ ] No non-ASCII text outside the allowed files:
      `LC_ALL=C git grep -nI '[^[:print:][:space:]]' -- . ':!README.md' ':!CONTRIBUTING.md' ':!docs/i18n' ':!course-materials'`
      prints nothing.
- [ ] README and CONTRIBUTING files agree with their translations.
- [ ] Commit messages follow `.gitmessage`.

## License

All content in this repository stays under its [All rights reserved](LICENSE) terms; course materials are for the enrolled student's own study only.
