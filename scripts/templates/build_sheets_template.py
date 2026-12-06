"""Builds the travel itinerary spreadsheet offered on /templates/travel-itinerary-google-sheets.

Writes public/templates/travel-itinerary-template.xlsx (four tabs) and
public/templates/travel-itinerary-template.csv (the Itinerary tab only), then reopens both to check them.

Run from anywhere:  python scripts/templates/build_sheets_template.py
Needs openpyxl (pip install -r scripts/templates/requirements.txt).

The sample rows are fictional. If you change a column here, change the matching preview in
app/templates/travel-itinerary-google-sheets/page.tsx too.
"""

from __future__ import annotations

import csv
from datetime import date, datetime, time
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT_DIR = Path(__file__).resolve().parents[2] / "public" / "templates"
XLSX_PATH = OUT_DIR / "travel-itinerary-template.xlsx"
CSV_PATH = OUT_DIR / "travel-itinerary-template.csv"

FONT = "Arial"  # available in Google Sheets, Excel and Numbers
HEADER_FILL = PatternFill("solid", start_color="EBE8FF")  # light violet
EXAMPLE_FILL = PatternFill("solid", start_color="FFF8E1")  # pale yellow: "this row is a sample"
TOTAL_FILL = PatternFill("solid", start_color="F5F7F9")
HAIRLINE = Side(style="thin", color="D9DCE0")
BORDER = Border(left=HAIRLINE, right=HAIRLINE, top=HAIRLINE, bottom=HAIRLINE)

DATE_FMT = "ddd d mmm yyyy"
TIME_FMT = "hh:mm"
DATETIME_FMT = "d mmm yyyy hh:mm"
MONEY_FMT = "#,##0.00"

BLANK_ROWS = 40  # formatted empty rows under the example on the list tabs


def style_header(ws, headers, widths):
    for col, (label, width) in enumerate(zip(headers, widths), start=1):
        cell = ws.cell(row=1, column=col, value=label)
        cell.font = Font(name=FONT, bold=True, size=10, color="2D1B57")
        cell.fill = HEADER_FILL
        cell.border = BORDER
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[get_column_letter(col)].width = width
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = "A2"


def style_body(ws, first_row, last_row, formats, example_rows=()):
    """formats: {column index: number format}. Example rows get the pale fill and italics."""
    for row in range(first_row, last_row + 1):
        is_example = row in example_rows
        for col in range(1, ws.max_column + 1):
            cell = ws.cell(row=row, column=col)
            cell.font = Font(name=FONT, size=10, italic=is_example, color="5B4A00" if is_example else "0E0E0E")
            cell.border = BORDER
            cell.alignment = Alignment(vertical="top", wrap_text=True)
            if is_example:
                cell.fill = EXAMPLE_FILL
            if col in formats:
                cell.number_format = formats[col]


def add_list(ws, sqref, options):
    rule = DataValidation(type="list", formula1='"' + ",".join(options) + '"', allow_blank=True)
    rule.showErrorMessage = False  # a hint, not a lock: people can still type their own value
    ws.add_data_validation(rule)
    rule.add(sqref)


# ---------------------------------------------------------------- Itinerary

ITINERARY_HEADERS = [
    "Date",
    "Local time",
    "Time zone",
    "What",
    "Provider",
    "Location / address",
    "Booking reference",
    "Contact",
    "Cancel-free until",
    "Cost",
    "Paid?",
    "Notes",
]
ITINERARY_WIDTHS = [16, 11, 12, 26, 20, 32, 17, 22, 19, 11, 9, 44]
ITINERARY_EXAMPLE = [
    date(2027, 5, 14),
    time(15, 0),
    "JST",
    "Hotel check-in, 4 nights",
    "Example Hotel",
    "1 Sample Street, Kyoto",
    "ABC123",
    "+00 000 000 0000",
    datetime(2027, 5, 12, 18, 0),
    640,
    "No",
    "EXAMPLE ROW: replace it or delete it. Pay at the hotel. The cancel-free time is hotel local time.",
]


def build_itinerary(wb):
    ws = wb.active
    ws.title = "Itinerary"
    style_header(ws, ITINERARY_HEADERS, ITINERARY_WIDTHS)
    ws.append(ITINERARY_EXAMPLE)
    last = 2 + BLANK_ROWS
    for row in range(3, last + 1):
        ws.cell(row=row, column=1, value=None)
    style_body(ws, 2, last, {1: DATE_FMT, 2: TIME_FMT, 9: DATETIME_FMT, 10: MONEY_FMT}, example_rows={2})
    add_list(ws, f"K2:K{last}", ["Yes", "No", "Part"])
    ws.auto_filter.ref = f"A1:L{last}"
    return ws


# ---------------------------------------------------------------- Bookings

BOOKING_HEADERS = [
    "Type",
    "Provider",
    "Reference",
    "Name on booking",
    "Check-in or departure",
    "Check-out or arrival",
    "Free cancellation deadline",
    "Balance due date",
    "Amount",
    "Document location",
]
BOOKING_WIDTHS = [11, 22, 16, 22, 21, 21, 23, 17, 12, 42]
BOOKING_EXAMPLE = [
    "stay",
    "Example Hotel",
    "ABC123",
    "A. Traveller",
    datetime(2027, 5, 14, 15, 0),
    datetime(2027, 5, 18, 11, 0),
    datetime(2027, 5, 12, 18, 0),
    date(2027, 5, 14),
    640,
    "EXAMPLE ROW: confirmation PDF in the 'Kyoto' folder, plus a printed copy",
]


def build_bookings(wb):
    ws = wb.create_sheet("Bookings")
    style_header(ws, BOOKING_HEADERS, BOOKING_WIDTHS)
    ws.append(BOOKING_EXAMPLE)
    last = 2 + BLANK_ROWS
    for row in range(3, last + 1):
        ws.cell(row=row, column=1, value=None)
    style_body(ws, 2, last, {5: DATETIME_FMT, 6: DATETIME_FMT, 7: DATETIME_FMT, 8: DATE_FMT, 9: MONEY_FMT}, example_rows={2})
    add_list(ws, f"A2:A{last}", ["flight", "stay", "car", "train", "tour"])
    ws.auto_filter.ref = f"A1:J{last}"
    return ws


# ---------------------------------------------------------------- Budget

BUDGET_HEADERS = ["Category", "Planned", "Actual", "Difference", "Currency"]
BUDGET_WIDTHS = [34, 13, 13, 13, 11]
BUDGET_CATEGORIES = ["Stays", "Local transport", "Food and drink", "Activities and tickets", "Insurance", "Phone and data", "Other"]
BUDGET_SPARE_ROWS = 3


def build_budget(wb):
    ws = wb.create_sheet("Budget")
    style_header(ws, BUDGET_HEADERS, BUDGET_WIDTHS)
    ws.append(["Flights (EXAMPLE: replace these numbers)", 900, 870, None, "USD"])
    for name in BUDGET_CATEGORIES:
        ws.append([name, None, None, None, None])
    for _ in range(BUDGET_SPARE_ROWS):
        ws.append([None, None, None, None, None])
    last_item = ws.max_row
    for row in range(2, last_item + 1):
        # Blank until a number is typed, so empty categories don't show 0.00.
        ws.cell(row=row, column=4, value=f'=IF(AND(B{row}="",C{row}=""),"",B{row}-C{row})')
    total = last_item + 1
    ws.cell(row=total, column=1, value="Total")
    ws.cell(row=total, column=2, value=f"=SUM(B2:B{last_item})")
    ws.cell(row=total, column=3, value=f"=SUM(C2:C{last_item})")
    ws.cell(row=total, column=4, value=f"=B{total}-C{total}")
    style_body(ws, 2, total, {2: MONEY_FMT, 3: MONEY_FMT, 4: MONEY_FMT}, example_rows={2})
    for col in range(1, 6):
        cell = ws.cell(row=total, column=col)
        cell.font = Font(name=FONT, size=10, bold=True)
        cell.fill = TOTAL_FILL
    note = ws.cell(
        row=total + 2,
        column=1,
        value="Difference = Planned minus Actual, so a negative number means you went over. "
        "The totals add every row, so keep the whole tab in one currency.",
    )
    note.font = Font(name=FONT, size=9, italic=True, color="686D72")
    note.alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells(start_row=total + 2, start_column=1, end_row=total + 2, end_column=5)
    ws.row_dimensions[total + 2].height = 30
    return ws, last_item, total


# ---------------------------------------------------------------- Documents & contacts

DOC_HEADERS = ["Item", "Number / detail", "Expiry", "Where the copy is"]
DOC_WIDTHS = [36, 30, 16, 48]
DOC_ROWS = [
    ["Passport (EXAMPLE: replace this row)", "Ends 4321", date(2031, 8, 30), "Photo on phone, paper copy in the suitcase"],
    ["Visa or entry authorization", None, None, None],
    ["Travel insurance policy", None, None, None],
    ["Driving licence / International Driving Permit", None, None, None],
    ["Vaccination or health record", None, None, None],
    ["Payment card (last 4 digits only)", None, None, None],
    [None, None, None, None],
    [None, None, None, None],
]
CONTACT_ROWS = [
    "Contact at home",
    "Travel companion",
    "Insurer's 24-hour assistance line",
    "Bank: lost or stolen card line",
    "Embassy or consulate at the destination",
    "Local emergency number",
]


def build_documents(wb):
    ws = wb.create_sheet("Documents & contacts")
    style_header(ws, DOC_HEADERS, DOC_WIDTHS)
    for row in DOC_ROWS:
        ws.append(row)
    last_doc = ws.max_row
    style_body(ws, 2, last_doc, {3: DATE_FMT}, example_rows={2})

    heading = last_doc + 2
    for col, label in enumerate(["Emergency contacts", "Name", "Phone", "Notes"], start=1):
        cell = ws.cell(row=heading, column=col, value=label)
        cell.font = Font(name=FONT, bold=True, size=10, color="2D1B57")
        cell.fill = HEADER_FILL
        cell.border = BORDER
    for offset, label in enumerate(CONTACT_ROWS, start=1):
        ws.cell(row=heading + offset, column=1, value=label)
    last = heading + len(CONTACT_ROWS)
    style_body(ws, heading + 1, last, {})
    for row in range(heading + 1, last + 1):
        ws.cell(row=row, column=3).number_format = "@"  # phone numbers keep their + and leading zeros
    note = ws.cell(
        row=last + 2,
        column=1,
        value="If you share this file, leave out full passport and card numbers. The last few digits are enough to tell documents apart.",
    )
    note.font = Font(name=FONT, size=9, italic=True, color="686D72")
    note.alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells(start_row=last + 2, start_column=1, end_row=last + 2, end_column=4)
    ws.row_dimensions[last + 2].height = 30
    return ws, heading


# ---------------------------------------------------------------- CSV (Itinerary tab only)


def csv_value(value):
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d %H:%M")
    if isinstance(value, date):
        return value.isoformat()
    if isinstance(value, time):
        return value.strftime("%H:%M")
    return value


def write_csv():
    with CSV_PATH.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(ITINERARY_HEADERS)
        writer.writerow([csv_value(v) for v in ITINERARY_EXAMPLE])


# ---------------------------------------------------------------- Build + check


def build():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    wb = Workbook()
    build_itinerary(wb)
    build_bookings(wb)
    _, last_item, total = build_budget(wb)
    _, contacts_row = build_documents(wb)
    for ws in wb.worksheets:
        ws.sheet_view.zoomScale = 110
        ws.page_setup.orientation = "landscape"
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.print_title_rows = "1:1"
    wb.properties.title = "Travel itinerary template"
    wb.properties.creator = "TripCache"
    wb.save(XLSX_PATH)
    write_csv()
    return last_item, total, contacts_row


def verify(last_item, total, contacts_row):
    wb = load_workbook(XLSX_PATH)
    assert wb.sheetnames == ["Itinerary", "Bookings", "Budget", "Documents & contacts"], wb.sheetnames
    for ws in wb.worksheets:
        assert ws.freeze_panes == "A2", (ws.title, ws.freeze_panes)
    assert [c.value for c in wb["Itinerary"][1]] == ITINERARY_HEADERS
    assert [c.value for c in wb["Bookings"][1]] == BOOKING_HEADERS
    assert [c.value for c in wb["Budget"][1]] == BUDGET_HEADERS
    assert [c.value for c in wb["Documents & contacts"][1]] == DOC_HEADERS
    assert wb["Itinerary"]["A2"].is_date and wb["Itinerary"]["I2"].is_date
    assert wb["Itinerary"]["G2"].value == "ABC123"
    budget = wb["Budget"]
    assert budget["D2"].value == '=IF(AND(B2="",C2=""),"",B2-C2)', budget["D2"].value
    assert budget[f"B{total}"].value == f"=SUM(B2:B{last_item})"
    assert budget[f"C{total}"].value == f"=SUM(C2:C{last_item})"
    assert budget[f"D{total}"].value == f"=B{total}-C{total}"
    assert wb["Documents & contacts"][f"A{contacts_row}"].value == "Emergency contacts"
    assert len(wb["Itinerary"].data_validations.dataValidation) == 1
    assert len(wb["Bookings"].data_validations.dataValidation) == 1

    with CSV_PATH.open(newline="", encoding="utf-8") as handle:
        rows = list(csv.reader(handle))
    assert rows[0] == ITINERARY_HEADERS and len(rows) == 2 and len(rows[1]) == len(ITINERARY_HEADERS)

    print(f"OK  {XLSX_PATH.relative_to(OUT_DIR.parents[1])}  ({XLSX_PATH.stat().st_size:,} bytes)  tabs: {', '.join(wb.sheetnames)}")
    print(f"OK  {CSV_PATH.relative_to(OUT_DIR.parents[1])}  ({CSV_PATH.stat().st_size:,} bytes)  {len(rows[0])} columns")


if __name__ == "__main__":
    verify(*build())
