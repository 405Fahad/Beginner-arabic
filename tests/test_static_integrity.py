"""Dependency-free integrity checks for the static Arabic Study Center data."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def read(relative_path: str) -> str:
    return (ROOT / relative_path).read_text(encoding="utf-8")


class StaticIntegrityTests(unittest.TestCase):
    def test_curriculum_sources_contain_no_hidden_bidi_controls(self) -> None:
        controls = {"\u061c", "\u200e", "\u200f", "\u202a", "\u202b", "\u202c", "\u202d", "\u202e"}
        controls.update(chr(codepoint) for codepoint in range(0x2066, 0x206A))
        sources = [*ROOT.joinpath("src").rglob("*.js"), *ROOT.joinpath("data").rglob("*.js")]
        found = [
            f"{path.relative_to(ROOT)}: U+{ord(character):04X}"
            for path in sources
            for character in path.read_text(encoding="utf-8")
            if character in controls
        ]

        self.assertEqual(found, [], "Arabic strings should use logical Unicode order without hidden bidi controls.")

    def test_brand_logo_and_favicons_use_the_current_palette(self) -> None:
        html = read("index.html")
        svg = read("logo.svg")
        styles = read("styles.css")

        self.assertIn('href="logo.svg?v=3"', html)
        self.assertIn('href="favicon.png?v=2"', html)
        self.assertIn('href="favicon.ico?v=2"', html)
        self.assertIn('src="logo.svg?v=3"', html)
        self.assertIn('fill="#11110F"', svg)
        self.assertIn('stroke="#F3F0E8"', svg)
        self.assertIn('stroke="#D4BC85"', svg)
        self.assertIn('stroke="#B4975A"', svg)
        self.assertIn("rgba(180,151,90,.2)", styles)
        self.assertTrue((ROOT / "favicon.png").read_bytes().startswith(b"\x89PNG\r\n\x1a\n"))
        self.assertTrue((ROOT / "favicon.ico").read_bytes().startswith(b"\x00\x00\x01\x00"))

    def test_vocabulary_count_and_ids_match_manifest(self) -> None:
        source = read("data/vocabulary.js")
        ids = re.findall(r'"id"\s*:\s*"([^"]+)"', source)
        categories = re.findall(r'"category"\s*:\s*"([^"]+)"', source)
        manifest = read("data/manifest.js")

        self.assertEqual(len(ids), len(set(ids)), "Vocabulary IDs must be unique.")
        self.assertEqual(len(ids), 287)
        self.assertEqual(len(set(categories)), 14)
        self.assertRegex(manifest, r'"vocabulary"\s*:\s*\{\s*"cardCount"\s*:\s*287\s*,\s*"categoryCount"\s*:\s*14')

    def test_registered_rule_modules_exist(self) -> None:
        catalog = read("data/rules/index.js")
        paths = re.findall(r'"modulePath"\s*:\s*"(\./lessons/[^\"]+\.js)"', catalog)
        ids = re.findall(r'"id"\s*:\s*"([^\"]+)"', catalog.split('"lessons"', 1)[1])

        self.assertEqual(len(paths), 4)
        self.assertEqual(len(ids), len(set(ids)))
        for relative_path in paths:
            self.assertTrue((ROOT / "data/rules" / relative_path.removeprefix("./")).is_file(), relative_path)

    def test_every_phrase_quiz_question_has_a_curriculum_section(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        quiz_block = source.split("quiz: [", 1)[1].split("].map(question", 1)[0]
        question_ids = set(re.findall(r'\bid:\s*"(u3-q\d+)"', quiz_block))
        mapping_block = source.split("curriculumPartId: ({", 1)[1].split("})[question.id]", 1)[0]
        mapping = dict(re.findall(r'"(u3-q\d+)"\s*:\s*"([^"]+)"', mapping_block))

        self.assertEqual(len(question_ids), 15)
        self.assertEqual(set(mapping), question_ids, "Each quiz question needs a part for scoped study.")
        self.assertEqual(set(mapping.values()), {"introduction", "part-1", "part-2", "part-3", "part-4", "part-5"})

    def test_generated_sarf_data_is_valid_and_matches_engine_types(self) -> None:
        source = read("sarf-engine-data.js")
        self.assertIn("Generated from the local @arabiyya/sarf source", source[:200])
        payload = json.loads(source.split("=", 1)[1].strip().rstrip(";"))
        expected_types = {"sahih", "ajwaf", "naaqis", "mithaal", "mudaa'af"}

        self.assertEqual(set(payload), expected_types)
        self.assertTrue(all(len(chapters) == 15 for chapters in payload.values()))
        for chapters in payload.values():
            for chapter in chapters.values():
                if not chapter or not chapter.get("exists"):
                    continue
                self.assertIn("type", chapter)
                self.assertIn("form", chapter)
                self.assertIn("chapter", chapter)
                self.assertIn("root_letters", chapter)
                self.assertIn("صرف صغير", chapter)
                self.assertIn("صرف كبير", chapter)

    def test_storage_key_and_schema_remain_versioned(self) -> None:
        source = read("src/storage/progressStore.js")
        self.assertIn("arabic-study-center:progress:v3", source)
        self.assertIn("arabic-study-center:progress:v2", source)
        self.assertRegex(source, r"CURRENT_SCHEMA_VERSION\s*=\s*3")
        self.assertIn("arabic-grammar-mastered-v1", source)

    def test_reading_curriculum_keeps_question_sequence_and_unapproved_content_out(self) -> None:
        source = read("data/readingWorkbook.js")
        self.assertIn("Array.from({ length: end - start + 1 }", source)
        self.assertIn("contentStatus: 'transcription-in-progress'", source)
        self.assertNotIn("originalArabic:", source)
        self.assertIn("First Steps to Understanding — Nahw Workbook", source)
        self.assertIn("pdfPageCount: 43", source)
        self.assertIn("exerciseGroup('nahw-2026-u7-ex-96'", source)

    def test_reading_review_ledger_matches_current_book(self) -> None:
        ledger = json.loads(read("review/reading-practice-review.json"))
        self.assertEqual(ledger["source"]["pdfPageCount"], 43)
        exercises = [item for item in ledger["items"] if isinstance(item.get("exerciseNumber"), int)]
        self.assertEqual([item["exerciseNumber"] for item in exercises], list(range(1, 97)))
        self.assertEqual(exercises[0]["id"], "nahw-workbook-2026-exercise-001")
        self.assertEqual(exercises[-1]["id"], "nahw-workbook-2026-exercise-096")
        self.assertIn("prior written permission", ledger["source"]["rightsNotice"])

    def test_reading_practice_is_registered_and_embeds_the_correct_book(self) -> None:
        html = read("index.html")
        router = read("src/router.js")
        bootstrap = read("src/main.js")
        self.assertIn('id="nav-reading"', html)
        self.assertIn('data-open-view="reading"', html)
        self.assertIn('data-view-link="reading"', html)
        self.assertIn('id="reading-pdf-viewer"', html)
        self.assertIn("'reading'", router)
        self.assertIn("initReadingSection", bootstrap)
        self.assertTrue((ROOT / "assets/FSTU-Nahw-Workbook-2026.pdf").is_file())
        self.assertTrue((ROOT / "assets/FSTU-Nahw-Workbook-2026.pdf").read_bytes().startswith(b"%PDF"))

    def test_reading_pagination_preserves_numbered_positions_and_preferences(self) -> None:
        html = read("index.html")
        reader = read("src/sections/reading.js")
        progress = read("src/storage/progressStore.js")

        for element_id in (
            "reading-numbered-navigator",
            "reading-numbered-items",
            "reading-numbered-complete",
            "reading-segment-previous",
            "reading-segment-next",
            "reading-exercise-progress-track",
        ):
            self.assertIn(f'id="{element_id}"', html)
        self.assertIn('data-reading-mode="paginated"', html)
        self.assertIn('data-reading-mode="continuous"', html)
        self.assertIn("splitRecordAtPrintedBoundaries", reader)
        self.assertIn("group.printedNumbers", reader)
        self.assertIn("reading-numbered-group-label", reader)
        self.assertIn("recordPage", reader)
        self.assertIn("ArrowRight", reader)
        self.assertIn("pointerdown", reader)
        self.assertIn("pointerup", reader)
        self.assertIn("readingPractice.positions", progress)
        self.assertIn("readingPractice.numberedItems", progress)
        self.assertIn("readingMode", progress)
        self.assertIn("showTranslations", progress)


if __name__ == "__main__":
    unittest.main()
