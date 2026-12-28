"""Every committed deck whose slides.json has a table of contents shows it on page 2 and labels its chapters."""
import json
import re
import sys
import unittest
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import decks  # noqa: E402

A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
P = "{http://schemas.openxmlformats.org/presentationml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"


def pages(pptx):
    """Text of each slide in presentation order."""
    with zipfile.ZipFile(pptx) as z:
        rels = ET.fromstring(z.read("ppt/_rels/presentation.xml.rels"))
        target = {r.get("Id"): r.get("Target") for r in rels}
        order = ET.fromstring(z.read("ppt/presentation.xml")).iter(P + "sldId")
        for item in order:
            slide = ET.fromstring(z.read("ppt/" + target[item.get(R + "id")].lstrip("/").removeprefix("ppt/")))
            yield "\n".join("".join(t.text or "" for t in p.iter(A + "t")) for p in slide.iter(A + "p"))


class DeckContents(unittest.TestCase):
    def test_every_deck_file_is_named_after_its_lesson(self):
        for lesson in decks.lesson_ids(ROOT):
            folder = ROOT / "lessons" / lesson
            for deck in decks.deck_files(folder):
                self.assertEqual(deck.name, decks.deck_name(folder), "run finish_deck.py, it renames the deck")

    def test_contents_page_and_chapter_labels(self):
        checked = 0
        for lesson in decks.lesson_ids(ROOT):
            folder = ROOT / "lessons" / lesson
            entries = json.loads((folder / "slides.json").read_text(encoding="utf-8"))["slides"]
            # A lesson merges before its deck is built: a missing or older deck is `decks.py todo`'s job, not a failure.
            if entries[0].get("layout") != "contents" or decks.deck_problem(ROOT, lesson):
                continue
            checked += 1
            with self.subTest(lesson=lesson):
                text = list(pages(decks.deck_path(folder)))
                self.assertIn("Mục lục", text[1])
                chapters = [b.split(": ", 1)[0] for b in entries[0]["bullets"]]
                for number, (entry, page) in enumerate(zip(entries[1:], text[2:]), 3):
                    if entry.get("chapter") in chapters:
                        label = f"CHƯƠNG {chapters.index(entry['chapter']) + 1} · {entry['chapter']}"
                        self.assertIn(label, page, f"page {number}")
                    total = len(entries) + 1
                    self.assertTrue(re.search(rf"{lesson} · {number:02d}/{total:02d}", page), f"footer of page {number}")
        self.assertGreater(checked, 0, "no current deck with a contents slide was checked")


if __name__ == "__main__":
    unittest.main()
