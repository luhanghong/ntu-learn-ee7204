"""Check repository conventions that need no browser. Standard library only.

Checks every tracked or new file that git does not ignore:
- relative links in Markdown, in HTML, and in the study-guide data files point to an
  existing file, with the exact letter case (Windows hides case errors);
- text outside the allowed files is ASCII;
- every file in the source manifest has its recorded SHA-256 and size, and every source
  PDF and caption attachment is listed there;
- Python scripts compile.

Usage: python scripts/checks/check_repo.py    (exit code 1 when a check fails)
"""

import hashlib
import posixpath
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[2]
MATERIALS = "course-materials/"
GUIDES = MATERIALS + "06-study-guides"
MANIFEST = MATERIALS + "00-index/source-manifest.md"
NON_ASCII_ALLOWED = ("README.md", "CONTRIBUTING.md", "docs/i18n/", "LICENSES/", MATERIALS)
TEXT_SUFFIXES = {".md", ".py", ".js", ".css", ".html", ".yml", ".yaml", ".json", ".txt", ".svg", ""}
GUIDE_LINK = re.compile(
    r"[\"'`(=]((?:\.\./|chapters/|exam-prep/|past-exams/|mock-quizzes/|assignment-notes/)"
    r"[^\"'`\s)<>$]+\.(?:html|md|png|pdf|js|css))"
)


def list_files():
    out = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT, capture_output=True, check=True,
    ).stdout.decode("utf-8")
    return sorted({f for f in out.split("\0") if f and (ROOT / f).is_file()})


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def links_in(name):
    """Yield (base folder, link) for each link of a file."""
    base = posixpath.dirname(name)
    if name.endswith(".md"):
        text = re.sub(r"```.*?```|`[^`\n]*`|<!--.*?-->", "", read(name), flags=re.S)
        for link in re.findall(r"\]\(([^)\s]+)\)", text):
            yield base, link
        for link in re.findall(r'(?:href|src|srcset)="([^"]+)"', text):
            yield base, link
    elif name.endswith(".html"):
        for link in re.findall(r'(?:href|src)="([^"]+)"', read(name)):
            yield base, link
    elif name.endswith(".js") and name.startswith(GUIDES + "/assets/"):
        # Links in pages.js start from index.html, those in the trainer data from exam-prep/.
        base = GUIDES if name.endswith("/pages.js") else GUIDES + "/exam-prep"
        for link in GUIDE_LINK.findall(read(name)):
            yield base, link


def check_links(files):
    known = set(files)
    for name in files:
        parts = Path(name).parts
        known.update("/".join(parts[:i]) for i in range(1, len(parts)))
    count = 0
    for name in files:
        if "/third-party/" in name:
            continue
        for base, link in links_in(name):
            if re.match(r"[A-Za-z][A-Za-z0-9+.-]*:|//|#", link):
                continue
            path = unquote(re.split(r"[#?]", link)[0])
            count += 1
            if posixpath.normpath(posixpath.join(base, path)) not in known:
                yield f"{name}: broken link {link}"
    print(f"links: {count} checked")


def check_ascii(files):
    for name in files:
        if name.startswith(NON_ASCII_ALLOWED) or Path(name).suffix not in TEXT_SUFFIXES:
            continue
        for number, line in enumerate((ROOT / name).read_bytes().split(b"\n"), 1):
            if not line.isascii():
                yield f"{name}:{number}: non-ASCII text"


def check_manifest(files):
    rows = re.findall(
        r"^\| `([^`]+)` \|.*\| ([\d,]+) \| `([0-9a-f]{64})` \|\s*$", read(MANIFEST), flags=re.M
    )
    listed = set()
    for location, size, digest in rows:
        name = MATERIALS + location
        listed.add(name)
        if name not in files:
            yield f"{MANIFEST}: {location} is listed but missing"
            continue
        data = (ROOT / name).read_bytes()
        if len(data) != int(size.replace(",", "")):
            yield f"{location}: {len(data)} bytes, the manifest says {size}"
        if hashlib.sha256(data).hexdigest() != digest:
            yield f"{location}: SHA-256 differs from the manifest"
    for name in files:
        is_source = name.endswith(".pdf") or re.search(r"-captions\.(txt|json)$", name)
        if is_source and name not in listed:
            yield f"{name}: not listed in the source manifest"
    print(f"manifest: {len(rows)} files checked")


def check_python(files):
    for name in files:
        if name.endswith(".py"):
            try:
                compile(read(name), name, "exec")
            except SyntaxError as error:
                yield f"{name}:{error.lineno}: {error.msg}"


def main():
    files = list_files()
    problems = []
    for check in (check_links, check_ascii, check_manifest, check_python):
        problems.extend(check(files))
    for problem in problems:
        print("ERROR", problem)
    print(f"FAIL: {len(problems)} problem(s)" if problems else "PASS")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
