"""Build the study-guide website from course-materials/06-study-guides/.

Copies the pages and their assets into an empty folder and makes only the changes a website
needs: links that leave the study-guide folder (transcriptions, source PDFs, recording notes)
point to the file on GitHub, and every page gets the site icon. The pages in the repository
stay usable offline and are never changed. Standard library only.

Usage: python scripts/site/build_site.py <output folder> --repository OWNER/NAME [--branch main]
"""

import argparse
import posixpath
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[2]
GUIDES = "course-materials/06-study-guides"
ICON = "assets/favicon.svg"
# A quoted relative path that climbs out of its folder, as in href="../../x.md#y" or
# ref: "../../x.md".
UP_LINK = re.compile(r"([\"'])((?:\.\./)+[^\"'<>\s#?]*)([#?][^\"'<>\s]*)?\1")


def guide_files():
    out = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", GUIDES],
        cwd=ROOT, capture_output=True, check=True,
    ).stdout.decode("utf-8")
    names = {f[len(GUIDES) + 1:] for f in out.split("\0") if f and (ROOT / f).is_file()}
    return sorted(names - {"README.md"})


def rewrite(text, base, blob_url, counter):
    """Point links that leave the study guides to GitHub; base is the folder they start from."""

    def replace(match):
        mark, path, tail = match.group(1), match.group(2), match.group(3) or ""
        target = posixpath.normpath(posixpath.join(GUIDES, base, path))
        if target == GUIDES or target.startswith(GUIDES + "/"):
            return match.group(0)
        if not (ROOT / target).is_file():
            raise SystemExit(f"link to a missing file: {path} (from {base or '.'}/)")
        counter.append(target)
        return f"{mark}{blob_url}/{quote(target)}{tail}{mark}"

    return UP_LINK.sub(replace, text)


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("output", type=Path, help="folder to create; it must be missing or empty")
    parser.add_argument("--repository", required=True, metavar="OWNER/NAME")
    parser.add_argument("--branch", default="main")
    args = parser.parse_args()
    if args.output.exists() and any(args.output.iterdir()):
        raise SystemExit(f"{args.output} is not empty")

    blob_url = f"https://github.com/{args.repository}/blob/{args.branch}"
    rewritten = []
    files = guide_files()
    for name in files:
        data = (ROOT / GUIDES / name).read_bytes()
        folder = posixpath.dirname(name)
        if name.endswith(".html"):
            text = rewrite(data.decode("utf-8"), folder, blob_url, rewritten)
            icon = posixpath.relpath(ICON, folder or ".")
            head = f'<link rel="icon" type="image/svg+xml" href="{icon}">\n</head>'
            if text.count("</head>") != 1:
                raise SystemExit(f"{name}: expected one </head>")
            data = text.replace("</head>", head).encode("utf-8")
        elif name.startswith("assets/trainer/data/"):
            # The trainer page resolves the links in its data files.
            data = rewrite(data.decode("utf-8"), "exam-prep", blob_url, rewritten).encode("utf-8")
        target = args.output / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    print(f"{len(files)} files, {len(rewritten)} links to {len(set(rewritten))} source files on GitHub")
    return 0


if __name__ == "__main__":
    sys.exit(main())
