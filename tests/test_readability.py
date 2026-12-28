import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import readability as r

DOC = """---
id: X
---
# X

## Tóm tắt

Tú đói [S1]. "Ăn đi." Em không cho!

- **Id**: muốn ngay.

| a | b |

## Nguồn tham khảo

- [S1] [Freud, 1923](https://example.org/a.b)
"""


class Readability(unittest.TestCase):
    def test_sentences_skip_citations_tables_and_references(self):
        m = r.measure(DOC)
        self.assertEqual([s[0] for s in m["sections"]], ["Tóm tắt"])
        self.assertEqual(len(m["sections"][0][2]), 4)
        self.assertEqual(m["negated"], 0.25)
        self.assertEqual(m["long"], [])

    def test_long_sentence_is_reported(self):
        m = r.measure("## A\n\n" + "từ " * 26 + ".\n")
        self.assertEqual(len(m["long"]), 1)

    def test_soft_wrapped_lines_are_one_sentence(self):
        half = "từ " * 14
        self.assertEqual(len(r.measure(f"## A\n\n{half}\n{half}.\n")["long"]), 1)
        self.assertEqual(r.sentences("một\n\nhai\n- ba\n  bốn\n- năm"), ["một", "hai", "ba bốn", "năm"])

    def test_profile_card_facts_count(self):
        deck = {"slides": [{"title": "Một", "bullets": [], "facts": [{"label": "Hai", "text": "ba bốn"}]}]}
        self.assertEqual(r.slide_words(deck), [(2, 4)])

    def test_slide_numbers_count_the_cover_and_skip_references(self):
        deck = {"slides": [{"title": "Mục lục", "bullets": ["a b [S1]"], "layout": "contents"},
                           {"title": "N", "bullets": [], "layout": "references"}]}
        self.assertEqual(r.slide_words(deck), [(2, 4)])


if __name__ == "__main__":
    unittest.main()
