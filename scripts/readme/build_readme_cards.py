"""Write the entrance cards of the README and its Chinese translation. Standard library only.

Counts the chapter guides, trainer problems and past papers in the study guides, then writes
the four cards in .github/assets/cards/ (two languages, light and dark) and the alternative text of
the card in both README files. The output depends on the repository alone, so it is the same
on every computer.

Usage: python scripts/readme/build_readme_cards.py            write the files that changed
       python scripts/readme/build_readme_cards.py --check    write nothing; exit code 1 when a file is out of date
"""

import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GUIDES = ROOT / "course-materials/06-study-guides"
COUNTED = {
    "chapters": "chapters/chapter-*.html",
    "problems": "assets/trainer/data/problems/*.js",
    "papers": "past-exams/past-exam-*.html",
}
LATIN = "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"
CHINESE = "'Segoe UI', 'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', system-ui, sans-serif"
# Chinese text is escaped because scripts are ASCII.
LANGUAGES = [
    {
        "readme": "README.md",
        "suffix": "",
        "font": LATIN,
        "title": "Open the study guides",
        "facts": ["{chapters} chapters", "{problems} practice problems", "{papers} timed past papers"],
        "separator": ", ",
        "alt": ("{title}: {facts}", ", "),
    },
    {
        "readme": "docs/i18n/README.zh-CN.md",
        "suffix": "-zh-cn",
        "font": CHINESE,
        "title": "\u6253\u5f00\u5b66\u4e60\u6307\u5357",
        "facts": [
            "{chapters} \u7ae0\u6307\u5357",
            "{problems} \u9053\u5927\u9898\u8bad\u7ec3",
            "{papers} \u4efd\u8ba1\u65f6\u5f80\u5e74\u8bd5\u5377",
        ],
        "separator": " \u00b7 ",
        "alt": ("{title}\uff1a{facts}", "\u3001"),
    },
]
MODES = {"light": ("#14213d", "#14213d"), "dark": ("#161f36", "#33456f")}

CARD = """\
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="88" viewBox="0 0 600 88" role="img" aria-label="{title}">
<title>{title}</title>
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#58a6ff"/><stop offset="1" stop-color="#b18cff"/></linearGradient></defs>
<rect x=".75" y=".75" width="598.5" height="86.5" rx="14" fill="{fill}" stroke="{line}" stroke-width="1.5"/>
<g font-family="{font}">
<text x="28" y="40" font-size="21" font-weight="600" fill="#fff">{title}</text>
<text x="28" y="63" font-size="14" fill="#a9b7d0">{facts}</text>
</g>
<path d="{curve}" fill="none" stroke="url(#g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M546 44h22m-8-8l8 8-8 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
"""


def decaying_curve():
    """The response of a stable pole pair, as an SVG path."""
    points = []
    for step in range(81):
        t = step / 10
        points.append(f"{406 + 13.6 * t:.1f} {44 - 24 * math.exp(-0.45 * t) * math.cos(3 * t):.1f}")
    return "M" + "L".join(points)


def escape(text):
    return "".join(c if c.isascii() else f"&#x{ord(c):X};" for c in text)


def build():
    """Return the expected text of every generated file, by path from the repository root."""
    counts = {name: len(list(GUIDES.glob(pattern))) for name, pattern in COUNTED.items()}
    files = {}
    for language in LANGUAGES:
        facts = [fact.format(**counts) for fact in language["facts"]]
        name = ".github/assets/cards/guides" + language["suffix"]
        for mode, (fill, line) in MODES.items():
            files[f"{name}-{mode}.svg"] = CARD.format(
                title=escape(language["title"]), facts=escape(language["separator"].join(facts)),
                font=language["font"], fill=fill, line=line, curve=decaying_curve(),
            )
        pattern, separator = language["alt"]
        alt = pattern.format(title=language["title"], facts=separator.join(facts))
        readme = (ROOT / language["readme"]).read_bytes().decode("utf-8")
        image = re.compile(r'(<img alt=")[^"]*(" src="[^"]*' + re.escape(name) + r'-light\.svg")')
        text, found = image.subn(lambda m: m[1] + alt + m[2], readme)
        if found != 1:
            raise SystemExit(f"{language['readme']}: expected one card image, found {found}")
        files[language["readme"]] = text
    return counts, files


def main():
    check = sys.argv[1:] == ["--check"]
    if sys.argv[1:] and not check:
        raise SystemExit(__doc__)
    counts, files = build()
    print("counted: " + ", ".join(f"{number} {name}" for name, number in counts.items()))
    changed = []
    for name, text in files.items():
        path = ROOT / name
        data = text.encode("utf-8")
        if not path.is_file() or path.read_bytes() != data:
            changed.append(name)
            if not check:
                path.write_bytes(data)
    for name in changed:
        print(("ERROR out of date: " if check else "wrote ") + name)
    if check:
        print("FAIL: run python scripts/readme/build_readme_cards.py" if changed else "PASS")
    return 1 if check and changed else 0


if __name__ == "__main__":
    sys.exit(main())
