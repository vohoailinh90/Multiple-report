#!/usr/bin/env python3
"""Thêm mục lục và nhãn chương vào một deck đã xuất từ trước, không vẽ lại trên Moda.

usage: add_toc.py <lesson-id> [<lesson-id> ...]   (cần python-pptx)

Deck dựng trước 2026-11-08 thiếu slide mục lục mà slides.json đã có. Script này sửa thẳng deck của bài (decks.deck_path):
chèn slide mục lục ở trang 2 (cùng markup với gen.py), thêm nhãn 'CHƯƠNG k · tên' cho từng slide, đánh lại chân trang,
đổi Be Vietnam Pro sang Arial, gắn liên kết cho slide nguồn, rồi ghi lại deck.json. Canvas Moda cũ không đổi theo.
"""
import copy, json, re, sys, xml.etree.ElementTree as ET
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pptx.oxml.ns import qn
from pptx.util import Emu, Pt

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import decks  # noqa: E402
import gen  # noqa: E402

ROOT = gen.ROOT
PX = 9525  # 1920 px = 18288000 EMU
LINK_COLOUR = {"light": "1F3FD1", "dark": "7C93FF"}


def emu(v):
    return Emu(round(float(v) * PX))


def rgb(c):
    return RGBColor.from_string(c.lstrip("#"))


def add_text(shapes, x, y, w, h, text, size, colour, bold=False, display=False, anchor="top", leading=None):
    box = shapes.add_textbox(emu(x), emu(y), emu(w), emu(h))
    tf = box.text_frame
    tf.word_wrap, tf.auto_size = True, None
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE if anchor == "middle" else MSO_ANCHOR.TOP
    para = tf.paragraphs[0]
    if leading:
        para.line_spacing = Pt(round(size * leading * 0.75, 1))
    run = para.add_run()
    run.text = text
    font = run.font
    font.size, font.name = Pt(size * 0.75), "Bricolage Grotesque ExtraBold" if display else gen.BODY_FONT
    font.bold = bold and not display
    font.color.rgb = rgb(colour)
    return box


def draw(slide, markup):
    """Vẽ các phần tử mà gen.contents() và title() sinh ra: background, text, rectangle."""
    for node in ET.fromstring(markup):
        a = node.attrib
        if node.tag == "background":
            fill = slide.background.fill
            fill.solid()
            fill.fore_color.rgb = rgb(a["fill"])
        elif node.tag == "rectangle":
            w, h, r = float(a["width"]), float(a["height"]), float(a.get("corner-radius", 0))
            shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, emu(a["x"]), emu(a["y"]), emu(w), emu(h))
            shape.adjustments[0] = min(0.5, r / min(w, h))
            shape.fill.solid()
            shape.fill.fore_color.rgb = rgb(a["fill"])
            shape.line.fill.background()
            shape.shadow.inherit = False
        elif node.tag == "text":
            display = a.get("font-family") == "Bricolage Grotesque"
            add_text(slide.shapes, a["x"], a["y"], a["width"], a["height"], "".join(node.itertext()), int(a["font-size"]),
                     a["color"], bold=int(a.get("font-weight", 400)) >= 600, display=display,
                     anchor=a.get("vertical-align", "top"), leading=float(a["line-height"]) if "line-height" in a else None)
        else:
            raise SystemExit(f"contents markup has an element add_toc cannot draw: {node.tag}")


def footer_shapes(slide):
    """(chấm tiến độ, ô nhãn) của chân trang."""
    dots, label = [], None
    for shape in slide.shapes:
        if shape.top is None or shape.top < 960 * PX:
            continue
        if shape.width <= 20 * PX and shape.height <= 20 * PX:
            dots.append(shape)
        elif shape.has_text_frame and shape.text_frame.text.startswith("Multiple-report"):
            label = shape
    return sorted(dots, key=lambda s: s.left), label


def set_footer(slide, lid, index, total, tone):
    """Vẽ lại chân trang: bỏ chấm cũ, đặt `total` chấm mới, sửa số trang trong nhãn."""
    dots, label = footer_shapes(slide)
    if label is None:
        raise SystemExit(f"{lid}: slide {index + 1} has no footer")
    for shape in dots:
        shape._element.getparent().remove(shape._element)
    p = gen.pal(tone)
    step = min(24, 960 / total)
    for d in range(total):
        current = d == index
        r = min(8, step / 3) if current else min(6, step / 4)
        dot = slide.shapes.add_shape(MSO_SHAPE.OVAL, emu(105 + d * step - r), emu(1010 - r), emu(2 * r), emu(2 * r))
        dot.fill.solid()
        dot.fill.fore_color.rgb = rgb((gen.RED_LIGHT if tone == "light" else gen.RED_DARK) if current else p["ink"])
        dot.line.fill.background()
        dot.shadow.inherit = False
        if not current:
            colour = dot.fill._xPr.find(qn("a:solidFill"))[0]
            colour.append(colour.makeelement(qn("a:alpha"), {"val": "28000"}))
    text = f"Multiple-report · {lid} · {index + 1:02d}/{total:02d}"
    runs = [r for para in label.text_frame.paragraphs for r in para.runs]
    if not runs:
        raise SystemExit(f"{lid}: slide {index + 1} footer has no text run")
    runs[0].text = text
    for run in runs[1:]:
        run._r.getparent().remove(run._r)
    runs[0]._r.get_or_add_rPr().attrib.pop("spc", None)
    label.left = emu(round(gen.M + total * step + 24))


def arial(slide):
    """Be Vietnam Pro -> Arial; SemiBold và ExtraBold thành chữ đậm."""
    for el in slide._element.iter(qn("a:rPr"), qn("a:endParaRPr"), qn("a:defRPr")):
        for face in el:
            name = face.get("typeface", "")
            if name.startswith("Be Vietnam Pro"):
                if name.endswith(("SemiBold", "ExtraBold", "Bold")):
                    el.set("b", "1")
                face.set("typeface", "Arial")


def source_urls(lid):
    text = (ROOT / "lessons" / lid / "lesson.md").read_text(encoding="utf-8")
    found = {}
    for label, rest in gen.REF_LINE.findall(text):
        linked = gen.REF_LINK.search(rest)
        bare = re.search(r"https?://[^\s\]]+", rest)
        if linked or bare:
            url = linked.group(1) if linked else bare.group(0).rstrip(".,;)")
            found[label] = url.replace("(", "%28").replace(")", "%29")
    return found


def link_sources(slide, urls, tone):
    """Trên slide nguồn, gắn URL vào tên nguồn đứng sau nhãn 'Sn'; run đã có liên kết thì giữ."""
    current = None

    def link(run):
        run.hyperlink.address = urls[current]
        run.font.underline = True
        run.font.color.rgb = rgb(LINK_COLOUR[tone])

    for shape in slide.shapes:
        if shape.has_table:  # deck đời đầu: bảng 'Mã | Tác giả | Nơi đăng', liên kết ô thứ hai
            for row in shape.table.rows:
                cells = list(row.cells)
                current = cells[0].text.strip()
                if current in urls and len(cells) > 1:
                    for para in cells[1].text_frame.paragraphs:
                        for run in para.runs:
                            link(run)
            current = None
        if not shape.has_text_frame or shape.top >= 960 * PX:
            continue
        for para in shape.text_frame.paragraphs:
            for run in para.runs:
                text = run.text.strip()
                if re.fullmatch(r"S\d+", text):
                    current = text
                elif current and current in urls and text and not run.hyperlink.address:
                    link(run)


def chapter_label(slide, n, entry, data, tone):
    for node in gen.chapter_tag(gen.pal(tone), n, entry, data):
        el = ET.fromstring(node)
        a = el.attrib
        add_text(slide.shapes, a["x"], a["y"], a["width"], a["height"], el.text, int(a["font-size"]), a["color"],
                 bold=True, anchor="middle")


def set_link_theme(prs):
    """Màu liên kết của theme: xanh nhạt, đọc được trên nền slide nguồn tối."""
    for part in prs.part.package.iter_parts():
        if re.fullmatch(r"/ppt/theme/theme\d+\.xml", str(part.partname)):
            xml = part.blob.decode("utf-8")
            for tag in ("hlink", "folHlink"):
                xml = re.sub(rf"<a:{tag}>.*?</a:{tag}>", f'<a:{tag}><a:srgbClr val="7C93FF"/></a:{tag}>', xml, flags=re.S)
            part._blob = xml.encode("utf-8")


def add_toc(lid):
    folder = ROOT / "lessons" / lid
    pptx = decks.deck_path(folder)
    data = json.loads((folder / "slides.json").read_text(encoding="utf-8"))
    entries, n = data["slides"], int(lid[1:])
    record = json.loads((folder / "deck.json").read_text(encoding="utf-8"))
    total = len(entries) + 1
    prs = Presentation(str(pptx))
    if entries[0].get("layout") != "contents" or len(prs.slides) != total - 1:
        raise SystemExit(f"{lid}: need slides.json starting with 'contents' and a deck exactly one slide short")
    if record.get("layouts") != ["cover"] + [s["layout"] for s in entries[1:]]:
        raise SystemExit(f"{lid}: the deck was built from other layouts than slides.json has now: rebuild it on Moda")
    urls = source_urls(lid)

    contents = prs.slides.add_slide(prs.slides[0].slide_layout)
    for shape in list(contents.placeholders):
        shape._element.getparent().remove(shape._element)
    ids = prs.slides._sldIdLst
    ids.insert(1, ids[-1])
    first = entries[0]
    p = gen.pal(first["tone"])
    body = [f'<background fill="{p["bg"]}"/>', gen.title(p, first["title"]), *gen.contents(p, n, first, {})]
    draw(contents, "<content>" + "".join(body) + "</content>")
    # chân trang của slide mới: mượn ô nhãn của slide kế tiếp rồi set_footer vẽ lại
    _, label = footer_shapes(prs.slides[2])
    borrowed = copy.deepcopy(label._element)
    contents.shapes._spTree.append(borrowed)
    footer_shapes(contents)[1].text_frame.paragraphs[0].runs[0].font.color.rgb = rgb(p["sub"])
    if first.get("notes"):
        contents.notes_slide.notes_text_frame.text = first["notes"]

    for index, slide in enumerate(prs.slides):
        arial(slide)
        if index == 0:
            continue
        entry = entries[index - 1]
        set_footer(slide, lid, index, total, entry["tone"])
        if index > 1:
            chapter_label(slide, n, entry, data, entry["tone"])
            if entry["section"] == "Nguồn tham khảo":
                link_sources(slide, urls, entry["tone"])
    set_link_theme(prs)
    prs.save(str(pptx))

    decks.cmd_record(ROOT, type("Args", (), {"id": lid, "canvas": record["canvas"]})())
    new = json.loads((folder / "deck.json").read_text(encoding="utf-8"))
    new["built"] = record["built"]
    new["toc_added_by"] = "scripts/deckgen/add_toc.py (canvas Moda chưa có trang mục lục)"
    (folder / "deck.json").write_text(json.dumps(new, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


if __name__ == "__main__":
    for lesson in sys.argv[1:]:
        add_toc(lesson)
