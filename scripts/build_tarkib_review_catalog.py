#!/usr/bin/env python3
"""Build a review-only numbered index from the Tarkib workbook page extraction."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "review/FSTU_Nahw_Tarkib_Workbook_2026-2027.raw.txt"
OUTPUT = ROOT / "tarkib-workbook/catalog.js"

RANGES = [
    (1, 8, "Unit 2 · Section 1"),
    (9, 13, "Unit 2 · Supplement"),
    (14, 26, "Unit 2 · Section 2"),
    (27, 28, "Unit 3 · Part 1: Descriptive Phrases"),
    (29, 30, "Unit 3 · Part 2: Demonstrative Phrases"),
    (31, 33, "Unit 3 · Part 3: Conjunction Phrases"),
    (34, 35, "Unit 3 · Part 4: Appositive Phrases"),
    (36, 37, "Unit 3 · Part 5: Possessive Phrases"),
    (38, 41, "Unit 3 · Nested Phrases"),
    (42, 43, "Unit 3 · Part 6: Emphatic Phrases"),
    (44, 45, "Unit 3 · Part 7: Numeric Phrases"),
    (46, 50, "Unit 3 · Part 8: Prepositional Phrases"),
    (51, 54, "Unit 3 · Supplement"),
    (55, 56, "Unit 4 · Section 1 · Part 1: خَبَرٌ"),
    (57, 60, "Unit 4 · Section 1 · Part 3: حَالٌ"),
    (61, 61, "Unit 4 · Section 1 · Part 4: نَعْتٌ"),
    (62, 62, "Unit 4 · Section 1 · Part 5: مَعْطُوفٌ"),
    (63, 66, "Unit 4 · Section 1 · Part 6: مُضَافٌ إِلَيْهِ"),
    (67, 73, "Unit 4 · Section 1 · Supplement: الظَّرْفُ الْمُسْتَقَرُّ"),
    (74, 82, "Unit 4 · Section 1 · Verbal Phrase"),
    (83, 86, "Unit 4 · Section 2 · Part 1"),
    (87, 92, "Unit 4 · Section 2 · Part 2"),
    (93, 102, "Unit 5"),
    (103, 105, "Unit 6 · Part 2: Explanatory Sentence"),
    (106, 107, "Unit 6 · Part 3: Corrective Sentence"),
    (108, 108, "Unit 6 · Part 4: Oath Sentence"),
    (109, 111, "Unit 6 · Part 5: Vocative Sentence"),
    (112, 119, "Unit 6 · Part 6: Conditional Sentence"),
    (120, 121, "Unit 6 · Part 7: Result Sentence"),
]


def read_question_pages() -> dict[int, int]:
    page: int | None = None
    result: dict[int, int] = {}
    for line in SOURCE.read_text(encoding="utf-8").splitlines():
        match = re.fullmatch(r"===== PRINTED PAGE (\d+) \(PDF PAGE (\d+)\) =====", line)
        if match:
            page = int(match.group(2))
            continue
        match = re.fullmatch(r"Question (\d+)", line.strip())
        if match and page is not None:
            result[int(match.group(1))] = page
    if set(result) != set(range(1, 122)):
        missing = sorted(set(range(1, 122)) - set(result))
        raise ValueError(f"Expected all 121 numbered questions; missing {missing}")
    return result


def location_for(number: int) -> str:
    return next(label for start, end, label in RANGES if start <= number <= end)


def build() -> list[dict[str, object]]:
    pages = read_question_pages()
    items: list[dict[str, object]] = [
        {
            "id": "fstu-nahw-tarkib-2026-unit6-opening",
            "kind": "unnumbered-exercise",
            "label": "Opening exercise",
            "location": "Unit 6 · Part 1: Parenetical Sentence",
            "printedPage": 52,
            "pdfPage": 52,
            "reviewState": "Source page indexed · transcription and model analysis pending",
        }
    ]
    items.extend(
        {
            "id": f"fstu-nahw-tarkib-2026-q{number:03}",
            "kind": "question",
            "number": number,
            "label": f"Question {number}",
            "location": location_for(number),
            "printedPage": pages[number],
            "pdfPage": pages[number],
            "reviewState": "Source page indexed · transcription and model analysis pending",
        }
        for number in range(1, 122)
    )
    items.append(
        {
            "id": "fstu-nahw-tarkib-2026-appendix-opening",
            "kind": "appendix-opening",
            "label": "Opening quotations",
            "location": "Appendix · Opening group",
            "printedPage": 65,
            "pdfPage": 65,
            "reviewState": "Source page indexed · transcription and model analysis pending",
        }
    )
    for number in range(1, 36):
        if number <= 13:
            page = 65
        elif number <= 21:
            page = 66
        elif number <= 27:
            page = 67
        elif number <= 31:
            page = 68
        elif number <= 34:
            page = 69
        else:
            page = 70
        items.append(
            {
                "id": f"fstu-nahw-tarkib-2026-appendix-{number:02}",
                "kind": "appendix-selection",
                "number": number,
                "label": f"Appendix {number}",
                "location": "Appendix · Reading Selections",
                "printedPage": page,
                "pdfPage": page,
                "reviewState": "Source page indexed · transcription and model analysis pending",
            }
        )
    return items


if __name__ == "__main__":
    catalog = build()
    OUTPUT.write_text(
        "// Review-only source index. Text and analyses remain unverified until reviewed.\n"
        "export const workbookItems = "
        + json.dumps(catalog, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(catalog)} stable source-index items to {OUTPUT.relative_to(ROOT)}")
