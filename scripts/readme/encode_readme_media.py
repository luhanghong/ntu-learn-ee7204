"""Encode the frames taken by capture_readme_media.js. Needs Pillow.

An animation becomes a GIF that plays once and stops on its last frame, with one palette for
all frames so that colors do not flicker. A single picture becomes a PNG with a palette. The
run fails when an animation is longer than 5 seconds or a file is too large.

Usage: python scripts/readme/encode_readme_media.py <plan.json>    (called by capture_readme_media.js)
"""

import json
import sys
from pathlib import Path

from PIL import Image, ImageChops

MAX_SECONDS = 5
BACKGROUND_TOLERANCE = 4
ACCENTS = 32
MAX_BYTES = {".gif": 2_000_000, ".png": 400_000}


def index_colors(images):
    """Give every frame the same palette, taken from a contact sheet of sample frames.

    The background, read from the first pixel, keeps its exact color, and pixels that differ
    from it by rounding only get it too: the animations sit side by side, where a small shift
    would show.
    """
    samples = images[:: max(1, len(images) // 8)] + [images[-1]]
    width, height = samples[0].size
    sheet = Image.new("RGB", (width, height * len(samples)))
    for row, image in enumerate(samples):
        sheet.paste(image, (0, row * height))
    # A median cut gives smooth shading but dulls small accents, such as a red dot; maximum
    # coverage does the opposite. The palette takes most colors from the first.
    background = images[0].getpixel((0, 0))
    colors = []
    for count, method in ((255 - ACCENTS, Image.Quantize.MEDIANCUT), (ACCENTS, Image.Quantize.MAXCOVERAGE)):
        part = sheet.quantize(colors=count, method=method, dither=Image.Dither.NONE).getpalette()[: count * 3]
        colors += part + [0] * (count * 3 - len(part))
    palette = Image.new("P", (1, 1))
    palette.putpalette(colors + list(background))
    indexed = []
    for image in images:
        frame = image.quantize(palette=palette, dither=Image.Dither.NONE)
        difference = ImageChops.difference(image, Image.new("RGB", image.size, background)).split()
        changed = ImageChops.lighter(ImageChops.lighter(difference[0], difference[1]), difference[2])
        frame.paste(255, mask=changed.point(lambda value: 255 if value <= BACKGROUND_TOLERANCE else 0))
        indexed.append(frame)
    return indexed


def encode(target, frames):
    images = [Image.open(frame["file"]).convert("RGB") for frame in frames]
    if target.suffix == ".png":
        images[0].quantize(colors=256, dither=Image.Dither.NONE).save(target, optimize=True)
        return 0
    indexed = index_colors(images)
    durations = [frame["ms"] for frame in frames]
    # Without a loop count the GIF plays once.
    indexed[0].save(target, save_all=True, append_images=indexed[1:], duration=durations, optimize=False, disposal=1)
    return sum(durations) / 1000


def main():
    plan = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    failed = False
    for name, frames in plan.items():
        target = Path(name)
        seconds = encode(target, frames)
        size = target.stat().st_size
        too_much = seconds > MAX_SECONDS or size > MAX_BYTES[target.suffix]
        failed = failed or too_much
        note = f", {len(frames)} frames, {seconds:.1f} s" if seconds else ""
        print(f"{'TOO LARGE ' if too_much else ''}{target.name}: {size / 1000:.0f} kB{note}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
