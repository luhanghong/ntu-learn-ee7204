"""Split a Kaltura word-level caption JSON into time segments and a screenshot plan.

The Media Gallery attachment `<id> - <entry> - PID 117.json` is a list of words, each
{"i": index, "w": word, "s": start ms, "e": end ms, "t": "word", "a": confidence 0-100}.
This script reads one such file and writes, into an output directory:

- segments.md: the raw caption text in fixed-length blocks with time ranges; words below the
  low-confidence threshold are marked as [word?]. Input for the transcript-cleaning pass.
- frames.json and frames.md: the screenshot plan. One frame every --frame-interval seconds of
  speech, plus one frame at the end of every pause longer than --pause-seconds (writing on the
  board or a slide change usually happens there). Gaps longer than --skip-gap-seconds (breaks,
  silence after the lecture) get no frames. Each frame carries an anchor word: a rare,
  confidently recognised word near the target time, for seeking with the player's
  "Search in video" box.
- stats.json: duration, word count, confidence summary and the long gaps.

Nothing is hard-coded: every path and threshold is an argument.
"""

from __future__ import annotations

import argparse
import json
import re
import statistics
from collections import Counter
from pathlib import Path


def hms(ms: float) -> str:
    sec = int(round(ms / 1000))
    return f"{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}"


def norm(word: str) -> str:
    return re.sub(r"[^a-z]", "", word.lower())


def load_words(path: Path) -> list[dict]:
    data = json.loads(path.read_text(encoding="utf-8"))
    words = [w for w in data if w.get("t", "word") == "word" and "s" in w and "e" in w]
    words.sort(key=lambda w: w["s"])
    return words


def long_gaps(words: list[dict], threshold_ms: float) -> list[tuple[float, float]]:
    gaps = []
    for prev, cur in zip(words, words[1:]):
        if cur["s"] - prev["e"] >= threshold_ms:
            gaps.append((prev["e"], cur["s"]))
    return gaps


def in_gap(t: float, gaps: list[tuple[float, float]]) -> bool:
    return any(a < t < b for a, b in gaps)


def pick_anchor(words: list[dict], freq: Counter, t: float, window_ms: float,
                min_conf: int, min_len: int, max_freq: int) -> dict | None:
    near = [w for w in words if abs(w["s"] - t) <= window_ms]
    best = None
    best_key = None
    for w in near:
        n = norm(w["w"])
        if len(n) < min_len or w.get("a", 0) < min_conf:
            continue
        key = (freq[n] > max_freq, freq[n], abs(w["s"] - t), -len(n))
        if best_key is None or key < best_key:
            best, best_key = w, key
    if best is None:
        return None
    n = norm(best["w"])
    return {"word": n, "time": hms(best["s"]), "time_ms": best["s"], "count_in_lecture": freq[n]}


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("captions_json", type=Path, help="word-level caption JSON from the Media Gallery")
    p.add_argument("out_dir", type=Path, help="directory for segments.md, frames.json, frames.md, stats.json")
    p.add_argument("--label", required=True, help="label used in headings, for example 'Week 01'")
    p.add_argument("--segment-seconds", type=float, required=True, help="length of a transcript block")
    p.add_argument("--frame-interval", type=float, required=True, help="seconds between regular frames")
    p.add_argument("--pause-seconds", type=float, required=True, help="pause length that adds a frame at its end")
    p.add_argument("--skip-gap-seconds", type=float, required=True, help="gaps at least this long get no frames")
    p.add_argument("--min-frame-spacing", type=float, required=True, help="drop a pause frame closer than this to another frame")
    p.add_argument("--low-confidence", type=int, required=True, help="words below this confidence are marked [word?]")
    p.add_argument("--anchor-window", type=float, required=True, help="seconds around a frame to search for an anchor word")
    p.add_argument("--anchor-min-confidence", type=int, required=True)
    p.add_argument("--anchor-min-length", type=int, required=True)
    p.add_argument("--anchor-max-count", type=int, required=True, help="prefer anchor words occurring at most this often")
    p.add_argument("--start-seconds", type=float, help="only use words from this recording time on (default: start)")
    p.add_argument("--end-seconds", type=float, help="only use words before this recording time (default: end)")
    args = p.parse_args()

    words = load_words(args.captions_json)
    if args.start_seconds is not None:
        words = [w for w in words if w["s"] >= args.start_seconds * 1000]
    if args.end_seconds is not None:
        words = [w for w in words if w["s"] < args.end_seconds * 1000]
    if not words:
        raise SystemExit("no words in " + str(args.captions_json))
    args.out_dir.mkdir(parents=True, exist_ok=True)
    freq = Counter(norm(w["w"]) for w in words)
    skip = long_gaps(words, args.skip_gap_seconds * 1000)
    end_ms = words[-1]["e"]

    # Segments for the transcript pass.
    seg_ms = args.segment_seconds * 1000
    lines = [f"# {args.label}: raw caption segments", "",
             f"Source: `{args.captions_json.name}`. Blocks of {args.segment_seconds:g} s; "
             f"words with confidence below {args.low_confidence} are marked [word?].", ""]
    start = float(words[0]["s"]) // seg_ms * seg_ms
    while start <= end_ms:
        block = [w for w in words if start <= w["s"] < start + seg_ms]
        if block:
            text = " ".join(w["w"] if w.get("a", 0) >= args.low_confidence else f"[{w['w']}?]" for w in block)
            conf = statistics.mean(w.get("a", 0) for w in block)
            lines += [f"## [{hms(block[0]['s'])} - {hms(block[-1]['e'])}] mean confidence {conf:.0f}", "", text, ""]
        start += seg_ms
    (args.out_dir / "segments.md").write_text("\n".join(lines), encoding="utf-8")

    # Frame plan.
    targets: list[tuple[float, str]] = []
    t = words[0]["s"]
    while t <= end_ms:
        if not in_gap(t, skip):
            targets.append((t, "interval"))
        t += args.frame_interval * 1000
    for a, b in long_gaps(words, args.pause_seconds * 1000):
        if (b - a) >= args.skip_gap_seconds * 1000:
            continue
        cand = b - 1000
        if all(abs(cand - x) >= args.min_frame_spacing * 1000 for x, _ in targets):
            targets.append((cand, f"pause {round((b - a) / 1000)} s"))
    targets.sort()
    frames = []
    for k, (tm, reason) in enumerate(targets, 1):
        anchor = pick_anchor(words, freq, tm, args.anchor_window * 1000, args.anchor_min_confidence,
                             args.anchor_min_length, args.anchor_max_count)
        frames.append({"id": k, "time": hms(tm), "time_ms": round(tm), "reason": reason, "anchor": anchor})
    (args.out_dir / "frames.json").write_text(json.dumps(frames, indent=1), encoding="utf-8")
    md = [f"# {args.label}: screenshot plan", "", "| id | time | reason | anchor word (time, count) |", "| ---: | --- | --- | --- |"]
    for f in frames:
        an = f["anchor"]
        md.append(f"| {f['id']} | {f['time']} | {f['reason']} | "
                  + (f"{an['word']} ({an['time']}, {an['count_in_lecture']}x)" if an else "none") + " |")
    (args.out_dir / "frames.md").write_text("\n".join(md) + "\n", encoding="utf-8")

    conf = [w.get("a", 0) for w in words]
    stats = {
        "label": args.label,
        "words": len(words),
        "first_word": hms(words[0]["s"]),
        "last_word": hms(end_ms),
        "mean_confidence": round(statistics.mean(conf), 1),
        "share_below_low_confidence": round(sum(c < args.low_confidence for c in conf) / len(conf), 3),
        "skipped_gaps": [[hms(a), hms(b)] for a, b in skip],
        "frames": len(frames),
        "pause_frames": sum(1 for f in frames if f["reason"] != "interval"),
    }
    (args.out_dir / "stats.json").write_text(json.dumps(stats, indent=1), encoding="utf-8")
    print(json.dumps(stats))


if __name__ == "__main__":
    main()
