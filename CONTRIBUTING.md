# Contributing

<p><b>English</b> | <a href="docs/i18n/CONTRIBUTING.zh-CN.md">简体中文</a></p>

This is a single-maintainer archive of course materials. Reports and fixes of errors are welcome. This guide records how material is added and changed, so every change follows the same rules.

Everyone who takes part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems as described in [SECURITY.md](SECURITY.md), never in a public issue.

## Ways to Contribute

- **Report a problem**: open an issue for a wrong transcription, a broken link, or a study-guide bug; name the file and the page or section.
- **Send a pull request**: fixes to transcriptions, study guides, scripts and docs are welcome. Open an issue first for anything larger.
- **Course materials**: do not submit new course materials, or solutions to assignments that are still open. Only the maintainer adds course materials; [NOTICE.md](NOTICE.md) lists the kinds included.

## Development Setup

Create and activate the environment: `conda env create -f environment.yml`, then `conda activate ntu-learn-ee7204_env_py312`.

The commands for rendering pages and dumping a PDF's text layer are in `AGENTS.md` (Commands).

The checks need only Python 3 and Node.js, not the conda environment:

```sh
python scripts/checks/check_repo.py
node scripts/checks/check_math.js
node scripts/checks/check_trainer.js
python scripts/readme/build_readme_cards.py --check
```

CI also builds the website from the study guides and opens every page in Chrome. To do that yourself, see `AGENTS.md` (Commands).

## Workflow

The workflow is GitHub flow: every change to `main`, the maintainer's included, goes through a pull request.

1. Fork the repository, or with write access create a branch in it. Name the branch per [Conventional Branch](https://conventionalbranch.org/), such as `bugfix/ch05-rank-test` or `feature/chapter-11`.
2. Commit one logical change at a time, in the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) format, `<type>(<scope>): <subject>`.
3. Open a pull request against `main`, with a title in the same format. Say what changed and why, and link the issue it resolves.
4. The `checks` job must pass on a branch that is up to date with `main`. The pull request is then merged with a merge commit, so the branch's commits join `main` as they are.

## Adding Course Materials

For the maintainer:

1. Place raw NTULearn downloads in `tmp/inbox/` (git-ignored).
2. Sort each item into `course-materials/`, following `AGENTS.md` (Content layout).
3. Add its structured transcription per [docs/pdf-transcription.md](docs/pdf-transcription.md), and a study summary for a lecture chapter.
4. Update the course's `00-index/` files.

## Releases

A release marks a milestone and is tagged `vX.Y.Z`. The first is v1.0.0, once the study-guide website is live. After that, a major version restructures the repository, a minor one adds a chapter or feature, and a patch collects corrections. The release notes list what changed.

## Change Rules

- **Rights**: NTU and the respective authors keep all rights in the course materials. Everything on `main` is public, so ask the maintainer before committing a kind of material that [NOTICE.md](NOTICE.md) does not list, and keep that file accurate.
- **Artifacts**: code, comments, and in-repo docs are English and ASCII only. The exceptions are the README and CONTRIBUTING files and their translations, and the study-guide pages, which may hold Chinese text and emoji.
- **Names**: file and folder names are lowercase ASCII kebab-case; record each PDF's original filename and SHA-256 in `00-index/source-manifest.md`.
- **Transcriptions**: every PDF sits next to a same-name `.md` transcription, verified page by page against the rendered pages.
- **Docs move with the change**: when a change makes a doc inaccurate, fix it in the same pull request, including `README.md` and every translation in `docs/i18n/`.

## Before You Open a Pull Request

- [ ] Each new PDF has its transcription, and its hash is in `00-index/source-manifest.md`.
- [ ] `00-index/course-content.md` reflects the new status.
- [ ] The four checks under [Development Setup](#development-setup) print `PASS`.
- [ ] README and CONTRIBUTING files agree with their translations.
- [ ] The pull request title and every commit message follow Conventional Commits.

## License

Contributions are accepted under the license of the part they change: [MIT](LICENSE) for code, [CC BY 4.0](LICENSES/CC-BY-4.0.txt) for original text. A correction to a transcription gives you no rights in the course material; see [NOTICE.md](NOTICE.md).
