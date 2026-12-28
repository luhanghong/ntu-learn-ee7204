"""Scan Media Gallery word-level caption JSON files for keywords and topic terms.

For each caption file this writes a Markdown section with:
- every hit of a keyword (whole word, case-insensitive, after stripping punctuation) with its time
  and the surrounding words, low-confidence words marked [word?]; hits closer than --merge-seconds
  are merged into one excerpt;
- a count of each topic term (substring match on the joined lowercase text), to show which chapter
  a recording covers.

Usage example (values are arguments, nothing is hard-coded):
  python scripts/materials/caption_scan.py out.md week-02/week-02-captions.json week-03/week-03-captions.json \
    --keywords exam,quiz,assignment --topics jordan,lyapunov,coprime --window 25 \
    --merge-seconds 20 --low-confidence 50
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


def hms(ms: float) -> str:
    sec = int(ms / 1000)
    return f"{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}"


def norm(word: str) -> str:
    return re.sub(r"[^a-z0-9]", "", word.lower())


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("output", type=Path, help="Markdown file to write")
    p.add_argument("captions", type=Path, nargs="+", help="word-level caption JSON files")
    p.add_argument("--keywords", required=True, help="comma-separated whole-word keywords")
    p.add_argument("--topics", required=True, help="comma-separated topic substrings to count")
    p.add_argument("--window", type=int, required=True, help="words of context on each side of a hit")
    p.add_argument("--merge-seconds", type=float, required=True, help="merge hits closer than this")
    p.add_argument("--low-confidence", type=int, required=True, help="mark words below this confidence")
    args = p.parse_args()

    keywords = {k.strip().lower() for k in args.keywords.split(",") if k.strip()}
    topics = [t.strip().lower() for t in args.topics.split(",") if t.strip()]
    out = ["# Caption scan", "", f"Keywords: {', '.join(sorted(keywords))}.", ""]
    for path in args.captions:
        data = json.loads(path.read_text(encoding="utf-8"))
        words = sorted((w for w in data if w.get("t", "word") == "word"), key=lambda w: w["s"])
        text = " ".join(norm(w["w"]) for w in words)
        out += [f"## {path.parent.name}/{path.name}", "",
                f"{len(words)} words, last word at {hms(words[-1]['e']) if words else '0:00:00'}.", "",
                "Topic counts: " + ", ".join(f"{t} {text.count(t)}" for t in topics) + ".", ""]
        hits = [i for i, w in enumerate(words) if norm(w["w"]) in keywords]
        groups: list[list[int]] = []
        for i in hits:
            if groups and words[i]["s"] - words[groups[-1][-1]]["s"] <= args.merge_seconds * 1000:
                groups[-1].append(i)
            else:
                groups.append([i])
        for g in groups:
            a = max(0, g[0] - args.window)
            b = min(len(words), g[-1] + args.window + 1)
            excerpt = " ".join(
                (f"**{w['w']}**" if k in g else w["w"]) if w.get("a", 0) >= args.low_confidence
                else (f"**[{w['w']}?]**" if k in g else f"[{w['w']}?]")
                for k, w in ((k, words[k]) for k in range(a, b)))
            found = sorted({norm(words[k]['w']) for k in g})
            out += [f"- {hms(words[g[0]]['s'])} ({', '.join(found)}): {excerpt}", ""]
    args.output.write_text("\n".join(out), encoding="utf-8")
    print(f"wrote {args.output}")


if __name__ == "__main__":
    main()
