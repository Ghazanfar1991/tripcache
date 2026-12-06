"""Builds the travel itinerary document offered on /templates/travel-itinerary-google-docs.

Writes public/templates/travel-itinerary-template.docx, then reopens it to check the tables.

Run from anywhere:  python scripts/templates/build_docs_template.py
Needs python-docx (pip install -r scripts/templates/requirements.txt).

The sample entries are fictional. If you change a section here, change the matching preview and
copy-and-paste text in app/templates/travel-itinerary-google-docs/page.tsx too.
"""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

OUT_PATH = Path(__file__).resolve().parents[2] / "public" / "templates" / "travel-itinerary-template.docx"

FONT = "Arial"  # available in Google Docs, Word and Pages
INK = RGBColor(0x0E, 0x0E, 0x0E)
MUTE = RGBColor(0x68, 0x6D, 0x72)
VIOLET = RGBColor(0x3F, 0x1A, 0x9A)
EXAMPLE = RGBColor(0x7A, 0x5B, 0x00)
HEADER_FILL = "EBE8FF"
LABEL_FILL = "F5F7F9"
BORDER_COLOR = "C9CDD2"
PAGE_WIDTH = 7.0  # inches of text width: US Letter with 0.75" margins

BOOKING_COLUMNS = [("Type", 0.8), ("Provider", 1.45), ("Reference", 1.0), ("From (local time)", 1.3), ("To (local time)", 1.3), ("Cancel-free until", 1.15)]
DAY_COLUMNS = [("Time", 0.75), ("What", 1.75), ("Where", 1.9), ("Reference", 1.0), ("Notes", 1.6)]
DEADLINE_COLUMNS = [("Deadline (date, time, time zone)", 2.2), ("What it is for", 2.0), ("Booking", 1.4), ("Done?", 1.4)]

BOOKING_EXAMPLE = ["Stay (example)", "Example Hotel", "ABC123", "14 May, 15:00", "18 May, 11:00", "12 May, 18:00 hotel time"]
DAY_EXAMPLE = ["15:00", "Hotel check-in (example)", "1 Sample Street, Kyoto", "ABC123", "Bags can be left from noon"]
DEADLINE_EXAMPLE = ["12 May, 18:00 JST (example)", "Free cancellation ends", "Example Hotel, ABC123", ""]

CHECKLIST = [
    "Passport valid for the whole trip, plus any extra validity the destination asks for",
    "Visa or entry authorization approved, if one is needed",
    "Travel insurance bought; policy number and assistance phone written above",
    "Online check-in done or a reminder set for when it opens",
    "Every booking above compared with the provider's latest email or app",
    "This document saved for offline use and sent to someone at home",
    "Bank and phone plan ready for use abroad",
    "Chargers, plug adapter and any medication packed",
]


def shade(cell, fill):
    props = cell._tc.get_or_add_tcPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:val"), "clear")
    shading.set(qn("w:color"), "auto")
    shading.set(qn("w:fill"), fill)
    props.append(shading)


def set_borders(table):
    props = table._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        element = OxmlElement(f"w:{edge}")
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), "4")
        element.set(qn("w:space"), "0")
        element.set(qn("w:color"), BORDER_COLOR)
        borders.append(element)
    props.append(borders)


def repeat_header(row):
    props = row._tr.get_or_add_trPr()
    flag = OxmlElement("w:tblHeader")
    flag.set(qn("w:val"), "true")
    props.append(flag)


def write(cell, text, *, bold=False, italic=False, color=INK, size=9.5):
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_before = Pt(2)
    paragraph.paragraph_format.space_after = Pt(2)
    run = paragraph.add_run(text)
    run.font.name = FONT
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color


def add_table(doc, columns, example=None, blank_rows=3):
    table = doc.add_table(rows=1, cols=len(columns))
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    table.autofit = False
    set_borders(table)
    for index, (label, _) in enumerate(columns):
        cell = table.rows[0].cells[index]
        write(cell, label, bold=True, color=VIOLET)
        shade(cell, HEADER_FILL)
    repeat_header(table.rows[0])
    if example:
        cells = table.add_row().cells
        for index, value in enumerate(example):
            write(cells[index], value, italic=True, color=EXAMPLE)
    for _ in range(blank_rows):
        for cell in table.add_row().cells:
            write(cell, "")
    for row in table.rows:
        for index, (_, width) in enumerate(columns):
            row.cells[index].width = Inches(width)
    return table


def heading(doc, text, level=1):
    paragraph = doc.add_heading(text, level=level)
    paragraph.paragraph_format.space_before = Pt(16 if level == 1 else 10)
    paragraph.paragraph_format.space_after = Pt(6)
    for run in paragraph.runs:
        run.font.name = FONT
        run.font.color.rgb = INK
        run.font.size = Pt(15 if level == 1 else 12)
        run.font.bold = True
    return paragraph


def note(doc, text):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(6)
    run = paragraph.add_run(text)
    run.font.name = FONT
    run.font.size = Pt(9)
    run.font.italic = True
    run.font.color.rgb = MUTE
    return paragraph


def trip_header(doc):
    title = doc.add_heading("Trip name", level=0)
    title.paragraph_format.space_after = Pt(2)
    for run in title.runs:
        run.font.name = FONT
        run.font.size = Pt(26)
        run.font.bold = True
        run.font.color.rgb = INK
    note(doc, "Replace the grey and italic text with your own. Lines marked (example) are samples: overwrite or delete them.")

    fields = [
        ("Dates", "14 to 18 May 2027 (example)"),
        ("Destination", ""),
        ("Travellers", "Names exactly as on the bookings"),
        ("Emergency contact", "Name, relationship, phone with country code"),
        ("Travel insurance", "Insurer, policy number, 24-hour assistance phone"),
        ("Time zone at destination", "For example: JST, 8 hours ahead of home"),
    ]
    table = doc.add_table(rows=0, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    table.autofit = False
    set_borders(table)
    for label, hint in fields:
        cells = table.add_row().cells
        write(cells[0], label, bold=True, size=10)
        shade(cells[0], LABEL_FILL)
        write(cells[1], hint, italic=True, color=MUTE, size=10)
        cells[0].width = Inches(1.9)
        cells[1].width = Inches(PAGE_WIDTH - 1.9)
    return table


def day_block(doc, number, example=None):
    heading(doc, f"Day {number} — date", level=2)
    add_table(doc, DAY_COLUMNS, example=example, blank_rows=3 if example else 4)


def build():
    doc = Document()
    section = doc.sections[0]
    section.page_width, section.page_height = Inches(8.5), Inches(11)
    for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(section, side, Inches(0.75))
    normal = doc.styles["Normal"]
    normal.font.name = FONT
    normal.font.size = Pt(10.5)
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)

    trip_header(doc)

    heading(doc, "Bookings at a glance")
    note(doc, "One row per confirmed booking. Write times as local time at that place.")
    add_table(doc, BOOKING_COLUMNS, example=BOOKING_EXAMPLE, blank_rows=5)

    page_break = doc.add_paragraph()
    page_break.add_run().add_break(WD_BREAK.PAGE)

    heading(doc, "Day by day")
    note(doc, "Copy a whole day block (heading and table) and paste it for each extra day.")
    day_block(doc, 1, example=DAY_EXAMPLE)
    day_block(doc, 2)
    day_block(doc, 3)

    heading(doc, "Before you go")
    for item in CHECKLIST:
        paragraph = doc.add_paragraph()
        paragraph.paragraph_format.space_after = Pt(3)
        paragraph.paragraph_format.left_indent = Inches(0.25)
        paragraph.paragraph_format.first_line_indent = Inches(-0.25)
        run = paragraph.add_run("☐  " + item)
        run.font.name = FONT
        run.font.size = Pt(10.5)

    heading(doc, "Deadlines")
    note(doc, "Free-cancellation cut-offs, balances due, check-in opening times. The provider's own wording is what counts.")
    add_table(doc, DEADLINE_COLUMNS, example=DEADLINE_EXAMPLE, blank_rows=4)

    doc.core_properties.title = "Travel itinerary template"
    doc.core_properties.author = "TripCache"
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT_PATH)


def verify():
    doc = Document(OUT_PATH)
    headers = [[cell.text for cell in table.rows[0].cells] for table in doc.tables]
    # trip header, bookings, three day blocks, deadlines
    assert len(doc.tables) == 6, len(doc.tables)
    assert doc.tables[0].rows[0].cells[0].text == "Dates"
    assert headers[1] == [label for label, _ in BOOKING_COLUMNS], headers[1]
    for index in (2, 3, 4):
        assert headers[index] == ["Time", "What", "Where", "Reference", "Notes"], headers[index]
    assert headers[5] == [label for label, _ in DEADLINE_COLUMNS], headers[5]
    assert doc.tables[1].rows[1].cells[2].text == "ABC123"
    titles = [p.text for p in doc.paragraphs if p.style.name.startswith(("Heading", "Title"))]
    for expected in ("Trip name", "Bookings at a glance", "Day by day", "Day 1 — date", "Day 2 — date", "Day 3 — date", "Before you go", "Deadlines"):
        assert expected in titles, (expected, titles)
    boxes = [p.text for p in doc.paragraphs if p.text.startswith("☐")]
    assert len(boxes) == len(CHECKLIST), len(boxes)
    print(f"OK  {OUT_PATH.relative_to(OUT_PATH.parents[2])}  ({OUT_PATH.stat().st_size:,} bytes)  {len(doc.tables)} tables, {len(boxes)} checklist items")
    print("    headings:", " | ".join(titles))


if __name__ == "__main__":
    build()
    verify()
