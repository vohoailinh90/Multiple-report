"""scripts/finish_deck.py: title fonts, and the checks on page count, fonts and source links."""
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import finish_deck as fd  # noqa: E402

TITLE = ('<a:r><a:rPr sz="7200" b="0"><a:latin typeface="Bricolage Grotesque ExtraBold"/></a:rPr><a:t>Tiêu đề</a:t></a:r>')
BODY = '<a:r><a:rPr lang="vi"/><a:t>x</a:t></a:r><a:r><a:rPr sz="2800"><a:latin typeface="Arial"/></a:rPr><a:t>Thân</a:t></a:r>'
LESSON = "- [S1] [A (2020)](https://a.org/x_%28y%29)\n- [S2] [B](https://b.org/?q=1&r=2)\n"
LINKS = '<Relationship Target="https://a.org/x_%28y%29"/><Relationship Target="https://b.org/?q=1&amp;r=2"/>'


class FinishDeckTests(unittest.TestCase):
    def deck(self, pages=2, rels=LINKS):
        path = Path(tempfile.mkdtemp()) / "deck.pptx"
        with zipfile.ZipFile(path, "w") as z:
            for n in range(1, pages + 1):
                z.writestr(f"ppt/slides/slide{n}.xml", f"<p:sld>{BODY}{TITLE}</p:sld>")
            z.writestr("ppt/slides/_rels/slide1.xml.rels", rels)
        return path

    def test_titles_become_arial_bold_and_body_is_untouched(self):
        path = self.deck()
        fd.titles_to_arial(path)
        with zipfile.ZipFile(path) as z:
            slide = z.read("ppt/slides/slide1.xml").decode("utf-8")
        self.assertIn(BODY, slide)
        self.assertIn('<a:rPr sz="7200" b="1"><a:latin typeface="Arial"/></a:rPr><a:t>Tiêu đề', slide)

    def test_a_good_deck_has_no_problem(self):
        path = self.deck()
        fd.titles_to_arial(path)
        self.assertEqual(fd.problems(path, {"slides": [{}]}, LESSON), [])

    def test_page_count_font_and_missing_link_are_reported(self):
        found = " ".join(fd.problems(self.deck(rels='<Relationship Target="https://a.org/x_%28y%29"/>'), {"slides": [{}, {}]}, LESSON))
        self.assertIn("2 pages, expected 3", found)
        self.assertIn("Bricolage", found)
        self.assertIn("S2 is not a link", found)
        self.assertNotIn("S1", found)

    def test_a_finished_export_replaces_the_deck_and_takes_the_lesson_title(self):
        folder = Path(tempfile.mkdtemp()) / "A03"
        folder.mkdir()
        (folder / "lesson.md").write_text("---\ntitle: Tên mới: phụ\n---\n", encoding="utf-8")
        (folder / "A03.pptx").write_bytes(b"new")
        (folder / "A03_Tên cũ.pptx").write_bytes(b"old")
        self.assertEqual(fd.rename(folder / "A03.pptx").name, "A03_Tên mới.pptx")
        self.assertEqual([p.read_bytes() for p in folder.glob("*.pptx")], [b"new"])
        self.assertEqual(fd.rename(folder / "A03_Tên mới.pptx").read_bytes(), b"new")


if __name__ == "__main__":
    unittest.main()
