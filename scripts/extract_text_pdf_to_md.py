"""Convert text-layer PDFs into page-oriented Markdown derivatives."""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
from pathlib import Path

from pypdf import PdfReader


def clean_page(text: str) -> str:
    text = text.replace("\u0000", "").replace("\u00a0", " ")
    lines = [line.rstrip() for line in text.splitlines()]
    cleaned: list[str] = []
    blank = False
    for line in lines:
        line = line.replace("\u2022", "-").replace("\u2013", "-").replace("\u2014", "-")
        if not line.strip():
            if cleaned and not blank:
                cleaned.append("")
            blank = True
            continue
        cleaned.append(line)
        blank = False
    return "\n".join(cleaned).strip()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--course", required=True)
    parser.add_argument("--content-item", required=True)
    # Course part and its lecturer, e.g. "Part I (Prof. Xie Lihua, School of EEE)".
    parser.add_argument("--course-part")
    parser.add_argument("--term-note")
    parser.add_argument("--slides", action="store_true")
    args = parser.parse_args()

    reader = PdfReader(args.source)
    pdftotext = shutil.which("pdftotext")
    parts = [
        "---",
        f"course: {args.course}",
    ]
    if args.course_part:
        parts.append(f'course_part: "{args.course_part}"')
    parts.extend([
        f"content_item: {args.content_item}",
        f"source_pdf: {args.source.name}",
        "conversion: direct extraction from embedded PDF text layer",
    ])
    if args.term_note:
        parts.append(f"term_note: {args.term_note}")
    parts.extend(["---", "", f"# {args.content_item}", ""])

    if args.term_note:
        parts.extend([f"> **Provenance note:** {args.term_note}", ""])

    parts.extend([
        "> This is a page-oriented text derivative for search and quick reference. The paired PDF remains the authoritative source for layout, diagrams, and visual details.",
        "",
    ])

    for index, page in enumerate(reader.pages, start=1):
        if pdftotext:
            completed = subprocess.run(
                [
                    pdftotext,
                    "-f",
                    str(index),
                    "-l",
                    str(index),
                    "-layout",
                    "-enc",
                    "UTF-8",
                    str(args.source),
                    "-",
                ],
                check=True,
                capture_output=True,
            )
            raw = completed.stdout.decode("utf-8", errors="replace")
        else:
            try:
                raw = page.extract_text(extraction_mode="layout") or ""
            except TypeError:
                raw = page.extract_text() or ""
        raw = clean_page(raw)
        if args.slides:
            first_slide = index * 2 - 1
            parts.append(f"## PDF page {index} - slides {first_slide}-{first_slide + 1}")
        else:
            parts.append(f"## Page {index}")
        parts.extend(["", raw or "_[No embedded text extracted from this page.]_", ""])

    output = "\n".join(parts).rstrip() + "\n"
    output = re.sub(r"\n{4,}", "\n\n\n", output)
    args.output.write_text(output, encoding="utf-8")


if __name__ == "__main__":
    main()
