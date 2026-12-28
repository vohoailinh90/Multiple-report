#!/usr/bin/env python3
"""Finish a block-diagram deck exported from Moda (docs/deck-so-do-khoi.md).

usage: finish_deck.py <lesson-id> [--root DIR] [--cover-note TEXT] [--render DIR]

Works on the export saved as lessons/<id>/<id>.pptx (or, when there is none, on the deck already finished):
1. body font back to Arial (scripts/pptx_fonts.py) and titles from Bricolage Grotesque to Arial bold;
2. speaker notes from slides.json (page 1 is the cover: --cover-note, else its note is left alone);
3. checks the page count, the fonts left and that every source of lesson.md is a link;
4. renames it to <id>_<short title>.pptx (decks.deck_name), replacing the previous deck;
5. --render: a PDF of the same name, one PNG per page and sheet.png in DIR (needs soffice, pdftoppm, montage). Keep DIR outside the repo.

Needs python-pptx for step 2 only.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import decks  # noqa: E402
import pptx_fonts  # noqa: E402

SLIDE = re.compile(r"ppt/slides/slide\d+\.xml")
RUN = re.compile(r"<a:rPr\b([^>]*[^/>])?>(.*?)</a:rPr>", re.S)


def _arial_title(match):
    attrs, body = match.group(1) or "", match.group(2)
    if "Bricolage" not in body:
        return match.group(0)
    body = re.sub(r'typeface="Bricolage[^"]*"', 'typeface="Arial"', body)
    attrs = re.sub(r'\sb="[^"]*"', "", attrs) + ' b="1"'
    return f"<a:rPr{attrs}>{body}</a:rPr>"


def titles_to_arial(path):
    """Rewrite Bricolage Grotesque runs as Arial bold: PowerPoint on a machine without the font picks a random one."""
    temp = Path(f"{path}.tmp")
    with zipfile.ZipFile(path) as src, zipfile.ZipFile(temp, "w", zipfile.ZIP_DEFLATED) as dst:
        for item in src.infolist():
            data = src.read(item.filename)
            if SLIDE.fullmatch(item.filename):
                text = RUN.sub(_arial_title, data.decode("utf-8"))
                data = re.sub(r'typeface="Bricolage[^"]*"', 'typeface="Arial"', text).encode("utf-8")
            dst.writestr(item, data)
    shutil.move(temp, path)


def problems(path, outline, lesson_md):
    """What is wrong with the finished file, as a list of sentences (empty: nothing)."""
    found = []
    with zipfile.ZipFile(path) as z:
        slides = [n for n in z.namelist() if SLIDE.fullmatch(n)]
        fonts = {f for n in slides for f in re.findall(r'typeface="([^"+][^"]*)"', z.read(n).decode("utf-8"))}
        rels = "".join(z.read(n).decode("utf-8") for n in z.namelist() if n.startswith("ppt/slides/_rels/"))
    want = len(outline["slides"]) + 1
    if len(slides) != want:
        found.append(f"{len(slides)} pages, expected {want} (cover + slides.json)")
    if fonts - {"Arial"}:
        found.append("fonts other than Arial: " + ", ".join(sorted(fonts - {"Arial"})))
    links = {t.replace("&amp;", "&") for t in re.findall(r'Target="(https?://[^"]+)"', rels)}
    for source, url in re.findall(r"^- \[(S\d+)\] \[.*\]\((https?://\S+)\)", lesson_md, re.M):
        if url not in links:
            found.append(f"{source} is not a link: {url}")
    return found


def add_notes(path, outline, cover_note):
    from pptx import Presentation

    deck = Presentation(str(path))
    notes = [cover_note] + [s.get("notes") for s in outline["slides"]]
    for slide, note in zip(deck.slides, notes):
        if note:
            slide.notes_slide.notes_text_frame.text = note
    deck.save(str(path))


def rename(path):
    """Give the finished deck the name that says what it is about, and drop the deck it replaces."""
    target = path.with_name(decks.deck_name(path.parent))
    path.replace(target)
    for old in decks.deck_files(target.parent):
        if old != target:
            old.unlink()
    return target


def render(path, out):
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("s-*.png"):
        old.unlink()
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(out), str(path)], check=True, capture_output=True)
    subprocess.run(["pdftoppm", "-r", "70", "-png", str(out / f"{path.stem}.pdf"), str(out / "s")], check=True)
    pages = sorted(str(p) for p in out.glob("s-*.png"))
    subprocess.run(["montage", *pages, "-tile", "2x", "-geometry", "960x+8+8", str(out / "sheet.png")], check=True)
    print(f"{len(pages)} pages and sheet.png in {out}")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("lesson")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--cover-note")
    parser.add_argument("--render", type=Path)
    args = parser.parse_args(argv)
    folder = args.root / "lessons" / args.lesson
    path = decks.deck_path(folder)
    outline = json.loads((folder / "slides.json").read_text(encoding="utf-8"))
    pptx_fonts.patch(str(path))
    titles_to_arial(path)
    found = problems(path, outline, (folder / "lesson.md").read_text(encoding="utf-8"))
    if found:
        print(f"{args.lesson}: " + "; ".join(found), file=sys.stderr)
        return 1
    add_notes(path, outline, args.cover_note)
    path = rename(path)
    if args.render:
        render(path, args.render)
    print(f"{args.lesson}: finished {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
