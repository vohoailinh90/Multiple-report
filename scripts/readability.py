#!/usr/bin/env python3
"""Measure how hard a lesson is to read (docs/viet-de-hieu.md). Usage: readability.py <id>... [--root DIR]

Prints numbers only; it never fails a lesson. A "tiếng" is a space-separated token holding a letter or digit.
Citations, headings, tables and the reference list are not counted as sentences.
"""
import argparse
import json
import re
from pathlib import Path

LONG = 25
NEGATION = re.compile(r"\b(không|chưa|chẳng|đừng)\b", re.I)


def tokens(text):
    return [w for w in text.split() if re.search(r"\w", w)]


def sections(markdown):
    """[(heading, body)] of the `## ` sections, without front matter."""
    body = re.sub(r"\A---\n.*?\n---\n", "", markdown, flags=re.S)
    parts = re.split(r"^## +(.+)$", body, flags=re.M)
    return [(h.strip(), b) for h, b in zip(parts[1::2], parts[2::2])]


def blocks(text):
    """Paragraphs and list items, each with its soft-wrapped lines joined; headings, tables and images left out."""
    out, fresh = [], True
    for line in text.splitlines():
        line = re.sub(r"^\s*(?:>\s?)+", "", line)
        item = re.match(r"\s*(?:[-*+]|\d+[.)])\s+", line)
        if not line.strip() or re.match(r"\s*(#|\||!\[|---+\s*$)", line):
            fresh = True
        elif item or fresh:
            out.append(line[item.end():] if item else line.strip())
            fresh = False
        else:
            out[-1] += " " + line.strip()
    return out


def sentences(text):
    out = []
    for block in blocks(re.sub(r"\s*\[S\d+\]", "", text)):
        block = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", block).replace("*", "").replace("`", "")
        # a closing quote or bracket belongs to the sentence it ends
        out += [s.strip() for s in re.split(r"(?<=[.!?…])[\"”’')\]]*\s+", block) if tokens(s)]
    return out


def measure(markdown):
    rows, every = [], []
    for heading, body in sections(markdown):
        if heading == "Nguồn tham khảo":
            continue
        found = sentences(body)
        rows.append((heading, len(tokens(re.sub(r"\[S\d+\]", "", body))), found))
        every += found
    lengths = [len(tokens(s)) for s in every]
    return {
        "sections": rows,
        "words": sum(r[1] for r in rows),
        "mean": sum(lengths) / len(lengths) if lengths else 0,
        "long": [s for s, n in zip(every, lengths) if n > LONG],
        "negated": sum(bool(NEGATION.search(s)) for s in every) / len(every) if every else 0,
    }


def slide_words(deck):
    """[(slide number in the deck, words of title, bullets, body and facts)], reference slides left out."""
    out = []
    for n, s in enumerate(deck["slides"], 2):
        if s.get("layout") == "references":
            continue
        text = " ".join([s["title"], *s.get("bullets", []), s.get("body") or "",
                         *(f"{f['label']} {f['text']}" for f in s.get("facts") or [])])
        out.append((n, len(tokens(re.sub(r"\[S\d+\]", "", text)))))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    a = ap.parse_args()
    for i in a.ids:
        folder = a.root / "lessons" / i
        m = measure((folder / "lesson.md").read_text(encoding="utf-8"))
        print(f"{i}: {m['words']} tiếng · câu trung bình {m['mean']:.1f} · {len(m['long'])} câu trên {LONG} tiếng"
              f" · {m['negated']:.0%} câu có không/chưa/chẳng/đừng")
        for heading, words, _ in m["sections"]:
            print(f"  {words:5} {heading}")
        for s in m["long"]:
            print(f"  dài {len(tokens(s))}: {s}")
        if (folder / "slides.json").exists():
            w = slide_words(json.loads((folder / "slides.json").read_text(encoding="utf-8")))
            if w:
                top = ", ".join(f"trang {n} ({k})" for n, k in sorted(w, key=lambda x: -x[1])[:5])
                print(f"  slide: trung bình {sum(k for _, k in w) / len(w):.0f} tiếng; nhiều nhất: {top}")


if __name__ == "__main__":
    main()
