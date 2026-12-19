"""Dependency-free integrity checks for the static Arabic Study Center data."""

from __future__ import annotations

import json
import re
import unittest
from collections import Counter
from hashlib import sha256
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def read(relative_path: str) -> str:
    return (ROOT / relative_path).read_text(encoding="utf-8")


class StaticIntegrityTests(unittest.TestCase):
    def test_tarkib_review_catalog_covers_every_original_number_and_source_pdf(self) -> None:
        catalog_source = read("tarkib-workbook/catalog.js")
        encoded_items = catalog_source.split("export const workbookItems = ", 1)[1].rsplit(";", 1)[0]
        items = json.loads(encoded_items)
        questions = [item for item in items if item["kind"] == "question"]
        appendix = [item for item in items if item["kind"] == "appendix-selection"]
        unnumbered = [item for item in items if item["kind"] == "unnumbered-exercise"]

        self.assertEqual(len(items), 157)
        self.assertEqual([item["number"] for item in questions], list(range(1, 122)))
        self.assertEqual([item["number"] for item in appendix], list(range(1, 36)))
        self.assertEqual(len(unnumbered), 1)
        self.assertEqual(len({item["id"] for item in items}), len(items))
        self.assertEqual(next(item["pdfPage"] for item in questions if item["number"] == 121), 64)
        self.assertEqual(appendix[-1]["pdfPage"], 70)

        pdf = ROOT / "assets/FSTU-Nahw-Tarkib-Workbook-2026.pdf"
        self.assertTrue(pdf.read_bytes().startswith(b"%PDF-"))
        self.assertEqual(
            sha256(pdf.read_bytes()).hexdigest(),
            "55c6143059ce6459bf895f76931a9d378138babf0ed9349c867afca5e0ad3fe6",
        )

    def test_tarkib_prototype_role_picker_uses_searchable_textbook_slots(self) -> None:
        html = read("tarkib-workbook/index.html")
        script = read("tarkib-workbook/prototype.js")
        samples = read("tarkib-workbook/samples.js")

        self.assertIn('id="role-search"', html)
        self.assertIn('data-role-filter="sentence"', html)
        self.assertIn('data-role-filter="word"', html)
        self.assertIn('data-role-filter="form"', html)
        self.assertIn('data-role-filter="particle"', html)
        self.assertIn('option.dataset.search.includes(query)', script)
        self.assertIn('state.selectedRole = role.key', script)
        self.assertIn('"الصلاة": "مضاف إليه"', samples)
        self.assertIn('"ينتظرون الإمام": "جملة فعلية في محل نصب حال"', samples)
        self.assertIn('"قبل": "ظرف زمان منصوب وهو مضاف"', samples)

    def test_tarkib_workbook_has_public_explore_entry(self) -> None:
        html = read("index.html")
        main = read("src/main.js")
        entry = html.split('id="tarkib-workbook-link"', 1)[1].split(">", 1)[0]
        self.assertNotIn("hidden", entry)
        self.assertIn("Interactive Tarkīb", html)
        self.assertIn("new URL('tarkib-workbook/'", main)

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
        source_vocab = read("data/fstu-arabic-vocabulary.js")
        source_ids = re.findall(r'card\("([^"]+)"', source_vocab)
        manifest = read("data/manifest.js")

        self.assertEqual(len(ids), len(set(ids)), "Vocabulary IDs must be unique.")
        self.assertEqual(len(ids), 254)
        self.assertEqual(len(set(categories)), 14)
        self.assertEqual(len(source_ids), 1086)
        self.assertEqual(len(source_ids), len(set(source_ids)), "FSTU Arabic vocabulary IDs must be unique.")
        self.assertRegex(manifest, r'"vocabulary"\s*:\s*\{\s*"cardCount"\s*:\s*1340\s*,\s*"categoryCount"\s*:\s*20')

    def test_unit_three_p138_p139_exercises_reuse_correct_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        expected = {
            "additionalUnit3Part1P138ExerciseVocabularyReferences": {
                "u1n-big", "u1n-child-son", "u1n-daughter", "u1n-desk", "u1n-house",
                "u1n-hardworking", "u1n-man", "u1n-moon", "u1n-mosque", "u1n-night",
                "u1n-old", "u1n-pen", "u1n-pious", "u1n-patient", "u1n-sister",
                "u1n-small", "u1n-strong", "u1n-transgressor", "u1n-truthful", "u1n-weak",
                "u1n-woman", "u1n-sincere", "u2s1p2-ex-75-liar", "u2s1p2-p67-long",
                "u2s1p2-p67-punishment", "u2s1p2-p67-severe", "u2s1p2-p70-far",
                "u2s1p2-p75-forgiving", "u2s2-blessed", "u2s2-day", "u2s2-god-fearing",
                "u2s2-thing", "u3s1-pleasant", "u3s1-ugly", "u3s1-village",
            },
            "additionalUnit3Part1P139ExerciseVocabularyReferences": {
                "u1n-book", "u1n-child-f", "u1n-daughter", "u1n-imam", "u1n-man",
                "u1n-pious", "u1n-servant", "u1n-small", "u1n-teacher-f", "u1n-thankful",
                "u1n-truthful", "u1n-weak", "u1-oppress", "u2s1p2-p67-long",
                "u2s1p2-p70-god", "u2s1p2-p79-quran", "u2s2-blessed", "u2s2-ex-p88-fatima",
                "u2s2-ex-p88-khadija", "u2s2-ex-p88-zaynab", "u2s2-ex-p89-ahmad",
                "u2s2-ex-p89-khalid", "u2s2-ex-p105-allah", "u2s2-ex-p105-reader",
                "u2s2-month", "u2s2-one", "u2s2-polytheism", "u3s1-great", "u3s1-noble",
                "u3s1-ramadhan",
            },
        }
        for name, expected_ids in expected.items():
            references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(references, name)
            mapped = {
                card_id: int(page)
                for card_id, page in re.findall(r'"([^\"]+)"\s*:\s*\[(\d+)\]', references.group(1))
            }
            page = 138 if "P138" in name else 139
            self.assertEqual(set(mapped), expected_ids, name)
            self.assertEqual(set(mapped.values()), {page}, name)
            self.assertTrue(set(mapped) <= source_ids, name)
        self.assertNotIn("u3s1-ex-p138-orchard", source)
        self.assertNotIn("u3s1-ex-p139-gentle", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercises 1–2", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercise 3", source)

    def test_unit_three_p143_p144_p146_exercises_reuse_existing_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        expected_counts = {
            "additionalUnit3Part1P143ExerciseVocabularyReferences": (143, 33),
            "additionalUnit3Part1P144ExerciseVocabularyReferences": (144, 32),
            "additionalUnit3Part1P146ExerciseVocabularyReferences": (146, 31),
        }
        for name, (page, expected_count) in expected_counts.items():
            references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(references, name)
            mapped = {
                card_id: int(mapped_page)
                for card_id, mapped_page in re.findall(r'"([^\"]+)"\s*:\s*\[(\d+)\]', references.group(1))
            }
            self.assertEqual(len(mapped), expected_count, name)
            self.assertEqual(set(mapped.values()), {page}, name)
            self.assertTrue(set(mapped) <= source_ids, name)
        self.assertIn('"u1-loss": [143]', source)
        self.assertIn('"u3s1-avail": [144]', source)
        self.assertIn('"u2s2-ex-p100-farah": [144]', source)
        self.assertIn('"u2s1p2-p70-far": [143]', source)
        self.assertIn('"u2s2-window": [146]', source)
        self.assertIn('"u1n-garden-heaven": [146]', source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercise 9", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercise 10", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercises 11–12", source)

    def test_unit_three_part_two_exercises_reuse_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        source_ids = set(re.findall(r'card\("([^\"]+)"', source))
        expected_counts = {
            "additionalUnit3Part2P149Exercise1VocabularyReferences": (149, 19),
            "additionalUnit3Part2P149Exercise2VocabularyReferences": (149, 20),
            "additionalUnit3Part2P149Exercise3VocabularyReferences": (149, 20),
            "additionalUnit3Part2P150Exercise4VocabularyReferences": (150, 26),
            "additionalUnit3Part2P150Exercise5VocabularyReferences": (150, 34),
            "additionalUnit3Part2P152Exercise6VocabularyReferences": (152, 15),
        }
        for name, (page, expected_count) in expected_counts.items():
            references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(references, name)
            mapped = {
                card_id: int(mapped_page)
                for card_id, mapped_page in re.findall(r'"([^\"]+)"\s*:\s*\[(\d+)\]', references.group(1))
            }
            self.assertEqual(len(mapped), expected_count, name)
            self.assertEqual(set(mapped.values()), {page}, name)
            self.assertTrue(set(mapped) <= source_ids, name)
        self.assertIn(
            'card("u3s1-ex-p149-safety", 3, "Section 1, Part 2 Exercise 2", 149, "safety, security", "أَمَانٌ")',
            source,
        )
        self.assertIn('"u3s1-ex-p149-safety": [149]', source)
        self.assertIn('"u2s2-ex-p100-zayd": [150]', source)
        self.assertIn('"u2s2-ex-p118-merchant": [149]', source)
        for exercise in range(1, 7):
            self.assertIn(
                f"Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 2 Exercise {exercise}",
                source,
            )

    def test_unit_three_p140_exercise_vocabulary_reuses_canonical_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit3Part1ExerciseVocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(
            (card_id, int(page))
            for card_id, page in re.findall(r'"([^\"]+)"\s*:\s*\[(\d+)\]', references.group(1))
        )
        source_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(mapped), 72)
        self.assertEqual(set(mapped.values()), {140})
        self.assertTrue(set(mapped) <= source_ids)
        self.assertIn("u2s1p2-p70-far", mapped)
        self.assertNotIn("u2s1p2-p67-far", mapped)
        self.assertIn('"u2s1p2-p80-wronged": [140]', references.group(1))
        self.assertIn('"u2s2-ex-p91-muhammad": [140]', references.group(1))
        self.assertIn(
            'card("u3s1-ex-p140-winner", 3, "Section 1, Part 1 Exercise 5", 140, "winner, successful person", "فَائِزًا")',
            source,
        )
        self.assertIn('"u3s1-ex-p140-winner": "Course-provided gloss;', source)
        sarf = read("data/vocabulary.js")
        self.assertRegex(
            sarf,
            r'"id": "vocab-sarf-unit-2-to-learn"[\s\S]{0,400}?Exercise 4, item 11, p\. 140',
        )

    def test_unit_three_p141_p142_agreement_exercises_map_existing_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        source_ids = set(re.findall(r'card\("([^\"]+)"', source))
        expected = {
            "additionalUnit3Part1P141ExerciseVocabularyReferences": {
                "u1-come", "u1-forgive", "u1-go", "u1n-big", "u1n-book", "u1n-food",
                "u1n-garden-heaven", "u1n-house", "u1n-mosque", "u1n-new", "u1n-old",
                "u1n-school", "u1n-small", "u1n-weak", "u1n-year", "u2s1p2-p67-date",
                "u2s1p2-p67-long", "u2s1p2-p67-short", "u2s1p2-p67-sweet", "u2s1p2-p67-tasty",
                "u2s1p2-p70-idol", "u2s1p2-p78-eid", "u2s1p2-p78-type", "u2s1p2-p78-verse",
                "u2s2-blessed", "u2s2-container", "u2s2-day", "u2s2-ex-p92-zamzam",
                "u2s2-ex-p107-filled", "u2s2-honey", "u2s2-insight", "u2s2-lesson",
                "u2s2-month", "u2s2-part", "u2s2-scale", "u2s2-sins", "u2s2-stone",
                "u2s2-thing", "u3s1-abundance", "u3s1-beautiful", "u3s1-few", "u3s1-heavy",
                "u3s1-light", "u3s1-pure-khalis", "u3s1-river", "u3s1-ex-p141-wall",
            },
            "additionalUnit3Part1P142ExerciseVocabularyReferences": {
                "u1-come", "u1-die", "u1-sad", "u1-help", "u1n-child-son", "u1n-father",
                "u1n-messenger", "u1n-mother", "u1n-prophet", "u1n-woman", "u1v-believe",
                "u1v-give", "u1v-wake", "u2s2-ex-p100-farah", "u2s2-hajj", "u2s2-helper",
                "u2s2-migrant", "u2s2-rich", "u2s2-tomorrow", "u2s2-yesterday", "u2v-reject",
                "u2v-return", "u2v-say", "u3s1-shaykh", "u3s1-witness-martyr", "u3s1-poor",
            },
        }
        for name, expected_ids in expected.items():
            references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(references, name)
            mapped = {
                card_id: int(page)
                for card_id, page in re.findall(r'"([^\"]+)"\s*:\s*\[(\d+)\]', references.group(1))
            }
            page = 141 if "P141" in name else 142
            self.assertEqual(set(mapped), expected_ids, name)
            self.assertEqual(set(mapped.values()), {page}, name)
            self.assertTrue(set(mapped) <= source_ids, name)
        self.assertIn('card("u3s1-ex-p141-wall", 3, "Section 1, Part 1 Exercise 7", 141, "wall", "السُّورُ")', source)
        self.assertIn('"u3s1-ex-p141-wall": "Course-provided gloss;', source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercises 6–7", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 3 Section 1 Part 1 Exercise 8", source)

    def test_unit_two_summary_vocabulary_matches_pages_131_to_134(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^"]+)",\s*(\d+),\s*(?:"([^"]+)"|(\d+)),\s*(\d+),\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        # SHA-256 of each page's ordered English<TAB>Arabic rows, checked against its rendered page image.
        expected = {
            "131": (42, "d69bd5a2435ddc0f396efac9f0159003c431a12424f0012778a3e154ab8627b9"),
            "132": (29, "260441214558d8618b2b48f93186b68ace26c447175a4b36fff7382a90e37b73"),
            "133": (44, "e56608756e30497c49dd25c45d3ae8e54ce2e1a999c0bbd6838856691ae125cd"),
            "134": (30, "5028693642536ff6ab8687c5c038a16ec443d1ca37e94d7d48d0eabe465cea49"),
        }
        for page, (expected_count, expected_digest) in expected.items():
            pairs = [
                (english, arabic)
                for _card_id, unit, _section, _part, source_page, english, arabic in rows
                if unit == "2" and source_page == page
            ]
            digest = sha256("\n".join(f"{english}\t{arabic}" for english, arabic in pairs).encode("utf-8")).hexdigest()
            self.assertEqual(len(pairs), expected_count, f"Unit 2 p. {page} row count changed.")
            self.assertEqual(
                digest,
                expected_digest,
                f"Unit 2 p. {page} English/Arabic rows changed; recheck the rendered source page before updating this digest.",
            )
        for exact in (
            'card("u2s2-pound", 2, 2, 131, "pound (weight)", "رَطْل ج أَرْطَال")',
            'card("u2s2-evil-deed", 2, 2, 131, "evil deed", "سَيِّئَة ج ات")',
            'card("u2s2-good-deed", 2, 2, 131, "good deed", "حَسَنَة ج ات")',
            'card("u2s2-hour", 2, 2, 131, "time, while, hour, Day of Judgement", "سَاعَة ج ات")',
            'card("u2s2-ever", 2, 2, 131, "always, ever", "أَبَدٌ")',
            'card("u2s2-now-time", 2, 2, 131, "time", "آنٌ")',
            'card("u2s2-now", 2, 2, 131, "now, just now", "الآنُ")',
        ):
            self.assertIn(exact, source)

    def test_unit_one_summary_vocabulary_matches_pages_57_and_58(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        expected = {
            "57": (42, "2907d01321a6b36d1b496fbe31ec6fd99fd2518996d6770d9268a9a63b7e3bc8"),
            "58": (41, "a0f5af3c2a14373280a73273e81cda339b5b647241d74eaefcdf55e602a00612"),
        }
        for page, (expected_count, expected_digest) in expected.items():
            pairs = [
                (english, arabic)
                for _card_id, unit, _section, _part, source_page, english, arabic in rows
                if unit == "1" and source_page == page
            ]
            digest = sha256("\n".join(f"{english}\t{arabic}" for english, arabic in pairs).encode("utf-8")).hexdigest()
            self.assertEqual(len(pairs), expected_count, f"Unit 1 p. {page} row count changed.")
            self.assertEqual(
                digest,
                expected_digest,
                f"Unit 1 p. {page} English/Arabic rows changed; recheck the rendered source page before updating this digest.",
            )

    def test_unit_three_summary_conjunction_table_reuses_existing_cards(self) -> None:
        fstu_source = read("data/fstu-arabic-vocabulary.js")
        base_source = read("data/vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            fstu_source,
        )
        printed_rows = Counter(
            (english, arabic)
            for _card_id, unit, _section, _part, page, english, arabic in rows
            if unit == "3" and page == "235"
        )
        self.assertEqual(sum(printed_rows.values()), 22)

        # The remaining seven p. 235 conjunction rows use the existing canonical
        # Conjunctions cards. Keep their stable IDs and put the FSTU gloss on-card.
        shared_rows = {
            "vocab-conjunctions-and": ("and", "وَ"),
            "vocab-conjunctions-so-then": ("then", "فَ"),
            "vocab-conjunctions-then": ("then", "ثُمَّ"),
            "vocab-conjunctions-or": ("either or", "أَوْ"),
            "vocab-conjunctions-not": ("not", "لَا"),
            "vocab-conjunctions-rather": ("rather, but", "بَلْ"),
            "vocab-conjunctions-but": ("rather, but", "لَكِنْ"),
        }
        for card_id, (english, arabic) in shared_rows.items():
            card = re.search(
                rf'\{{\s*"id"\s*:\s*"{re.escape(card_id)}",(?P<body>.*?)\n    \}},',
                base_source,
                re.DOTALL,
            )
            self.assertIsNotNone(card, f"Missing canonical vocabulary card {card_id}.")
            body = card.group("body")
            self.assertIn(f"FSTU Arabic (2024), Unit 3 Section 1 Summary, p. 235", body)
            self.assertIn(f"{english} — {arabic}", body)
            printed_rows[(english, arabic)] += 1

        expected_rows = Counter({
            ("Sunday", "يَوْمُ الْأَحَدِ"): 1,
            ("Monday", "يَوْمُ الْإِثْنَيْنِ"): 1,
            ("Tuesday", "يَوْمُ الثُّلَاثَاءِ"): 1,
            ("Wednesday", "يَوْمُ الْأَرْبِعَاءِ"): 1,
            ("Thursday", "يَوْمُ الْخَمِيسِ"): 1,
            ("Friday", "يَوْمُ الْجُمُعَةِ"): 1,
            ("Saturday", "يَوْمُ السَّبْتِ"): 1,
            ("Muharram", "مُحَرَّم"): 1,
            ("Safar", "صَفَر"): 1,
            ("Rabi al-Awal", "رَبِيعُ الْأَوَّلِ"): 1,
            ("Rabi at-Thani", "رَبِيعُ الثَّانِي"): 1,
            ("Jumada al-Awal", "جُمَادَى الْأُولَى"): 1,
            ("Jumada at-Thani", "جُمَادَى الْآخِرَة"): 1,
            ("Rajab", "رَجَب"): 1,
            ("Shaban", "شَعْبَان"): 1,
            ("Ramadhan", "رَمَضَان"): 1,
            ("Shawwal", "شَوَّال"): 1,
            ("Zul Qadah", "ذُو الْقَعْدَةِ"): 1,
            ("Zul Hijjah", "ذُو الْحِجَّةِ"): 1,
            ("either or", "إِمَّا ... أَوْ"): 1,
            ("not", "لَا"): 1,
            ("neither nor", "وَلَا"): 1,
            ("rather, but", "بَلْ"): 1,
            ("rather, but", "لَكِنْ"): 1,
            ("and", "وَ"): 1,
            ("then", "فَ"): 1,
            ("then", "ثُمَّ"): 1,
            ("either or", "أَوْ"): 1,
            ("either or", "إِمَّا ... وَإِمَّا"): 1,
        })
        self.assertEqual(printed_rows, expected_rows, "FSTU Arabic p. 235 should be fully mapped without duplicate cards.")

    def test_unit_three_summary_vocabulary_matches_pages_236_to_240(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        # Each page's ordered English<TAB>Arabic rows were reviewed against its page image.
        expected = {
            "236": (31, "bd06d911b5b203e5009b7754849a1922cc66b696ced933c213db1ecf18f363ed"),
            "237": (44, "442db11f7a97de5195b71045f3ba3e311aaa3986bccc73f0008d881d89a0b9d6"),
            "238": (46, "4631c714d8ef402f11c40ed4f616b6099c93d1f06ecfb8f83eb844f2004bbfeb"),
            "239": (22, "6281961963d0e4d451fab2ede3aee01cc2e70807c37362570a06ed6ed5f64bd9"),
            "240": (34, "cbdb0b4df79d015abebceb19fdcf0bce684cc40314d8b93c223da90018fd0073"),
        }
        for page, (expected_count, expected_digest) in expected.items():
            pairs = [
                (english, arabic)
                for _card_id, unit, _section, _part, source_page, english, arabic in rows
                if unit == "3" and source_page == page
            ]
            digest = sha256("\n".join(f"{english}\t{arabic}" for english, arabic in pairs).encode("utf-8")).hexdigest()
            self.assertEqual(len(pairs), expected_count, f"Unit 3 p. {page} row count changed.")
            self.assertEqual(
                digest,
                expected_digest,
                f"Unit 3 p. {page} English/Arabic rows changed; recheck the rendered source page before updating this digest.",
            )

    def test_unit_four_summary_vocabulary_matches_page_349(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        page_rows = {
            card_id: (english, arabic)
            for card_id, unit, _section, _part, page, english, arabic in rows
            if unit == "4" and page == "349"
        }
        self.assertEqual(len(page_rows), 30)
        self.assertEqual(page_rows["u4s1-another"], ("another", "آخَر ج وَن"))
        self.assertEqual(page_rows["u4s1-guided"], ("guided", "رَاشِدٌ ج وَن"))
        digest = sha256(
            "\n".join(f"{english}\t{arabic}" for english, arabic in page_rows.values()).encode("utf-8")
        ).hexdigest()
        self.assertEqual(
            digest,
            "36ffdf7759d540e34227815a2838a785aaa6d225579b7ceca5f7713911d814f7",
            "Unit 4 p. 349 source table changed; visually recheck all rows before updating the checksum.",
        )

    def test_unit_four_p305_vocabulary_matches_checked_source_page(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u4s1-seek-protection": ("to seek protection", "عَاذَ، يَعُوذُ، عَوْذًا"),
            "u4s1-seek-help": ("to seek help", "اِسْتَعَانَ، يَسْتَعِينُ، اِسْتِعَانَةً"),
            "u4s1-speak": ("to speak", "كَلَّمَ، يُكَلِّمُ، تَكْلِيمًا، كَلَامًا"),
            "u4s1-establish-stay": ("to establish, stay, reside", "أَقَامَ، يُقِيمُ، إِقَامَةً"),
            "u4s1-curse": ("to curse", "لَعَنَ، يَلْعَنُ، لَعْنًا"),
            "u4s1-command": ("to command", "أَمَرَ، يَأْمُرُ، أَمْرًا"),
            "u4s1-benefit": ("to benefit", "نَفَعَ، يَنْفَعُ، نَفْعًا"),
            "u4s1-deceive": ("to deceive", "خَدَعَ، يَخْدَعُ، خَدْعًا"),
        }
        rows = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u4s1-[^"]+)",\s*4,\s*1,\s*349,\s*"([^"]*)",\s*"([^"]*)"\)', source
            )
            if card_id in expected
        }
        self.assertEqual(rows, expected)
        references = source.split("const additionalUnit4Section1VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            self.assertIn(f'"{card_id}": [305]', references)

    def test_unit_four_p317_vocabulary_matches_checked_source_page(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u4s1-gold": ("gold", "ذَهَبٌ"),
            "u4s1-another": ("another", "آخَر ج وَن"),
            "u4s1-guided": ("guided", "رَاشِدٌ ج وَن"),
            "u4s1-painful": ("painful", "أَلِيمٌ"),
            "u4s1-rejected": ("rejected", "رَجِيمٌ"),
            "u4s1-fire-of-hell": ("Fire of Hell", "جَحِيمٌ"),
            "u4s1-equal": ("equal", "سَوَاءٌ"),
            "u4s1-silk": ("silk", "حَرِيرٌ"),
            "u4s1-silver": ("silver", "فِضَّةٌ"),
            "u4s1-good": ("good", "خَيْرٌ"),
            "u4s1-clear": ("clear", "مُبِينٌ"),
            "u4s1-taste": ("taste", "ذَائِقَةٌ"),
        }
        rows = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u4s1-[^"]+)",\s*4,\s*1,\s*349,\s*"([^"]*)",\s*"([^"]*)"\)', source
            )
            if card_id in expected
        }
        self.assertEqual(rows, expected)
        references = source.split("const additionalUnit4Section1VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            self.assertIn(f'"{card_id}": [317]', references)

    def test_unit_four_p342_vocabulary_matches_checked_source_page(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u4s1-climb": ("to climb", "صَعِدَ، يَصْعَدُ، صُعُودًا"),
            "u4s1-follow": ("to follow", "اِتَّبَعَ، يَتَّبِعُ، اِتِّبَاعًا"),
            "u4s1-test-trial": ("to test, trial", "فَتَنَ، يَفْتِنُ، فُتُونًا"),
            "u4s1-give-preference": ("to give preference", "آثَرَ، يُؤْثِرُ، إِيثَارًا"),
            "u4s1-play": ("to play", "لَعِبَ، يَلْعَبُ، لَعْبًا"),
            "u4s1-backbite": ("to backbite", "اِغْتَابَ، يَغْتَابُ، اِغْتِيَابًا"),
            "u4s1-own-control": ("to own, control", "مَلَكَ، يَمْلِكُ، مُلْكًا"),
            "u4s1-enter": ("to enter", "دَخَلَ، يَدْخُلُ، دُخُولًا"),
            "u4s1-reach": ("to reach", "وَصَلَ، يَصِلُ، وُصُولًا"),
            "u4s1-intercede": ("to intercede", "شَفَعَ، يَشْفَعُ، شَفَاعَةً"),
        }
        rows = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u4s1-[^"]+)",\s*4,\s*1,\s*349,\s*"([^"]*)",\s*"([^"]*)"\)', source
            )
            if card_id in expected
        }
        self.assertEqual(rows, expected)
        references = source.split("const additionalUnit4Section1VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            self.assertIn(f'"{card_id}": [342]', references)

    def test_unit_four_section2_vocabulary_pages_366_367_reuse_exact_summary_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u4s2-intellect": (366, "intellect", "عَقْلٌ ج عُقُولٌ"),
            "u4s2-breakfast-lunch": (366, "breakfast, lunch", "غَدَاءٌ ج أَغْدِيَةٌ"),
            "u4s2-messenger": (366, "messenger", "مُرْسَلٌ ج وَن"),
            "u4s2-time": (366, "time", "وَقْتٌ ج أَوْقَاتٌ"),
            "u4s2-right": (366, "right", "يَمِينٌ ج أَيْمَانٌ"),
            "u4s2-gift-bounty": (366, "gift, bounty", "أَلًى ج آلَاءٌ"),
            "u4s2-hadith": (366, "discourse, Prophetic narration", "حَدِيثٌ ج أَحَادِيثٌ"),
            "u4s2-left": (366, "left", "شِمَالٌ"),
            "u4s2-round-course": (366, "round, course", "شَوْطٌ ج أَشْوَاطٌ"),
            "u4s2-dinner": (366, "dinner", "عَشَاءٌ ج أَعْشِيَةٌ"),
            "u4s2-go-over-recap": (367, "to go over, recap", "رَاجَعَ، يُرَاجِعُ، مُرَاجَعَةً"),
            "u4s2-give-life": (367, "to give life", "أَحْيَا، يُحْيِي، إِحْيَاءً"),
            "u4s2-change": (367, "to change", "صَرَّفَ، يُصَرِّفُ، تَصْرِيفًا"),
            "u4s2-complain": (367, "to complain", "اِشْتَكَى، يَشْتَكِي، اِشْتِكَاءً"),
            "u4s2-waste": (367, "to waste", "ضَيَّعَ، يُضَيِّعُ، تَضْيِيعًا"),
            "u4s2-adhere": (367, "to adhere to", "اِعْتَصَمَ، يَعْتَصِمُ، اِعْتِصَامًا"),
            "u4s2-rise": (367, "to rise", "طَلَعَ، يَطْلُعُ، طُلُوعًا"),
            "u4s2-drown": (367, "to drown", "أَغْرَقَ، يُغْرِقُ، إِغْرَاقًا"),
            "u4s2-set": (367, "to set", "غَرَبَ، يَغْرُبُ، غُرُوبًا"),
            "u4s2-initiate-start": (367, "to initiate, start", "بَدَأَ، يَبْدَأُ، بَدْءًا"),
        }
        cards = {
            card_id: (int(page), english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u4s2-[^"]+)",\s*4,\s*2,\s*415,\s*"([^"]*)",\s*"([^"]*)"\)', source
            )
            if card_id in expected
            for page in [expected[card_id][0]]
        }
        self.assertEqual(cards, expected)
        references = source.split("const additionalUnit4Section2VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for card_id, (page, _english, _arabic) in expected.items():
            self.assertIn(f'"{card_id}": [{page}]', references)

    def test_unit_four_section2_p402_vocabulary_reuses_exact_summary_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u4s2-leader": ("leader", "سَيِّدٌ"),
            "u4s2-family-followers": ("family, followers", "آلٌ"),
            "u4s2-form-of-verb": ("(form of a verb)", "صِيغَةٌ"),
            "u4s2-rope": ("rope", "حَبْلٌ ج حِبَالٌ"),
            "u4s2-honour": ("honour", "عِزَّةٌ"),
            "u4s2-peace": ("peace", "سَلَامٌ"),
        }
        rows = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u4s2-[^"]+)",\s*4,\s*2,\s*415,\s*"([^"]*)",\s*"([^"]*)"\)', source
            )
            if card_id in expected
        }
        self.assertEqual(rows, expected)
        references = source.split("const additionalUnit4Section2VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            self.assertIn(f'"{card_id}": [402]', references)

    def test_unit_four_section_two_p353_exercises_map_item_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_exercise = {
            "additionalUnit4Section2Exercise1VocabularyReferences": {
                1: ["الْعِيدُ", "غَدًا"], 2: ["الْأَجْرُ", "كَبِيرٌ"],
                3: ["الْبَابُ", "أَسْوَدُ"], 4: ["الْأُمَّةُ", "وَاحِدَةٌ"],
                5: ["جَائِعٌ"], 6: ["جَوَابِي", "صَحِيحٌ"],
                7: ["اللَّبَنُ", "خَالِصٌ"], 8: ["الْجِبَالُ", "جَمِيلَةٌ"],
                9: ["هَؤُلَاءِ", "التُّجَّارُ", "أُمَنَاءُ"],
                10: ["هَذِهِ", "التَّمَاثِيلُ", "آلِهَةٌ"],
                11: ["هَذَا", "الثَّوْبُ", "نَجِسٌ"],
                12: ["ذَلِكَ", "الرَّجُلُ", "الشُّجَاعُ", "بَخِيلٌ"],
            },
            "additionalUnit4Section2Exercise2VocabularyReferences": {
                1: ["الْمَاءُ", "بَارِدٌ"], 2: ["النَّافِذَةُ", "مُغْلَقَةٌ"],
                3: ["الْمُعَلِّمُ", "حَاضِرٌ"], 4: ["أُمُّ", "خَالِدٍ", "صَالِحَةٌ"],
                5: ["الْبَنَاتُ", "جَالِسَاتٌ"], 6: ["ذَلِكَ", "الْوَلَدُ", "صَائِمٌ"],
                7: ["تِلْكَ", "الرُّمَّانَةُ", "حُلْوَةٌ"],
                8: ["الْإِنَاءُ", "مَمْلُوءٌ", "اللَّبَنِ"],
                9: ["أَوْلَادُ", "التَّاجِرِ", "أَغْنِيَاءُ"],
                10: ["الطُّلَّابُ", "مُجْتَهِدُونَ"],
                11: ["الْمُسْلِمُونَ", "صَائِمُونَ"],
                12: ["طِفْلُ", "بِنْتِ", "الْإِمَامِ", "عَاقِلٌ"],
            },
        }
        stable_ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', read("data/vocabulary.js")))
        source_ids = set(re.findall(r'card\("([^"]+)"', source))

        for constant, expected_items in expected_by_exercise.items():
            block = source.split(f"const {constant} = {{", 1)[1].split("};", 1)[0]
            actual_items: dict[int, list[str]] = {}
            mapped_ids = set()
            for card_id, references in re.findall(r'"([^"]+)": \[(.*?)\]', block):
                mapped_ids.add(card_id)
                for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', references):
                    actual_items.setdefault(int(item), []).append(form)

            self.assertEqual(
                {item: set(forms) for item, forms in actual_items.items()},
                {item: set(forms) for item, forms in expected_items.items()},
                constant,
            )
            expected_occurrences = 28 if "Exercise1" in constant else 31
            self.assertEqual(sum(map(len, actual_items.values())), expected_occurrences)
            self.assertEqual(set(actual_items), set(range(1, 13)))
            self.assertTrue(mapped_ids <= stable_ids | source_ids)

        self.assertIn(
            'card("u4s2-ex-p353-statues", 4, "Section 2 Part 1 Exercise 1", 353, "statues", "التَّمَاثِيلُ")',
            source,
        )
        self.assertIn(
            '"u4s2-ex-p353-statues": "Course-provided gloss; Unit 4 Section 2 Part 1 Exercise 1, item 10, p. 353, prints the form التَّمَاثِيلُ without an English translation."',
            source,
        )

    def test_unit_four_section_two_p354_exercises_map_item_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_exercise = {
            "additionalUnit4Section2Exercise3VocabularyReferences": {
                1: ["تَنْقِمُونَ"], 2: ["أَذِنَ", "أَبُوكَ"],
                3: ["نَسِيتَ", "الدَّرْسَ"], 4: ["تَبْتَغِي", "وَجْهَ", "اللهِ"],
                5: ["تُحْسِنُونَ", "أَبَوَيْكَ"],
                6: ["تَغْتَابَانِ", "أَخَاكَ", "الْمُسْلِمَ"],
                7: ["تَجْزَعُونَ", "مُصِيبَةٍ"],
                8: ["صُمْتَ", "شَهْرَ", "رَمَضَانَ"],
                9: ["اِجْتَمَعَ", "النَّاسُ", "الصَّلَاةِ"],
                10: ["تَتْبَعُونَ", "الشَّيْطَانَ", "أَوْلِيَاءَهُ"],
                11: ["أَغَسَلْتُمْ", "وُجُوهَكُمْ", "أَيْدِيَكُمْ"],
                12: ["تَعْبُدُونَ", "أَصْنَامًا", "حِجَارَةً"],
            },
            "additionalUnit4Section2Exercise4VocabularyReferences": {
                1: ["تَشْكُرُونَ", "اللهَ"], 2: ["اللهُ", "غَفُورًا"],
                3: ["تَسْتَعِينِينَ", "اللهَ"], 4: ["تَضْرِبِينَ", "أُخْتَكَ"],
                5: ["تَعْمَلُونَ", "الْآخِرَةِ"], 6: ["قَرَأْتَ", "كِتَابَ", "اللهِ"],
                7: ["يَنْفَعْكُمْ", "عِلْمُكُمْ"],
                8: ["تَخَافُونَ", "اللهَ", "رَبَّكُمْ"],
                9: ["تُطِيعُونَ", "اللهَ", "رَسُولَهُ"],
                10: ["سَمِعْتَ", "آيَاتِ", "الْقُرْآنِ"],
                11: ["يُهْلِكِ", "اللهُ", "فِرْعَوْنَ", "وَجُنُودَهُ"],
                12: ["تَفْهَمِي", "هَذِهِ", "الْآيَةَ", "الْقُرْآنِ"],
            },
        }
        stable_ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', read("data/vocabulary.js")))
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        for constant, expected_items in expected_by_exercise.items():
            block = source.split(f"const {constant} = {{", 1)[1].split("};", 1)[0]
            actual_items: dict[int, list[str]] = {}
            mapped_ids = set()
            for card_id, references in re.findall(r'"([^"]+)": \[(.*?)\]', block):
                mapped_ids.add(card_id)
                for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', references):
                    actual_items.setdefault(int(item), []).append(form)
            self.assertEqual(
                {item: set(forms) for item, forms in actual_items.items()},
                {item: set(forms) for item, forms in expected_items.items()},
                constant,
            )
            expected_occurrences = 30 if "Exercise3" in constant else 32
            self.assertEqual(sum(map(len, actual_items.values())), expected_occurrences)
            self.assertEqual(set(actual_items), set(range(1, 13)))
            self.assertTrue(mapped_ids <= stable_ids | source_ids)

        for card in (
            'card("u4s2-ex-p354-resent", 4, "Section 2 Part 1 Exercise 3", 354, "to resent", "تَنْقِمُونَ")',
            'card("u4s2-ex-p354-do-good", 4, "Section 2 Part 1 Exercise 3", 354, "to do good to, treat well", "تُحْسِنُونَ")',
            'card("u4s2-ex-p354-troops", 4, "Section 2 Part 1 Exercise 4", 354, "his troops", "وَجُنُودَهُ")',
        ):
            self.assertIn(card, source)
        for card_id in ("resent", "do-good", "troops"):
            self.assertRegex(
                source,
                rf'"u4s2-ex-p354-{card_id}": "Course-provided gloss; Unit 4 Section 2 Part 1 Exercise',
            )
        self.assertIn("p. 354: ${additionalUnit4Section2Exercise3VocabularyReferences", source)
        self.assertIn("p. 354: ${additionalUnit4Section2Exercise4VocabularyReferences", source)

    def test_unit_four_section_two_p356_exercise_five_maps_item_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        constant = "additionalUnit4Section2Exercise5VocabularyReferences"
        expected_items = {
            1: ["اللهُ", "رَبَّنَا", "وَرَبَّكُمْ", "رَبُّنَا"],
            2: ["يَجْتَهِدَانِ", "يَجْتَهِدَانِ", "اجْتِهَادًا"],
            3: ["تَشْكُرُونَ", "اللهَ", "أَشْكُرُهُ", "نِعَمِهِ"],
            4: ["تَتْبَعُونَ", "رَسُولَ", "اللهِ", "أَتْبَعُهُ"],
            5: ["فَهِمْتَ", "هَذَا", "الدَّرْسَ", "فَهِمْتُهُ"],
            6: ["يُهْلِكِ", "اللهُ", "الظَّالِمِينَ", "أَهْلَكَهُمْ"],
            7: ["تُحِبُّ", "اللهَ", "رَسُولَهُ", "أُحِبُّهُمَا", "كَثِيرًا"],
            8: ["تَصُومَنَّ", "رَمَضَانَ", "نَصُومُ", "شَهْرَ", "رَمَضَانَ"],
            9: ["جَدِّكُمُ", "الْمَرِيضِ"],
            10: ["تَعْتَصِمُونَ", "بِحَبْلِ", "اللهِ", "الْقُرْآنِ", "نَعْتَصِمُ"],
            11: ["أَتُحِبُّ", "اللهَ", "رَسُولَهُ", "أُحِبُّ", "اللهَ", "رَسُولَهُ", "كَثِيرًا"],
            12: ["أَتَقْرَءُونَ", "آيَةَ", "الْكُرْسِيِّ", "النَّوْمِ", "نَقْرَؤُهَا", "النَّوْمِ"],
            13: ["تَسْتَغْفِرُونَ", "اللهَ", "لِذُنُوبِكُمْ", "نَسْتَغْفِرُهُ", "لِذُنُوبِنَا"],
            14: ["تَضُرَّانِ", "أُمَّكُمَا", "أَعْمَالِ", "الْبَيْتِ", "نَنْصُرُهَا", "وَأَبَانَا", "الْبَيْتِ"],
            15: ["تُؤْمِنُوا", "بِاللهِ", "الْيَوْمِ", "الْآخِرِ", "نُؤْمِنُ", "بِاللهِ", "رَسُولِهِ", "الْيَوْمِ", "الْآخِرِ"],
            16: ["حَفِظْتَ", "هَذِهِ", "السُّوَرَ", "الْعَشْرَ", "حَفِظْتُهَا", "سَنَوَاتٍ", "كَثِيرَةٍ"],
            17: ["صَلَّيْتُمْ", "صَلَاةَ", "الْعِشَاءِ", "الْمَسْجِدِ", "صَلَّيْنَاهَا", "صَلَاةَ", "الْمَغْرِبِ", "مَسْجِدِنَا"],
        }
        block = source.split(f"const {constant} = {{", 1)[1].split("};", 1)[0]
        actual_items: dict[int, list[str]] = {}
        mapped_ids = set()
        for card_id, references in re.findall(r'"([^"]+)": \[(.*?)\]', block):
            mapped_ids.add(card_id)
            for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', references):
                actual_items.setdefault(int(item), []).append(form)
        self.assertEqual(
            {item: Counter(forms) for item, forms in actual_items.items()},
            {item: Counter(forms) for item, forms in expected_items.items()},
        )
        self.assertEqual(sum(map(len, actual_items.values())), 89)
        self.assertEqual(set(actual_items), set(range(1, 18)))
        stable_ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', read("data/vocabulary.js")))
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(mapped_ids <= stable_ids | source_ids)
        self.assertIn(
            'card("u4s2-ex-p356-ten", 4, "Section 2 Part 1 Exercise 5", 356, "ten", "الْعَشْرَ")',
            source,
        )
        self.assertIn('"u4s2-ex-p356-ten": "Course-provided gloss;', source)
        self.assertIn("p. 356: ${additionalUnit4Section2Exercise5VocabularyReferences", source)

    def test_unit_four_section_two_p357_exercise_six_maps_item_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        constant = "additionalUnit4Section2Exercise6VocabularyReferences"
        expected_items = {
            1: ["ظَالِمَانِ", "ظَالِمَيْنِ", "عَادِلَيْنِ"],
            2: ["تَظْلِمُونَ", "نَظْلِمُ", "الْفُقَرَاءَ", "الْفُقَرَاءَ", "أَبَدًا"],
            3: ["تَعْبُدُونَ", "نَعْبُدَ", "آلِهَةً", "اللهِ", "اللهِ", "أَحَدًا"],
            4: ["تَخْدَعُونَنَا", "نَخْدَعَكُمْ", "أَحَدًا"],
            5: ["الظَّالِمِينَ", "أَنْصَارٍ", "أَنْصَارٍ"],
            6: ["رَجَعَ", "يَرْجِعُوا", "الْحُجَّاجُ", "عَرَفَةٍ", "الْآنَ"],
            7: ["الْحَدِيقَةِ", "الْحَدِيقَةِ", "حِمَارٌ", "شَاةٌ"],
            8: ["يَظْلِمُونَ", "يَظْلِمُونَ", "يَوْمَ", "الْقِيَامَةِ", "نَقِيرٍ", "نَقِيرًا"],
            9: ["تُسَافِرُ", "أُسَافِرُ", "تِلْكَ", "تِلْكَ", "الْقَرْيَةِ", "الْقَرْيَةِ", "الْبَعِيدَةِ", "الْقَرِيبَةِ"],
            10: ["تَذْهَبِينَ", "أَذْهَبُ", "بَيْتِ", "بَيْتِ", "بَيْتِ", "خَالَتِكَ", "خَالَتِي", "مَسَاءً", "مَسَاءً", "صَبَاحًا", "جَدَّتِي"],
        }
        block = source.split(f"const {constant} = {{", 1)[1].split("};", 1)[0]
        actual_items: dict[int, list[str]] = {}
        mapped_ids = set()
        for card_id, references in re.findall(r'"([^"]+)": \[(.*?)\]', block):
            mapped_ids.add(card_id)
            for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', references):
                actual_items.setdefault(int(item), []).append(form)

        self.assertEqual(
            {item: set(forms) for item, forms in actual_items.items()},
            {item: set(forms) for item, forms in expected_items.items()},
        )
        self.assertEqual(sum(map(len, actual_items.values())), 54)
        self.assertEqual(set(actual_items), set(range(1, 11)))
        stable_ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', read("data/vocabulary.js")))
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(mapped_ids <= stable_ids | source_ids)
        for card in (
            'card("u4s2-ex-p357-just-dual", 4, "Section 2 Part 1 Exercise 6", 357, "just, fair (masculine dual)", "عَادِلَيْنِ")',
            'card("u4s2-ex-p357-arafah", 4, "Section 2 Part 1 Exercise 6", 357, "ʿArafah", "عَرَفَةٍ")',
        ):
            self.assertIn(card, source)
        self.assertIn('"u4s2-ex-p357-just-dual": "Course-provided gloss;', source)
        self.assertIn('"u4s2-ex-p357-arafah": "Course-provided place-name identification;', source)
        self.assertIn("p. 357: ${additionalUnit4Section2Exercise6VocabularyReferences", source)

    def test_unit_four_section_two_p359_exercises_seven_and_eight_map_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_exercise = {
            "additionalUnit4Section2Exercise7VocabularyReferences": {
                1: ["غَيْرَ", "اللهِ", "تَعْبُدُونَ"],
                2: ["شَاةً", "ذَبَحُوا", "بَقَرَةً"],
                3: ["مَوْضِعَهُ", "تَقْرَئِينَ", "كِتَابَكِ"],
                4: ["شَابًّا", "خَالِدٌ", "شَيْخًا"],
                5: ["احْتِسَابًا", "تَعْتَبِرُونَ", "رِيَاءً"],
                6: ["بَخِيلٌ", "الرَّجُلُ", "كَرِيمٌ"],
                7: ["مَائَةَ", "صَفْحَةٍ", "قَرَأْتَ", "مَائَتَيْنِ"],
                8: ["لَبَنًا", "مَلَأْتَ", "الْكُوبَ", "عَسَلًا"],
                9: ["مَسَاءً", "وَصَلَ", "الْأَمِيرُ", "صَبَاحًا"],
                10: ["الدُّنْيَا", "وَعْدُ", "اللهِ", "الْمُتَّقِينَ", "الْآخِرَةُ"],
                12: ["الْبَارِحَةَ", "بَلَغَ", "التُّجَّارُ", "صَبَاحَ", "الْيَوْمِ"],
                13: ["الْحَدِيقَةِ", "لَعِبَ", "الْأَوْلَادُ", "الْبَيْتِ"],
                14: ["أُسْبُوعًا", "لَبِثَ", "الْأُسْتَاذُ", "ذَلِكَ", "الْبَلَدِ", "شَهْرًا"],
            },
            "additionalUnit4Section2Exercise8VocabularyReferences": {
                1: ["بَعِيدَةٌ", "الْقَرْيَةُ"],
                2: ["الْبَابَ", "تَفْتَحِينَ"],
                3: ["الْيَوْمُ", "يَجْتَمِعُ", "النَّاسُ"],
                4: ["صَبَاحًا", "سَافَرْتَ"],
                5: ["مُجْتَهِدًا", "زَيْدٌ"],
                6: ["أَعْلَى", "الْمَكْتَبِ", "وَضَعْتَ", "الْحَقِيبَةَ"],
            },
        }
        stable_ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', read("data/vocabulary.js")))
        source_ids = set(re.findall(r'card\("([^"]+)"', source))
        total_occurrences = 0
        for constant, expected_items in expected_by_exercise.items():
            block = source.split(f"const {constant} = {{", 1)[1].split("};", 1)[0]
            actual_items: dict[int, list[str]] = {}
            mapped_ids = set()
            for card_id, references in re.findall(r'"([^"]+)": \[(.*?)\]', block):
                mapped_ids.add(card_id)
                for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', references):
                    actual_items.setdefault(int(item), []).append(form)
            self.assertEqual(
                {item: Counter(forms) for item, forms in actual_items.items()},
                {item: Counter(forms) for item, forms in expected_items.items()},
                constant,
            )
            total_occurrences += sum(map(len, actual_items.values()))
            self.assertTrue(mapped_ids <= stable_ids | source_ids)
        self.assertEqual(total_occurrences, 65)
        self.assertEqual(
            set(re.findall(r'\{ item: (\d+), form:', source.split("const additionalUnit4Section2Exercise7VocabularyReferences = {", 1)[1].split("};", 1)[0])),
            {str(item) for item in range(1, 11)} | {"12", "13", "14"},
        )
        self.assertIn(
            'card("u4s2-ex-p359-top", 4, "Section 2 Part 1 Exercise 8", 359, "above, on top of", "أَعْلَى")',
            source,
        )
        self.assertIn('"u4s2-ex-p359-top": "Course-provided gloss;', source)
        self.assertIn("p. 359: ${additionalUnit4Section2Exercise7VocabularyReferences", source)
        self.assertIn("p. 359: ${additionalUnit4Section2Exercise8VocabularyReferences", source)

    def test_fstu_arabic_vocabulary_has_unique_source_cited_entries(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^"]+)",\s*(\d+),\s*(?:"([^"]+)"|(\d+)),\s*(\d+),\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )

        self.assertEqual(len(rows), 1086)
        self.assertTrue(all(row[5].strip() and row[6].strip() for row in rows))
        self.assertEqual({row[1] for row in rows}, {"1", "2", "3", "4", "5", "6"})
        normalized_source_pairs = [
            (
                row[1],
                re.sub(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", row[6]).strip(),
                re.sub(r"[^\w]+", " ", row[5].casefold()).strip(),
            )
            for row in rows
        ]
        self.assertEqual(
            len(normalized_source_pairs),
            len(set(normalized_source_pairs)),
            "Each repeated source-list word within a unit should cite its canonical card instead of creating a duplicate.",
        )
        self.assertEqual(
            Counter((row[1], row[4]) for row in rows),
            Counter({
                ("1", "16"): 4,
                ("1", "24"): 1,
                ("1", "26"): 1,
                ("1", "43"): 1,
                ("1", "49"): 5, ("1", "50"): 7, ("1", "53"): 7, ("1", "54"): 12,
                ("1", "57"): 42, ("1", "58"): 41, ("1", "59"): 42,
                ("1", "29"): 34,
                ("2", "64"): 10, ("2", "67"): 16, ("2", "70"): 11,
                ("2", "71"): 1, ("2", "72"): 1, ("2", "74"): 1, ("2", "75"): 13, ("2", "76"): 1, ("2", "78"): 16,
                ("2", "79"): 2, ("2", "80"): 14, ("2", "86"): 1, ("2", "88"): 18, ("2", "89"): 4, ("2", "91"): 4, ("2", "92"): 3, ("2", "94"): 3, ("2", "95"): 2, ("2", "100"): 8, ("2", "102"): 1, ("2", "105"): 9, ("2", "107"): 2, ("2", "109"): 5, ("2", "115"): 1, ("2", "118"): 2, ("2", "120"): 1, ("2", "121"): 1, ("2", "123"): 1, ("2", "128"): 1,
                ("2", "131"): 42, ("2", "132"): 29,
                ("2", "133"): 44, ("2", "134"): 30,
                ("3", "235"): 22, ("3", "236"): 31, ("3", "237"): 44,
                ("3", "138"): 1, ("3", "199"): 1,
                ("3", "141"): 1,
                ("3", "140"): 1, ("3", "169"): 1,
                ("3", "149"): 1,
                ("3", "157"): 2,
                ("3", "158"): 1, ("3", "160"): 2, ("3", "161"): 1, ("3", "163"): 1,
                ("3", "164"): 4, ("3", "167"): 1, ("3", "171"): 3, ("3", "172"): 2,
                ("3", "238"): 46, ("3", "239"): 22, ("3", "240"): 34,
                ("3", "294"): 36, ("3", "295"): 40,
                ("4", "349"): 30, ("4", "353"): 1, ("4", "354"): 3, ("4", "356"): 1, ("4", "357"): 2, ("4", "359"): 1, ("4", "414"): 19, ("4", "415"): 26,
                ("5", "431"): 1, ("5", "442"): 1,
                ("5", "423"): 1,
                ("5", "470"): 20, ("5", "471"): 38, ("5", "559"): 15,
                ("5", "560"): 38, ("5", "518"): 2, ("6", "566"): 3, ("6", "564"): 6, ("6", "569"): 4, ("6", "575"): 2, ("6", "578"): 3, ("6", "579"): 5, ("6", "580"): 1, ("6", "581"): 3, ("6", "584"): 9, ("6", "585"): 4, ("6", "586"): 4, ("6", "587"): 5, ("6", "589"): 1, ("6", "592"): 2, ("6", "594"): 1, ("6", "595"): 1, ("6", "596"): 3, ("6", "597"): 1, ("6", "600"): 6,
                ("6", "601"): 12, ("6", "602"): 18,
            }),
            "Vocabulary entries must remain aligned to every checked source list page.",
        )
        self.assertEqual(sum(row[1] == "1" for row in rows), 197)
        self.assertEqual(sum(row[1] == "2" for row in rows), 298)
        self.assertEqual(sum(row[1] == "3" for row in rows), 298)
        self.assertEqual(sum(row[1] == "4" for row in rows), 83)
        self.assertEqual(sum(row[1] == "5" for row in rows), 116)
        self.assertEqual(sum(row[1] == "1" and row[4] == "57" for row in rows), 42)
        self.assertEqual(sum(row[1] == "1" and row[4] == "58" for row in rows), 41)
        self.assertEqual(sum(row[1] == "1" and row[4] == "59" for row in rows), 42)
        self.assertEqual(sum(row[1] == "2" and row[4] == "133" for row in rows), 44)
        self.assertEqual(sum(row[1] == "2" and row[4] == "134" for row in rows), 30)
        self.assertEqual(sum(row[0] == "u1n-school" for row in rows), 1)
        unit1_summary = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[1] == "1" and row[2] == "Summary" and row[4] in {"57", "58", "59"}
        }
        self.assertEqual(len(unit1_summary), 125)
        self.assertEqual(
            unit1_summary["u1-unaware"],
            ("to be unaware of, ignorant, not know", "جَهِلَ، يَجْهَلُ، جَهْلًا"),
        )
        self.assertEqual(
            unit1_summary["u1-satiated"],
            ("to be sated", "شَبِعَ، يَشْبَعُ، شِبَعًا، شَبْعًا"),
        )
        p59_summary = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[1] == "1" and row[2] == "Summary" and row[4] == "59"
        }
        self.assertEqual(
            p59_summary,
            {
                "u1-thank": ("to thank", "شَكَرَ، يَشْكُرُ، شُكْرًا"),
                "u1-fast": ("to fast", "صَامَ، يَصُومُ، صَوْمًا، صِيَامًا"),
                "u1-patient": ("to be patient", "صَبَرَ، يَصْبِرُ، صَبْرًا"),
                "u1-truthful": ("to tell the truth", "صَدَقَ، يَصْدُقُ، صِدْقًا"),
                "u1-oppress": ("to oppress", "ظَلَمَ، يَظْلِمُ، ظُلْمًا"),
                "u1-worship": ("to worship", "عَبَدَ، يَعْبُدُ، عِبَادَةً"),
                "u1-recognise": ("to recognise", "عَرَفَ، يَعْرِفُ، مَعْرِفَةً"),
                "u1-thirsty": ("to be thirsty", "عَطِشَ، يَعْطَشُ، عَطَشًا"),
                "u1-teach": ("to teach", "عَلَّمَ، يُعَلِّمُ، تَعْلِيمًا"),
                "u1-absent": ("to be absent, hidden, unseen, vanish", "غَابَ، يَغِيبُ، غِيَابًا، غَيْبُوبَةً"),
                "u1-angry": ("to be angry", "غَضِبَ، يَغْضَبُ، غَضَبًا"),
                "u1-forgive": ("to forgive", "غَفَرَ، يَغْفِرُ، مَغْفِرَةً"),
                "u1-stand": ("to stand", "قَامَ، يَقُومُ، قِيَامًا"),
                "u1-read": ("to read", "قَرَأَ، يَقْرَأُ، قِرَاءَةً"),
                "u1-abundant": ("to be abundant", "كَثُرَ، يَكْثُرُ، كَثْرَةً"),
                "u1-lie": ("to lie, be dishonest", "كَذَبَ، يَكْذِبُ، كَذِبًا، كِذْبًا"),
                "u1-disbelieve": ("to disbelieve, be ungrateful", "كَفَرَ، يَكْفُرُ، كُفْرًا"),
                "u1-die": ("to die", "مَاتَ، يَمُوتُ، مَوْتًا"),
                "u1-sick": ("to be sick", "مَرِضَ، يَمْرَضُ، مَرَضًا"),
                "u1-sleep": ("to sleep", "نَامَ، يَنَامُ، نَوْمًا"),
                "u1-help": ("to help", "نَصَرَ، يَنْصُرُ، نَصْرًا"),
                "u1-send-down": ("to send down", "أَنْزَلَ، يُنْزِلُ، إِنْزَالًا"),
                "u1-break": ("to break, become broken", "اِنْكَسَرَ، يَنْكَسِرُ، اِنْكِسَارًا"),
                "u1-resurrect": ("to send, resurrect", "بَعَثَ، يَبْعَثُ، بَعْثًا"),
                "u1-come": ("to come", "جَاءَ، يَجِيءُ، مَجِيئًا"),
                "u1-hungry": ("to be hungry", "جَاعَ، يَجُوعُ، جُوعًا"),
                "u1-make": ("to make", "جَعَلَ، يَجْعَلُ، جَعْلًا"),
                "u1-sit": ("to sit", "جَلَسَ، يَجْلِسُ، جُلُوسًا"),
                "u1-unaware": ("to be unaware of, ignorant, not know", "جَهِلَ، يَجْهَلُ، جَهْلًا"),
                "u1-sad": ("to be sad, grieve", "حَزِنَ، يَحْزَنُ، حُزْنًا"),
                "u1-attend": ("to attend", "حَضَرَ، يَحْضُرُ، حُضُورًا"),
                "u1-loss": ("to make a loss", "خَسِرَ، يَخْسَرُ، خُسْرَانًا"),
                "u1-create": ("to create", "خَلَقَ، يَخْلُقُ، خَلْقًا"),
                "u1-go": ("to go", "ذَهَبَ، يَذْهَبُ، ذَهَابًا"),
                "u1-see": ("to see", "رَأَى، يَرَى، رُؤْيَةً"),
                "u1-provide": ("to provide", "رَزَقَ، يَرْزُقُ، رِزْقًا"),
                "u1-travel": ("to travel", "سَافَرَ، يُسَافِرُ، مُسَافَرَةً"),
                "u1-ask": ("to ask", "سَأَلَ، يَسْأَلُ، سُؤَالًا"),
                "u1-fall": ("to fall", "سَقَطَ، يَسْقُطُ، سُقُوطًا"),
                "u1-hear": ("to hear, listen", "سَمِعَ، يَسْمَعُ، سَمْعًا"),
                "u1-satiated": ("to be sated", "شَبِعَ، يَشْبَعُ، شِبَعًا، شَبْعًا"),
                "u1-drink": ("to drink", "شَرِبَ، يَشْرَبُ، شُرْبًا"),
            },
        )
        p64_rows = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[1] == "2" and row[2] == "Section 1, Part 1" and row[4] == "64"
        }
        self.assertEqual(
            p64_rows,
            {
                "u2s1-old": ("old", "قَدِيمٌ ج قُدَمَاءُ"),
                "u2s1-strong": ("strong", "قَوِيٌّ ج أَقْوِيَاءُ"),
                "u2s1-big": ("big", "كَبِيرٌ ج كِبَارٌ"),
                "u2s1-school": ("school", "مَدْرَسَةٌ ج مَدَارِسُ"),
                "u2s1-mosque": ("mosque", "مَسْجِدٌ ج مَسَاجِدُ"),
                "u2s1-cold": ("cold", "بَارِدٌ"),
                "u2s1-house": ("house", "بَيْتٌ ج بُيُوتٌ"),
                "u2s1-new": ("new", "جَدِيدٌ ج جُدُدٌ"),
                "u2s1-small": ("small", "صَغِيرٌ ج صِغَارٌ"),
                "u2s1-weak": ("weak", "ضَعِيفٌ ج ضُعَفَاءُ"),
            },
        )
        p2_rows = {
            (row[4], row[5]): row[6]
            for row in rows
            if row[1] == "2" and row[2] == "Section 1, Part 2" and row[4] in {"67", "70", "75", "78"}
        }
        self.assertEqual(
            sum(row[1] == "2" and row[2] == "Section 1, Part 2" and row[4] in {"67", "70", "75", "78"} for row in rows),
            56,
        )
        self.assertEqual(len(p2_rows), 55)  # p. 67 has two different words translated as “friend”.
        self.assertIn('card("u2s1p2-p67-friend-khalil", 2, "Section 1, Part 2", 67, "friend", "خَلِيلٌ ج أَخِلَّاءُ")', source)
        self.assertEqual(
            p2_rows,
            {
                ("67", "punishment"): "عَذَابٌ",
                ("67", "short"): "قَصِيرٌ ج قِصَارٌ",
                ("67", "lazy"): "كَسْلَانُ ج كُسَالَى",
                ("67", "tasty"): "لَذِيذٌ",
                ("67", "tired"): "مُتْعَبٌ ج وَن",
                ("67", "sick"): "مَرِيضٌ ج مَرْضَى",
                ("67", "active, energetic"): "نَشِيطٌ ج نُشَطَاءُ",
                ("67", "easy"): "يَسِيرٌ",
                ("67", "date"): "تَمْرَةٌ ج تَمَرَاتٌ",
                ("67", "sweet"): "حُلْوٌ",
                ("67", "friend"): "خَلِيلٌ ج أَخِلَّاءُ",
                ("67", "healthy, sound, intact"): "سَالِمٌ",
                ("67", "severe"): "شَدِيدٌ ج شِدَادٌ",
                ("67", "friend"): "صَدِيقٌ ج أَصْدِقَاءُ",
                ("67", "long, tall"): "طَوِيلٌ ج طِوَالٌ",
                ("67", "enemy"): "عَدُوٌّ ج أَعْدَاءُ",
                ("70", "close"): "قَرِيبٌ",
                ("70", "Christian"): "نَصْرَانِيّ ج نَصَارَى",
                ("70", "Jew"): "يَهُودِيّ ج يَهُود",
                ("70", "god, deity"): "إِلَهٌ ج آلِهَةٌ",
                ("70", "far"): "بَعِيدٌ ج بُعَدَاءُ",
                ("70", "idol"): "صَنَمٌ ج أَصْنَامٌ",
                ("70", "disbelievers (masculine plural)"): "كَافِرِينَ",
                ("70", "the slaves"): "الْعَبِيدُ",
                ("70", "unjust (masculine plural)"): "ظَالِمِينَ",
                ("70", "absent (masculine plural)"): "غَائِبُونَ",
                ("70", "present (masculine plural)"): "حَاضِرُونَ",
                ("75", "to forgive, overlook"): "عَفَا يَعْفُو عَفْوًا",
                ("75", "Most-Relenting"): "تَوَّابٌ",
                ("75", "Oft-Pardoning"): "عَفُوٌّ",
                ("75", "to have mercy"): "رَحِمَ يَرْحَمُ رَحْمَةً",
                ("75", "All-Knowing"): "عَلِيمٌ",
                ("75", "Merciful"): "رَحِيمٌ ج رُحَمَاءُ",
                ("75", "Forgiving"): "غَفُورٌ",
                ("75", "All-Hearing"): "سَمِيعٌ",
                ("75", "The Grantor"): "وَهَّابٌ",
                ("75", "All-Mighty"): "عَزِيزٌ",
                ("75", "the player"): "لَاعِبٌ",
                ("75", "fasting (masculine singular)"): "صَائِمٌ",
                ("75", "liar"): "كَاذِبٌ",
                ("78", "Eid"): "عِيدٌ ج أَعْيَادٌ",
                ("78", "legend, tale, myth"): "أُسْطُورَةٌ ج أَسَاطِيرُ",
                ("78", "trial, test"): "فِتْنَةٌ ج فِتَنٌ",
                ("78", "nation"): "أُمَّةٌ ج أُمَمٌ",
                ("78", "religious duty, obligation"): "فَرِيضَةٌ ج فَرَائِضُ",
                ("78", "verse, sign"): "آيَةٌ ج آيَاتٌ",
                ("78", "type"): "قِسْمٌ ج أَقْسَامٌ",
                ("78", "blessing"): "بَرَكَةٌ ج بَرَكَاتٌ",
                ("78", "wealth"): "مَالٌ ج أَمْوَالٌ",
                ("78", "proof"): "بُرْهَانٌ ج بَرَاهِينُ",
                ("78", "calamity"): "مُصِيبَةٌ ج مَصَائِبُ",
                ("78", "Friday"): "جُمُعَةٌ ج جُمُعَاتٌ",
                ("78", "gift"): "نِعْمَةٌ ج نِعَمٌ",
                ("78", "shield"): "جُنَّةٌ ج جُنَنٌ",
                ("78", "light"): "نُورٌ ج أَنْوَارٌ",
                ("78", "darkness"): "ظُلْمَةٌ ج ظُلُمَاتٌ",
            },
        )
        self.assertIn("sourceReference:", source)
        self.assertIn("FSTU Arabic (2024)", source)

        def normalize_arabic(value: str) -> str:
            marks = re.compile(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
            return re.sub(r"\s+", " ", marks.sub("", value).replace("ـ", "").strip())

        keys = [(row[1], normalize_arabic(row[6])) for row in rows]
        self.assertEqual(len(keys), len(set(keys)), "A source word should appear once in each FSTU unit deck.")

    def test_unit_two_section_one_exercise_vocabulary_pages_79_80_are_reconciled(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        exercise_cards = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[0].startswith(("u2s1p2-p79-", "u2s1p2-p80-"))
        }
        self.assertEqual(
            exercise_cards,
            {
                "u2s1p2-p79-quran": ("Qur'an", "الْقُرْآنُ"),
                "u2s1p2-p79-abraham": ("Abraham (Ibrāhīm)", "إِبْرَاهِيمُ"),
                "u2s1p2-p80-going": ("going, departing (feminine)", "ذَاهِبَةٌ"),
                "u2s1p2-p80-smiling": ("smiling (masculine singular)", "مُبْتَسِمٌ"),
                "u2s1p2-p80-responsible": ("responsible, accountable (masculine plural)", "مَسْؤُولُونَ"),
                "u2s1p2-p80-eater": ("eater (masculine singular / plural)", "آكِلٌ؛ آكِلِينَ"),
                "u2s1p2-p80-traveler": ("traveler (masculine singular)", "مُسَافِرٌ"),
                "u2s1p2-p80-standing": ("standing (feminine singular)", "قَائِمَةٌ"),
                "u2s1p2-p80-wronged": ("wronged, oppressed (masculine plural)", "مَظْلُومُونَ"),
                "u2s1p2-p80-loser": ("at a loss, losing (masculine singular)", "خَاسِرًا"),
                "u2s1p2-p80-hurrying": ("hurrying (feminine singular)", "مُسْرِعَةً"),
                "u2s1p2-p80-awake": ("awake (masculine plural)", "مُسْتَيْقِظُونَ"),
                "u2s1p2-p80-raised": ("sent, raised (masculine plural)", "مَبْعُوثُونَ"),
                "u2s1p2-p80-sleeping": ("sleeping (masculine plural)", "نَائِمِينَ"),
                "u2s1p2-p80-absent": ("absent (masculine dual)", "غَائِبَيْنِ"),
                "u2s1p2-p80-sitting": ("sitting (feminine dual)", "جَالِسَتَيْنِ"),
            },
        )

        references = re.search(
            r"const additionalUnit2Section1ExerciseReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [int(page) for page in pages.split(",")]
            for card_id, pages in re.findall(r'"([^\"]+)"\s*:\s*\[([0-9, ]+)\]', references.group(1))
        }
        self.assertEqual(len(mapped), 48)
        source_ids = {row[0] for row in rows}
        self.assertTrue(set(mapped) <= source_ids)
        self.assertTrue(all(pages and set(pages) <= {79, 80} for pages in mapped.values()))
        for card_id, expected_pages in {
            "u1n-moon": [79], "u1n-earth": [79], "u1n-people": [79, 80],
            "u1n-brother": [79], "u1n-believer": [79], "u1-fast": [79, 80],
            "u1-oppress": [79, 80], "u3s1-prayer": [79], "u3s1-charity": [79],
            "u1n-sister": [80], "u1n-aunt-maternal": [80], "u1n-grandfather": [80],
            "u1n-uncle-paternal": [80], "u1n-teacher-f": [80], "u1n-sitting": [80],
        }.items():
            self.assertEqual(mapped[card_id], expected_pages)
        for card_id in exercise_cards:
            self.assertIn(f'"{card_id}": "', source)
        self.assertIn("the English gloss is course-provided", source)
        self.assertIn("The source prints the emphatic lām attached as لَمَبْعُوثُونَ", source)

    def test_unit_two_section_two_p86_exercise_lexeme_is_added_with_source_scope(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        card = re.search(r'card\("u2s2-ex-p86-aggression"[^\n]+', source)
        self.assertIsNotNone(card)
        self.assertIn('"aggression, hostility", "الْعُدْوَانُ"', card.group(0))
        self.assertIn('"u2s2-ex-p86-aggression": "The source uses الْعُدْوَانُ in Exercise 1, item 18, p. 86.', source)
        self.assertIn("English gloss is course-provided because the exercise supplies no translation.", source)
        references = re.search(
            r"const additionalUnit2Section2Part1ExerciseReferences86to92 = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        self.assertEqual(
            {
                card_id: [int(page) for page in pages.split(",")]
                for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))
            },
            {
                "u2s1p2-ex-72-parents": [86],
                "u2s1p2-p70-ex-disbelieving": [87, 88],
                "u2s1p2-p70-ex-unjust": [86],
                "u2s1p2-p80-wronged": [87],
                "u2v-misguide": [88], "u2v-obey": [88], "u2v-fear-khafa": [88], "u2v-disobey": [88, 89],
                "u1n-servant": [88, 91], "u1n-prophet": [88, 89, 91], "u2s1p2-p78-light": [88, 91],
                "u1n-child-son": [88, 89, 91], "u2s2-meat": [88, 91], "u1n-nation": [88, 91],
                "u1n-child-f": [88], "u2s2-honey": [88, 91], "u1n-sky": [88], "u2s2-devil": [88, 89, 91, 92],
                "u1n-sister": [88], "u1n-father": [88, 91], "u1n-king": [88], "u1n-people": [88, 89, 91, 92],
                "u1n-daughter": [88, 89, 91], "u2s1p2-p79-quran": [88, 91], "u1n-believer": [88, 91, 92],
                "u1n-messenger": [88, 91], "u1n-student-m": [88, 91], "u1n-teacher-m": [88], "u1n-book": [88],
                "u2v-come-ata": [89], "u1-sad": [89], "u1-travel": [89], "u1-lie": [89],
                "u2v-sit-qada": [89], "u2v-guided": [89], "u2s2-ex-p89-disbeliever": [86],
                "u2v-quiet": [89], "u1v-wake": [89], "u1-worship": [89],
                "u2s1p2-p70-idol": [89], "u1-help": [89], "u1v-eat": [89, 92],
                "u2s1p2-p78-wealth": [89, 91, 92], "u2s1p2-ex-75-fasting": [89, 91], "u1-oppress": [89],
                "u1-see": [89, 92], "u1-drink": [89, 91],
                "u1n-man": [89, 91, 92], "u1n-water": [89, 91], "u2v-earn": [89, 92], "u1n-destitute": [89, 91, 92],
                "u1-ask": [89, 91], "u1n-teacher-f": [89, 91, 92], "u1n-student-f": [89, 92], "u2s2-thing": [89],
                "u1n-child-m": [91], "u1n-mother": [91], "u1v-give": [91, 92],
                "u2s2-ex-p88-provision": [91], "u2v-give-ata": [91, 92], "u2v-promise": [91],
                "u1n-garden-heaven": [91], "u1v-warn": [91], "u1n-fire": [91], "u1n-aunt-maternal": [91],
                "u2v-give-grant": [91, 92], "u2v-guide": [91], "u2s1p2-p67-punishment": [91],
                "u2s2-religion": [91], "u2s1p2-p79-abraham": [91], "u2s1p2-p67-friend-khalil": [91],
                "u2s2-ex-p88-make": [91, 92], "u2v-feed": [91, 92],
                "u2v-take-as": [91], "u1-teach": [91], "u2s1p2-p67-date": [91, 92],
                "u1n-star": [92], "u1n-guest": [92], "u2s2-knowledge": [92], "u1n-woman": [92],
                "u2s2-hajj": [92], "u1n-chapter": [92],
            },
        )
        self.assertIn('"u2s2-ex-p89-disbeliever": "The source uses الْكَافِرُ in Exercise 3, p. 86', source)
        self.assertIn("الْمَظْلُومَانِ appears in Exercise 4 on p. 87", source)
        self.assertIn('"cardCount": 1340', read("data/manifest.js"))

    def test_unit_two_section_two_p89_exercise_lexicon_reuses_existing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p89-ahmad": ("Ahmad", "أَحْمَدُ"),
            "u2s2-ex-p89-khalid": ("Khalid", "خَالِدًا"),
            "u2s2-ex-p89-one-anyone": ("one, anyone", "أَحَدٌ"),
            "u2s2-ex-p89-disbeliever": ("disbeliever", "كَافِرٌ"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p89-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise 6",\s*89,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 4)
        self.assertIn('"u2s2-ex-p89-one-anyone": "The p. 89 note says أَحَدٌ is commonly translated as “one” or “anyone.”"', source)
        self.assertIn('"u2s2-thing": "Exercise 6, p. 89 uses شَيْئًا;', source)

    def test_unit_two_section_two_p91_exercise_names_are_source_scoped(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p91-muhammad": ("Muhammad", "مُحَمَّدًا"),
            "u2s2-ex-p91-isa": ("Jesus (ʿĪsā)", "عِيسَى"),
            "u2s2-ex-p91-injil": ("the Gospel (al-Injīl)", "الْإِنْجِيلَ"),
            "u2s2-ex-p91-ismail": ("Ishmael (Ismāʿīl)", "إِسْمَاعِيلَ"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p91-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise 7",\s*91,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 4)
        notes = source.split("const additionalFstuVocabularyNotes = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            note = re.search(rf'"{re.escape(card_id)}": "([^"]+)"', notes)
            self.assertIsNotNone(note, f"Missing provenance note for {card_id}.")
            self.assertIn("p. 91", note.group(1))
        self.assertIn("its feminine plural الصَّائِمَات appears in Exercise 7, p. 91", source)

    def test_unit_two_section_two_p92_exercise_terms_are_source_scoped(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p92-torah": ("the Torah", "التَّوْرَاةَ"),
            "u2s2-ex-p92-islam": ("Islam", "الْإِسْلَامَ"),
            "u2s2-ex-p92-zamzam": ("Zamzam", "زَمْزَم"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p92-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise 8",\s*92,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 3)
        for card_id in expected:
            self.assertIn(f'"{card_id}": "The source uses', source)

    def test_unit_two_section_two_p94_exercises_reuse_lexicon_and_add_only_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p94-adam": ("Adam", "آدَمُ"),
            "u2s2-ex-p94-musa": ("Moses (Mūsā)", "مُوسَى"),
            "u2s2-ex-p94-tawakkal": ("to rely upon, trust in", "تَوَكَّلَ"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p94-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise (?:9|11)",\s*94,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 3)
        references = re.search(r"const additionalUnit2Section2Part1ExerciseReferences94 = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^"]+)": \[94\]', references.group(1)))
        self.assertEqual(len(ids), 44)
        self.assertTrue({"u1n-prophet", "u1n-servant", "u1n-people", "u2v-reject", "u1-send-down"}.issubset(ids))
        for card_id in expected:
            self.assertIn(f'"{card_id}": "The source uses', source)

    def test_unit_two_section_two_p95_exercises_reuse_lexicon_and_add_only_missing_names(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p95-mary": ("Maryam (Mary)", "مَرْيَمَ"),
            "u2s2-ex-p95-kaaba": ("the Kaaba", "الْكَعْبَةَ"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p95-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise (?:12|13)",\s*95,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 2)
        references = re.search(r"const additionalUnit2Section2Part1ExerciseReferences95 = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^"]+)": \[95\]', references.group(1)))
        self.assertEqual(len(ids), 49)
        self.assertTrue({"u1n-prophet", "u2s1p2-p70-christian", "u2v-take-as", "u2v-promise", "u2v-feed"}.issubset(ids))
        for card_id in expected:
            self.assertIn(f'"{card_id}": "The source uses', source)

    def test_unit_two_section_two_p110_summary_chart_is_attached_to_source_part(self) -> None:
        source = read("data/rules/lessons/verbal-sentence-slots.js")
        chart = source.split('"referenceTables": [', 1)[1].split('\n    },\n    {', 1)[0]
        self.assertIn('"curriculumPartId": "source-part-1"', chart)
        self.assertIn('"caption": "Source summary chart; FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 110."', chart)
        self.assertIn('"headers": ["Source slot group", "Arabic term", "Textbook label", "Source classifications / translation cues"]', chart)
        for row in (
            '["مَرْفُوعٌ slots", "فَاعِل", "Subject", ""]',
            '["مَرْفُوعٌ slots", "نَائِبُ الْفَاعِل", "Deputy Subject", ""]',
            '["مَنْصُوبٌ slots", "مَفْعُول مُطْلَق", "Adverb of Degree/Frequency", "مَصْدَرٌ · نَكِرَةٌ; very, extremely, x times"]',
            '["مَنْصُوبٌ slots", "مَفْعُول لَهُ", "Adverb of Reason", "مَصْدَرٌ · نَكِرَةٌ; because of, due to"]',
            '["مَنْصُوبٌ slots", "مُسْتَثْنَى", "Exclusion", "After إِلَّا; except"]',
        ):
            self.assertIn(row, chart)

        rules = read("src/sections/rules.js")
        scope = rules.split("function getCurriculumScopeIds(lesson, curriculumPartId)", 1)[1].split("async function renderRulesMasterList", 1)[0]
        self.assertIn("result.push(part.id);", scope)
        self.assertIn("childIds.forEach(childId => {", scope)

    def test_unit_two_section_two_p100_exercises_add_only_unmapped_lexemes(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p100-zayd": ("Zayd", "زَيْدًا"),
            "u2s2-ex-p100-dawud": ("David (Dāwūd)", "دَاوُودُ"),
            "u2s2-ex-p100-yaqub": ("Jacob (Yaʿqūb)", "يَعْقُوبُ"),
            "u2s2-ex-p100-yusuf": ("Joseph (Yūsuf)", "يُوسُفُ"),
            "u2s2-ex-p100-qurra": ("reciters", "الْقُرَّاءُ"),
            "u2s2-ex-p100-dhalimun": ("wrongdoers", "الظَّالِمُونَ"),
            "u2s2-ex-p100-farah": ("to rejoice", "فَرِحَ، يَفْرَحُ، فَرَحًا"),
            "u2s2-ex-p100-sukut": ("to be silent", "سَكَتَ، تَسْكُتُ، سُكُوتًا"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p100-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercises? 17(?:–19)?",\s*100,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        self.assertEqual(len(rows), 8)
        references = re.search(r"const additionalUnit2Section2Part1ExerciseReferences100 = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^"]+)": \[100\]', references.group(1)))
        self.assertEqual(len(ids), 48)
        self.assertTrue({"u2v-collect", "u1v-believe", "u2v-love", "u2v-recite-clearly", "u2v-fill"}.issubset(ids))
        notes = source.split("const additionalFstuVocabularyNotes = {", 1)[1].split("};", 1)[0]
        for card_id in expected:
            note = re.search(rf'"{re.escape(card_id)}": "([^"]+)"', notes)
            self.assertIsNotNone(note, f"Missing provenance note for {card_id}.")
            self.assertIn("p. 100", note.group(1))

    def test_unit_two_section_two_p101_exercise_reuses_canonical_lexicon(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit2Section2Part1ExerciseReferences101 = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^"]+)": \[101\]', references.group(1)))
        self.assertEqual(len(ids), 25)
        self.assertTrue({"u2v-bow", "u1n-imam", "u1-fast", "u2s2-ex-p92-zamzam", "u2s2-ex-p100-farah", "u2s2-ex-p100-sukut"}.issubset(ids))
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(ids <= card_ids)
        self.assertIn("additionalUnit2Section2Part1ExerciseReferences101[id]", source)

    def test_unit_two_section_two_p102_p103_exercises_map_existing_lexicon_and_feminine_believer(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = ('female believers', 'الْمُؤْمِنَاتُ')
        card = re.search(
            r'card\("u2s2-ex-p102-believers-f",\s*2,\s*"Section 2, Part 1 Exercises 20–21",\s*102,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertIsNotNone(card)
        self.assertEqual(card.groups(), expected)
        for page, expected_count in ((102, 28), (103, 56)):
            references = re.search(
                rf"const additionalUnit2Section2Part1ExerciseReferences{page} = \{{(.*?)\n\}};",
                source,
                re.S,
            )
            self.assertIsNotNone(references)
            ids = set(re.findall(rf'"([^"]+)": \[{page}\]', references.group(1)))
            self.assertEqual(len(ids), expected_count)
            self.assertTrue(ids <= set(re.findall(r'card\("([^"]+)"', source)))
        self.assertIn('"u2s2-ex-p102-believers-f": "The source uses الْمُؤْمِنَاتُ', source)

    def test_unit_two_section_two_p104_state_vocabulary_box_matches_all_fourteen_rows(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2v-lecture": ("to give a lecture", "خَطَبَ، يَخْطُبُ، خُطْبَةً"),
            "u2v-hope-raja": ("to hope", "رَجَا، يَرْجُو، رَجَاءً"),
            "u2v-ride": ("to ride", "رَكِبَ، يَرْكَبُ، رُكُوبًا"),
            "u2v-increase-zada": ("to increase", "زَادَ، يَزِيدُ، زِيَادَةً"),
            "u2v-laugh": ("to laugh", "ضَحِكَ، يَضْحَكُ، ضَحِكًا"),
            "u2v-walk": ("to walk", "مَشَى، يَمْشِي، مَشْيًا"),
            "u2v-forget": ("to forget", "نَسِيَ، يَنْسَى، نِسْيَانًا"),
            "u2v-take-seize": ("to take, seize", "أَخَذَ، يَأْخُذُ، أَخْذًا"),
            "u2v-send": ("to send", "أَرْسَلَ، يُرْسِلُ، إِرْسَالًا"),
            "u2v-increase-izdad": ("to increase", "اِزْدَادَ، يَزْدَادُ، اِزْدِيَادًا"),
            "u2v-buy": ("to buy", "اِشْتَرَى، يَشْتَرِي، اِشْتِرَاءً"),
            "u2v-sell": ("to sell", "بَاعَ، يَبِيعُ، بَيْعًا"),
            "u2v-cry": ("to cry", "بَكَى، يَبْكِي، بُكَاءً"),
            "u2v-leave": ("to leave, let", "تَرَكَ، يَتْرُكُ، تَرْكًا"),
        }
        actual = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*2,\s*2,\s*\d+,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
            if card_id in expected
        }
        self.assertEqual(actual, expected)
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        page_ids = set(re.findall(r'"([^\"]+)": \[104\]', references.group(1)))
        self.assertEqual(page_ids, set(expected))
        self.assertIn('The p. 104 State vocabulary box glosses تَرَكَ as “to leave”; the p. 134 summary adds “let.”', source)

    def test_unit_two_section_two_p105_state_exercises_have_source_cards_and_crosswalk(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_new = {
            "u2s2-ex-p105-allah": ("Allah", "اللَّهَ"),
            "u2s2-ex-p105-reader": ("the reader", "الْقَارِئُ"),
            "u2s2-ex-p105-sad": ("sad", "حَزِينٌ"),
            "u2s2-ex-p105-hungry": ("hungry", "جَائِعٌ"),
            "u2s2-ex-p105-standing": ("standing (masculine singular)", "قَائِمٌ"),
            "u2s2-ex-p105-laughing": ("laughing", "ضَاحِكٌ"),
            "u2s2-ex-p105-angry": ("angry", "غَضْبَانُ"),
            "u2s2-ex-p105-muhtasib": ("hoping for reward", "مُحْتَسِبٌ"),
            "u2s2-ex-p105-hurrying": ("hurrying (masculine singular)", "مُسْرِعٌ"),
        }
        actual_new = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u2s2-ex-p105-[^\"]+)",\s*2,\s*"Section 2, Part 1 Exercise (?:23|24)",\s*105,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        self.assertEqual(actual_new, expected_new)
        references = re.search(
            r"const additionalUnit2Section2Part1ExerciseReferences105 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[105\]', references.group(1)))
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(ids), 72)
        self.assertTrue(ids <= card_ids)
        self.assertTrue(set(expected_new) <= ids)
        self.assertIn("additionalUnit2Section2Part1ExerciseReferences105[id]", source)
        self.assertIn("The English gloss is course-provided because the exercise supplies no translation.", source)

    def test_unit_two_section_two_p106_clarification_exercise_reuses_canonical_lexicon(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit2Section2Part1ExerciseReferences106 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[106\]', references.group(1)))
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(ids), 39)
        self.assertTrue(ids <= card_ids)
        self.assertTrue({"u2s2-ex-p105-allah", "u2v-increase-zada", "u2s1p2-p70-ex-disbelieving", "u2v-fill", "u2s2-pound", "u2s2-scale"} <= ids)
        self.assertIn("additionalUnit2Section2Part1ExerciseReferences106[id]", source)

    def test_unit_two_section_two_p107_exercise_maps_lexicon_and_new_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p107-hypocrites": ("hypocrites", "الْمُنَافِقُونَ"),
            "u2s2-ex-p107-filled": ("filled", "مَمْلُوءٌ"),
        }
        actual = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u2s2-ex-p107-[^\"]+)",\s*2,\s*"Section 2, Part 1 (?:Exercise 26|Clarification)",\s*107,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        self.assertEqual(actual, expected)
        references = re.search(
            r"const additionalUnit2Section2Part1ExerciseReferences107 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[107\]', references.group(1)))
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(ids), 27)
        self.assertTrue(ids <= card_ids)
        self.assertTrue(set(expected) <= ids)
        self.assertIn("additionalUnit2Section2Part1ExerciseReferences107[id]", source)

    def test_unit_two_section_two_p109_exercises_map_visible_vocabulary_without_answers(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p109-charity": ("to give in charity", "تَصَدَّقُ"),
            "u2s2-ex-p109-umar": ("Umar", "عُمَرَ"),
            "u2s2-ex-p109-iblis": ("Iblis", "إِبْلِيسَ"),
            "u2s2-ex-p109-talha": ("Talha", "طَلْحَةَ"),
            "u2s2-ex-p109-zubayr": ("Zubayr", "زُبَيْرًا"),
        }
        actual = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u2s2-ex-p109-[^\"]+)",\s*2,\s*"Section 2, Part 1 Exercise (?:27|28)",\s*109,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        self.assertEqual(actual, expected)
        references = re.search(
            r"const additionalUnit2Section2Part1ExerciseReferences109 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[109\]', references.group(1)))
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(ids), 67)
        self.assertTrue(ids <= card_ids)
        self.assertTrue(set(expected) <= ids)
        self.assertIn("additionalUnit2Section2Part1ExerciseReferences109[id]", source)
        self.assertNotIn('card("u2s2-ex-p109-answer', source, "Do not infer or add answers to blank exercise items.")

    def test_unit_two_section_two_part_two_p111_exercise_reuses_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit2Section2Part2ExerciseReferences111 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[111\]', references.group(1)))
        expected_occurrences = [
            "u2v-return", "u2s2-hajj",
            "u2v-envy", "u2s1p2-p67-enemy",
            "u2v-just", "u1n-king",
            "u2v-umrah", "u1n-aunt-maternal",
            "u2v-lecture", "u1n-imam",
            "u2v-write-prescribe", "u1n-child-son", "u2s2-lesson",
            "u2v-understand", "u1n-student-m", "u2s2-lesson",
            "u2v-recite-clearly", "u2s2-ex-p100-qurra", "u2s1p2-p79-quran",
            "u2v-memorise-protect", "u2s2-ex-p89-ahmad", "u2s2-part",
            "u2v-buy", "u1n-mother", "u2s2-litre", "u2s2-milk",
            "u2v-put", "u1n-student-f", "u1n-book",
            "u2s2-scale", "u2s2-ex-p107-filled", "u2s2-good-deed",
        ]
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(expected_occurrences), 32)
        self.assertEqual(ids, set(expected_occurrences))
        self.assertEqual(len(ids), 31, "The lesson noun occurs twice but should keep one canonical card.")
        self.assertTrue(ids <= card_ids)
        self.assertIn("additionalUnit2Section2Part2ExerciseReferences111[id]", source)
        self.assertIn("Exercise 1, p. 111, uses the passive future سَيُحْسَدُ", source)
        self.assertNotIn('card("u2s2-ex-p111-answer', source, "Do not add answers to the source exercise.")

    def test_unit_two_section_two_part_two_p113_exercise_uses_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit2Section2Part2ExerciseReferences113 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[113\]', references.group(1)))
        expected = {
            "u2v-favour", "u2s2-ex-p105-allah", "u2v-know", "u1-come",
            "u2s1p2-p78-light", "u2s2-bearer", "u1n-messenger", "u2s2-insight",
            "u2s2-clear-proof", "u2s2-truth", "u2s1p2-p78-proof", "u2v-succeed",
            "u1n-believer", "u2v-memorise-protect", "u1n-child-son",
            "u2s1p2-p79-quran", "u2s2-admonition",
        }
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(ids, expected)
        self.assertTrue(ids <= card_ids)
        self.assertIn("جَاءَ / جَاءَتْ", source)
        self.assertIn("additionalUnit2Section2Part2ExerciseReferences113[id]", source)
        self.assertNotIn('card("u2s2-ex-p113-answer', source, "Do not add answers to the source exercise.")

    def test_unit_two_section_two_part_two_p115_exercise_maps_vocabulary_and_all_form(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit2Section2Part2ExerciseReferences115 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[115\]', references.group(1)))
        expected = {
            "u1v-believe", "u1n-people", "u2v-memorise-protect", "u2s1p2-p79-quran",
            "u2v-succeed", "u2s2-god-fearing", "u1-resurrect", "u2s2-ex-p105-allah",
            "u1n-servant", "u1-ask", "u2v-just", "u1n-king", "u1-travel", "u1n-man",
            "u2s2-tomorrow", "u1-help", "u1n-believer", "u2v-collect", "u2s2-ex-p115-all",
            "u1-provide", "u1n-garden-heaven", "u2v-increase-zada", "u2v-obey",
            "u1n-muslim", "u1n-messenger", "u1-forgive", "u2s2-sins", "u2s2-polytheism",
            "u1n-child-son", "u1-fast", "u3s1-ramadhan", "u2v-hope-reward",
        }
        occurrences = [
            ["u1v-believe", "u1n-people"],
            ["u2v-memorise-protect", "u2s1p2-p79-quran"],
            ["u2v-succeed", "u2s2-god-fearing"],
            ["u1-resurrect", "u2s2-ex-p105-allah", "u1n-servant"],
            ["u1-ask", "u2s2-ex-p105-allah", "u1n-servant"],
            ["u2v-just", "u1n-king", "u2v-just"],
            ["u1-travel", "u1n-man", "u2s2-tomorrow"],
            ["u1-help", "u2s2-ex-p105-allah", "u1n-believer"],
            ["u2v-collect", "u2s2-ex-p105-allah", "u1n-servant", "u2s2-ex-p115-all"],
            ["u1-provide", "u2s2-ex-p105-allah", "u1n-believer", "u1n-garden-heaven"],
            ["u2v-increase-zada", "u2s2-ex-p105-allah", "u1n-believer", "u1v-believe"],
            ["u2v-obey", "u1n-muslim", "u1n-messenger"],
            ["u1-forgive", "u2s2-ex-p105-allah", "u2s2-sins", "u2s2-polytheism"],
            ["u2v-memorise-protect", "u1n-child-son", "u2s1p2-p79-quran"],
            ["u1-fast", "u1n-muslim", "u3s1-ramadhan", "u2v-hope-reward"],
        ]
        occurrence_ids = [card_id for item in occurrences for card_id in item]
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(ids, expected)
        self.assertEqual(len(occurrence_ids), 47)
        self.assertEqual(set(occurrence_ids), ids)
        self.assertTrue(ids <= card_ids)
        self.assertIn('card("u2s2-ex-p115-all", 2, "Section 2, Part 2 Exercise 3", 115, "all, altogether", "جَمِيعًا")', source)
        self.assertIn("Its English gloss is course-provided because the exercise supplies no translation.", source)
        self.assertIn("additionalUnit2Section2Part2ExerciseReferences115[id]", source)
        self.assertNotIn('card("u2s2-ex-p115-answer', source, "Do not add answers to the source exercise.")

    def test_unit_two_section_two_part_two_p118_exercises_reuse_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit2Section2Part2ExerciseReferences118 = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        ids = set(re.findall(r'"([^\"]+)": \[118\]', references.group(1)))
        exercise_occurrences = [
            # Exercise 5: translate, 12 source prompts.
            ["u2v-call-supplicate", "u2s2-ex-p105-allah", "u1n-muslim"],
            ["u2v-fear-khafa", "u2s2-ex-p105-allah", "u2s2-god-fearing"],
            ["u2s2-door", "u2v-open", "u1n-mother"],
            ["u2s2-ex-p118-reality", "u2v-manufacture", "u2s2-ex-p118-merchant"],
            ["u1-fast", "u2s2-yesterday", "u1n-mother"],
            ["u2s2-reward", "u2v-hope-raja", "u1n-woman"],
            ["u1n-messenger", "u2v-reject", "u1n-nation"],
            ["u2s2-lesson", "u2v-write-prescribe", "u1n-student-f"],
            ["u2s2-hereafter", "u2v-hope-raja", "u2s2-god-fearing"],
            ["u2s2-thawab", "u2v-hope-raja", "u2s2-ex-p102-believers-f"],
            ["u1n-messenger", "u2v-obey", "u1n-muslim"],
            ["u1n-believer", "u2v-promise", "u2s2-ex-p105-allah", "u1n-garden-heaven"],
            # Exercise 6: front the underlined item, 12 source prompts.
            ["u2v-lecture", "u1n-imam", "u2s2-ex-p105-standing"],
            ["u2v-lecture", "u1n-imam", "u2s2-ex-p105-standing"],
            ["u1-absent", "u1n-student-m", "u2s2-day"],
            ["u1-absent", "u1n-student-m", "u2s2-day"],
            ["u1-fast", "u1n-muslim", "u3s1-ramadhan"],
            ["u1-fast", "u1n-muslim", "u3s1-ramadhan"],
            ["u2s1p2-p75-mercy", "u2s2-rich", "u1n-weak"],
            ["u2v-leave", "u2s2-ex-p88-zaynab", "u3s1-prayer"],
            ["u2v-send", "u2s2-ex-p105-allah", "u1n-prophet"],
            ["u2v-memorise-protect", "u2s2-ex-p109-talha", "u2s2-part"],
            ["u1-forgive", "u2s2-ex-p105-allah", "u2s2-polytheism"],
            ["u2v-put", "u2s2-ex-p88-zaynab", "u2s2-bag"],
        ]
        occurrence_ids = [card_id for prompt in exercise_occurrences for card_id in prompt]
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        self.assertEqual(len(exercise_occurrences), 24)
        self.assertEqual(len(occurrence_ids), 73)
        self.assertEqual(ids, set(occurrence_ids))
        self.assertEqual(len(ids), 51)
        self.assertTrue(ids <= card_ids)
        self.assertIn('card("u2s2-ex-p118-reality", 2, "Section 2, Part 2 Exercise 5", 118, "reality, truth", "الْحَقِيقَةَ")', source)
        self.assertIn('card("u2s2-ex-p118-merchant", 2, "Section 2, Part 2 Exercise 5", 118, "merchant, trader", "التَّاجِرُ")', source)
        self.assertIn("Exercise 6, p. 118, uses the dual accusative/genitive جُزْأَيْنِ", source)
        self.assertIn("additionalUnit2Section2Part2ExerciseReferences118[id]", source)
        self.assertNotIn('card("u2s2-ex-p118-answer', source, "Do not add answers to the source exercise.")

    def test_unit_two_section_two_part_two_p119_to_p124_exercise_lexicon_matches_printed_pages(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        # Each row lists content-word card IDs in the order encountered in one printed prompt.
        # Function words and the exercise sentences themselves are intentionally not stored.
        exercises_by_page = {
            119: [
                ["u2s2-ex-p91-muhammad", "u1n-servant"],
                ["u1v-wake", "u1n-child-son"],
                ["u1-ask", "u1n-people", "u2s2-ex-p105-allah"],
                ["u1-sleep", "u1n-man", "u1n-night"],
                ["u1-absent", "u2s2-ex-p88-zaynab", "u2s2-day"],
                ["u1-fast", "u1n-child-f", "u2s2-day"],
                ["u2v-lecture", "u1n-imam", "u2s2-ex-p105-standing"],
                ["u2v-perform-salah", "u1n-messenger", "u2v-humble"],
                ["u2v-increase-izdad", "u2s1p2-p70-ex-disbelieving", "u1-disbelieve"],
                ["u2v-open", "u1n-daughter", "u2s2-window"],
                ["u2v-perform-salah", "u1n-daughter", "u2v-hope-reward"],
                ["u1-make", "u2s2-ex-p105-allah", "u2s2-ex-p91-muhammad"],
            ],
            120: [
                ["u1-forgive", "u2s2-sins", "u2s2-ex-p105-allah"],
                ["u2v-know", "u2s2-hour", "u2s2-ex-p105-allah"],
                ["u2v-memorise-protect", "u1n-child-son", "u2s2-part"],
                ["u2v-know", "u2s2-ex-p120-unseen", "u2s2-ex-p105-allah"],
                ["u1v-eat", "u2s1p2-ex-75-fasting", "u1n-night"],
                ["u5s3-compulsory", "u1-die", "u1n-believer"],
                ["u2v-know", "u2s2-ex-p105-allah", "u1n-muslim"],
                ["u1-travel", "u2s2-yesterday", "u1n-man"],
                ["u1-oppress", "u1n-people", "u1n-king"],
                ["u2v-perform-salah", "u1n-sitting", "u2s1p2-p67-sick"],
                ["u1-fast", "u3s1-ramadhan", "u1n-muslim"],
                ["u2v-recite-clearly", "u2s1p2-p79-quran", "u2s2-ex-p100-qurra"],
                ["u1n-world", "u2s2-ex-p107-filled", "u1-unaware"],
                ["u2v-fill", "u2s2-ex-p100-dhalimun", "u2s2-scale", "u2s2-evil-deed"],
            ],
            121: [
                ["u1-die", "u1n-child-f"],
                ["u2s2-ex-p122-succeed", "u2s2-ex-p102-believers-f"],
                ["u1v-eat", "u2s2-meat", "u1n-daughter"],
                ["u2v-memorise-protect", "u2s1p2-p79-quran", "u1n-sister"],
                ["u2v-fear-khafa", "u2s2-ex-p105-allah", "u2s2-ex-p88-muslim-women"],
                ["u2v-hope-reward", "u2s2-thawab", "u2s1p2-ex-75-fasting"],
            ],
            122: [
                ["u1v-eat", "u2s2-ex-p89-ahmad"],
                ["u1v-eat", "u1n-people", "u2s2-ex-p89-ahmad"],
                ["u1-forgive", "u2s2-sins", "u2s2-ex-p105-allah"],
                ["u1-forgive", "u2s2-sins", "u2s2-polytheism"],
                ["u1n-child-son", "u2s2-ex-p105-standing", "u2s2-ex-p89-ahmad"],
                ["u1n-child-son", "u2s2-ex-p105-standing"],
                ["u2v-memorise-protect", "u2s1p2-p79-quran", "u1n-daughter"],
                ["u2v-memorise-protect", "u1n-daughter", "u2s1p2-p79-quran", "u2s2-part"],
                ["u1v-wake", "u2s2-ex-p88-fatima"],
                ["u1v-wake", "u1n-daughter", "u2s2-ex-p88-fatima"],
                ["u1-fast", "u2s1p2-p67-sick", "u3s1-ramadhan", "u2s2-day"],
                ["u1-fast", "u2s1p2-p67-sick", "u3s1-ramadhan", "u2s2-day"],
            ],
            123: [
                ["u2s2-ex-p100-zayd", "u1n-servant"],
                ["u2s2-thing", "u2s2-human"],
                ["u2s2-ex-p95-kaaba", "u1n-house"],
                ["u2s2-ex-p89-khalid", "u1n-teacher-m"],
                ["u2s1p2-p79-quran", "u2s2-insight"],
                ["u2s2-ex-p88-provide", "u1n-servant", "u2s2-ex-p105-allah"],
                ["u1v-eat", "u2s2-ex-p88-fatima", "u2s1p2-p67-date"],
                ["u1-fast", "u2s2-day", "u2s2-ex-p89-ahmad"],
                ["u1n-child-son", "u1n-sitting"],
                ["u2s2-god-fearing", "u1n-truthful"],
                ["u2s1p2-ex-75-liar", "u2v-say", "u1-lie"],
                ["u1n-book", "u2s2-ex-p107-filled", "u2s2-wisdom"],
                ["u2s2-ex-p123-tend", "u2s2-ex-p107-hypocrites"],
                ["u2s1p2-p67-tired"],
                ["u1n-thankful"],
                ["u1v-smile", "u2s1p2-ex-76-summer"],
                ["u1-sleep", "u1n-child-f", "u1n-night"],
                ["u2v-open", "u1n-man", "u2s2-window"],
                ["u1n-grandmother", "u1n-sincere"],
                ["u1n-uncle-paternal", "u1n-hardworking"],
                ["u1-thirsty", "u1n-grandfather", "u2s2-now"],
                ["u1-absent", "u2s2-ex-p88-fatima", "u2s2-day"],
            ],
            124: [
                ["u2v-cure", "u2s2-ex-p105-allah"],
                ["u1n-mother", "u2s2-one"],
                ["u2v-cry", "u1n-child-m"],
                ["u1-patient", "u1n-mother"],
                ["u1n-messenger", "u2s2-human"],
                ["u1n-prophet", "u1n-servant"],
                ["u1-travel", "u1n-man"],
                ["u2s2-ex-p91-isa", "u1n-messenger"],
                ["u2s2-devil", "u2s1p2-p67-enemy"],
                ["u2s2-ex-p88-provide", "u1n-servant", "u2s2-ex-p105-allah"],
                ["u2s1p2-p70-idol", "u2s2-stone"],
                ["u1-worship", "u1n-muslim", "u2s2-ex-p105-allah"],
                ["u2v-know", "u2s2-ex-p105-allah", "u1n-believer"],
                ["u1-absent", "u2s2-ex-p88-khadija", "u2s2-day"],
                ["u1-ask", "u1n-man", "u2s2-ex-p105-allah", "u2s2-knowledge"],
                ["u1-worship", "u2s2-ex-p102-believers-f", "u2v-hope-desire"],
                ["u1-fast", "u3s1-ramadhan", "u1n-muslim"],
                ["u2v-fill", "u2s2-ex-p100-dhalimun", "u2s2-scale", "u2s2-evil-deed"],
            ],
        }
        card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        total_occurrences = 0
        total_unique_by_page = 0
        for page, prompts in exercises_by_page.items():
            block = re.search(
                rf"const additionalUnit2Section2Part2ExerciseReferences{page} = \{{(.*?)\n\}};",
                source,
                re.S,
            )
            self.assertIsNotNone(block, f"Missing source crosswalk for p. {page}.")
            mapped = set(re.findall(rf'"([^\"]+)": \[{page}\]', block.group(1)))
            occurrence_ids = [card_id for prompt in prompts for card_id in prompt]
            expected_ids = set(occurrence_ids)
            self.assertEqual(len(prompts), {119: 12, 120: 14, 121: 6, 122: 12, 123: 22, 124: 18}[page])
            self.assertEqual(mapped, expected_ids, f"Incorrect vocabulary crosswalk on p. {page}.")
            self.assertTrue(mapped <= card_ids)
            total_occurrences += len(occurrence_ids)
            total_unique_by_page += len(mapped)
        self.assertEqual(total_occurrences, 226)
        self.assertEqual(total_unique_by_page, 185)
        self.assertIn('card("u2s2-ex-p122-succeed", 2, "Section 2, Part 2 Exercise 9", 121, "to succeed, prosper", "يَفْلَحُ")', source)
        self.assertIn('card("u2s2-ex-p120-unseen", 2, "Section 2, Part 2 Exercise 8", 120, "the unseen, the unseen realm", "الْغَيْبَ")', source)
        self.assertIn('card("u2s2-ex-p123-tend", 2, "Section 2, Part 2 Exercise 12", 123, "to tend, observe, take care of", "يُرَاعِي")', source)
        self.assertNotIn('card("u2s2-ex-p122-answer', source, "Do not add answers to the source exercise.")
        note_block = source.split("const additionalFstuVocabularyNotes = {", 1)[1].split("};", 1)[0]
        note_ids = re.findall(r'^\s*"([^\"]+)":', note_block, re.M)
        self.assertEqual(len(note_ids), len(set(note_ids)), "Source notes must not silently override earlier notes.")

    def test_unit_two_section_two_revision_exercises_p128_p129_map_to_canonical_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_page = {
            128: {
                "u1-drink", "u1n-water", "u2s2-ex-p88-fatima", "u2s2-ex-p89-khalid",
                "u2s2-ex-p100-zayd", "u1n-patient", "u1-fast", "u2s1p2-ex-75-fasting",
                "u2s2-yesterday", "u2s2-day", "u2s2-tomorrow", "u2v-hope-reward",
                "u3s1-ramadhan", "u1n-man", "u2s2-ex-p89-ahmad", "u2s2-ex-p88-zaynab",
                "u2s2-ex-p91-muhammad", "u2s2-rev-p128-safiya", "u2s1p2-ex-75-liar",
                "u1-lie", "u1n-child-f", "u1n-daughter", "u2v-increase-izdad",
            },
            129: {
                "u1-create", "u1n-garden-heaven", "u1-travel", "u1n-father", "u1-sleep",
                "u2s2-ex-p88-khadija", "u1-oppress", "u1n-king", "u1-help", "u1n-muslim",
                "u2v-do-work", "u1n-people", "u1n-night", "u2v-collect", "u1n-servant",
                "u2s2-ex-p105-allah", "u1n-sky", "u1-ask", "u1n-man", "u2s2-knowledge",
                "u1-loss", "u2s2-ex-p100-dhalimun", "u1n-world", "u2s2-ex-p107-filled",
                "u2v-increase-zada", "u2s1p2-p79-quran", "u1n-believer", "u2v-hope-desire",
                "u2v-lecture", "u1n-imam", "u2s2-ex-p105-standing", "u2v-enter",
                "u1n-daughter", "u2s2-now", "u2v-kill", "u2s1p2-p80-wronged", "u1-absent",
                "u1n-student-m", "u2s2-day", "u1n-student-f", "u1-truthful",
                "u2v-misguide", "u2s2-devil", "u1n-school", "u2s2-evening",
                "u2s1p2-p75-mercy", "u1n-mother", "u2v-leave", "u2s2-rich", "u2s2-sins",
                "u2v-take-seize", "u1n-child-son", "u2s2-apple", "u2v-disobey", "u2v-obey",
                "u1n-teacher-f", "u2v-fear-khafa", "u2v-come-out", "u2s2-ex-p88-fatima",
            },
        }
        all_card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        for page, expected in expected_by_page.items():
            map_name = f"additionalUnit2Section2RevisionExerciseReferences{page}"
            match = re.search(rf"const {map_name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(match, f"Missing revision exercise crosswalk for p. {page}.")
            mapped = set(re.findall(rf'"([^\"]+)": \[{page}\]', match.group(1)))
            self.assertEqual(mapped, expected, f"Unexpected canonical vocabulary links on p. {page}.")
            self.assertTrue(mapped <= all_card_ids)
            self.assertIn(f"{map_name}[id]", source)
            if page == 129:
                self.assertIn('"u1-truthful": [129]', match.group(1))
                self.assertNotIn('"u2s2-ex-p109-charity": [129]', match.group(1))
        self.assertIn('card("u2s2-rev-p128-safiya", 2, "Section 2 Revision Exercise 3", 128, "Safiyyah (Safiya)", "صَفِيَّةُ")', source)
        self.assertIn("course-provided identification because the source exercise supplies no translation.", source)
        self.assertIn('card("u1-truthful", 1, "Summary", 59, "to tell the truth", "صَدَقَ، يَصْدُقُ، صِدْقًا")', source)

    def test_unit_two_section_two_p88_exercise_lexicon_adds_only_unmapped_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-ex-p88-provide": ("to provide sustenance", "يَرْزُقُ"),
            "u2s2-ex-p88-provision": ("provision, sustenance", "الرِّزْقَ"),
            "u2s2-ex-p88-send-forth": ("to send forth, raise", "بَعَثَ"),
            "u2s2-ex-p88-make": ("to make", "جَعَلَ"),
            "u2s2-ex-p88-eat": ("to eat", "أَكَلَ"),
            "u2s2-ex-p88-drink": ("to drink", "تَشْرَبُ"),
            "u2s2-ex-p88-create": ("to create", "خَلَقَ"),
            "u2s2-ex-p88-help": ("to help, support", "نَصَرَتْ"),
            "u2s2-ex-p88-oppress": ("to wrong, oppress", "يَظْلِمُ"),
            "u2s2-ex-p88-recognize": ("to know, recognize", "تَعْرِفُ"),
            "u2s2-ex-p88-read": ("to read, recite", "قَرَأَتْ"),
            "u2s2-ex-p88-hear": ("to hear", "تَسْمَعْ"),
            "u2s2-ex-p88-see": ("to see", "رَأَى"),
            "u2s2-ex-p88-pharaoh": ("Pharaoh", "فِرْعَوْنُ"),
            "u2s2-ex-p88-fatima": ("Fatima", "فَاطِمَةُ"),
            "u2s2-ex-p88-zaynab": ("Zaynab", "زَيْنَبَ"),
            "u2s2-ex-p88-khadija": ("Khadijah", "خَدِيجَةُ"),
            "u2s2-ex-p88-muslim-women": ("Muslim women", "الْمُسْلِمَاتُ"),
        }
        rows = re.findall(
            r'card\("(u2s2-ex-p88-[^"]+)",\s*2,\s*"Section 2, Part 1 Exercise 5",\s*88,\s*"([^"]*)",\s*"([^"]*)"\)',
            source,
        )
        self.assertEqual({card_id: (english, arabic) for card_id, english, arabic in rows}, expected)
        for card_id in expected:
            self.assertIn(f'"{card_id}": "The source uses', source)
        self.assertEqual(len(rows), 18)
        self.assertIn("English gloss is course-provided because the exercise supplies no translation.", source)

    def test_unit_two_section_one_p70_exercise_lexicon_reuses_cards_and_adds_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        exercise_cards = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[0].startswith("u2s1p2-p70-ex-") and row[4] == "70"
        }
        self.assertEqual(
            exercise_cards,
            {
                "u2s1p2-p70-ex-disbelieving": ("disbelievers (masculine plural)", "كَافِرِينَ"),
                "u2s1p2-p70-ex-slaves": ("the slaves", "الْعَبِيدُ"),
                "u2s1p2-p70-ex-unjust": ("unjust (masculine plural)", "ظَالِمِينَ"),
                "u2s1p2-p70-ex-absent": ("absent (masculine plural)", "غَائِبُونَ"),
                "u2s1p2-p70-ex-present": ("present (masculine plural)", "حَاضِرُونَ"),
            },
        )
        references = re.search(
            r"const additionalUnit2Section1ExerciseVocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [int(page) for page in pages.split(",")]
            for card_id, pages in re.findall(r'"([^\"]+)"\s*:\s*\[([0-9, ]+)\]', references.group(1))
        }
        expected_ids = {
            "u2s1-house", "u2s1-old", "u1n-water", "u2s1-cold", "u1n-imam",
            "u2s1p2-p67-sick", "u1n-brother", "u2s1p2-p67-short", "u1n-nation",
            "u1n-prophet", "u1n-student-m", "u1n-patient", "u1n-pen", "u2s1-new",
            "u1n-teacher-m", "u1n-transgressor", "u2s2-thing", "u1n-moon", "u1n-star",
            "u2s1-big", "u1n-book", "u1n-grandfather", "u1n-mountain", "u2s1-small",
            "u1n-uncle-paternal", "u1n-guest", "u1n-sincere", *exercise_cards.keys(),
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertTrue(all(pages == [70] for pages in mapped.values()))
        self.assertTrue(set(mapped) <= {row[0] for row in rows})
        for card_id in exercise_cards:
            self.assertIn(f'"{card_id}": "The source uses', source)
        self.assertIn("English gloss is course-provided because the exercise supplies no translation", source)

    def test_unit_two_section_one_exercises_71_72_74_75_76_77_reuse_and_add_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        rows = re.findall(
            r'card\("([^\"]+)",\s*(\d+),\s*(?:"([^\"]+)"|(\d+)),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
            source,
        )
        new_cards = {
            row[0]: (row[5], row[6])
            for row in rows
            if row[0].startswith("u2s1p2-ex-") and row[4] in {"71", "72", "74", "75", "76"}
        }
        self.assertEqual(new_cards, {
            "u2s1p2-ex-71-plants": ("the plants (feminine plural)", "النَّبَاتَاتُ"),
            "u2s1p2-ex-72-parents": ("the parents (dual)", "الْوَالِدَانِ"),
            "u2s1p2-ex-75-player": ("the player", "لَاعِبٌ"),
            "u2s1p2-ex-75-fasting": ("fasting (masculine singular)", "صَائِمٌ"),
            "u2s1p2-ex-75-liar": ("liar", "كَاذِبٌ"),
            "u2s1p2-ex-74-noah": ("Noah", "نُوحٌ"),
            "u2s1p2-ex-76-summer": ("summer", "صَيْفٌ"),
        })
        references = re.search(
            r"const additionalUnit2Section1ExerciseVocabularyReferences71to77 = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: tuple(int(page) for page in pages.split(","))
            for card_id, pages in re.findall(r'"([^\"]+)": \[([\d, ]+)\]', references.group(1))
        }
        self.assertEqual(len(mapped), 72)
        self.assertEqual(
            Counter(page for pages in mapped.values() for page in pages),
            Counter({71: 21, 72: 20, 74: 36, 75: 7, 76: 29, 77: 31}),
        )
        self.assertEqual(
            {card_id for card_id, pages in mapped.items() if 74 in pages},
            {
                "u1n-prophet", "u2s2-day", "u2s1p2-p67-long", "u1n-year", "u1n-nation",
                "u2s1p2-p70-ex-disbelieving", "u2s1p2-p79-quran", "u1n-truthful", "u2s2-devil",
                "u2s1p2-ex-75-liar", "u2s1p2-p67-punishment", "u2s1p2-p67-severe",
                "u1n-aunt-maternal", "u2s1p2-p67-short", "u1n-daughter", "u2s1-weak",
                "u2s1p2-p67-date", "u2s1p2-p67-sweet", "u1n-muslim", "u1n-water", "u2s1-cold",
                "u2s1-strong", "u1n-uncle-paternal", "u2s1p2-p70-ex-absent", "u1n-imam",
                "u1n-book", "u2s1p2-p70-far", "u2s1-school", "u2s1p2-p70-close",
                "u2s1p2-ex-71-plants", "u1n-child-m", "u2s1p2-p70-ex-present", "u1n-night",
                "u2s1p2-p67-enemy", "u1n-sister", "u1n-patient",
            },
        )
        self.assertEqual(
            {card_id for card_id, pages in mapped.items() if 76 in pages},
            {
                "u2s1p2-p75-merciful", "u2s2-devil", "u2s1p2-p67-enemy", "u2s1p2-p75-forgiving",
                "u2s1p2-p75-all-hearing", "u2s1p2-p75-all-knowing", "u2s1p2-p75-off-pardoning",
                "u2s1-strong", "u2s1p2-p67-punishment", "u2s1p2-p67-severe", "u1n-night",
                "u2s1p2-p67-long", "u1n-man", "u1n-truthful", "u1n-chapter", "u2s1p2-p67-short",
                "u1n-drink", "u2s1p2-p67-tasty", "u2s1p2-ex-76-summer", "u2s1p2-p67-lazy",
                "u2s1p2-ex-75-liar", "u1n-sister", "u2s1p2-p67-active", "u2s1p2-p67-date",
                "u2s1p2-p67-sweet", "u1n-pious", "u1n-thankful", "u1n-muslim",
                "u2s1p2-ex-75-fasting",
            },
        )
        self.assertEqual(
            {card_id for card_id, pages in mapped.items() if 77 in pages},
            {
                "u2s1p2-p67-date", "u2s1p2-p67-sweet", "u2s1p2-p67-tasty", "u2s1p2-p70-close",
                "u2s1p2-p70-far", "u2s1-small", "u2s1-mosque", "u2s1-big", "u2s1p2-p67-long",
                "u2s1p2-p67-short", "u2s1-old", "u2s1-new", "u2s1p2-p67-punishment",
                "u2s1p2-p67-severe", "u2s2-devil", "u2s1p2-p67-enemy", "u2s1p2-ex-76-summer",
                "u1n-muslim", "u1n-woman", "u1n-believer", "u1n-sister", "u2s1p2-p67-sick",
                "u1n-mother", "u2s1p2-ex-75-fasting", "u1n-child-son", "u1n-hardworking",
                "u1n-aunt-maternal", "u1n-patient", "u1n-daughter", "u2s1-weak", "u1n-guest",
            },
        )
        self.assertEqual(mapped["u2s1p2-ex-75-liar"], (71, 72, 74, 76))
        self.assertEqual(mapped["u2s1p2-ex-76-summer"], (76, 77))
        source_ids = {row[0] for row in rows}
        self.assertTrue(set(mapped) <= source_ids)
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "The source uses', source)
        self.assertIn("The source uses لِلَّاعِبِ", source)
        self.assertIn("The source uses نُوحًا in Exercise 12, p. 74", source)
        self.assertIn("The source uses الصَّيْفُ in Exercise 16, p. 76", source)
        self.assertIn("related forms occur as كَاذِبِينَ on p. 71", source)
        self.assertIn("English gloss is course-provided because the exercise supplies no translation", source)

    def test_unit_one_part_one_vocabulary_boxes_reuse_summary_ids(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit1Part1VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = {key: int(page) for key, page in re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1))}
        page_20 = {
            "u1n-child-m", "u1n-pen", "u1n-book", "u1n-chair", "u1n-teacher-m", "u1n-teacher-f",
            "u1n-desk", "u1n-prophet", "u1n-imam", "u1n-woman", "u1n-garden-heaven", "u1n-lord",
            "u1n-man", "u1n-messenger", "u1n-student-m", "u1n-student-f",
        }
        page_25 = {
            "u1n-transgressor", "u1n-hardworking", "u1n-sincere", "u1n-muslim", "u1n-believer",
            "u1n-sitting", "u1n-thankful", "u1n-patient", "u1n-truthful", "u1n-pious",
        }
        page_22 = {
            "u1n-aunt-maternal", "u1n-year", "u1n-child-f", "u1n-uncle-paternal", "u1n-night",
            "u1n-sister", "u1n-mother", "u1n-daughter", "u1n-grandfather", "u1n-grandmother",
        }
        page_29 = {"u1n-paper", "u1n-school", "u1n-thing", "u1n-scholar"}
        page_26 = {
            "u1n-servant", "u1n-father", "u1n-nation", "u1n-brother", "u1n-people",
            "u1n-mountain", "u1n-star", "u1n-chapter", "u1n-child-son", "u1n-guest",
        }
        self.assertEqual({key for key, page in mapped.items() if page == 26}, page_26)
        self.assertEqual({key for key, page in mapped.items() if page == 20}, page_20)
        self.assertEqual({key for key, page in mapped.items() if page == 25}, page_25)
        self.assertEqual({key for key, page in mapped.items() if page == 22}, page_22)
        self.assertEqual({key for key, page in mapped.items() if page == 29}, page_29)
        for card_id in page_20 | page_22 | page_25 | page_26 | page_29:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
        canonical_cards = {
            card_id: (english, arabic)
            for card_id, _unit, _location, _location_number, _page, english, arabic in re.findall(
                r'card\("([^"]+)",\s*(\d+),\s*(?:"([^"]+)"|(\d+)),\s*(\d+),\s*"([^"]*)",\s*"([^"]*)"\)',
                source,
            )
        }
        self.assertEqual(
            {card_id: canonical_cards[card_id] for card_id in page_20},
            {
                "u1n-child-m": ("child", "طِفْل ج أَطْفَال"),
                "u1n-pen": ("pen", "قَلَم ج أَقْلَام"),
                "u1n-book": ("book", "كِتَاب ج كُتُب"),
                "u1n-chair": ("chair", "كُرْسِيّ ج كَرَاسِيّ"),
                "u1n-teacher-m": ("teacher", "مُعَلِّم ج مُعَلِّمُون"),
                "u1n-teacher-f": ("teacher", "مُعَلِّمَة ج مُعَلِّمَات"),
                "u1n-desk": ("desk", "مَكْتَب ج مَكَاتِب"),
                "u1n-prophet": ("prophet", "نَبِيّ ج أَنْبِيَاء، نَبِيُّون"),
                "u1n-imam": ("imam, leader", "إِمَام ج أَئِمَّة"),
                "u1n-woman": ("woman", "اِمْرَأَة ج نِسَاء، نِسْوَة"),
                "u1n-garden-heaven": ("garden, heaven", "جَنَّة ج جَنَّات"),
                "u1n-lord": ("lord, nourisher", "رَبّ ج أَرْبَاب"),
                "u1n-man": ("man", "رَجُل ج رِجَال"),
                "u1n-messenger": ("messenger", "رَسُول ج رُسُل"),
                "u1n-student-m": ("student", "طَالِب ج طُلَّاب"),
                "u1n-student-f": ("student", "طَالِبَة ج طَالِبَات"),
            },
        )
        self.assertEqual(
            {card_id: canonical_cards[card_id] for card_id in page_22},
            {
                "u1n-aunt-maternal": ("aunt (mother’s sister)", "خَالَة ج خَالَات"),
                "u1n-year": ("year", "سَنَة ج سَنَوَات، سِنُون"),
                "u1n-child-f": ("child", "طِفْلَة ج أَطْفَال"),
                "u1n-uncle-paternal": ("uncle (father’s brother)", "عَمّ ج أَعْمَام"),
                "u1n-night": ("night", "لَيْلَة، لَيْل ج لَيَالٍ"),
                "u1n-sister": ("sister", "أُخْت ج أَخَوَات"),
                "u1n-mother": ("mother", "أُمّ ج أُمَّهَات"),
                "u1n-daughter": ("daughter", "بِنْت ج بَنَات"),
                "u1n-grandfather": ("grandfather", "جَدّ ج أَجْدَاد"),
                "u1n-grandmother": ("grandmother", "جَدَّة ج جَدَّات"),
            },
        )
        self.assertEqual(
            {card_id: canonical_cards[card_id] for card_id in page_25 - {"u1n-transgressor"}},
            {
                "u1n-hardworking": ("hardworking", "مُجْتَهِد ج وَن"),
                "u1n-sincere": ("sincere", "مُخْلِص ج وَن"),
                "u1n-muslim": ("Muslim", "مُسْلِم ج وَن"),
                "u1n-believer": ("believer", "مُؤْمِن ج وَن"),
                "u1n-sitting": ("sitting", "جَالِس ج وَن"),
                "u1n-thankful": ("thankful", "شَاكِر ج وَن"),
                "u1n-patient": ("patient", "صَابِر ج وَن"),
                "u1n-truthful": ("truthful", "صَادِق ج وَن"),
                "u1n-pious": ("pious", "صَالِح ج وَن"),
            },
        )
        self.assertIn('card("u1n-school", 1, "Summary", 58, "school, place of study", "مَدْرَسَة ج مَدَارِس")', source)
        self.assertIn("The p. 20 list prints the plural forms in the order نِسْوَة، نِسَاء.", source)
        self.assertIn("The p. 25 table gives فَاسِق ج وَن; the p. 58 summary separately lists فَاسِق ج فُسَّاق.", source)

    def test_unit_one_p21_arab_usage_feminine_examples_reuse_summary_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit1FeminineUsageReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = {card_id: tuple(int(page) for page in pages.split(",")) for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))}
        expected = {
            "u1n-earth": ("earth", "أَرْض ج أَرْضُون (مت)"),
            "u1n-world": ("world", "دُنْيَا (مت)"),
            "u1n-foot": ("foot", "رِجْل ج أَرْجُل (مت)"),
            "u1n-wind": ("wind", "رِيح ج رِيَاح (مت)"),
            "u1n-sky": ("sky", "سَمَاء ج سَمَاوَات (مت)"),
            "u1n-sun": ("sun", "شَمْس ج شُمُوس (مت)"),
            "u1n-eye-spring": ("eye, spring", "عَيْن ج أَعْيُن، عُيُون (مت)"),
            "u1n-fire": ("fire", "نَار ج نِيرَان (مت)"),
            "u1n-soul": ("soul", "نَفْس ج نُفُوس، أَنْفُس (مت)"),
            "u1n-hand": ("hand", "يَد ج أَيْدٍ، أَيَادٍ (مت)"),
        }
        self.assertEqual(mapped, {card_id: (21,) for card_id in expected})
        source_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("([^"]+)",\s*1,\s*"Summary",\s*(?:57|58),\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
        }
        self.assertEqual({card_id: source_cards[card_id] for card_id in expected}, expected)
        self.assertIn("additionalUnit1FeminineUsageReferences[id]", source)
        self.assertIn("Also shown as an Arab-usage feminine noun example in FSTU Arabic (2024), Unit 1 Part 1, p. ${unit1Page}.", source)
        for card_id in expected:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)

    def test_repeated_unit_two_exercise_vocabulary_keeps_one_progress_card(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        reference_rows = re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))
        keys = [card_id for card_id, _ in reference_rows]
        self.assertEqual(len(keys), len(set(keys)), "Each repeated vocabulary card should have one source mapping.")
        mapped = {card_id: tuple(int(page) for page in pages.split(",")) for card_id, pages in reference_rows}

        expected_by_page = {
            85: {"u2v-enter", "u2v-disobey", "u2v-do-work", "u2v-sit-qada", "u2v-earn", "u2v-guide", "u2v-come-ata", "u2v-misguide", "u2v-obey", "u2v-collect", "u2v-fear-khafa", "u2v-come-out"},
            87: {"u2v-approve", "u2v-succeed", "u2v-quiet", "u2v-guided", "u2v-misled", "u2v-impatient", "u2v-just", "u2v-humble"},
            88: {"u2s2-devil", "u2s2-path", "u2s2-honey", "u2s2-knowledge", "u2s2-meat", "u2s2-container", "u2s2-businessman", "u2s2-hajj", "u2s2-religion", "u2s2-sins"},
            91: {"u2v-kill", "u2v-take-as", "u2v-reject", "u2v-give-ata", "u2v-clothe", "u2v-show", "u2v-fill", "u2v-feed", "u2v-spend", "u2v-promise", "u2v-give-grant", "u2v-give-drink"},
            93: {"u2s2-god-fearing", "u2s2-part", "u2s2-happy", "u2s2-lesson", "u2s2-angel", "u2s2-polytheism", "u2s2-migrant", "u2s2-rich", "u2s2-helper", "u2s2-blessed"},
            97: {"u2s2-minute", "u2s2-hour", "u2s2-month", "u2s2-morning", "u2s2-tomorrow", "u2s2-ever-qatt", "u2s2-evening", "u2s2-daytime", "u2s2-day", "u2s2-ever", "u2s2-week", "u2s2-yesterday", "u2s2-now-time", "u2s2-now", "u2s2-last-night", "u2s2-until-now", "u2s2-time-hin", "u2s2-always-daim"},
            99: {"u2v-recite-clearly", "u2v-love", "u2v-bow", "u2v-umrah", "u2v-prostrate", "u2v-recite", "u2v-hit", "u2v-call-supplicate"},
            102: {"u2v-hope-desire", "u2v-respect", "u2v-fear-rahaba", "u2v-hope-reward", "u2s2-reputation", "u2v-seek-forgiveness", "u2v-desire", "u2v-envy", "u2v-perform-salah", "u2v-show-off"},
            104: {"u2v-lecture", "u2v-take-seize", "u2v-hope-raja", "u2v-send", "u2v-ride", "u2v-increase-izdad", "u2v-increase-zada", "u2v-buy", "u2v-laugh", "u2v-sell", "u2v-walk", "u2v-cry", "u2v-forget", "u2v-leave"},
            106: {"u2s2-pound", "u2s2-reward", "u2s2-evil-deed", "u2s2-better", "u2s2-worse", "u2s2-milk", "u2s2-thawab", "u2s2-good-deed", "u2s2-litre", "u2s2-bag", "u2s2-scale", "u2s2-better-goodness"},
            107: {"u2s2-severe", "u2s2-more", "u2s2-better", "u2s2-less"},
            108: {"u2v-open", "u2v-favour", "u2v-understand", "u2v-memorise-protect", "u2v-say", "u2v-return", "u2v-write-prescribe", "u2v-manufacture", "u2v-put", "u2v-know"},
            113: {"u2s2-clear-proof", "u2s2-truth", "u2s2-admonition", "u2s2-wisdom", "u2s2-bearer", "u2s2-insight"},
            117: {"u2v-cure", "u2s2-thing", "u2s2-world", "u2s2-room-ghurfa", "u2s2-window", "u2s2-one", "u2s2-hereafter", "u2s2-door", "u2s2-human", "u2s2-apple", "u2s2-stone"},
        }
        expected = {}
        for page, card_ids in expected_by_page.items():
            for card_id in card_ids:
                expected.setdefault(card_id, []).append(page)
        expected = {card_id: tuple(pages) for card_id, pages in expected.items()}
        self.assertEqual(mapped, expected)
        source_ids = re.findall(r'card\("([^"]+)"', source)
        self.assertEqual(len(source_ids), 1086, "Only source-required entries should create new progress IDs.")
        self.assertEqual(len(source_ids), len(set(source_ids)))
        for card_id, pages in expected.items():
            entry = re.search(r'card\("' + re.escape(card_id) + r'"[^\n]*', source)
            self.assertIsNotNone(entry, card_id)
            self.assertIn(f'"{card_id}": [{", ".join(map(str, pages))}]', references.group(1))
        self.assertIn('card("u2s2-world", 2, 2, 132, "world", "عَالَم ج وَن")', source)
        self.assertIn('card("u2s2-room-ghurfa", 2, 2, 132, "room", "غُرْفَة ج غُرَف، ات")', source)
        self.assertIn("additionalExerciseReferences[id]", source)
        self.assertIn("Also listed in FSTU Arabic (2024), Unit 2 Section 2 vocabulary, p. ${exercisePage}.", source)

    def test_unit_two_page85_vocabulary_pairs_match_source_and_preserve_gloss_variant(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2v-enter": ("to enter", "دَخَلَ، يَدْخُلُ، دُخُولًا"),
            "u2v-disobey": ("to disobey", "عَصَى، يَعْصِي، مَعْصِيَةً"),
            "u2v-do-work": ("to do, work", "عَمِلَ، يَعْمَلُ، عَمَلًا"),
            "u2v-sit-qada": ("to sit down", "قَعَدَ، يَقْعُدُ، قُعُودًا"),
            "u2v-earn": ("to earn", "كَسَبَ، يَكْسِبُ، كَسْبًا"),
            "u2v-guide": ("to guide", "هَدَى، يَهْدِي، هِدَايَةً، هُدًى"),
            "u2v-come-ata": ("to come", "أَتَى، يَأْتِي، إِتْيَانًا"),
            "u2v-misguide": ("to misguide", "أَضَلَّ، يُضِلُّ، إِضْلَالًا"),
            "u2v-obey": ("to obey", "أَطَاعَ، يُطِيعُ، إِطَاعَةً، طَاعَةً"),
            "u2v-collect": ("to collect, gather", "جَمَعَ، يَجْمَعُ، جَمْعًا"),
            "u2v-fear-khafa": ("to fear", "خَافَ، يَخَافُ، خَوْفًا"),
            "u2v-come-out": ("to come out, leave", "خَرَجَ، يَخْرُجُ، خُرُوجًا"),
        }
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        for card_id, (page_english, arabic) in expected.items():
            row = re.search(r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)', source)
            self.assertIsNotNone(row, card_id)
            self.assertEqual(row.group(2), arabic, card_id)
            self.assertIn(f'"{card_id}": [85]', references.group(1), card_id)
            if card_id == "u2v-sit-qada":
                self.assertEqual(row.group(1), "to sit")
                self.assertIn("p. 85 vocabulary box glosses قَعَدَ as “to sit down”", source)
                self.assertIn("p. 134 summary glosses it as “to sit.”", source)
            else:
                self.assertEqual(row.group(1), page_english, card_id)

    def test_unit_two_page87_vocabulary_pairs_match_reviewed_source(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2v-approve": ("to be happy with, approve of", "رَضِيَ، يَرْضَى، رِضْوَانًا"),
            "u2v-quiet": ("to be quiet", "سَكَتَ، يَسْكُتُ، سُكُوتًا"),
            "u2v-misled": ("to be misled", "ضَلَّ، يَضِلُّ، ضَلَالًا"),
            "u2v-just": ("to be just", "عَدَلَ، يَعْدِلُ، عَدْلًا"),
            "u2v-succeed": ("to be successful", "أَفْلَحَ، يُفْلِحُ، إِفْلَاحًا"),
            "u2v-guided": ("to be guided, find the right way", "اِهْتَدَى، يَهْتَدِي، اِهْتِدَاءً"),
            "u2v-impatient": ("to be impatient (opposite of صبر)", "جَزِعَ، يَجْزَعُ، جَزَعًا"),
            "u2v-humble": ("to be humble", "خَشَعَ، يَخْشَعُ، خُشُوعًا"),
        }
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        for card_id, expected_pair in expected.items():
            row = re.search(r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)', source)
            self.assertIsNotNone(row, card_id)
            self.assertEqual(row.groups(), expected_pair, card_id)
            self.assertIn(f'"{card_id}": [87]', references.group(1), card_id)

    def test_unit_two_page85_subject_labels_match_source_and_are_quizzed(self) -> None:
        source = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn(
            '["فعل and فاعل", "Intermediate", "What does the p. 85 note call the subject in a verbal sentence, and what is it called in a nominal sentence?", "فَاعِل in a verbal sentence and مُبْتَدَأ in a nominal sentence; both are called the subject in English.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85.", "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85."]',
            source,
        )
        self.assertIn('"id": "vs-source-q-37", "curriculumPartId": "part-1"', source)
        self.assertIn('"answer": "فَاعِل in a verbal sentence; مُبْتَدَأ in a nominal sentence"', source)
        self.assertIn('"sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 85."', source)

    def test_unit_two_page96_time_adverb_examples_match_source(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        expected = {
            "verbal-sentence-slots-ex-51": ("صَلَّى الرَّجُلُ لَيْلًا", "The man prayed at night."),
            "verbal-sentence-slots-ex-52": ("مَا عَبَدَ الْأَنْبِيَاءُ صَنَمًا قَطُّ", "The prophets did not ever worship an idol."),
        }
        for example_id, (arabic, english) in expected.items():
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIsNotNone(example, example_id)
            self.assertIn(f'"arabic": "{arabic}"', example.group(1), example_id)
            self.assertIn(f'"english": "{english}"', example.group(1), example_id)
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 96.", example.group(1), example_id)
            self.assertIn('"breakdown": [', example.group(1), example_id)
        self.assertIn('"sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 96–98."', lesson)
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_two_page98_multiple_time_adverb_examples_match_source(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        expected = {
            "verbal-sentence-slots-ex-53": ("الْيَوْمَ قَرَأَتْ فَاطِمَةُ سَاعَةً", "Today, Fatima read for an hour."),
            "verbal-sentence-slots-ex-54": ("كَانَ زَيْدٌ مَرِيضًا الْبَارِحَةَ", "Zaid was sick last night."),
        }
        for example_id, (arabic, english) in expected.items():
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIsNotNone(example, example_id)
            self.assertIn(f'"arabic": "{arabic}"', example.group(1), example_id)
            self.assertIn(f'"english": "{english}"', example.group(1), example_id)
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 98.", example.group(1), example_id)
        self.assertIn('"word": "سَاعَةً", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ"', lesson)
        self.assertIn('"word": "الْبَارِحَةَ", "role": "مَفْعُولٌ فِيهِ مَنْصُوبٌ"', lesson)

    def test_unit_two_page90_two_object_source_examples_and_tarkib_are_present(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        expected = {
            "verbal-sentence-slots-ex-46": ("جَعَلَ اللَّهُ مُحَمَّدًا ﷺ نَبِيًّا", "Allah made Muhammad ﷺ a prophet."),
            "verbal-sentence-slots-ex-47": ("أَنْذَرَ الرَّسُولُ النَّاسَ الْعَذَابَ", "The Prophet warned the people of/about the punishment."),
            "verbal-sentence-slots-ex-48": ("جَعَلَ اللَّهُ الشَّمْسَ كَبِيرَةً", "Allah made the sun big."),
            "verbal-sentence-slots-ex-49": ("جَعَلَ اللَّهُ الشَّمْسَ ضِيَاءً", "Allah made the sun a light."),
        }
        for example_id, (arabic, english) in expected.items():
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIsNotNone(example, example_id)
            self.assertIn(f'"arabic": "{arabic}"', example.group(1), example_id)
            self.assertIn(f'"english": "{english}"', example.group(1), example_id)
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 90.", example.group(1), example_id)
            self.assertIn('"breakdown": [', example.group(1), example_id)
        self.assertIn("The English gloss is course-provided because the source presents this example in an agreement chart without a translation.", lesson)
        example = re.search(r'\{\s*"id": "verbal-sentence-slots-ex-50"(.*?)\n    \}', lesson, re.S)
        self.assertIsNotNone(example)
        self.assertIn('"arabic": "أُعْطِيَ زَيْدٌ مَالًا"', example.group(1))
        self.assertIn('"english": "Zaid was given wealth."', example.group(1))
        self.assertIn('"role": "نَائِبُ الْفَاعِلِ مَرْفُوعٌ"', example.group(1))
        self.assertIn('"role": "مَفْعُولٌ بِهِ مَنْصُوبٌ"', example.group(1))
        self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 95.", example.group(1))
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_two_page88_vocabulary_and_object_example_match_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-devil": ("devil", "شَيْطَان ج شَيَاطِين"),
            "u2s2-path": ("path", "صِرَاط ج صُرُط"),
            "u2s2-honey": ("honey", "عَسَل"),
            "u2s2-knowledge": ("knowledge", "عِلْم ج عُلُوم"),
            "u2s2-meat": ("meat", "لَحْم ج لُحُوم"),
            "u2s2-container": ("container", "إِنَاء ج آنِيَة"),
            "u2s2-businessman": ("businessman", "تَاجِر ج تُجَّار"),
            "u2s2-hajj": ("Haji (one who has performed Hajj)", "حَاجّ ج حُجَّاج"),
            "u2s2-religion": ("religion, retribution", "دِين ج أَدْيَان"),
            "u2s2-sins": ("sins", "ذَنْب ج ذُنُوب"),
        }
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        for card_id, (page_english, arabic) in expected.items():
            row = re.search(r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)', vocabulary)
            self.assertIsNotNone(row, card_id)
            self.assertEqual(row.group(2), arabic, card_id)
            self.assertIn(f'"{card_id}": [88]', references.group(1), card_id)
            if card_id == "u2s2-hajj":
                self.assertEqual(row.group(1), "Hajj (one who has performed Hajj)")
                self.assertIn("p. 88 vocabulary box glosses حَاجّ as “Haji (one who has performed Hajj)”", vocabulary)
            else:
                self.assertEqual(row.group(1), page_english, card_id)

        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn('"id": "verbal-sentence-slots-ex-36"', lesson)
        self.assertIn('"arabic": "شَرِبَ الرَّجُلُ الْمَاءَ"', lesson)
        self.assertIn('"english": "The man drank the water."', lesson)
        self.assertIn('"word": "الْمَاءَ", "role": "مَفْعُولٌ بِهِ", "meaning": "Direct object: the water"', lesson)
        self.assertIn('"sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 88; summary key-term list, p. 130."', lesson)
        self.assertIn('"id": "vs-source-q-35"', lesson)
        index = read("data/rules/index.js")
        self.assertIn('"cardCount": 18, "quizCount": 9', index)
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', index)

    def test_unit_two_page91_vocabulary_and_translation_example_match_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2v-kill": ("to kill, murder", "قَتَلَ، يَقْتُلُ، قَتْلًا"),
            "u2v-take-as": ("to take as", "اِتَّخَذَ، يَتَّخِذُ، اِتِّخَاذًا"),
            "u2v-reject": ("to reject", "كَذَّبَ، يُكَذِّبُ، تَكْذِيبًا"),
            "u2v-give-ata": ("to give", "آتَى، يُؤْتِي، إِيتَاءً"),
            "u2v-clothe": ("to clothe", "كَسَا، يَكْسُو، كِسْوًا"),
            "u2v-show": ("to show", "أَرَى، يُرِي، إِرَاءَةً"),
            "u2v-fill": ("to fill", "مَلَأَ، يَمْلَأُ، مِلْئًا"),
            "u2v-feed": ("to feed", "أَطْعَمَ، يُطْعِمُ، إِطْعَامًا"),
            "u2v-spend": ("to spend", "أَنْفَقَ، يُنْفِقُ، إِنْفَاقًا"),
            "u2v-promise": ("to promise", "وَعَدَ، يَعِدُ، وَعْدًا"),
            "u2v-give-grant": ("to give, grant", "وَهَبَ، يَهَبُ، هِبَةً"),
            "u2v-give-drink": ("to give to drink", "سَقَى، يَسْقِي، سَقْيًا"),
        }
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        for card_id, expected_pair in expected.items():
            row = re.search(
                r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)',
                vocabulary,
            )
            self.assertIsNotNone(row, card_id)
            self.assertEqual(row.group(2), expected_pair[1], card_id)
            self.assertIn(f'"{card_id}": [91]', references.group(1), card_id)
            if card_id == "u2v-kill":
                self.assertEqual(row.group(1), "to kill murder")
                self.assertIn('p. 91 vocabulary box prints “to kill, murder”', vocabulary)
            else:
                self.assertEqual(row.group(1), expected_pair[0], card_id)

        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        example = re.search(r'\{\s*"id": "verbal-sentence-slots-ex-20"(.*?)\n    \}', lesson, re.S)
        self.assertIsNotNone(example)
        for exact in (
            '"arabic": "سَقَى أَحْمَدُ فَاطِمَةَ مَاءً"',
            '"english": "Ahmad gave Fatima water to drink."',
            'FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 91.',
            '"word": "أَحْمَدُ", "role": "فَاعِل", "meaning": "Subject"',
            '"word": "فَاطِمَةَ", "role": "مَفْعُولٌ بِهِ", "meaning": "First object"',
            '"word": "مَاءً", "role": "مَفْعُولٌ بِهِ ثَانٍ", "meaning": "Second object"',
        ):
            self.assertIn(exact, example.group(1))

    def test_unit_two_page93_vocabulary_pairs_match_reviewed_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2s2-god-fearing": ("God-fearing", "مُتَّقٍ ج وَن"),
            "u2s2-part": ("part", "جُزْء ج أَجْزَاء"),
            "u2s2-happy": ("happy", "مَسْرُور ج وَن"),
            "u2s2-lesson": ("lesson", "دَرْس ج دُرُوس"),
            "u2s2-angel": ("angel", "مَلَك ج مَلَائِكَة"),
            "u2s2-polytheism": ("polytheism", "شِرْك"),
            "u2s2-migrant": ("migrant", "مُهَاجِر ج وَن"),
            "u2s2-rich": ("rich, independent", "غَنِيّ ج أَغْنِيَاء"),
            "u2s2-helper": ("helper", "نَاصِر ج أَنْصَار"),
            "u2s2-blessed": ("blessed", "مُبَارَك"),
        }
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        for card_id, expected_pair in expected.items():
            row = re.search(
                r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)',
                vocabulary,
            )
            self.assertIsNotNone(row, card_id)
            self.assertEqual(row.groups(), expected_pair, card_id)
            self.assertIn(f'"{card_id}": [93]', references.group(1), card_id)
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        example = re.search(r'\{\s*"id": "verbal-sentence-slots-ex-4"(.*?)\n    \}', lesson, re.S)
        self.assertIsNotNone(example)
        self.assertIn('"arabic": "سُمِعَ الْقُرْآنُ"', example.group(1))
        self.assertIn('"english": "The Quran was heard."', example.group(1))
        self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 93", example.group(1))
        self.assertIn("FSTU Nahw, UNIT 2 Section 2, Part 3: Deputy Subject, p. 49", example.group(1))

    def test_unit_two_page97_time_vocabulary_reuses_summary_cards_and_records_variant(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        mapped = {card_id: tuple(int(page) for page in pages.split(",")) for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))}
        page_97_ids = {
            "u2s2-minute", "u2s2-hour", "u2s2-month", "u2s2-morning", "u2s2-tomorrow", "u2s2-ever-qatt",
            "u2s2-evening", "u2s2-daytime", "u2s2-day", "u2s2-ever", "u2s2-week", "u2s2-yesterday",
            "u2s2-now-time", "u2s2-now", "u2s2-last-night", "u2s2-until-now", "u2s2-time-hin", "u2s2-always-daim",
        }
        self.assertEqual({card_id for card_id, pages in mapped.items() if 97 in pages}, page_97_ids)
        for card_id in page_97_ids:
            self.assertEqual(vocabulary.count(f'card("{card_id}"'), 1, card_id)
        self.assertIn('"u2s2-hour": [97]', references.group(1))
        self.assertIn("p. 97 vocabulary box prints غَدًا; the p. 132 summary prints غَد.", vocabulary)
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn('"id": "vs-source-q-36", "curriculumPartId": "part-4"', lesson)
        self.assertIn('What meaning does the p. 97 time vocabulary list give for بَعْدُ?', lesson)
        self.assertIn('FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 97.', lesson)
        self.assertIn('"cardCount": 10, "quizCount": 7', read("data/rules/index.js"))

    def test_unit_two_pages99_and102_vocabulary_match_reviewed_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        expected_pages = {
            99: {
                "u2v-recite-clearly": ("to recite clearly", "رَتَّلَ، يُرَتِّلُ، تَرْتِيلًا"),
                "u2v-love": ("to love", "أَحَبَّ، يُحِبُّ، إِحْبَابًا، حُبًّا"),
                "u2v-bow": ("to bow", "رَكَعَ، يَرْكَعُ، رُكُوعًا"),
                "u2v-umrah": ("to perform Umrah", "اِعْتَمَرَ، يَعْتَمِرُ، اِعْتِمَارًا"),
                "u2v-prostrate": ("to prostrate", "سَجَدَ، يَسْجُدُ، سُجُودًا"),
                "u2v-recite": ("to recite", "تَلَا، يَتْلُو، تِلَاوَةً"),
                "u2v-hit": ("to hit", "ضَرَبَ، يَضْرِبُ، ضَرْبًا"),
                "u2v-call-supplicate": ("to call, supplicate", "دَعَا، يَدْعُو، دَعْوَةً، دُعَاءً"),
            },
            102: {
                "u2v-hope-desire": ("to hope, desire", "رَغِبَ، يَرْغَبُ، رَغْبَةً، رَغَبًا"),
                "u2v-respect": ("to respect, honour", "اِحْتَرَمَ، يَحْتَرِمُ، اِحْتِرَامًا"),
                "u2v-fear-rahaba": ("to fear", "رَهِبَ، يَرْهَبُ، رَهْبَةً، رَهَبًا"),
                "u2v-hope-reward": ("to hope for reward", "اِحْتَسَبَ، يَحْتَسِبُ، اِحْتِسَابًا"),
                "u2s2-reputation": ("show", "سُمْعَة"),
                "u2v-seek-forgiveness": ("to seek forgiveness", "اِسْتَغْفَرَ، يَسْتَغْفِرُ، اِسْتِغْفَارًا"),
                "u2v-desire": ("to desire", "طَمِعَ، يَطْمَعُ، طَمَعًا"),
                "u2v-envy": ("to envy", "حَسَدَ، يَحْسُدُ، حَسَدًا"),
                "u2v-perform-salah": ("to perform salah", "صَلَّى، يُصَلِّي، صَلَاةً"),
                "u2v-show-off": ("to show off", "رَاءَى، يُرَائِي، رِيَاءً، مُرَاءَاةً"),
            },
        }
        mapped = {
            card_id: tuple(int(page) for page in pages.split(","))
            for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))
        }
        for page, expected in expected_pages.items():
            self.assertEqual({card_id for card_id, pages in mapped.items() if page in pages}, set(expected))
            for card_id, (english, arabic) in expected.items():
                self.assertEqual(vocabulary.count(f'card("{card_id}"'), 1, card_id)
                card = re.search(
                    r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)',
                    vocabulary,
                )
                self.assertIsNotNone(card, card_id)
                self.assertEqual((card.group(1), card.group(2)), (english, arabic), card_id)
                self.assertEqual(mapped[card_id], (page,), card_id)

    def test_unit_two_pages104_and106_to108_vocabulary_match_reviewed_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalExerciseReferences = \{(.*?)\n\};", vocabulary, re.S)
        self.assertIsNotNone(references)
        expected_pages = {
            104: {
                "u2v-lecture": ("to give a lecture", "خَطَبَ، يَخْطُبُ، خُطْبَةً"),
                "u2v-take-seize": ("to take, seize", "أَخَذَ، يَأْخُذُ، أَخْذًا"),
                "u2v-hope-raja": ("to hope", "رَجَا، يَرْجُو، رَجَاءً"),
                "u2v-send": ("to send", "أَرْسَلَ، يُرْسِلُ، إِرْسَالًا"),
                "u2v-ride": ("to ride", "رَكِبَ، يَرْكَبُ، رُكُوبًا"),
                "u2v-increase-izdad": ("to increase", "اِزْدَادَ، يَزْدَادُ، اِزْدِيَادًا"),
                "u2v-increase-zada": ("to increase", "زَادَ، يَزِيدُ، زِيَادَةً"),
                "u2v-buy": ("to buy", "اِشْتَرَى، يَشْتَرِي، اِشْتِرَاءً"),
                "u2v-laugh": ("to laugh", "ضَحِكَ، يَضْحَكُ، ضَحِكًا"),
                "u2v-sell": ("to sell", "بَاعَ، يَبِيعُ، بَيْعًا"),
                "u2v-walk": ("to walk", "مَشَى، يَمْشِي، مَشْيًا"),
                "u2v-cry": ("to cry", "بَكَى، يَبْكِي، بُكَاءً"),
                "u2v-forget": ("to forget", "نَسِيَ، يَنْسَى، نِسْيَانًا"),
                "u2v-leave": ("to leave, let", "تَرَكَ، يَتْرُكُ، تَرْكًا"),
            },
            106: {
                "u2s2-pound": ("pound (weight)", "رَطْل ج أَرْطَال"),
                "u2s2-reward": ("reward, wage", "أَجْر ج أُجُور"),
                "u2s2-evil-deed": ("evil deed", "سَيِّئَة ج ات"),
                "u2s2-better": ("better", "أَحْسَن"),
                "u2s2-worse": ("worse, worst, evil", "شَرّ ج شِرَار"),
                "u2s2-milk": ("milk", "لَبَن ج أَلْبَان"),
                "u2s2-thawab": ("reward, recompense", "ثَوَاب"),
                "u2s2-good-deed": ("good deed", "حَسَنَة ج ات"),
                "u2s2-litre": ("litre", "لِتْر ج لِتْرَات"),
                "u2s2-bag": ("bag", "حَقِيبَة ج حَقَائِب"),
                "u2s2-scale": ("scale", "مِيزَان ج مَوَازِين"),
                "u2s2-better-goodness": ("better, best, goodness", "خَيْر ج خِيَار"),
            },
            107: {
                "u2s2-severe": ("severe, severest", "أَشَدّ"),
                "u2s2-more": ("more, most", "أَكْثَر"),
                "u2s2-better": ("better", "أَحْسَن"),
                "u2s2-less": ("less, least", "أَقَلّ"),
            },
            108: {
                "u2v-open": ("to open", "فَتَحَ، يَفْتَحُ، فَتْحًا"),
                "u2v-favour": ("to favour", "أَنْعَمَ، يُنْعِمُ، إِنْعَامًا"),
                "u2v-understand": ("to understand", "فَهِمَ، يَفْهَمُ، فَهْمًا"),
                "u2v-memorise-protect": ("to memorise, protect", "حَفِظَ، يَحْفَظُ، حِفْظًا"),
                "u2v-say": ("to say", "قَالَ، يَقُولُ، قَوْلًا"),
                "u2v-return": ("to return", "رَجَعَ، يَرْجِعُ، رُجُوعًا"),
                "u2v-write-prescribe": ("to write, prescribe", "كَتَبَ، يَكْتُبُ، كِتَابَةً"),
                "u2v-manufacture": ("to make, manufacture, do", "صَنَعَ، يَصْنَعُ، صُنْعًا"),
                "u2v-put": ("to put", "وَضَعَ، يَضَعُ، وَضْعًا"),
                "u2v-know": ("to know", "عَلِمَ، يَعْلَمُ، عِلْمًا"),
            },
        }
        mapped = {
            card_id: tuple(int(page) for page in pages.split(","))
            for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))
        }
        expected_ids_by_page = {page: set(entries) for page, entries in expected_pages.items()}
        for page, expected in expected_pages.items():
            self.assertEqual(
                {card_id for card_id, pages in mapped.items() if page in pages},
                expected_ids_by_page[page],
            )
            for card_id, expected_pair in expected.items():
                self.assertEqual(vocabulary.count(f'card("{card_id}"'), 1, card_id)
                card = re.search(
                    r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)',
                    vocabulary,
                )
                self.assertIsNotNone(card, card_id)
                self.assertEqual(card.groups(), expected_pair, card_id)
                self.assertIn(page, mapped[card_id], card_id)
        self.assertEqual(mapped["u2s2-better"], (106, 107))

    def test_unit_two_page106_tamyiz_example_matches_source(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        example = re.search(
            r'\{\s*"id": "verbal-sentence-slots-ex-37"(.*?)\n    \}',
            lesson,
            re.S,
        )
        self.assertIsNotNone(example)
        for exact in (
            '"curriculumPartId": "part-8"',
            '"arabic": "زَادَ اللَّهُ النَّبِيَّ ﷺ عِلْمًا"',
            '"english": "Allah increased the Prophet ﷺ in knowledge."',
            '"word": "زَادَ", "role": "فِعْل"',
            '"word": "اللَّهُ", "role": "فَاعِل"',
            '"word": "النَّبِيَّ ﷺ", "role": "مَفْعُولٌ بِهِ"',
            '"word": "عِلْمًا", "role": "تَمْيِيزٌ"',
            '"source": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 106."',
        ):
            self.assertIn(exact, example.group(1))
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_two_pages99_and101_degree_frequency_examples_match_source(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        examples = {
            "verbal-sentence-slots-ex-7": (
                "جَلَسَ الْوَلَدُ جَلْسَتَيْنِ",
                "The boy sat twice.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101",
                '"word": "جَلْسَتَيْنِ", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ"',
            ),
            "verbal-sentence-slots-ex-38": (
                "صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ صَبْرًا",
                "Yaqub was very patient.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 99 and 103",
                '"word": "صَبْرًا", "role": "مَفْعُولٌ مُطْلَقٌ"',
            ),
            "verbal-sentence-slots-ex-39": (
                "غَابَتِ الْمُعَلِّمَةُ مَرَّتَيْنِ",
                "The teacher was absent twice.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101",
                '"word": "مَرَّتَيْنِ", "role": "مَفْعُولٌ مُطْلَقٌ"',
            ),
            "verbal-sentence-slots-ex-26": (
                "جَلَسَ الْوَلَدُ جَلْسَةً",
                "The boy sat once.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101",
                '"word": "جَلْسَةً", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ"',
            ),
            "verbal-sentence-slots-ex-27": (
                "جَلَسَ الْوَلَدُ جَلْسَاتٍ",
                "The boy sat a few times.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 101",
                '"word": "جَلْسَاتٍ", "role": "مَفْعُولٌ مُطْلَقٌ لِلْعَدَدِ"',
            ),
            "verbal-sentence-slots-ex-28": (
                "يَصُومُ الرَّجُلُ احْتِسَابًا",
                "The man fasts in hope of reward.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 102",
                '"word": "احْتِسَابًا", "role": "مَفْعُولٌ لَهُ"',
            ),
            "verbal-sentence-slots-ex-29": (
                "صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ رَغْبَةً",
                "Yaqub was patient in hope.",
                "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 103",
                '"word": "رَغْبَةً", "role": "مَفْعُولٌ لَهُ"',
            ),
        }
        for example_id, (arabic, english, source, breakdown) in examples.items():
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIsNotNone(example, example_id)
            self.assertIn(f'"arabic": "{arabic}"', example.group(1), example_id)
            self.assertIn(f'"english": "{english}"', example.group(1), example_id)
            self.assertIn(source, example.group(1), example_id)
            self.assertIn(breakdown, example.group(1), example_id)
        # The p. 102 Tarkīb contains exactly one entry for each Arabic word.
        reason_example = re.search(
            r'\{\s*"id": "verbal-sentence-slots-ex-8"(.*?)\n    \}',
            lesson,
            re.S,
        )
        self.assertIsNotNone(reason_example)
        self.assertEqual(reason_example.group(1).count('"word": "يَقْرَأُ"'), 1)
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_two_page99_main_verb_masdar_example_is_preserved(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        example = re.search(
            r'\{\s*"id": "verbal-sentence-slots-ex-40"(.*?)\n    \}',
            lesson,
            re.S,
        )
        self.assertIsNotNone(example)
        for exact in (
            '"curriculumPartId": "part-5"',
            '"arabic": "جَلَسَ الرَّجُلُ جُلُوسًا"',
            '"english": "The man sat down."',
            '"word": "جُلُوسًا", "role": "مَفْعُولٌ مُطْلَقٌ"',
            "course-provided English gloss follows the source's note",
            "FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 99.",
        ):
            self.assertIn(exact, example.group(1))
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_two_page104_state_agreement_table_is_represented_exactly(self) -> None:
        lesson = read("data/rules/lessons/verbal-sentence-slots.js")
        expected = {
            "verbal-sentence-slots-ex-30": "جَاءَ الرَّجُلُ رَاكِبًا",
            "verbal-sentence-slots-ex-41": "جَاءَ الرَّجُلَانِ رَاكِبَيْنِ",
            "verbal-sentence-slots-ex-42": "جَاءَ الرِّجَالُ رَاكِبِينَ",
            "verbal-sentence-slots-ex-43": "جَاءَتِ الْمَرْأَةُ رَاكِبَةً",
            "verbal-sentence-slots-ex-44": "جَاءَتِ الْمَرْأَتَانِ رَاكِبَتَيْنِ",
            "verbal-sentence-slots-ex-45": "جَاءَتِ النِّسَاءُ رَاكِبَاتٍ",
        }
        for example_id, arabic in expected.items():
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIsNotNone(example, example_id)
            self.assertIn(f'"arabic": "{arabic}"', example.group(1), example_id)
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 2 Part 1, p. 104.", example.group(1), example_id)
        for example_id in (
            "verbal-sentence-slots-ex-41", "verbal-sentence-slots-ex-42", "verbal-sentence-slots-ex-43",
            "verbal-sentence-slots-ex-44", "verbal-sentence-slots-ex-45",
        ):
            example = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(.*?)\n    \}', lesson, re.S)
            self.assertIn("The English rendering is course-provided.", example.group(1), example_id)
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', read("data/rules/index.js"))

    def test_unit_one_part_two_vocabulary_boxes_reuse_summary_ids(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit1Part2VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = {key: int(page) for key, page in re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1))}
        expected = {
            34: {"u1-go", "u1-fall", "u1-fast", "u1-stand", "u1-sleep", "u1v-wake", "u1v-believe", "u1-break", "u1-come", "u1-sit"},
            36: {"u1-ask", "u1v-give", "u1-hear", "u1-make", "u1-oppress", "u1-see", "u1-die", "u1-travel"},
            41: {"u1-drink", "u1v-eat", "u1-worship", "u1-send-down", "u1-recognise", "u1-resurrect", "u1-read", "u1-provide", "u1-help", "u1-create"},
            44: {"u1n-moon", "u1n-water", "u1n-king", "u1n-drink", "u1n-food", "u1n-destitute"},
        }
        for page, expected_ids in expected.items():
            self.assertEqual({key for key, value in mapped.items() if value == page}, expected_ids)
        for card_id in mapped:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)

        checked_entries = {
            "u1-go": ("to go", "ذَهَبَ، يَذْهَبُ، ذَهَابًا"),
            "u1-fall": ("to fall", "سَقَطَ، يَسْقُطُ، سُقُوطًا"),
            "u1-fast": ("to fast", "صَامَ، يَصُومُ، صَوْمًا، صِيَامًا"),
            "u1-stand": ("to stand", "قَامَ، يَقُومُ، قِيَامًا"),
            "u1-sleep": ("to sleep", "نَامَ، يَنَامُ، نَوْمًا"),
            "u1v-wake": ("to wake up", "اِسْتَيْقَظَ، يَسْتَيْقِظُ، اِسْتِيقَاظًا"),
            "u1v-believe": ("to believe", "آمَنَ، يُؤْمِنُ، إِيمَانًا"),
            "u1-break": ("to break, become broken", "اِنْكَسَرَ، يَنْكَسِرُ، اِنْكِسَارًا"),
            "u1-come": ("to come", "جَاءَ، يَجِيءُ، مَجِيئًا"),
            "u1-sit": ("to sit", "جَلَسَ، يَجْلِسُ، جُلُوسًا"),
            "u1-ask": ("to ask", "سَأَلَ، يَسْأَلُ، سُؤَالًا"),
            "u1v-give": ("to give", "أَعْطَى، يُعْطِي، إِعْطَاءً"),
            "u1-hear": ("to hear, listen", "سَمِعَ، يَسْمَعُ، سَمْعًا"),
            "u1-make": ("to make", "جَعَلَ، يَجْعَلُ، جَعْلًا"),
            "u1-oppress": ("to oppress", "ظَلَمَ، يَظْلِمُ، ظُلْمًا"),
            "u1-see": ("to see", "رَأَى، يَرَى، رُؤْيَةً"),
            "u1-die": ("to die", "مَاتَ، يَمُوتُ، مَوْتًا"),
            "u1-travel": ("to travel", "سَافَرَ، يُسَافِرُ، مُسَافَرَةً"),
            "u1-drink": ("to drink", "شَرِبَ، يَشْرَبُ، شُرْبًا"),
            "u1v-eat": ("to eat", "أَكَلَ، يَأْكُلُ، أَكْلًا"),
            "u1-worship": ("to worship", "عَبَدَ، يَعْبُدُ، عِبَادَةً"),
            "u1-send-down": ("to send down", "أَنْزَلَ، يُنْزِلُ، إِنْزَالًا"),
            "u1-resurrect": ("to send, resurrect", "بَعَثَ، يَبْعَثُ، بَعْثًا"),
            "u1-create": ("to create", "خَلَقَ، يَخْلُقُ، خَلْقًا"),
            "u1-provide": ("to provide", "رَزَقَ، يَرْزُقُ، رِزْقًا"),
            "u1-read": ("to read", "قَرَأَ، يَقْرَأُ، قِرَاءَةً"),
            "u1-help": ("to help", "نَصَرَ، يَنْصُرُ، نَصْرًا"),
            "u1-recognise": ("to recognise", "عَرَفَ، يَعْرِفُ، مَعْرِفَةً"),
            "u1n-moon": ("moon", "قَمَر ج أَقْمَار"),
            "u1n-water": ("water", "مَاء ج مِيَاه"),
            "u1n-king": ("king", "مَلِك ج مُلُوك"),
            "u1n-drink": ("drink", "شَرَاب ج أَشْرِبَة"),
            "u1n-food": ("food", "طَعَام ج أَطْعِمَة"),
            "u1n-destitute": ("destitute", "فَقِير ج فُقَرَاء"),
        }
        summary_entries = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u1(?:n|v)?-[^\"]+)",\s*1,\s*"Summary",\s*(?:57|58|59),\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual({card_id: summary_entries[card_id] for card_id in checked_entries}, checked_entries)

    def test_unit_one_part_two_exercise_words_map_to_canonical_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part2ExerciseReferences = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        entries = re.findall(r'"([^"]+)": \[([0-9, ]+)\]', references.group(1))
        self.assertEqual(len(entries), len({card_id for card_id, _ in entries}), "exercise map has duplicate object keys")
        mapped: dict[int, set[str]] = {}
        for card_id, pages in entries:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
            for page in map(int, pages.split(",")):
                mapped.setdefault(page, set()).add(card_id)

        expected = {
            34: {
                "u1v-believe", "u1v-wake", "u1-go", "u1-fall", "u1-fast", "u1-stand", "u1-sleep", "u1-break",
                "u1-come", "u1-sit", "u1n-book", "u1n-chair", "u1n-pen", "u1n-father", "u1n-brother",
                "u1n-uncle-paternal", "u1n-servant", "u2s2-ex-p100-zayd", "u2s2-ex-p89-khalid",
                "u2s1p2-p79-abraham", "u2s2-ex-p89-ahmad", "u2s2-ex-p94-musa", "u2s2-ex-p91-muhammad",
            },
            36: {
                "u1-travel", "u1-stand", "u1-ask", "u1-hear", "u1-come", "u1-sit", "u1-make", "u1-go",
                "u1v-believe", "u1-oppress", "u1-die",
            },
            39: {
                "u1-hear", "u1v-wake", "u1v-give", "u1-oppress", "u1-fall", "u2s2-ex-p100-zayd",
                "u2s2-ex-p89-khalid", "u2s1p2-p79-abraham", "u2s2-ex-p91-muhammad",
            },
            40: {
                "u1-make", "u1-ask", "u1-travel", "u1-die", "u1-oppress", "u1-hear", "u1v-wake", "u1-fall",
                "u1-sleep", "u1-break",
            },
            42: {
                "u1v-eat", "u1-send-down", "u1-resurrect", "u1-create", "u1-provide", "u1-drink", "u1-worship",
                "u1-recognise", "u1-read", "u1-help", "u1-make", "u1-travel", "u1-ask", "u1v-give", "u1-see",
                "u1-hear", "u1-oppress", "u1-die",
            },
            43: {
                "u1v-eat", "u1-send-down", "u1-resurrect", "u1-create", "u1-provide", "u1-drink", "u1-worship",
                "u1-recognise", "u1-read", "u1-help", "u1-make", "u1-travel", "u1-ask", "u1v-give", "u1-see",
                "u1-hear", "u1-oppress", "u1-die",
            },
            44: {
                "u1v-give", "u1-send-down", "u1-resurrect", "u1-recognise", "u1-drink", "u1v-eat", "u1-see",
                "u1-help", "u1-oppress", "u1n-child-son", "u1n-man", "u1n-king", "u1n-brother", "u1n-servant",
                "u1n-people", "u1n-water", "u1n-food", "u1n-moon", "u1n-destitute", "u2s1p2-p79-quran",
                "u2s2-ex-p100-zayd", "u2s2-ex-p105-allah",
            },
        }
        self.assertEqual(mapped, expected)
        self.assertIn('card("u1-p43-yuwakkalu", 1, "Part 2 Exercise 8", 43, "to be appointed, assigned (course-provided)", "يُوَكَّلُ")', source)
        self.assertIn('"u1-p43-yuwakkalu": "Unit 1 Part 2 Exercise 8, p. 43, prints يُوَكَّلُ without an English gloss.', source)

    def test_unit_one_part_two_exercises_one_and_two_map_all_p34_lexical_occurrences(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        source_ids = set(re.findall(r'card\("([^\"]+)"', vocabulary))
        expected = {
            "additionalUnit1Part2Exercise1VocabularyReferences": {
                "u1v-believe": [(1, "آمَنَ"), (2, "يُؤْمِنُ")],
                "u2s2-ex-p100-zayd": [(1, "زَيْدٌ"), (2, "زَيْدٌ")],
                "u1-come": [(3, "يَجِيءُ")],
                "u2s2-ex-p89-khalid": [(3, "خَالِدٌ")],
                "u1-sit": [(4, "يَجْلِسُ")],
                "u2s1p2-p79-abraham": [(4, "إِبْرَاهِيمُ")],
                "u1-go": [(5, "يَذْهَبُ")],
                "u2s2-ex-p89-ahmad": [(5, "أَحْمَدُ")],
                "u1-fast": [(6, "يَصُومُ")],
                "u2s2-ex-p94-musa": [(6, "مُوسَى")],
                "u1-stand": [(7, "قَامَ"), (8, "يَقُومُ")],
                "u2s2-ex-p91-muhammad": [(7, "مُحَمَّدٌ"), (8, "مُحَمَّدٌ")],
                "u1-fall": [(9, "سَقَطَ"), (10, "يَسْقُطُ")],
                "u1n-book": [(9, "الْكِتَابُ"), (10, "الْكِتَابُ")],
                "u1-break": [(11, "اِنْكَسَرَ"), (12, "يَنْكَسِرُ")],
                "u1n-chair": [(11, "الْكُرْسِيُّ"), (12, "الْكُرْسِيُّ")],
            },
            "additionalUnit1Part2Exercise2VocabularyReferences": {
                "u1v-believe": [(1, "آمَنَ")],
                "u2s2-ex-p89-ahmad": [(1, "أَحْمَدُ"), (3, "أَحْمَدُ"), (5, "أَحْمَدُ")],
                "u1-break": [(2, "اِنْكَسَرَ")],
                "u1n-pen": [(2, "الْقَلَمُ")],
                "u1-come": [(3, "جَاءَ")],
                "u1-sit": [(4, "جَلَسَ")],
                "u2s1p2-p79-abraham": [(4, "إِبْرَاهِيمُ")],
                "u1-go": [(5, "ذَهَبَ")],
                "u1v-wake": [(6, "اِسْتَيْقَظَ")],
                "u2s2-ex-p89-khalid": [(6, "خَالِدٌ")],
                "u1-fast": [(7, "صَامَ"), (12, "صَامَ")],
                "u2s2-ex-p94-musa": [(7, "مُوسَى")],
                "u1-fall": [(8, "سَقَطَ")],
                "u2s2-ex-p100-zayd": [(8, "زَيْدٌ")],
                "u1-sleep": [(9, "نَامَ"), (11, "نَامَ")],
                "u1n-father": [(9, "الْأَبُ")],
                "u1-stand": [(10, "قَامَ")],
                "u1n-brother": [(10, "الْأَخُ")],
                "u1n-uncle-paternal": [(11, "الْعَمُّ")],
                "u1n-servant": [(12, "الْعِبَادُ")],
            },
        }
        for name, expected_map in expected.items():
            references = re.search(rf"const {name} = \{{(.*?)\n\}};", vocabulary, re.S)
            self.assertIsNotNone(references, name)
            entries = re.findall(r'"([^\"]+)": \[(.*?)\]', references.group(1), re.S)
            self.assertEqual(len(entries), len({card_id for card_id, _ in entries}), name)
            mapped = {
                card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', occurrences)]
                for card_id, occurrences in entries
            }
            self.assertEqual(mapped, expected_map, name)
            self.assertEqual(sum(map(len, mapped.values())), 24, name)
            self.assertEqual(
                sorted(item for forms in mapped.values() for item, _ in forms),
                sorted([item for item in range(1, 13) for _ in range(2)]),
                name,
            )
            self.assertTrue(set(mapped) <= source_ids, name)
        self.assertIn("Unit 1 Part 2 Exercise 1, p. 34", vocabulary)
        self.assertIn("Unit 1 Part 2 Exercise 2, p. 34", vocabulary)
        self.assertIn("mention all tenses", vocabulary)
        self.assertIn("change each past-tense verb to the imperfect", vocabulary)

    def test_unit_one_part_two_exercise_three_maps_all_p36_forms(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part2Exercise3VocabularyReferences = \{(.*?)\n\};", vocabulary, re.S
        )
        self.assertIsNotNone(references)
        entries = re.findall(r'"([^\"]+)": \[(.*?)\]', references.group(1), re.S)
        self.assertEqual(len(entries), len({card_id for card_id, _ in entries}))
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', forms)]
            for card_id, forms in entries
        }
        expected = {
            "u1-travel": [(1, "يُسَافِرُ")], "u1-stand": [(2, "يَقُومُ"), (11, "يَقُومُ")],
            "u1-ask": [(3, "يَسْأَلُ")], "u1-hear": [(4, "يَسْمَعُ")],
            "u1-come": [(5, "يَجِيءُ")], "u1-sit": [(6, "يَجْلِسُ")],
            "u1-make": [(7, "يَجْعَلُ")], "u1-go": [(8, "يَذْهَبُ")],
            "u1v-believe": [(9, "يُؤْمِنُ")], "u1-oppress": [(10, "يَظْلِمُ")],
            "u1-die": [(12, "يَمُوتُ")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(sorted(item for forms in mapped.values() for item, _ in forms), list(range(1, 13)))
        for card_id in mapped:
            self.assertIn(f'card("{card_id}",', vocabulary, card_id)
        self.assertIn("Unit 1 Part 2 Exercise 3, p. 36", vocabulary)
        self.assertIn("state each imperfect verb's iʿrāb", vocabulary)

    def test_unit_one_part_two_exercise_four_lexical_items_are_mapped_by_number(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part2Exercise4VocabularyReferences = \{(.*?)\n\};", vocabulary, re.S
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
            for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
        }
        expected = {
            "u1-hear": [(1, "يَسْمَعُ"), (2, "يَسْمَعَ"), (3, "سَمِعَ"), (4, "يَسْمَعْ"), (5, "يَسْمَعُ")],
            "u1v-wake": [(6, "يَسْتَيْقِظْ"), (7, "اِسْتَيْقَظَ"), (8, "يَسْتَيْقِظُ")],
            "u1-fall": [(9, "يَسْقُطَ"), (10, "يَسْقُطُ")],
            "u1v-give": [(11, "يُعْطِي"), (12, "أَعْطَى"), (13, "يُعْطِيَ"), (14, "يُعْطِ"), (15, "يُعْطِي")],
            "u1-oppress": [(16, "يَظْلِمْ"), (17, "يَظْلِمَ"), (18, "يَظْلِمُ"), (19, "يَظْلِمُ"), (20, "ظَلَمَ")],
            "u2s2-ex-p100-zayd": [(item, "زَيْدٌ") for item in range(1, 6)],
            "u2s2-ex-p89-khalid": [(item, "خَالِدٌ") for item in range(6, 11)],
            "u2s1p2-p79-abraham": [(item, "إِبْرَاهِيمُ") for item in range(11, 16)],
            "u2s2-ex-p91-muhammad": [(item, "مُحَمَّدًا") for item in range(16, 21)],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(
            sorted(item for occurrences in mapped.values() for item, _form in occurrences),
            sorted([item for item in range(1, 21) for _ in range(2)]),
        )
        for card_id in mapped:
            self.assertIn(f'card("{card_id}",', vocabulary, card_id)
        self.assertIn("Unit 1 Part 2 Exercise 4, p. 39", vocabulary)

    def test_unit_one_part_two_exercise_ten_forms_are_mapped_by_number(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part2Exercise10VocabularyReferences = \{(.*?)\n\};", vocabulary, re.S
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
            for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
        }
        expected = {
            "u1v-give": [(1, "أَعْطَى"), (2, "أُعْطِيَ")],
            "u2s2-ex-p100-zayd": [(1, "زَيْدٌ"), (2, "زَيْدٌ")],
            "u1-resurrect": [(3, "يَبْعَثُ"), (4, "يُبْعَثُ")],
            "u2s2-ex-p105-allah": [(3, "اللَّهُ"), (5, "اللَّهُ")],
            "u1-send-down": [(5, "أَنْزَلَ"), (6, "أُنْزِلَ")],
            "u2s1p2-p79-quran": [(6, "الْقُرْآنُ")],
            "u1-recognise": [(7, "عَرَفَ"), (13, "يَعْرِفُ"), (14, "عَرَفَ")],
            "u1n-people": [(7, "النَّاسُ"), (16, "النَّاسُ")],
            "u1-drink": [(8, "شَرِبَ"), (9, "شَرِبَ")],
            "u1n-brother": [(8, "الْأَخُ")],
            "u1n-water": [(9, "الْمَاءُ")],
            "u1v-eat": [(10, "أَكَلَ")],
            "u1n-food": [(10, "الطَّعَامَ")],
            "u1-see": [(11, "رُئِيَ")],
            "u1n-moon": [(11, "الْقَمَرُ")],
            "u1-help": [(12, "نُصِرَ")],
            "u1n-destitute": [(12, "الْفُقَرَاءُ")],
            "u1n-child-son": [(13, "الْوَلَدُ")],
            "u1n-man": [(14, "الرَّجُلُ")],
            "u1-oppress": [(15, "يَظْلِمَ"), (16, "يُظْلَمَ")],
            "u1n-king": [(15, "الْمَلِكُ")],
            "u1n-servant": [(4, "الْعِبَادُ")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(
            sorted(item for occurrences in mapped.values() for item, _form in occurrences),
            sorted([item for item in range(1, 17) for _ in range(2)]),
        )
        for card_id in mapped:
            self.assertIn(f'card("{card_id}",', vocabulary, card_id)
        self.assertIn("Unit 1 Part 2 Exercise 10, p. 44", vocabulary)

    def test_unit_one_part_two_exercises_eight_and_nine_map_printed_verbs(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        expected_by_name = {
            "Exercise8": {
                "u1-p43-yuwakkalu": [(1, "يُوَكَّلُ")],
                "u1-send-down": [(2, "يُنْزَلُ")],
                "u1-resurrect": [(3, "يُبْعَثُ")],
                "u1-create": [(4, "يُخْلَقُ")],
                "u1-provide": [(5, "يُرْزَقُ")],
                "u1-drink": [(6, "يُشْرَبُ")],
                "u1-worship": [(7, "يُعْبَدُ")],
                "u1-recognise": [(8, "يُعْرَفُ")],
                "u1-read": [(9, "يُقْرَأُ")],
                "u1-help": [(10, "يُنْصَرُ")],
                "u1-make": [(11, "يُجْعَلُ")],
                "u1-travel": [(12, "يُسَافِرُ")],
                "u1-ask": [(13, "يُسْأَلُ")],
                "u1-hear": [(14, "يُسْمَعُ")],
                "u1-oppress": [(15, "يُظْلَمُ")],
                "u1-die": [(16, "يَمُوتُ")],
                "u1v-give": [(17, "يُعْطَى")],
                "u1-see": [(18, "يُرَى")],
            },
            "Exercise9": {
                "u1v-give": [(1, "تُعْطِي")],
                "u1v-eat": [(2, "تَأْكُلُ")],
                "u1-worship": [(3, "يَعْبُدُ")],
                "u1-help": [(4, "يَنْصُرُ")],
                "u1-send-down": [(5, "يُنْزِلُ")],
                "u1-resurrect": [(6, "يَبْعَثُ")],
                "u1-create": [(7, "يَخْلُقُ")],
                "u1-provide": [(8, "يَرْزُقُ")],
                "u1-drink": [(9, "يَشْرَبُ")],
                "u1-recognise": [(10, "يَعْرِفُ")],
                "u1-read": [(11, "تَقْرَأُ")],
                "u1-make": [(12, "يَجْعَلُ")],
                "u1-ask": [(13, "تَسْأَلُ")],
                "u1-oppress": [(14, "يَظْلِمُ")],
                "u1-hear": [(15, "تَسْمَعُ")],
            },
        }
        for exercise, expected in expected_by_name.items():
            references = re.search(
                r"const additionalUnit1Part2" + exercise + r"VocabularyReferences = \{(.*?)\n\};",
                vocabulary,
                re.S,
            )
            self.assertIsNotNone(references, exercise)
            mapped = {
                card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
                for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
            }
            self.assertEqual(mapped, expected, exercise)
            count = 18 if exercise == "Exercise8" else 15
            self.assertEqual(
                sorted(item for occurrences in mapped.values() for item, _form in occurrences),
                list(range(1, count + 1)),
                exercise,
            )
            for card_id in mapped:
                self.assertEqual(vocabulary.count(f'card("{card_id}",'), 1, card_id)

    def test_unit_one_part_two_exercises_six_and_seven_map_printed_verbs(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        expected_by_name = {
            "Exercise6": {
                "u1v-eat": [(1, "أَكَلَ")],
                "u1-send-down": [(2, "أُنْزِلَ")],
                "u1-resurrect": [(3, "بُعِثَ")],
                "u1-create": [(4, "خُلِقَ")],
                "u1-provide": [(5, "رُزِقَ")],
                "u1-drink": [(6, "شُرِبَ")],
                "u1-worship": [(7, "عُبِدَ")],
                "u1-recognise": [(8, "عُرِفَ")],
                "u1-read": [(9, "قُرِئَ")],
                "u1-help": [(10, "نُصِرَ")],
                "u1-make": [(11, "جُعِلَ")],
                "u1-travel": [(12, "سَافَرَ")],
                "u1-ask": [(13, "سُئِلَ")],
                "u1v-give": [(14, "أُعْطِيَ")],
                "u1-see": [(15, "رُئِيَ")],
                "u1-hear": [(16, "سَمِعَ")],
                "u1-oppress": [(17, "ظُلِمَ")],
                "u1-die": [(18, "مَاتَ")],
            },
            "Exercise7": {
                "u1-oppress": [(1, "ظَلَمَ"), (13, "ظَلَمَتْ")],
                "u1-hear": [(2, "سَمِعَتْ")],
                "u1-make": [(3, "جَعَلَتْ")],
                "u1-ask": [(4, "سَأَلَ")],
                "u1-resurrect": [(5, "بَعَثَ")],
                "u1-create": [(6, "خَلَقَتْ")],
                "u1-provide": [(7, "رَزَقَتْ")],
                "u1-recognise": [(8, "عَرَفَ")],
                "u1-read": [(9, "قَرَأَ")],
                "u1-drink": [(10, "شَرِبَتْ")],
                "u1v-give": [(11, "أَعْطَى")],
                "u1-send-down": [(12, "أَنْزَلَ")],
                "u1-help": [(14, "نَصَرَ")],
                "u1v-eat": [(15, "أَكَلَ")],
            },
        }
        for exercise, expected in expected_by_name.items():
            references = re.search(
                r"const additionalUnit1Part2" + exercise + r"VocabularyReferences = \{(.*?)\n\};",
                vocabulary,
                re.S,
            )
            self.assertIsNotNone(references, exercise)
            mapped = {
                card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
                for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
            }
            self.assertEqual(mapped, expected, exercise)
            count = 18 if exercise == "Exercise6" else 15
            self.assertEqual(
                sorted(item for occurrences in mapped.values() for item, _form in occurrences),
                list(range(1, count + 1)),
                exercise,
            )
            for card_id in mapped:
                self.assertEqual(vocabulary.count(f'card("{card_id}",'), 1, card_id)

    def test_unit_one_part_two_exercise_five_feminine_forms_are_mapped(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part2Exercise5VocabularyReferences = \{(.*?)\n\};", vocabulary, re.S
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
            for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
        }
        expected = {
            "u1-make": [(1, "جَعَلَ"), (2, "يَجْعَلُ")],
            "u1-ask": [(3, "سَأَلَ"), (4, "يَسْأَلُ")],
            "u1-travel": [(5, "سَافَرَ"), (6, "يُسَافِرُ")],
            "u1-die": [(7, "مَاتَ"), (8, "يَمُوتُ")],
            "u1-oppress": [(9, "ظَلَمَ"), (10, "يَظْلِمُ")],
            "u1-hear": [(11, "سَمِعَ"), (12, "يَسْمَعُ")],
            "u1v-wake": [(13, "اِسْتَيْقَظَ"), (14, "يَسْتَيْقِظُ")],
            "u1-fall": [(15, "سَقَطَ"), (16, "يَسْقُطُ")],
            "u1-sleep": [(17, "نَامَ"), (18, "يَنَامُ")],
            "u1-break": [(19, "اِنْكَسَرَ"), (20, "يَنْكَسِرُ")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(
            sorted(item for occurrences in mapped.values() for item, _form in occurrences),
            list(range(1, 21)),
        )
        for card_id in mapped:
            self.assertEqual(vocabulary.count(f'card("{card_id}",'), 1, card_id)
        self.assertIn("Unit 1 Part 2 Exercise 5, p. 40", vocabulary)

    def test_unit_one_part_three_governance_examples_and_exercise_words_are_mapped(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        for example_id, arabic in (
            ("word-foundations-ex-30", "لَمْ يَذْهَبْ زَيْدٌ"),
            ("word-foundations-ex-31", "مَا ذَهَبَ زَيْدٌ"),
        ):
            match = re.search(
                r'\{\s*id: "' + re.escape(example_id) + r'".*?(?=\n  \{|\n\];)', lesson, re.S
            )
            self.assertIsNotNone(match, example_id)
            self.assertIn(f'arabic: "{arabic}"', match.group(0))
            self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 1 Part 3, p. 46."', match.group(0))

        cross_unit_example = re.search(
            r'\{\s*id: "word-foundations-ex-8".*?(?=\n  \{|\n\];)', lesson, re.S
        )
        self.assertIsNotNone(cross_unit_example)
        self.assertIn("page: 171", cross_unit_example.group(0))
        self.assertIn("Unit 3 Section 1 Part 3, p. 171", cross_unit_example.group(0))
        self.assertIn('role: "حَرْفُ عَطْفٍ"', cross_unit_example.group(0))
        self.assertIn("It links the second sentence to the first as حَرْفُ عَطْفٍ.", lesson)
        self.assertIn("p. 47's governance exercise concerns negative particles", lesson)

        vocabulary = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Part3ExerciseVocabularyReferences = \{(.*?)\n\};", vocabulary, re.S
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^"]+)" \}', entries)]
            for card_id, entries in re.findall(r'"([^"]+)": \[(.*?)\]', references.group(1), re.S)
        }
        expected = {
            "u1-hear": [(1, "يَسْمَعُ"), (2, "يَسْمَعَ"), (3, "سَمِعَ"), (4, "يَسْمَعْ"), (5, "يَسْمَعُ"), (16, "يَسْمَعْ")],
            "u1-sit": [(6, "يَجْلِسُ"), (7, "جَلَسَ"), (8, "يَجْلِسَ"), (9, "يَجْلِسْ"), (10, "يَجْلِسُ")],
            "u1-oppress": [(11, "يَظْلِمْ"), (12, "يَظْلِمَ"), (13, "يَظْلِمُ"), (14, "يَظْلِمُ"), (15, "ظَلَمَ")],
            "u2s2-ex-p100-zayd": [(item, "زَيْدٌ") for item in range(1, 6)],
            "u2s1p2-p79-abraham": [(item, "إِبْرَاهِيمُ") for item in range(6, 11)],
            "u2s2-ex-p91-muhammad": [(item, "مُحَمَّدًا") for item in range(11, 16)],
            "u2s2-ex-p94-musa": [(16, "مُوسَى")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(
            sorted(item for occurrences in mapped.values() for item, _form in occurrences),
            sorted([item for item in range(1, 17) for _ in range(2)]),
        )
        for card_id in mapped:
            self.assertIn(f'card("{card_id}",', vocabulary, card_id)
        self.assertIn("Unit 1 Part 3 Exercise 1, p. 47", vocabulary)

    def test_unit_one_supplement_exercises_two_to_five_match_pages_49_to_54(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1SupplementExerciseReferences = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        mapped = {
            card_id: tuple(int(page) for page in pages.split(","))
            for card_id, pages in re.findall(r'"([^\"]+)": \[([0-9, ]+)\]', references.group(1))
        }
        expected_references = {
            "u1n-believer": (49, 53), "u2s1p2-ex-75-fasting": (49, 53),
            "u2s1p2-p80-traveler": (49, 53), "u6-ex-p587-wrongdoer": (49, 53),
            "u6-ex-p584-creator": (49, 53), "u2s2-helper": (49,),
            "u2s2-ex-p105-reader": (49, 53), "u2s1p2-p80-raised": (50,),
            "u1sup-p49-sail": (53,), "u1sup-p49-raziq": (53,),
            "u3s1-ex-p157-ignorant": (53,), "u2s2-ex-p105-hungry": (53,),
            "u2s2-ex-p105-sad": (53,), "u2s1p2-p80-loser": (53,),
            "u1n-truthful": (53,), "u1n-scholar": (53,),
            "u2s2-ex-p105-angry": (53,), "u3s1-abundance": (53,),
            "u2s1p2-p80-smiling": (53,), "u2s1p2-p67-sick": (53,),
        }
        self.assertEqual(mapped, expected_references)

        new_cards = {
            "u1sup-p49-naim": (49, "sleeping, asleep (course-provided)", "نَائِمٌ"),
            "u1sup-p49-sail": (49, "one who asks, questioner (course-provided)", "سَائِلٌ، السَّائِلُ"),
            "u1sup-p49-munzil": (49, "one who sends down (course-provided)", "مُنْزِلٌ"),
            "u1sup-p49-raziq": (49, "provider, sustainer (course-provided)", "رَازِقٌ"),
            "u1sup-p49-abid": (49, "worshipper, one who worships (course-provided)", "عَابِدٌ"),
            "u1sup-p50-masul": (50, "the one asked, responsible (course-provided)", "الْمَسْؤُولُ"),
            "u1sup-p50-makul": (50, "eaten (course-provided)", "مَأْكُولٌ"),
            "u1sup-p50-makhluqan": (50, "the two created beings (course-provided)", "الْمَخْلُوقَانِ"),
            "u1sup-p50-marzooqa": (50, "provided, supplied (feminine; course-provided)", "مَرْزُوقَةٌ"),
            "u1sup-p50-mabud": (50, "worshipped (course-provided)", "الْمَعْبُودُ"),
            "u1sup-p50-maqroo": (50, "read, recited (course-provided)", "مَقْرُوءٌ"),
            "u1sup-p50-mansur": (50, "helped, supported (course-provided)", "مَنْصُورٌ"),
            "u1sup-p53-jawaan": (53, "famished, very hungry (course-provided)", "جَوْعَانُ"),
            "u1sup-p53-khallaq": (53, "creative, productive (intensive form; course-provided)", "خَلَّاقٌ"),
            "u1sup-p53-razzaq": (53, "provider, sustainer (intensive form; course-provided)", "رَزَّاقٌ"),
            "u1sup-p53-dhallam": (53, "great oppressor (intensive form; course-provided)", "ظَلَّامٌ"),
            "u1sup-p53-allam": (53, "very knowledgeable (intensive form; course-provided)", "عَلَّامٌ"),
            "u1sup-p53-atshan": (53, "thirsty (course-provided)", "عَطْشَانُ"),
            "u1sup-p53-mustayqiz": (53, "awake (masculine singular; course-provided)", "مُسْتَيْقِظٌ"),
            "u1sup-p54-af3al-dhalim": (54, "more unjust; most unjust (course-provided)", "أَظْلَمُ"),
            "u1sup-p54-af3al-sabir": (54, "more patient; most patient (course-provided)", "أَصْبَرُ"),
            "u1sup-p54-af3al-alim": (54, "more knowledgeable; most knowledgeable (course-provided)", "أَعْلَمُ"),
            "u1sup-p54-af3al-sadiq": (54, "more truthful; most truthful (course-provided)", "أَصْدَقُ"),
            "u1sup-p54-af3al-jahil": (54, "more ignorant; most ignorant (course-provided)", "أَجْهَلُ"),
            "u1sup-p54-af3al-sami": (54, "better able to hear; best able to hear (course-provided)", "أَسْمَعُ"),
            "u1sup-p54-af3al-marid": (54, "sicker; sickest (course-provided)", "أَمْرَضُ"),
            "u1sup-p54-af3al-shakir": (54, "more grateful; most grateful (course-provided)", "أَشْكَرُ"),
            "u1sup-p54-af3al-abid": (54, "more devoted in worship; most devoted (course-provided)", "أَعْبَدُ"),
            "u1sup-p54-af3al-arif": (54, "more knowledgeable, aware; most knowledgeable (course-provided)", "أَعْرَفُ"),
            "u1sup-p54-af3al-qari": (54, "more proficient at reading; most proficient (course-provided)", "أَقْرَأُ"),
            "u1sup-p54-af3al-nasir": (54, "more supportive; most supportive (course-provided)", "أَنْصَرُ"),
        }
        rows = {
            card_id: (int(page), english, arabic)
            for card_id, page, english, arabic in re.findall(
                r'card\("(u1sup-[^\"]+)",\s*1,\s*"Supplement Exercise [2-5]",\s*(49|50|53|54),\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(rows, new_cards)
        for card_id in new_cards:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
        self.assertIn("but do not include an English answer key.", source)
        self.assertIn("Also used in FSTU Arabic (2024), Unit 1 Supplement exercises, p. ${unit1Page}; the exercise supplies no English gloss.", source)

    def test_unit_one_supplement_vocabulary_reuses_summary_verb_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit1SupplementVocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-patient", "u1-truthful", "u1-thirsty", "u1-teach", "u1-absent", "u1-angry",
            "u1-forgive", "u1-abundant", "u1-lie", "u1-disbelieve", "u1-sick", "u1v-smile",
            "u1v-work-hard", "u1v-hasten", "u1v-warn", "u1-hungry", "u1-unaware", "u1-sad",
            "u1-attend", "u1-loss", "u1-satiated", "u1-thank",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"53"})
        for card_id in expected_ids:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)

        expected_page_53_pairs = {
            "u1-patient": ("to be patient", "صَبَرَ، يَصْبِرُ، صَبْرًا"),
            "u1-truthful": ("to tell the truth", "صَدَقَ، يَصْدُقُ، صِدْقًا"),
            "u1-thirsty": ("to be thirsty", "عَطِشَ، يَعْطَشُ، عَطَشًا"),
            "u1-teach": ("to teach", "عَلَّمَ، يُعَلِّمُ، تَعْلِيمًا"),
            "u1-absent": ("to be absent, hidden, unseen, vanish", "غَابَ، يَغِيبُ، غِيَابًا، غَيْبُوبَةً"),
            "u1-angry": ("to be angry", "غَضِبَ، يَغْضَبُ، غَضَبًا"),
            "u1-forgive": ("to forgive", "غَفَرَ، يَغْفِرُ، مَغْفِرَةً"),
            "u1-abundant": ("to be abundant", "كَثُرَ، يَكْثُرُ، كَثْرَةً"),
            "u1-lie": ("to lie, be dishonest", "كَذَبَ، يَكْذِبُ، كَذِبًا، كِذْبًا"),
            "u1-disbelieve": ("to disbelieve, be ungrateful", "كَفَرَ، يَكْفُرُ، كُفْرًا"),
            "u1-sick": ("to be sick", "مَرِضَ، يَمْرَضُ، مَرَضًا"),
            "u1v-smile": ("to smile", "اِبْتَسَمَ، يَبْتَسِمُ، اِبْتِسَامًا"),
            "u1v-work-hard": ("to work hard", "اِجْتَهَدَ، يَجْتَهِدُ، اِجْتِهَادًا"),
            "u1v-hasten": ("to hasten", "أَسْرَعَ، يُسْرِعُ، إِسْرَاعًا"),
            "u1v-warn": ("to warn", "أَنْذَرَ، يُنْذِرُ، إِنْذَارًا"),
            "u1-hungry": ("to be hungry", "جَاعَ، يَجُوعُ، جُوعًا"),
            "u1-unaware": ("to be unaware of, ignorant, not know", "جَهِلَ، يَجْهَلُ، جَهْلًا"),
            "u1-sad": ("to be sad, grieve", "حَزِنَ، يَحْزَنُ، حُزْنًا"),
            "u1-attend": ("to attend", "حَضَرَ، يَحْضُرُ، حُضُورًا"),
            "u1-loss": ("to make a loss", "خَسِرَ، يَخْسَرُ، خُسْرَانًا"),
            "u1-satiated": ("to be sated", "شَبِعَ، يَشْبَعُ، شِبَعًا، شَبْعًا"),
            "u1-thank": ("to thank", "شَكَرَ، يَشْكُرُ، شُكْرًا"),
        }
        summary_entries = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u1(?:n|v)?-[^\"]+)",\s*1,\s*"Summary",\s*\d+,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual({card_id: summary_entries[card_id] for card_id in expected_page_53_pairs}, expected_page_53_pairs)

    def test_unit_one_page_16_noun_flashcard_uses_printed_example(self) -> None:
        source = read("data/rules/lessons/word-foundations.js")
        flashcards = re.search(r"const flashcardTopics = \[(.*?)\n\];", source, re.S)
        self.assertIsNotNone(flashcards)
        self.assertIn(
            '["introduction", "Word Classes", "Which word class includes الْقَلَمُ?", "اِسْمٌ", "It is a noun; the source uses الْقَلَمُ as its noun example. (p. 16)"]',
            flashcards.group(1),
        )
        self.assertNotIn("Which word class includes الْكِتَابُ?", flashcards.group(1))

    def test_unit_one_page_16_key_words_are_source_cited_vocabulary_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u1-intro-word": ("word", "كَلِمَة ج كَلِمَات"),
            "u1-intro-noun": ("noun", "اِسْم ج أَسْمَاء"),
            "u1-intro-verb": ("verb", "فِعْل ج أَفْعَال"),
            "u1-intro-particle": ("particle", "حَرْف ج حُرُوف"),
        }
        for card_id, (english, arabic) in expected.items():
            self.assertEqual(
                source.count(f'card("{card_id}", 1, "Introduction Key Words", 16, "{english}", "{arabic}")'),
                1,
                card_id,
            )
        source_ids = re.findall(r'card\("([^\"]+)"', source)
        self.assertEqual(len(source_ids), len(set(source_ids)))

    def test_unit_one_page_20_exercise_one_maps_all_noun_forms_by_item(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Page20Exercise1References = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        entries = re.findall(r'"([^\"]+)": \[(.*?)\]', references.group(1), re.S)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', forms)]
            for card_id, forms in entries
        }
        expected = {
            "u1n-lord": [(1, "الرَّبُّ"), (2, "رَبٌّ")],
            "u1n-messenger": [(3, "الرَّسُولُ"), (4, "رَسُولٌ")],
            "u1n-prophet": [(5, "النَّبِيُّ"), (6, "نَبِيٌّ")],
            "u1n-book": [(7, "الْكُتُبُ"), (8, "كُتُبٌ")],
            "u1n-garden-heaven": [(9, "جَنَّةٌ")],
            "u1n-imam": [(10, "الْإِمَامُ")],
            "u1n-man": [(11, "رَجُلٌ")],
            "u1n-student-m": [(12, "الطَّالِبُ")],
            "u1n-student-f": [(13, "طَالِبَةٌ")],
            "u1n-woman": [(14, "اِمْرَأَةٌ")],
            "u1n-child-m": [(15, "الطِّفْلُ")],
            "u1n-pen": [(16, "قَلَمٌ")],
            "u1n-chair": [(17, "الْكُرْسِيُّ")],
            "u1n-teacher-m": [(18, "مُعَلِّمٌ")],
            "u1n-teacher-f": [(19, "الْمُعَلِّمَةُ")],
            "u1n-desk": [(20, "مَكَاتِبُ")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(sum(map(len, mapped.values())), 20)
        self.assertEqual(sorted(item for forms in mapped.values() for item, _ in forms), list(range(1, 21)))
        self.assertIn("Unit 1 Part 1 Exercise 1, p. 20", source)
        self.assertIn("classify each noun as مَعْرِفَةٌ or نَكِرَةٌ", source)

    def test_unit_one_page_22_exercise_two_maps_all_gender_forms_by_item(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit1Page22Exercise2References = \{(.*?)\n\};", source, re.S
        )
        self.assertIsNotNone(references)
        entries = re.findall(r'"([^\"]+)": \[(.*?)\]', references.group(1), re.S)
        mapped = {
            card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', forms)]
            for card_id, forms in entries
        }
        expected = {
            "u1n-sister": [(1, "أُخْتٌ")], "u1n-grandmother": [(2, "الْجَدَّةُ")],
            "u1n-sky": [(3, "سَمَاءٌ")], "u1n-uncle-paternal": [(4, "الْعَمُّ")],
            "u1n-mother": [(5, "أُمٌّ"), (8, "الْأُمَّهَاتُ")],
            "u1n-aunt-maternal": [(6, "خَالَةٌ")], "u1n-teacher-m": [(7, "مُعَلِّمٌ")],
            "u1n-daughter": [(9, "بَنَاتٌ"), (12, "الْبِنْتُ")],
            "u1n-student-f": [(10, "طَالِبَةٌ")], "u1n-fire": [(11, "نَارٌ")],
            "u1n-garden-heaven": [(13, "الْجَنَّةُ")], "u1n-earth": [(14, "أَرْضٌ")],
            "u1n-grandfather": [(15, "الْجَدُّ")], "u1n-year": [(16, "السَّنَةُ")],
            "u1n-soul": [(17, "نُفُوسٌ")], "u1n-child-f": [(18, "الطِّفْلَةُ")],
            "u1n-night": [(19, "اللَّيْلَةُ")], "u1n-woman": [(20, "نِسَاءٌ")],
        }
        self.assertEqual(mapped, expected)
        self.assertEqual(sum(map(len, mapped.values())), 20)
        self.assertEqual(sorted(item for forms in mapped.values() for item, _ in forms), list(range(1, 21)))
        self.assertIn("Unit 1 Part 1 Exercise 2, p. 22", source)
        self.assertIn("classify each noun as مُذَكَّرٌ or مُؤَنَّثٌ", source)

    def test_unit_one_page_24_exercises_three_and_four_map_every_printed_form(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_name = {
            "additionalUnit1Page24Exercise3References": {
                "u1n-grandfather": [(1, "جَدَّانِ")],
                "u1n-uncle-paternal": [(2, "الْعَمَّانِ")],
                "u1n-hand": [(3, "يَدَانِ")],
                "u1n-aunt-maternal": [(4, "الْخَالَتَانِ")],
                "u1n-garden-heaven": [(5, "جَنَّتَانِ")],
                "u1n-man": [(6, "الرَّجُلَانِ")],
                "u1n-woman": [(7, "اِمْرَأَتَانِ")],
                "u1n-imam": [(8, "إِمَامَانِ")],
                "u1n-eye-spring": [(9, "الْعَيْنَانِ")],
                "u1n-teacher-m": [(10, "الْمُعَلِّمَانِ")],
                "u1-p24-ex3-wishes": [(11, "أَمَانٍ")],
                "u1n-daughter": [(12, "الْبِنْتَانِ")],
                "u1n-child-f": [(13, "الطِّفْلَتَانِ")],
                "u1n-pen": [(14, "الْقَلَمَانِ")],
                "u1n-year": [(15, "سَنَتَانِ")],
                "u1n-night": [(16, "اللَّيْلَتَانِ")],
                "u1n-sister": [(17, "أُخْتَانِ")],
                "u1n-wind": [(18, "رِيحٌ")],
            },
            "additionalUnit1Page24Exercise4References": {
                "u1n-year": [(1, "السَّنَةُ")],
                "u1n-book": [(2, "كِتَابٌ")],
                "u1n-earth": [(3, "أَرْضٌ")],
                "u1n-hand": [(4, "يَدٌ")],
                "u1n-child-f": [(5, "الطِّفْلَةُ")],
                "u1n-teacher-f": [(6, "مُعَلِّمَةٌ")],
                "u1n-imam": [(7, "إِمَامٌ")],
                "u1n-desk": [(8, "مَكْتَبٌ")],
                "u1n-night": [(9, "اللَّيْلَةُ")],
                "u1n-aunt-maternal": [(10, "خَالَةٌ")],
                "u1n-uncle-paternal": [(11, "الْعَمُّ")],
                "u1n-sister": [(12, "أُخْتٌ")],
                "u1n-garden-heaven": [(13, "جَنَّةٌ"), (14, "الْجَنَّةُ")],
                "u1n-eye-spring": [(15, "عَيْنٌ")],
                "u1n-man": [(16, "الرَّجُلُ")],
                "u1n-woman": [(17, "اِمْرَأَةٌ"), (18, "الْمَرْأَةُ")],
            },
        }
        for name, expected in expected_by_name.items():
            block = re.search(r"const " + name + r" = \{(.*?)\n\};", source, re.S)
            self.assertIsNotNone(block, name)
            entries = re.findall(r'"([^\"]+)": \[(.*?)\]', block.group(1), re.S)
            mapped = {
                card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', forms)]
                for card_id, forms in entries
            }
            self.assertEqual(mapped, expected, name)
            self.assertEqual(sum(map(len, mapped.values())), 18, name)
            self.assertEqual(
                sorted(item for forms in mapped.values() for item, _ in forms),
                list(range(1, 19)),
                name,
            )
        self.assertIn("Unit 1 Part 1 Exercise 3, p. 24", source)
        self.assertIn("Unit 1 Part 1 Exercise 4, p. 24", source)
        self.assertIn('card("u1-p24-ex3-wishes", 1, "Part 1 Exercise 3", 24, "wishes (course-provided)", "أَمَانٍ")', source)

    def test_unit_one_pages_25_and_26_exercises_map_all_printed_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected_by_name = {
            "additionalUnit1Page25Exercise5References": {
                "u1n-muslim": [(1, "الْمُسْلِمُ"), (2, "مُسْلِمُونَ")],
                "u1n-truthful": [(3, "صَادِقٌ"), (4, "الصَّادِقُونَ")],
                "u1n-patient": [(5, "صَابِرَانِ"), (16, "صَابِرُونَ")],
                "u1n-sitting": [(6, "جَالِسُونَ")],
                "u1n-believer": [(7, "مُؤْمِنُونَ")],
                "u1n-thankful": [(8, "الشَّاكِرُونَ")],
                "u1n-sincere": [(9, "مُخْلِصُونَ")],
                "u1n-pious": [(10, "صَالِحُونَ"), (14, "الصَّالِحُونَ")],
                "u1n-transgressor": [(11, "الْفَاسِقُونَ")],
                "u1n-teacher-m": [(12, "الْمُعَلِّمُونَ")],
                "u1n-hardworking": [(13, "مُجْتَهِدُونَ")],
                "u1n-prophet": [(15, "النَّبِيُّونَ")],
            },
            "additionalUnit1Page25Exercise6References": {
                "u1n-garden-heaven": [(1, "الْجَنَّاتُ")],
                "u1n-hardworking": [(2, "الْمُجْتَهِدَاتُ")],
                "u1n-patient": [(3, "الصَّابِرَاتُ")],
                "u1n-muslim": [(4, "الْمُسْلِمَاتُ")],
                "u1n-daughter": [(5, "الْبَنَاتُ")],
                "u1n-year": [(6, "سَنَوَاتٌ")],
                "u1n-sister": [(7, "أَخَوَاتٌ")],
                "u1n-truthful": [(8, "الصَّادِقَاتُ")],
                "u1n-sitting": [(9, "جَالِسَاتٌ")],
                "u1n-student-f": [(10, "الطَّالِبَاتُ")],
                "u1n-aunt-maternal": [(11, "خَالَاتٌ")],
                "u1n-sincere": [(12, "الْمُخْلِصَتَانِ")],
                "u1n-believer": [(13, "مُؤْمِنَاتٌ")],
                "u1n-thankful": [(14, "الشَّاكِرَاتُ")],
                "u1n-transgressor": [(15, "الْفَاسِقَةُ")],
                "u1n-pious": [(16, "الصَّالِحَاتُ")],
            },
            "additionalUnit1Page26Exercise7References": {
                "u1n-father": [(1, "آبَاءٌ")],
                "u1n-chapter": [(2, "السُّوَرُ")],
                "u1n-guest": [(3, "الضُّيُوفُ")],
                "u1n-brother": [(4, "الْإِخْوَانُ"), (7, "إِخْوَةٌ")],
                "u1n-mountain": [(5, "الْجِبَالُ")],
                "u1n-star": [(6, "النُّجُومُ")],
                "u1n-book": [(8, "الْكُتُبُ")],
                "u1n-pen": [(9, "الْأَقْلَامُ")],
                "u1n-nation": [(10, "أَقْوَامٌ")],
                "u1n-servant": [(11, "الْعِبَادُ")],
                "u1n-child-m": [(12, "الْأَطْفَالُ")],
                "u1-p26-ex7-rabbits": [(13, "الْأَرْنَابُ")],
                "u1n-prophet": [(14, "الْأَنْبِيَاءُ")],
                "u1n-messenger": [(15, "رُسُلٌ")],
                "u1n-garden-heaven": [(16, "جَنَّاتٌ")],
                "u1n-man": [(17, "الرِّجَالُ")],
                "u1n-woman": [(18, "النِّسَاءُ")],
            },
        }
        expected_count = {"additionalUnit1Page25Exercise5References": 16,
                          "additionalUnit1Page25Exercise6References": 16,
                          "additionalUnit1Page26Exercise7References": 18}
        for name, expected in expected_by_name.items():
            block = re.search(r"const " + name + r" = \{(.*?)\n\};", source, re.S)
            self.assertIsNotNone(block, name)
            entries = re.findall(r'"([^\"]+)": \[(.*?)\]', block.group(1), re.S)
            mapped = {
                card_id: [(int(item), form) for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', forms)]
                for card_id, forms in entries
            }
            self.assertEqual(mapped, expected, name)
            self.assertEqual(sum(map(len, mapped.values())), expected_count[name], name)
            self.assertEqual(
                sorted(item for forms in mapped.values() for item, _ in forms),
                list(range(1, expected_count[name] + 1)),
                name,
            )
        self.assertIn('card("u1-p26-ex7-rabbits", 1, "Part 1 Exercise 7", 26, "rabbits (course-provided)", "الْأَرْنَابُ")', source)
        self.assertIn("No correction or exercise translation is inferred.", source)

    def test_unit_one_page_18_sun_and_moon_letter_table_matches_source(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        marker = 'className: "word-foundations-p18-sun-moon-letters-table"'
        self.assertIn(marker, lesson)
        table = lesson.split(marker, 1)[1].split("\n    },", 1)[0]
        rows = [
            row for row in re.findall(r'\["([^\"]*)", "([^\"]*)", "([^\"]*)"\]', table)
            if row[0].startswith(("Sun", "Moon"))
        ]
        expected = [
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ت", "التَّاجِرُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ث", "الثَّوْبُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "د", "الدُّنْيَا"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ذ", "الذَّهَبُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ر", "الرَّجُلُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ز", "الزَّهْرَةُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "س", "السَّمَكُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ش", "الشَّمْسُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ص", "الصَّدْرُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ض", "الضَّيْفُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ط", "الطَّالِبُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ظ", "الظُّهْرُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ل", "اللَّحْمُ"),
            ("Sun · حُرُوفٌ شَمْسِيَّةٌ", "ن", "النَّجْمُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "أ", "الْأَبُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ب", "الْبَابُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ج", "الْجَنَّةُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ح", "الْحِمَارُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "خ", "الْخُبْزُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ع", "الْعَيْنُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "غ", "الْغِذَاءُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ف", "الْقَلَمُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ق", "الْقَمَرُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ك", "الْكَلْبُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "م", "الْمَاءُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "و", "الْوَلَدُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ه", "الْهَوَاءُ"),
            ("Moon · حُرُوفٌ قَمَرِيَّةٌ", "ي", "الْيَدُ"),
        ]
        self.assertEqual(rows, expected)
        self.assertEqual(sum(row[0].startswith("Sun") for row in rows), 14)
        self.assertEqual(sum(row[0].startswith("Moon") for row in rows), 14)
        self.assertIn("FSTU Arabic (2024), Unit 1 Part 1, p. 18", table)

    def test_unit_one_derived_noun_and_quality_plural_patterns_are_source_mapped(self) -> None:
        source = read("data/rules/lessons/word-foundations.js")
        terminology = re.search(r"const terminologyTopics = \[(.*?)\n\];", source, re.S)
        cards = re.search(r"const flashcardTopics = \[(.*?)\n\];", source, re.S)
        quizzes = re.search(r"const quizTopics = \[(.*?)\n\]\.map", source, re.S)
        self.assertIsNotNone(terminology)
        self.assertIsNotNone(cards)
        self.assertIsNotNone(quizzes)

        self.assertEqual(len(re.findall(r"^\s+\[", terminology.group(1), re.M)), 37)
        self.assertEqual(len(re.findall(r"^\s+\[", cards.group(1), re.M)), 94)
        self.assertEqual(len(re.findall(r"^\s+\[", quizzes.group(1), re.M)), 64)
        self.assertIn('"Derived noun", "مُشْتَقٌّ"', terminology.group(1))
        self.assertIn('"Fully declinable (مُنْصَرِفٌ)", "مُنْصَرِفٌ"', terminology.group(1))
        self.assertIn('FSTU Arabic (2024), Unit 1 Part 1, p. 29.', terminology.group(1))
        self.assertIn("word-foundations-term-${String(index + 1).padStart(2, \"0\")}", source)
        self.assertIn("word-foundations-fc-${String(index + 1).padStart(2, \"0\")}", source)
        self.assertIn("word-foundations-q-${String(index + 1).padStart(2, \"0\")}", source)
        self.assertIn("أَفْعِلَاء (غَنِيّ / أَغْنِيَاء), فُعَلَاء (فَقِير / فُقَرَاء), and فِعَال (صَغِير / صِغَار)", cards.group(1))
        self.assertIn("عَاقِل / عُقَلَاء", cards.group(1))
        self.assertIn("three common broken-plural patterns", quizzes.group(1))
        card_pages = re.findall(r'^\s+\["part-1", [^\n]*?, "(18|19|23|24|26)"\],?$', cards.group(1), re.M)[-7:]
        quiz_pages = re.findall(r'^\s+\["part-1", [^\n]*?, "(18|19|23|24|26)"\],?$', quizzes.group(1), re.M)[-7:]
        self.assertEqual(card_pages, ["18", "19", "23", "24", "24", "26", "23"])
        self.assertEqual(quiz_pages, ["18", "19", "23", "24", "24", "26", "23"])
        for evidence in (
            "الْوَلَدُ (“a child”) with الْعِلْمُ (“knowledge”)",
            "both readings for طُلَّاب",
            "جَنَّة → جَنَّتَانِ",
            "مُسْلِمَة → مُسْلِمَات",
            "formation of a broken plural",
        ):
            self.assertIn(evidence, cards.group(1))
        catalog = json.loads(read("data/rules/index.js").split("export default", 1)[1].strip().rstrip(";"))
        unit1 = next(item for item in catalog["lessons"] if item["id"] == "word-foundations")
        self.assertEqual(unit1["counts"], {"examples": 36, "flashcards": 94, "quiz": 64})
        self.assertIn("Does Arabic grammatical gender apply only to living nouns or to biological sex?", cards.group(1))
        self.assertIn("even if it is neither male nor female", cards.group(1))
        self.assertIn('"Which statement matches the source\'s definition of grammatical gender?"', quizzes.group(1))
        self.assertIn("whether or not they are biologically male or female", quizzes.group(1))
        self.assertIn("(p. 21)", cards.group(1))
        self.assertIn("(p. 21)", quizzes.group(1))
        self.assertIn("“one(s)” or “person/people” where needed", cards.group(1))
        self.assertIn("(p. 25)", cards.group(1))
        self.assertIn('“one(s)” or “person/people,” when needed', quizzes.group(1))
        self.assertIn("(p. 25)", quizzes.group(1))
        self.assertIn("even though it has no tanwīn", cards.group(1))
        self.assertIn("The textbook states this exception directly in its dual section. (p. 23)", cards.group(1))
        self.assertIn("Which iʿrāb state does the source list for فِعْلُ الْأَمْر?", cards.group(1))
        self.assertIn("The p. 35 verb chart lists the imperative only under this state. (p. 35)", cards.group(1))
        self.assertIn("Does the textbook print every adjective plural in its vocabulary lists?", cards.group(1))
        self.assertIn("Some are printed with the adjective; others must be deduced from the verb.", cards.group(1))
        self.assertIn("What does the p. 52 vocabulary-list note say about adjective plurals?", quizzes.group(1))
        self.assertIn("(p. 52)", quizzes.group(1))
        for source_point in (
            "What does لَمْ do when it precedes الْمُضَارِعُ?",
            "How does the source use مَا to negate الْمَاضِي?",
            "What time meaning does مَا give الْمُضَارِعُ in the source's negative-particle table?",
            "What time meanings does لَا give الْمُضَارِعُ in the source?",
            "What does لَنْ do to the following الْمُضَارِعُ in the source's future-negative pattern?",
            "How does the source form the feminine الْمَاضِي?",
            "How does the source form the feminine الْمُضَارِعُ?",
            "In the source's passive-voice description, what happens to the subject?",
            "How does the source form the passive الْمَاضِي?",
            "How does the source form the passive الْمُضَارِعُ?",
            "How does the source translate English passive forms across tenses?",
        ):
            self.assertIn(source_point, cards.group(1))

        self.assertIn("How can the source identify a dual noun as definite or indefinite without tanwīn?", quizzes.group(1))
        self.assertIn("(p. 23)", quizzes.group(1))
        self.assertIn("Which iʿrāb state does the source list for فِعْلُ الْأَمْر?", quizzes.group(1))
        self.assertIn("The p. 35 verb chart lists the imperative only under this state. (p. 35)", quizzes.group(1))
        for source_point in (
            "What does لَمْ do to الْمُضَارِعُ in the source's negative pattern?",
            "Which past form does the source place after مَا for a negative past meaning?",
            "Which time readings does the source give for مَا + الْمُضَارِعُ?",
            "What time readings can لَا give الْمُضَارِعُ in the source's table?",
            "Which description matches لَنْ + الْمُضَارِعُ in the source?",
            "How does the source form the feminine past verb?",
            "What change forms the feminine الْمُضَارِعُ in the source's example?",
            "How does the source define the passive-voice subject?",
            "Which description matches the source's past passive pattern?",
            "Which description matches the source's passive الْمُضَارِعُ pattern?",
            "What changes to show tense in the source's English passive translations?",
        ):
            self.assertIn(source_point, quizzes.group(1))
        for phrase in (
            "usually a one- or two-letter word. Source: p. 16.",
            "How does the source describe an اِسْمٌ?",
            "The source qualifies this description with “usually.” (p. 16)",
            "جَمْعٌ (plural).",
            '"Moon letters", "حُرُوفٌ قَمَرِيَّةٌ"',
            '"Sun letters", "حُرُوفٌ شَمْسِيَّةٌ"',
            "What are حُرُوفٌ قَمَرِيَّةٌ?",
            "What are حُرُوفٌ شَمْسِيَّةٌ?",
        ):
            self.assertIn(phrase, source)
        curriculum = read("CURRICULUM_MAP.md")
        noun_crosswalk = curriculum.split("**Unit 1 Part 1 exercise skill crosswalk (Exercises 1–8):**", 1)[1]
        noun_crosswalk = noun_crosswalk.split("**Part 1 crosswalk total:**", 1)[0]
        noun_rows = re.findall(r"^\| Exercise (\d+) \| (\d+) \| (\d+) \|", noun_crosswalk, re.M)
        self.assertEqual(noun_rows, [
            ("1", "20", "20"), ("2", "22", "20"), ("3", "23", "18"),
            ("4", "23", "18"), ("5", "25", "16"), ("6", "25", "16"),
            ("7", "26", "18"), ("8", "30", "16"),
        ])
        self.assertEqual(sum(int(row[2]) for row in noun_rows), 142)
        verb_crosswalk = curriculum.split("**Unit 1 Part 2 exercise skill crosswalk (Exercises 1–10):**", 1)[1]
        verb_crosswalk = verb_crosswalk.split("**Part 2 crosswalk total:**", 1)[0]
        rows = re.findall(r"^\| Exercise (\d+) \| (\d+) \| (\d+) \|", verb_crosswalk, re.M)
        self.assertEqual(rows, [
            ("1", "34", "12"), ("2", "34", "12"), ("3", "36", "12"),
            ("4", "39", "20"), ("5", "40", "20"), ("6", "42", "18"),
            ("7", "42", "15"), ("8", "43", "18"), ("9", "43", "15"),
            ("10", "44", "16"),
        ])
        self.assertEqual(sum(int(row[2]) for row in rows), 158)
        supplement_crosswalk = curriculum.split("**Unit 1 Supplement exercise skill crosswalk (Exercises 2–5):**", 1)[1]
        supplement_crosswalk = supplement_crosswalk.split("**Supplement crosswalk total:**", 1)[0]
        supplement_rows = re.findall(r"^\| Exercise (\d+) \| (\d+) \| (\d+) \|", supplement_crosswalk, re.M)
        self.assertEqual(supplement_rows, [("2", "49", "12"), ("3", "50", "8"), ("4", "53", "25"), ("5", "54", "12")])
        self.assertEqual(sum(int(row[2]) for row in supplement_rows), 57)
        self.assertIn("Unit 1 (23 groups / 373 items)", read("README.md"))


    def test_unit_one_supplement_printed_examples_are_source_mapped(self) -> None:
        source = read("data/rules/lessons/word-foundations.js")
        examples = re.search(r"const examples = \[(.*?)\n\];", source, re.S)
        self.assertIsNotNone(examples)
        expected = {
            "word-foundations-ex-22": (49, "رَزَقَ، يَرْزُقُ، رِزْقًا، رَازِقٌ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 49."),
            "word-foundations-ex-23": (49, "أَنْذَرَ، يُنْذِرُ، إِنْذَارًا، مُنْذِرٌ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 49."),
            "word-foundations-ex-24": (50, "رَزَقَ، يَرْزُقُ، رِزْقًا، مَرْزُوقٌ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 50."),
            "word-foundations-ex-25": (50, "أَنْذَرَ، يُنْذِرُ، إِنْذَارًا، مُنْذَرٌ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 50."),
            "word-foundations-ex-26": (51, "كَثُرَ، يَكْثُرُ، كَثْرَةً، كَثِيرٌ؛ صَبَرَ، يَصْبِرُ، صَبْرًا، صَبُورٌ؛ غَضِبَ، يَغْضَبُ، غَضَبًا، غَضْبَانُ، غَضْبَى؛ صَبَرَ، يَصْبِرُ، صَبْرًا، صَبَّارٌ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 51."),
            "word-foundations-ex-27": (52, "مُجْتَهِدٌ، غَنِيٌّ؛ عَابِدٌ ج عَبَدَةٌ، كَافِرٌ ج كُفَّارٌ، عَاقِلٌ ج عُقَلَاءُ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 52."),
            "word-foundations-ex-28": (54, "صَدَقَ، يَصْدُقُ، صِدْقًا، أَصْدَقُ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 54."),
            "word-foundations-ex-29": (54, "غَضِبَ، يَغْضَبُ، غَضَبًا، أَغْضَبُ.", "FSTU Arabic (2024), Unit 1 Supplement, p. 54."),
        }
        rows = {}
        for card_id in expected:
            row = re.search(r'\{ id: "' + re.escape(card_id) + r'",([^\n]+)', examples.group(1))
            self.assertIsNotNone(row, card_id)
            page = re.search(r'page: (49|50|51|52|54)', row.group(1))
            arabic = re.search(r'arabic: "([^\"]+)"', row.group(1))
            citation = re.search(r'sourceReference: "([^\"]+)"', row.group(1))
            self.assertIsNotNone(page, card_id)
            self.assertIsNotNone(arabic, card_id)
            self.assertIsNotNone(citation, card_id)
            rows[card_id] = (int(page.group(1)), arabic.group(1), citation.group(1))
        self.assertEqual(rows, expected)
        self.assertIn('"exampleCount": 12', read("data/rules/index.js"))
        self.assertIn('"counts": { "examples": 36, "flashcards": 94, "quiz": 64 }', read("data/rules/index.js"))

    def test_repeated_unit_three_descriptive_phrase_vocabulary_uses_existing_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalPhraseVocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected = {
            "u3s1-great": "138", "u3s1-ugly": "138", "u3s1-few": "138",
            "u3s1-abundance": "138", "u3s1-noble": "138", "u3s1-heavy": "138",
            "u3s1-beautiful": "138", "u3s1-pleasant": "138", "u3s1-pure-khalis": "138",
            "u3s1-light": "138", "u3s1-palatable": "138",
            "u3s1-scholar": "139", "u3s1-deed": "139", "u3s1-poor": "139",
            "u3s1-river": "139", "u3s1-orphan": "139", "u3s1-teacher": "139",
            "u3s1-spouse": "139", "u3s1-young-man": "139",
            "u3s1-witness-martyr": "139", "u3s1-shaykh": "139",
        }
        self.assertEqual(mapped, expected)
        self.assertIn('card("u3s1-closed", 3, "Section 1, Part 1", 138, "closed", "مُغْلَق")', source)
        self.assertIn("Also listed in FSTU Arabic (2024), Unit 3 Section 1 Part 1 vocabulary, p. ${phrasePage}.", source)

    def test_unit_three_part_one_verb_vocabulary_and_exercises_are_crosswalked(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit3Part1VerbVocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        self.assertEqual(mapped, {
            "u3s1-healthy": "142", "u3s1-harm": "142", "u3s1-punish": "142",
            "u3s1-successful": "142", "u3s1-hypocritically": "142",
            "u3s1-call-prayer": "142", "u3s1-ascribe-partners": "142",
            "u3s1-avail": "142", "u3s1-account": "142", "u3s1-hajj-verb": "142",
        })
        for card_id in mapped:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
        self.assertIn("additionalUnit3Part1VerbVocabularyReferences[id]", source)

        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("The crosswalk contains 12 groups and 168 numbered items.", curriculum)
        crosswalk = curriculum.split("**Numbered exercise crosswalk:**", 1)[1].split("- Part 2 —", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", crosswalk, re.M)
        ]
        self.assertEqual(rows, [
            (1, 138, 16), (2, 138, 12), (3, 139, 12), (4, 140, 16),
            (5, 140, 16), (6, 141, 15), (7, 141, 15), (8, 142, 15),
            (9, 143, 15), (10, 144, 12), (11, 146, 12), (12, 146, 12),
        ])
        self.assertEqual(sum(row[2] for row in rows), 168)

    def test_unit_three_part_two_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("six groups and 99 numbered items", curriculum)
        crosswalk = curriculum.split("six groups and 99 numbered items", 1)[1].split("- Part 3 —", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", crosswalk, re.M)
        ]
        self.assertEqual(rows, [
            (1, 149, 20), (2, 149, 20), (3, 149, 20),
            (4, 150, 12), (5, 150, 12), (6, 152, 15),
        ])
        self.assertEqual(sum(row[2] for row in rows), 99)

    def test_unit_three_part_three_vocabulary_reuses_summary_cards_and_source_spelling(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*3,\s*(?:"[^\"]*"|[^,]+),\s*\d+,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        references = re.search(r"const additionalUnit3Part3VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        page_154 = {
            "u3s1-well-being", "u3s1-village", "u3s1-resurrection", "u3s1-city-madina",
            "u3s1-straight", "u3s1-dead", "u3s1-compulsory", "u3s1-son", "u3s1-hot",
            "u3s1-living", "u3s1-bread", "u3s1-alcohol", "u3s1-pomegranate", "u3s1-companion",
        }
        page_168 = {
            "u3s1-appreciative", "u3s1-all-powerful", "u3s1-all-subtle", "u3s1-all-encompassing",
            "u3s1-all-wise", "u3s1-forbearing", "u3s1-all-aware", "u3s1-most-kind",
        }
        self.assertEqual({key for key, page in mapped.items() if page == "154"}, page_154)
        self.assertEqual({key for key, page in mapped.items() if page == "168"}, page_168)
        expected_pairs = {
            "u3s1-well-being": ("well-being", "عَافِيَةٌ"),
            "u3s1-village": ("village", "قَرْيَة ج قُرًى"),
            "u3s1-resurrection": ("resurrection", "قِيَامَةٌ"),
            "u3s1-city-madina": ("city", "مَدِينَة ج مُدُن"),
            "u3s1-straight": ("straight", "مُسْتَقِيمٌ"),
            "u3s1-dead": ("dead", "مَيِّت ج أَمْوَات"),
            "u3s1-compulsory": ("compulsory", "وَاجِبٌ"),
            "u3s1-son": ("son", "اِبْن ج أَبْنَاء، وَن"),
            "u3s1-hot": ("hot", "حَارٌّ"),
            "u3s1-living": ("living", "حَيّ ج أَحْيَاء"),
            "u3s1-bread": ("bread", "خُبْز ج أَخْبَاز"),
            "u3s1-alcohol": ("alcohol", "خَمْرٌ"),
            "u3s1-pomegranate": ("pomegranate", "رُمَّانَة ج رُمَّانَات"),
            "u3s1-companion": ("companion", "صَحَابِيّ ج صَحَابَة"),
            "u3s1-appreciative": ("Appreciative", "شَاكِرٌ"),
            "u3s1-all-powerful": ("All-Powerful", "قَوِيٌّ"),
            "u3s1-all-subtle": ("All-Subtle", "لَطِيفٌ"),
            "u3s1-all-encompassing": ("All-Encompassing", "وَاسِعٌ"),
            "u3s1-all-wise": ("All-Wise", "حَكِيمٌ"),
            "u3s1-forbearing": ("Forbearing", "حَلِيمٌ"),
            "u3s1-all-aware": ("All-Aware", "خَبِيرٌ"),
            "u3s1-most-kind": ("Most Kind", "رَؤُوفٌ"),
        }
        for card_id, expected_pair in expected_pairs.items():
            self.assertEqual(cards.get(card_id), expected_pair, f"checked Unit 3 vocabulary pair: {card_id}")
        for card_id in mapped:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
        self.assertIn('card("u3s1-most-kind", 3, 1, 238, "Most Kind", "رَؤُوفٌ")', source)
        self.assertIn("additionalUnit3Part3VocabularyReferences[id]", source)

    def test_unit_three_part_three_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all 21 exercises, 246 numbered items total", curriculum)
        crosswalk = curriculum.split("all 21 exercises, 246 numbered items total", 1)[1].split("- Part 4 —", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", crosswalk, re.M)
        ]
        self.assertEqual(rows, [
            (1, 154, 12), (2, 154, 12), (3, 155, 12), (4, 155, 14),
            (5, 156, 10), (6, 157, 10), (7, 157, 10), (8, 158, 16),
            (9, 159, 10), (10, 160, 14), (11, 161, 10), (12, 163, 14),
            (13, 163, 10), (14, 164, 12), (15, 165, 14), (16, 166, 10),
            (17, 167, 10), (18, 169, 12), (19, 170, 8), (20, 171, 14),
            (21, 172, 12),
        ])
        self.assertEqual(sum(row[2] for row in rows), 246)

    def test_unit_three_part_three_exercise_vocabulary_reuses_canonical_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        maps = [
            ("additionalUnit3Part3P154Exercise1VocabularyReferences", 154, 20, 1),
            ("additionalUnit3Part3P154Exercise2VocabularyReferences", 154, 12, 2),
            ("additionalUnit3Part3P155Exercise3VocabularyReferences", 155, 36, 3),
            ("additionalUnit3Part3P155Exercise4VocabularyReferences", 155, 51, 4),
            ("additionalUnit3Part3P156Exercise5VocabularyReferences", 156, 37, 5),
            ("additionalUnit3Part3P157Exercise6VocabularyReferences", 157, 31, 6),
            ("additionalUnit3Part3P157Exercise7VocabularyReferences", 157, 36, 7),
            ("additionalUnit3Part3P158Exercise8VocabularyReferences", 158, 50, 8),
            ("additionalUnit3Part3P159Exercise9VocabularyReferences", 159, 28, 9),
            ("additionalUnit3Part3P160Exercise10VocabularyReferences", 160, 51, 10),
            ("additionalUnit3Part3P161Exercise11VocabularyReferences", 161, 31, 11),
            ("additionalUnit3Part3P163Exercise12VocabularyReferences", 163, 35, 12),
            ("additionalUnit3Part3P163Exercise13VocabularyReferences", 163, 25, 13),
            ("additionalUnit3Part3P164Exercise14VocabularyReferences", 164, 38, 14),
            ("additionalUnit3Part3P165Exercise15VocabularyReferences", 165, 43, 15),
            ("additionalUnit3Part3P166Exercise16VocabularyReferences", 166, 40, 16),
            ("additionalUnit3Part3P167Exercise17VocabularyReferences", 167, 31, 17),
            ("additionalUnit3Part3P169Exercise18VocabularyReferences", 169, 15, 18),
            ("additionalUnit3Part3P170Exercise19VocabularyReferences", 170, 29, 19),
            ("additionalUnit3Part3P171Exercise20VocabularyReferences", 171, 63, 20),
            ("additionalUnit3Part3P172Exercise21VocabularyReferences", 172, 52, 21),
        ]
        for map_name, page, expected_count, exercise in maps:
            match = re.search(rf"const {map_name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(match, f"Missing Unit 3 Part 3 exercise vocabulary map {map_name}.")
            entries = re.findall(r'"([^"]+)": \[(\d+)\]', match.group(1))
            self.assertEqual(len(entries), expected_count, map_name)
            self.assertEqual({int(source_page) for _, source_page in entries}, {page}, map_name)
            self.assertTrue({card_id for card_id, _ in entries} <= card_ids, map_name)
            self.assertEqual(len({card_id for card_id, _ in entries}), expected_count, map_name)
            self.assertIn(f"{map_name}[id]", source)
            self.assertIn(
                f"Unit 3 Section 1 Part 3 Exercise {exercise}, p. ${{exercisePage}}.",
                source,
            )
        self.assertEqual(sum(entry[2] for entry in maps), 754)
        p159 = re.search(
            r"const additionalUnit3Part3P159Exercise9VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertEqual(
            {card_id for card_id, _ in re.findall(r'"([^"]+)": \[(\d+)\]', p159)},
            {
                "u2s2-ex-p100-zayd", "u3s1-ex-p157-poor", "u2s2-rich",
                "u2s2-milk", "u3s1-hot", "u2s1-cold", "u2s2-ex-p89-ahmad",
                "u2s2-ex-p107-hypocrites", "u2s2-ex-p89-disbeliever", "u1n-man",
                "u1n-scholar", "u3s1-ex-p157-ignorant", "u2s2-ex-p100-yusuf",
                "u3s1-shaykh", "u1n-teacher-m", "u1n-book", "u1n-old", "u1n-new",
                "u1n-daughter", "u1n-strong", "u1n-weak", "u2s2-ex-p88-fatima",
                "u2s1p2-p70-christian", "u2s1p2-p70-jew", "u1n-people", "u1n-woman",
                "u2s1p2-p67-sick", "u1n-child-f",
            },
        )
        p163_12 = re.search(
            r"const additionalUnit3Part3P163Exercise12VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertIn('"u3s1-ex-p160-fasting-f": [163]', p163_12)
        p165 = re.search(
            r"const additionalUnit3Part3P165Exercise15VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertIn('"u1-hear": [165]', p165)
        self.assertIn('"u2v-hope-raja": [165]', p165)
        p169 = re.search(
            r"const additionalUnit3Part3P169Exercise18VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        for card_id in (
            "u2s2-rich", "u2s1p2-p75-all-knowing", "u2s1p2-p75-all-hearing",
            "u3s1-ex-p169-afuw", "u2s1p2-p75-forgiving", "u2s1p2-p75-merciful",
            "u2s1p2-p75-all-mighty",
        ):
            self.assertIn(f'"{card_id}": [169]', p169)
        self.assertNotIn('"u3s1-most-kind": [169]', p169)
        self.assertIn('card("u3s1-ex-p169-afuw", 3, "Part 3 Exercise 18", 169, "All-Forgiving", "عَفُوٌّ")', source)
        p170 = re.search(
            r"const additionalUnit3Part3P170Exercise19VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertIn('"u3s1-resurrection": [170]', p170)
        self.assertNotIn('"u2s2-hour": [170]', p170)
        p171 = re.search(
            r"const additionalUnit3Part3P171Exercise20VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        for card_id in (
            "u1n-muslim", "u2v-enter", "u2v-return", "u1-travel", "u2v-take-seize",
            "u2v-sell", "u1v-eat", "u1v-believe", "u3s1-ex-p164-uthman",
            "u3s1-ex-p171-khattab", "u3s1-ex-p171-polytheist-women", "u6-ex-p579-correct",
        ):
            self.assertIn(f'"{card_id}": [171]', p171)
        self.assertIn('card("u3s1-ex-p171-khattab", 3, "Part 3 Exercise 20", 171, "Al-Khattab", "الْخَطَّابُ")', source)
        self.assertIn('card("u3s1-ex-p171-polytheist-women", 3, "Part 3 Exercise 20", 171, "polytheist women", "الْمُشْرِكَاتُ")', source)
        p172 = re.search(
            r"const additionalUnit3Part3P172Exercise21VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        for card_id in ("u1-sad", "u5s3-sin", "u1-provide", "u3s1-abundance", "u1-thank", "u1v-eat"):
            self.assertIn(f'"{card_id}": [172]', p172)
        self.assertNotIn('"u1n-thankful": [172]', p172)
        # Exercise 3 uses the same canonical verse card for آيَة and its plural.
        self.assertIn('"u2s1p2-p78-verse": [155]', source)
        self.assertIn('card("u3s1-ex-p157-poor", 3, "Part 3 Exercise 6", 157, "poor", "فَقِير ج فُقَرَاء")', source)
        self.assertIn('card("u3s1-ex-p157-ignorant", 3, "Part 3 Exercise 6", 157, "ignorant", "جَاهِل")', source)
        self.assertIn('card("u3s1-ex-p158-jurists", 3, "Part 3 Exercise 8", 158, "jurists", "فُقَهَاء")', source)
        self.assertIn('card("u3s1-ex-p160-hamid", 3, "Part 3 Exercise 10", 160, "Hamid", "حَامِد")', source)
        self.assertIn('card("u3s1-ex-p160-fasting-f", 3, "Part 3 Exercise 10", 160, "fasting (feminine singular)", "صَائِمَةٌ")', source)
        self.assertRegex(source, r'card\("u3s1-ex-p161-asma".*?"Asma\'", "أَسْمَاءُ"\)')
        self.assertIn('card("u3s1-ex-p163-hypocrites-f", 3, "Part 3 Exercise 12", 163, "female hypocrites", "الْمُنَافِقَاتُ")', source)
        for expected in (
            'card("u3s1-ex-p164-guidance", 3, "Part 3 Exercise 14", 164, "guidance", "هُدًى")',
            'card("u3s1-ex-p164-mercy", 3, "Part 3 Exercise 14", 164, "mercy", "رَحْمَةٌ")',
            'card("u3s1-ex-p164-uthman", 3, "Part 3 Exercise 14", 164, "Uthman", "عُثْمَانَ")',
            'card("u3s1-ex-p164-ishaq", 3, "Part 3 Exercise 14", 164, "Ishaq (Isḥāq)", "إِسْحَاقَ")',
            'card("u3s1-ex-p167-health", 3, "Part 3 Exercise 17", 167, "health", "صِحَّةٌ")',
            'card("u3s1-ex-p171-faith", 3, "Part 3 Exercise 20", 171, "faith", "إِيمَانٌ")',
            'card("u3s1-ex-p172-sins", 3, "Part 3 Exercise 21", 172, "sins", "ذَنْب ج ذُنُوب")',
            'card("u3s1-ex-p172-sermon", 3, "Part 3 Exercise 21", 172, "to deliver a sermon", "خَطَبَ")',
        ):
            self.assertIn(expected, source)

    def test_unit_three_parts_four_and_five_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("both source exercises are mapped", curriculum)
        part_four = curriculum.split("both source exercises are mapped", 1)[1].split("- Part 5 —", 1)[0]
        rows_four = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", part_four, re.M)
        ]
        self.assertEqual(rows_four, [(1, 174, 14), (2, 175, 12)])

        self.assertIn("all 20 source exercises are mapped below (256 numbered items)", curriculum)
        part_five = curriculum.split("all 20 source exercises are mapped below (256 numbered items)", 1)[1].split("The Unit 3 Section 1 exercise crosswalks", 1)[0]
        rows_five = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", part_five, re.M)
        ]
        self.assertEqual(rows_five, [
            (1, 177, 16), (2, 178, 15), (3, 179, 12), (4, 180, 10),
            (5, 181, 15), (6, 181, 12), (7, 182, 12), (8, 182, 12),
            (9, 182, 9), (10, 183, 12), (11, 185, 9), (12, 187, 14),
            (13, 187, 12), (14, 188, 18), (15, 189, 12), (16, 190, 10),
            (17, 192, 16), (18, 192, 12), (19, 193, 14), (20, 195, 14),
        ])
        self.assertEqual(sum(row[2] for row in rows_five), 256)
        self.assertIn("87 exercise groups and 1,150 numbered items", curriculum)

    def test_unit_three_part_six_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all 26 exercises (355 numbered items)", curriculum)
        part_six = curriculum.split("all 26 exercises (355 numbered items)", 1)[1].split("- **Part numbering boundary:**", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", part_six, re.M)
        ]
        self.assertEqual(rows, [
            (1, 197, 6), (2, 199, 18), (3, 200, 16), (4, 201, 20),
            (5, 201, 6), (6, 202, 10), (7, 202, 8), (8, 204, 20),
            (9, 204, 20), (10, 205, 14), (11, 207, 18), (12, 207, 18),
            (13, 209, 18), (14, 210, 16), (15, 212, 6), (16, 212, 6),
            (17, 213, 8), (18, 213, 12), (19, 213, 9), (20, 214, 10),
            (21, 214, 12), (22, 216, 8), (23, 218, 20), (24, 218, 20),
            (25, 219, 18), (26, 220, 18),
        ])
        self.assertEqual(sum(row[2] for row in rows), 355)
        self.assertIn("Parts 1–6: 87 exercise groups and 1,150 numbered items", curriculum)

    def test_unit_three_section_two_part_one_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all 21 exercises (265 numbered items)", curriculum)
        crosswalk = curriculum.split("all 21 exercises (265 numbered items)", 1)[1].split("- Part 2 — شبه الجملة as a phrase", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", crosswalk, re.M)
        ]
        self.assertEqual(rows, [
            (1, 247, 14), (2, 247, 12), (3, 248, 14), (4, 249, 12),
            (5, 250, 12), (6, 252, 12), (7, 252, 21), (8, 255, 16),
            (9, 256, 12), (10, 258, 14), (11, 260, 12), (12, 261, 11),
            (13, 262, 8), (14, 262, 12), (15, 263, 12), (16, 264, 14),
            (17, 267, 11), (18, 268, 12), (19, 269, 14), (20, 270, 14),
            (21, 271, 6),
        ])
        self.assertEqual(sum(row[2] for row in rows), 265)

    def test_unit_three_section_two_part_two_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all six exercises (87 numbered items)", curriculum)
        part_two = curriculum.split("all six exercises (87 numbered items)", 1)[1].split("- Supplement — حَرْف صِلَة", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", part_two, re.M)
        ]
        self.assertEqual(rows, [
            (1, 273, 22), (2, 274, 14), (3, 279, 14),
            (4, 277, 14), (5, 280, 12), (6, 281, 11),
        ])
        self.assertEqual(sum(row[2] for row in rows), 87)

    def test_unit_three_section_two_supplement_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all five exercises (60 numbered items)", curriculum)
        supplement = curriculum.split("all five exercises (60 numbered items)", 1)[1].split("- Summary, key terms, and vocabulary", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", supplement, re.M)
        ]
        self.assertEqual(rows, [
            (1, 282, 9), (2, 283, 12), (3, 284, 12),
            (4, 285, 14), (5, 288, 13),
        ])
        self.assertEqual(sum(row[2] for row in rows), 60)
        self.assertIn("32 groups and 412 numbered items", curriculum)

    def test_unit_three_supplement_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("all six source exercises (94 numbered items)", curriculum)
        supplement = curriculum.split("all six source exercises (94 numbered items)", 1)[1].split("- Summary, key terms, and vocabulary", 1)[0]
        rows = [
            tuple(map(int, row))
            for row in re.findall(r"^\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|", supplement, re.M)
        ]
        self.assertEqual(rows, [
            (1, 222, 14), (2, 222, 11), (3, 224, 16),
            (4, 226, 16), (5, 228, 9), (6, 231, 28),
        ])
        self.assertEqual(sum(row[2] for row in rows), 94)

    def test_unit_three_part_five_vocabulary_reuses_summary_card_ids(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit3Part5VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = {
            card_id: tuple(page.strip() for page in pages.split(","))
            for card_id, pages in re.findall(r'"([^"]+)": \[([\d, ]+)\]', references.group(1))
        }
        from collections import Counter
        self.assertEqual(Counter(page for pages in mapped.values() for page in pages), {
            "177": 12, "178": 12, "180": 19, "183": 2, "185": 16, "186": 16,
        })
        for card_id in mapped:
            self.assertEqual(source.count(f'card("{card_id}",'), 1, card_id)
        card_pairs = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*3,\s*(?:"[^\"]*"|[^,]+),\s*\d+,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        expected_p177 = {
            "u3s1-bird": ("bird", "طَيْر ج طُيُور"),
            "u3s1-horse": ("horse", "فَرَس ج أَفْرَاس"),
            "u3s1-elephant": ("elephant", "فِيل ج فِيلَة، أَفْيَال"),
            "u3s1-power": ("power", "قُدْرَة"),
            "u3s1-ram": ("ram", "كَبْش"),
            "u3s1-dog": ("dog", "كَلْب ج كِلَاب"),
            "u3s1-camel": ("camel", "إِبِل"),
            "u3s1-lion": ("lion", "أَسَد ج أُسْد، أُسُود"),
            "u3s1-cow": ("cow", "بَقَرَة ج بَقَرَات"),
            "u3s1-donkey": ("donkey", "حِمَار ج حَمِير، حُمُر"),
            "u3s1-fly-noun": ("fly", "ذُبَاب ج ذِبَان"),
            "u3s1-sheep": ("sheep", "شَاة ج شِيَاه، شَاء"),
        }
        for card_id, expected_pair in expected_p177.items():
            self.assertEqual(card_pairs.get(card_id), expected_pair, f"Unit 3 Part 5 p. 177: {card_id}")
        expected_other_pages = {
            178: {
                "u3s1-yellow": ("yellow", "أَصْفَر (صَفْرَاء) ج صُفْر"),
                "u3s1-family-people": ("family, people (of)", "أَهْل ج وَن"),
                "u3s1-first": ("first, beginning", "أَوَّل ج وَن، أَوَائِل"),
                "u3s1-recompense": ("recompense, reward", "جَزَاء"),
                "u3s1-do-good": ("those who do good", "مُحْسِن ج وَن"),
                "u3s1-face": ("face", "وَجْه ج وُجُوه"),
                "u3s1-white": ("white", "أَبْيَض (بَيْضَاء) ج بِيض"),
                "u3s1-red": ("red", "أَحْمَر (حَمْرَاء) ج حُمْر"),
                "u3s1-last-ending": ("last, ending", "آخِر ج وَن، أَوَاخِر"),
                "u3s1-green": ("green", "أَخْضَر (خَضْرَاء) ج خُضْر"),
                "u3s1-blue": ("blue", "أَزْرَق (زَرْقَاء) ج زُرْق"),
                "u3s1-black": ("black", "أَسْوَد ج سُود"),
            },
            180: {
                "u3s1-rabi-al-awal": ("Rabi al-Awal", "رَبِيعُ الْأَوَّلِ"),
                "u3s1-rabi-at-thani": ("Rabi at-Thani", "رَبِيعُ الثَّانِي"),
                "u3s1-jumada-al-awal": ("Jumada al-Awal", "جُمَادَى الْأُولَى"),
                "u3s1-jumada-at-thani": ("Jumada at-Thani", "جُمَادَى الْآخِرَة"),
                "u3s1-rajab": ("Rajab", "رَجَب"),
                "u3s1-shaban": ("Shaban", "شَعْبَان"),
                "u3s1-ramadhan": ("Ramadhan", "رَمَضَان"),
                "u3s1-shawwal": ("Shawwal", "شَوَّال"),
                "u3s1-dhul-qadah": ("Zul Qadah", "ذُو الْقَعْدَةِ"),
                "u3s1-dhul-hijjah": ("Zul Hijjah", "ذُو الْحِجَّةِ"),
                "u3s1-sunday": ("Sunday", "يَوْمُ الْأَحَدِ"),
                "u3s1-monday": ("Monday", "يَوْمُ الْإِثْنَيْنِ"),
                "u3s1-tuesday": ("Tuesday", "يَوْمُ الثُّلَاثَاءِ"),
                "u3s1-wednesday": ("Wednesday", "يَوْمُ الْأَرْبِعَاءِ"),
                "u3s1-thursday": ("Thursday", "يَوْمُ الْخَمِيسِ"),
                "u3s1-friday": ("Friday", "يَوْمُ الْجُمُعَةِ"),
                "u3s1-saturday": ("Saturday", "يَوْمُ السَّبْتِ"),
                "u3s1-muharram": ("Muharram", "مُحَرَّم"),
                "u3s1-safar": ("Safar", "صَفَر"),
            },
            183: {
                "u3s1-brother-in-law": ("brother-in-law", "حَمّ ج أَحْمَاء"),
                "u3s1-mouth": ("mouth", "فَم ج أَفْوَاه"),
            },
            185: {
                "u3s1-tree": ("tree", "شَجَرَة ج أَشْجَار"),
                "u3s1-nobility": ("nobility, high rank", "شَرَف"),
                "u3s1-page": ("page", "صَفْحَة ج صَفَحَات"),
                "u3s1-throne": ("throne", "عَرْش ج عُرُوش"),
                "u3s1-grace": ("grace, virtue", "فَضْل"),
                "u3s1-strength": ("strength", "قُوَّة ج قُوَّات"),
                "u3s1-river-paradise": ("name of a river in paradise", "الْكَوْثَر"),
                "u3s1-accepted": ("accepted", "مَقْبُول"),
                "u3s1-last-ending": ("last, ending", "آخِر ج وَن، أَوَاخِر"),
                "u3s1-trustworthy": ("trustworthy", "أَمِين"),
                "u3s1-ocean": ("ocean", "بَحْر ج بِحَار، أَبْحُر"),
                "u3s1-fruit": ("fruit", "ثَمَر ج أَثْمَار"),
                "u3s1-answer": ("answer", "جَوَاب ج أَجْوِبَة"),
                "u3s1-need": ("need", "حَاجَة ج حَاجَات"),
                "u3s1-garden": ("garden", "حَدِيقَة ج حَدَائِق"),
                "u3s1-sword": ("sword", "سَيْف ج سُيُوف"),
            },
            186: {
                "u3s1-name": ("to name, call", "سَمَّى، يُسَمِّي، تَسْمِيَةً"),
                "u3s1-scream": ("to scream", "صَاحَ، يَصِيحُ، صِيحَةً"),
                "u3s1-seek": ("to seek", "طَلَبَ، يَطْلُبُ، طَلَبًا"),
                "u3s1-make-compulsory": ("to make compulsory", "فَرَضَ، يَفْرِضُ، فَرْضًا"),
                "u3s1-cut": ("to cut", "قَطَعَ، يَقْطَعُ، قَطْعًا"),
                "u3s1-descend": ("to descend, come down", "نَزَلَ، يَنْزِلُ، نُزُولًا"),
                "u3s1-marry": ("to marry", "نَكَحَ، يَنْكِحُ، نِكَاحًا"),
                "u3s1-find": ("to find", "وَجَدَ، يَجِدُ، وُجْدَانًا، وُجُودًا"),
                "u3s1-exceed": ("to exceed bounds, be extravagant", "أَسْرَفَ، يُسْرِفُ، إِسْرَافًا"),
                "u3s1-make-grow": ("to make grow", "أَنْبَتَ، يُنْبِتُ، إِنْبَاتًا"),
                "u3s1-destroy": ("to destroy", "أَهْلَكَ، يُهْلِكُ، إِهْلَاكًا"),
                "u3s1-build": ("to build, construct", "بَنَى، يَبْنِي، بِنَاءً"),
                "u3s1-perform-wudu": ("to perform ablution", "تَوَضَّأَ، يَتَوَضَّأُ، تَوَضُّؤًا"),
                "u3s1-permissible": ("to be permissible", "جَازَ، يَجُوزُ، جَوَازًا"),
                "u3s1-gather-hashara": ("to gather", "حَشَرَ، يَحْشُرُ، حَشْرًا"),
                "u3s1-taste": ("to taste", "ذَاقَ، يَذُوقُ، ذَوْقًا"),
            },
        }
        for page, expected_pairs in expected_other_pages.items():
            for card_id, expected_pair in expected_pairs.items():
                self.assertEqual(card_pairs.get(card_id), expected_pair, f"Unit 3 Part 5 p. {page}: {card_id}")
        curriculum = read("CURRICULUM_MAP.md")
        part5_map = curriculum.split("- Part 5 — Possessive Phrases", 1)[1].split("- Part 6 — Number Phrases", 1)[0]
        self.assertIn("Vocabulary boxes on pp. 177, 178, 180, 183, 185, and 186 reuse existing Unit 3 summary-card IDs (77 occurrences)", part5_map)
        self.assertIn("additionalUnit3Part5VocabularyReferences[id]", source)
        self.assertIn("Also listed in FSTU Arabic (2024), Unit 3 Section 1 Part 5 vocabulary, p. ${phrasePage}.", source)

    def test_unit_three_legacy_possessive_suffix_table_keeps_its_own_source(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        self.assertIn(
            'caption: "Possessive pronoun suffixes, FSTU Nahw, First Edition (August 2026), Unit 3 Section 1 Part 5, p. 74. This supplemental table is not in FSTU Arabic (2024)."',
            source,
        )
        self.assertIn('id === "poss-pronoun"', source)
        self.assertIn("FSTU Nahw, First Edition (August 2026), Unit 3 Section 1 Part 5, p. 74.", source)

    def test_unit_three_appositive_example_matches_the_2024_source_page(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        self.assertIn(
            '{ id: "u3-ex-appositive", curriculumPartId: "part-4", arabic: "أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا ﷺ", english: "Allah sent the Prophet, Muhammad ﷺ.", page: 174,',
            source,
        )
        self.assertIn('"FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 4, p. 174."', source)
        self.assertIn("app-definition\", \"What is an appositive phrase?\", \"The second noun gives more information regarding the first.\", \"أَرْسَلَ اللهُ النَّبِيَّ مُحَمَّدًا", source)

    def test_unit_three_retained_examples_keep_their_actual_legacy_sources(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        expected = {
            "u3-ex-introduction": 64,
            "u3-ex-descriptive": 66,
            "u3-ex-demonstrative": 68,
            "u3-ex-conjunction": 70,
            "u3-ex-possessive": 73,
        }
        legacy_map = source.split("const legacyExampleReferences = {", 1)[1].split("\n};", 1)[0]
        for example_id, page in expected.items():
            entry = re.search(rf'"{re.escape(example_id)}": "([^"]+)"', legacy_map)
            self.assertIsNotNone(entry, f"{example_id} must retain explicit legacy provenance.")
            self.assertIn("FSTU Nahw, First Edition (August 2026)", entry.group(1))
            self.assertIn(f"p. {page}. Supplemental legacy example; not FSTU Arabic (2024).", entry.group(1))
        self.assertIn(
            'page: example.curriculumPartId === "s2-introduction" || example.id === "u3-ex-appositive" ? example.page : null,',
            source,
        )
        self.assertIn("sourceReference: sourceForExample(example)", source)

    def test_unit_three_appositive_chart_and_citations_match_page_175(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        table = source.split('caption: "Phrase-identification chart from FSTU Arabic (2024), p. 175.', 1)[1].split("\n    },", 1)[0]
        for row in (
            '["Contains a حَرْفُ عَطْف", "Conjunctive phrase", "مَعْطُوف عَلَيْهِ، مَعْطُوف"]',
            '["First word is اِسْمُ الْإِشَارَة", "Demonstrative phrase", "اِسْمُ الْإِشَارَة، مُشَار إِلَيْهِ"]',
            '["Second word is an adjective", "Descriptive phrase", "مَنْعُوت، نَعْت"]',
            '["Second word is a noun", "Appositive phrase", "مُبْدَل مِنْهُ، بَدَل"]',
        ):
            self.assertIn(row, table)
        self.assertIn('"app-definition": 174', source)
        self.assertIn('"app-phrase-vs-slot": 174', source)
        quiz = read("data/rules/lessons/phrases-2024-expansion.js")
        self.assertIn('id: "u3-2024-q-app-diagnostic"', quiz)
        self.assertIn("(p. 175)", quiz.split('id: "u3-2024-q-app-diagnostic"', 1)[1].split("},", 1)[0])

    def test_located_unit_three_and_unit_five_vocabulary_lists_reuse_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        unit3 = re.search(r"const additionalUnit3SupplementVocabularyReferences = \{(.*?)\n\};", source, re.S)
        unit5 = re.search(r"const additionalUnit5VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(unit3)
        self.assertIsNotNone(unit5)
        unit3_mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', unit3.group(1)))
        unit5_mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', unit5.group(1)))
        self.assertEqual(unit3_mapped, {
            "u3s1-impure": "231", "u3s1-caller": "231", "u3s1-guide": "231",
            "u3s1-valley": "231", "u3s1-judge": "231", "u3s1-guided": "231",
        })
        self.assertEqual(unit5_mapped, {
            "u5s1-write-enjoin": "431", "u5s1-send": "431", "u5s1-call-out": "431",
            "u5s1-inspire-reveal": "431", "u5s1-advise-order": "431",
            "u5s1-stomach": "432", "u5s1-misguided": "432", "u5s1-evening": "432",
            "u5s1-religion-creed": "432", "u5s1-name": "432", "u5s1-finger": "432",
            "u5s1-exam": "432", "u5s1-people": "432",
            "u5s1-get-married": "442", "u5s1-take-life-die": "442",
            "u5s1-narrate-relate": "442", "u5s1-uncover-remove": "442",
            "u5s1-see": "442", "u5s1-burn": "442", "u5s1-save": "442",
        })
        self.assertIn('card("u5s1-make-covenant-ahida", 5, "Section 1, Part 2", 431, "to make a covenant", "عَهِدَ، يَعْهَدُ، عَهْدًا")', source)
        self.assertIn('card("u5s1-disgrace", 5, "Section 1, Part 6", 442, "to disgrace", "أَخْزَى، يُخْزِي، إِخْزَاءً")', source)
        self.assertIn("Unit 3 Section 1 Supplement vocabulary, p. ${supplementPage}.", source)
        self.assertIn("Unit 5 Section 1 vocabulary, p. ${unit5Page}.", source)

    def test_unit_five_section_one_vocabulary_tables_match_the_checked_pages(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        cards = {
            card_id: (int(page), english, arabic)
            for card_id, page, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*5,\s*(?:"[^\"]*"|[^,]+),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        expected = {
            423: {
                "u5s1-repent": ("to repent", "تَابَ، يَتُوبُ، تَوْبَةً"),
                "u5s1-study": ("to study", "دَرَسَ، يَدْرُسُ، دَرْسًا"),
                "u5s1-read-study": ("to read, study", "طَالَعَ، يُطَالِعُ، مُطَالَعَةً"),
                "u5s1-clean-purify": ("to clean", "طَهَّرَ، يُطَهِّرُ، تَطْهِيرًا"),
                "u5s1-take-out": ("to take out", "أَخْرَجَ، يُخْرِجُ، إِخْرَاجًا"),
                "u5s1-rest": ("to rest", "اِسْتَرَاحَ، يَسْتَرِيحُ، اِسْتِرَاحَةً"),
                "u5s1-act-proudly": ("to act proudly", "اِسْتَكْبَرَ، يَسْتَكْبِرُ، اِسْتِكْبَارًا"),
                "u5s1-wait": ("to wait", "اِنْتَظَرَ، يَنْتَظِرُ، اِنْتِظَارًا"),
            },
            431: {
                "u5s1-write-enjoin": ("to write, enjoin", "كَتَبَ، يَكْتُبُ، كِتَابَةً"),
                "u5s1-send": ("to send", "أَرْسَلَ، يُرْسِلُ، إِرْسَالًا"),
                "u5s1-call-out": ("to call out", "نَادَى، يُنَادِي، مُنَادَاةً"),
                "u5s1-inspire-reveal": ("to inspire, reveal", "أَوْحَى، يُوحِي، إِيحَاءً"),
                "u5s1-advise-order": ("to advise, order", "وَصَّى، يُوصِي، تَوْصِيَةً"),
                "u5s1-make-covenant-ahida": ("to make a covenant", "عَهِدَ، يَعْهَدُ، عَهْدًا"),
            },
            432: {
                "u5s1-stomach": ("stomach", "بَطْن ج بُطُون"),
                "u5s1-misguided": ("misguided", "ضَالّ ج وَن"),
                "u5s1-evening": ("evening", "عِشَاء"),
                "u5s1-religion-creed": ("religion, creed", "مِلَّة ج مِلَل"),
                "u5s1-name": ("name", "اِسْم ج أَسْمَاء"),
                "u5s1-finger": ("finger", "إِصْبَع ج أَصَابِع (مؤنث)"),
                "u5s1-exam": ("exam", "اِمْتِحَان ج اِمْتِحَانَات"),
                "u5s1-people": ("people", "أَهْل"),
            },
            442: {
                "u5s1-get-married": ("to get married", "تَزَوَّجَ، يَتَزَوَّجُ، تَزَوُّجًا"),
                "u5s1-take-life-die": ("to take (life), to die", "تَوَفَّى، يَتَوَفَّى، تَوَفِّيًا"),
                "u5s1-narrate-relate": ("to narrate, relate", "حَدَّثَ، يُحَدِّثُ، تَحْدِيثًا"),
                "u5s1-uncover-remove": ("to uncover, remove", "كَشَفَ، يَكْشِفُ، كَشْفًا"),
                "u5s1-see": ("to see", "أَبْصَرَ، يُبْصِرُ، إِبْصَارًا"),
                "u5s1-burn": ("to burn", "اِحْتَرَقَ، يَحْتَرِقُ، اِحْتِرَاقًا"),
                "u5s1-disgrace": ("to disgrace", "أَخْزَى، يُخْزِي، إِخْزَاءً"),
                "u5s1-save": ("to save", "أَنْجَى، يُنْجِي، إِنْجَاءً"),
            },
            447: {
                "u5s1-jail": ("jail", "سِجْن ج سُجُون"),
                "u5s1-doctor": ("doctor", "طَبِيب ج أَطِبَّاء"),
                "u5s1-crescent": ("crescent", "هِلَال ج أَهِلَّة"),
                "u5s1-body": ("body", "جَسَد ج أَجْسَاد"),
                "u5s1-news": ("news", "خَبَر ج أَخْبَار"),
                "u5s1-medicine": ("medicine", "دَوَاء ج أَدْوِيَة"),
            },
            449: {
                "u5s1-face-turn-towards": ("to face, turn towards", "اِسْتَقْبَلَ، يَسْتَقْبِلُ، اِسْتِقْبَالًا"),
                "u5s1-listen": ("to listen", "اِسْتَمَعَ، يَسْتَمِعُ، اِسْتِمَاعًا"),
                "u5s1-scold": ("to scold", "زَجَرَ، يَزْجُرُ، زَجْرًا"),
                "u5s1-wish-desire": ("to wish, desire", "شَاءَ، يَشَاءُ، مَشِيئَةً"),
                "u5s1-sneeze": ("to sneeze", "عَطَسَ، يَعْطِسُ، عُطَاسًا"),
                "u5s1-pass": ("to pass", "مَرَّ، يَمُرُّ، مُرُورًا"),
                "u5s1-dry": ("to be dry", "يَبِسَ، يَيْبَسُ، يَبَسًا"),
                "u5s1-emphasise": ("to emphasise", "أَكَّدَ، يُؤَكِّدُ، تَأْكِيدًا، تَوْكِيدًا"),
                "u5s1-make-majrur": ("to make مَجْرُورٌ", "جَرَّ، يَجُرُّ، جَرًّا"),
                "u5s1-make-majzum": ("to make مَجْزُومٌ", "جَزَمَ، يَجْزِمُ، جَزْمًا"),
                "u5s1-raise-marfoo": ("to make مَرْفُوعٌ", "رَفَعَ، يَرْفَعُ، رَفْعًا"),
                "u5s1-make-mansub": ("to make مَنْصُوبٌ", "نَصَبَ، يَنْصِبُ، نَصْبًا"),
                "u5s1-negate": ("to negate", "نَفَى، يَنْفِي، نَفْيًا"),
                "u5s1-seek-refuge": ("to seek refuge", "اِسْتَعَاذَ، يَسْتَعِيذُ، اِسْتِعَاذَةً"),
            },
            466: {
                "u5s1-flow-sal": ("to flow", "سَالَ، يَسِيلُ، سَيْلًا"),
                "u5s1-live": ("to live", "عَاشَ، يَعِيشُ، عَيْشًا"),
                "u5s1-disobey-parents": ("to disobey (parents)", "عَقَّ، يَعُقُّ، عُقُوقًا"),
                "u5s1-grant-ability": ("to grant ability", "وَفَّقَ، يُوَفِّقُ، تَوْفِيقًا"),
                "u5s1-abstain": ("to abstain", "اِجْتَنَبَ، يَجْتَنِبُ، اِجْتِنَابًا"),
                "u5s1-obedient-parents": ("to be dutiful/obedient (to parents)", "بَرَّ، يَبَرُّ، بِرًّا"),
                "u5s1-speak": ("to speak", "تَكَلَّمَ، يَتَكَلَّمُ، تَكَلُّمًا"),
                "u5s1-bury": ("to bury", "دَفَنَ، يَدْفِنُ، دَفْنًا"),
            },
        }

        mapped_pages: dict[str, set[int]] = {}
        for map_name in ("additionalUnit5VocabularyReferences", "additionalUnit5Section1VocabularyReferences"):
            match = re.search(r"const " + map_name + r" = \{(.*?)\n\};", source, re.S)
            self.assertIsNotNone(match, map_name)
            for card_id, page_list in re.findall(r'"([^\"]+)": \[([\d, ]+)\]', match.group(1)):
                mapped_pages.setdefault(card_id, set()).update(map(int, re.findall(r"\d+", page_list)))

        all_expected_ids: set[str] = set()
        for page, entries in expected.items():
            self.assertEqual(len(entries), {423: 8, 431: 6, 432: 8, 442: 8, 447: 6, 449: 14, 466: 8}[page])
            for card_id, expected_pair in entries.items():
                all_expected_ids.add(card_id)
                self.assertIn(card_id, cards, f"missing canonical card for p. {page}: {card_id}")
                _, english, arabic = cards[card_id]
                self.assertEqual((english, arabic), expected_pair, f"p. {page}: {card_id}")
                if cards[card_id][0] != page:
                    self.assertIn(page, mapped_pages.get(card_id, set()), f"missing p. {page} source mapping: {card_id}")

        # The source-page list must not contain extra or duplicated canonical IDs.
        mapped_to_reviewed_pages = {
            card_id for card_id, pages in mapped_pages.items() if pages & set(expected)
        }
        directly_source_cited = {
            card_id for card_id, (card_page, _, _) in cards.items() if card_page in expected
        }
        self.assertEqual(mapped_to_reviewed_pages | directly_source_cited, all_expected_ids)

    def test_unit_five_section_three_vocabulary_occurrences_resolve_to_source_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        cards = {
            card_id: (int(page), english, arabic)
            for card_id, page, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*\d+,\s*(?:"[^\"]*"|[^,]+),\s*(\d+),\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        expected_ids = {
            507: {
                "u5s3-major-sin", "u5s3-tongue", "u5s3-language", "u5s3-known",
                "u5s3-manner-etiquette", "u5s3-lip", "u4s2-intellect", "u5s3-sign",
            },
            509: {
                "u5s3-futile-activity", "u5s3-soul", "u5s3-ruling", "u5s3-swift",
                "u5s3-ashura", "u5s3-disobedience", "u5s3-punishment", "u5s3-ritual",
            },
            511: {
                "u5s3-permissible", "u5s3-make-happy", "u5s3-apparent", "u5s3-compulsory",
                "u5s3-please-delight", "u5s3-make-angry", "u5s3-possible", "u5s3-suitable-necessary",
            },
            512: {
                "u5s3-desire", "u5s3-know", "u5s3-testify-witness", "u5s3-able-qadara",
                "u5s3-dislike", "u5s3-stop-prohibit", "u5s3-prohibit", "u5s3-refuse",
                "u5s3-intend", "u5s3-ashamed", "u5s3-able", "u5s3-make-witness",
                "u5s3-believe", "u5s3-glad-tidings",
            },
            518: {
                "u5s3-recompense", "u5s3-fulfil-complete", "u5s3-push-repel", "u5s3-sin",
                "u5s3-raise-rear-nurture", "u5s3-seek-advice", "u5s3-visit", "u5s3-rest-reside",
                "u5s3-acknowledge", "u5s3-explain", "u5s3-understand", "u5s3-finish-complete",
                "u5s3-meet", "u5s3-tired", "u5s3-regret", "u5s3-flow",
                "u5s3-lengthen", "u5s3-do-abundantly",
            },
        }
        expected_counts = {507: 8, 509: 8, 511: 8, 512: 14, 518: 18}
        match = re.search(r"const additionalUnit5Section3VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(match)
        references: dict[str, set[int]] = {}
        for card_id, page_list in re.findall(r'"([^\"]+)": \[([\d, ]+)\]', match.group(1)):
            references[card_id] = set(map(int, re.findall(r"\d+", page_list)))

        for page, ids in expected_ids.items():
            self.assertEqual(len(ids), expected_counts[page])
            referenced = {card_id for card_id, pages in references.items() if page in pages}
            directly_cited = {card_id for card_id, (card_page, _, _) in cards.items() if card_page == page}
            self.assertEqual(referenced | directly_cited, ids, f"p. {page} vocabulary mapping")
            self.assertTrue(ids <= cards.keys(), f"missing canonical vocabulary cards on p. {page}")

        # The two p. 518 additions do not occur in the p. 560 summary, so they
        # need their own exact cards and direct source citations.
        self.assertEqual(cards["u5s3-lengthen"], (518, "to lengthen", "أَطَالَ، يُطِيلُ، إِطَالَةً"))
        self.assertEqual(cards["u5s3-do-abundantly"], (518, "to do abundantly", "أَكْثَرَ، يُكْثِرُ، إِكْثَارًا"))
        self.assertIn('"u5s3-language": "The p. 507 table abbreviates the plural as `ج ات`', source)
        self.assertIn('"u5s3-sign": "The p. 507 table abbreviates the plural as `ج ات`', source)

    def test_unit_three_section_two_vocabulary_lists_match_checked_pages(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("([^\"]+)",\s*3,\s*(?:"[^\"]*"|[^,]+),\s*\d+,\s*"([^\"]*)",\s*"([^\"]*)"\)',
                source,
            )
        }
        expected = {
            243: {
                "u3s2-voice": ("voice", "صَوْت ج أَصْوَات"),
                "u3s2-sacred": ("sacred, impermissible", "حَرَام"),
                "u3s2-fruit": ("fruit", "فَاكِهَة ج فَوَاكِه"),
                "u3s2-doubt": ("doubt", "رَيْب"),
                "u3s2-classroom": ("classroom", "فَصْل ج فُصُول"),
                "u3s2-noble": ("noble", "شَرِيف ج شُرَفَاء"),
                "u3s2-grave": ("grave", "قَبْر ج قُبُور"),
                "u3s2-partner": ("partner", "شَرِيك ج شُرَكَاء"),
                "u3s2-cup-kaas": ("cup", "كَأْس ج كُؤُوس (مؤنث)"),
                "u3s2-companion": ("people (of), companion", "صَاحِب ج أَصْحَاب"),
            },
            251: {
                "u3s2-change": ("to change", "بَدَّلَ، يُبَدِّلُ، تَبْدِيلًا"),
                "u3s2-kind": ("to be kind", "أَحْسَنَ، يُحْسِنُ، إِحْسَانًا"),
                "u3s2-transgress": ("to transgress", "بَغَى، يَبْغِي، بَغْيًا"),
                "u3s2-permission": ("to grant permission", "أَذِنَ، يَأْذَنُ، إِذْنًا"),
                "u3s2-forbid-sacred": ("to forbid, make sacred", "حَرَّمَ، يُحَرِّمُ، تَحْرِيمًا"),
                "u3s2-answer-call": ("to answer a prayer, respond to a call", "اِسْتَجَابَ، يَسْتَجِيبُ، اِسْتِجَابَةً"),
                "u3s2-decide": ("to resolve, make a firm decision", "عَزَمَ، يَعْزِمُ، عَزْمًا"),
                "u3s2-get-by": ("to get by without", "اِسْتَغْنَى، يَسْتَغْنِي، اِسْتِغْنَاءً"),
                "u3s2-virtue": ("to give virtue", "فَضَّلَ، يُفَضِّلُ، تَفْضِيلًا"),
                "u3s2-salvation": ("to save, grant salvation", "نَجَّى، يُنَجِّي، تَنْجِيَةً"),
                "u3s2-look": ("to look", "نَظَرَ، يَنْظُرُ، نَظَرًا"),
                "u3s2-make-aware": ("to make aware, show, make apparent", "أَظْهَرَ، يُظْهِرُ، إِظْهَارًا"),
                "u3s2-fabricate": ("to fabricate", "اِفْتَرَى، يَفْتَرِي، اِفْتِرَاءً"),
                "u3s2-feel-safe": ("to feel safe from, trust", "أَمِنَ، يَأْمَنُ، أَمْنًا"),
            },
            256: {
                "u3s2-child": ("child", "صَبِيّ ج صِبْيَة، صِبْيَان"),
                "u3s2-soil": ("soil", "تُرَاب ج أَتْرِبَة"),
                "u3s2-intelligent": ("intelligent", "عَاقِل ج عُقَلَاء"),
                "u3s2-cloth": ("cloth", "ثَوْب ج ثِيَاب"),
                "u3s2-grapes": ("grapes", "عِنَب ج أَعْنَاب"),
                "u3s2-swine": ("swine, pig", "خِنْزِير"),
                "u3s2-honoured": ("honoured, revered", "مُكَرَّمَة"),
                "u3s2-blood": ("blood", "دَم ج دِمَاء"),
                "u3s2-pulpit": ("pulpit", "مِنْبَر ج مَنَابِر"),
                "u3s2-period": ("time, period", "زَمَن، زَمَان"),
                "u3s2-carrion": ("carrion, dead", "مَيْتَة"),
                "u3s2-olive": ("olive", "زَيْتُون"),
                "u3s2-migration": ("migration", "هِجْرَة"),
                "u3s2-brave": ("brave", "شُجَاع ج شُجَعَة، شُجْعَان"),
            },
            260: {
                "u3s2-slaughter": ("to slaughter", "ذَبَحَ، يَذْبَحُ، ذَبْحًا"),
                "u3s2-test": ("to test", "اِبْتَلَى، يَبْتَلِي، اِبْتِلَاءً"),
                "u3s2-shake": ("to shake", "زَلْزَلَ، يُزَلْزِلُ، زَلْزَلَةً"),
                "u3s2-entry": ("to grant entry", "أَدْخَلَ، يُدْخِلُ، إِدْخَالًا"),
                "u3s2-tawaf": ("to do tawaf", "طَافَ، يَطُوفُ، طَوَافًا"),
                "u3s2-afflict": ("to afflict", "أَصَابَ، يُصِيبُ، إِصَابَةً"),
                "u3s2-pure": ("to be pure", "طَهُرَ، يَطْهُرُ، طَهَارَةً"),
                "u3s2-get-late": ("to get late", "تَأَخَّرَ، يَتَأَخَّرُ، تَأَخُّرًا"),
                "u3s2-wash": ("to wash", "غَسَلَ، يَغْسِلُ، غَسْلًا"),
                "u3s2-maintain-manners": ("to maintain good manners", "تَأَدَّبَ، يَتَأَدَّبُ، تَأَدُّبًا"),
                "u3s2-succeed": ("to succeed", "نَجَحَ، يَنْجَحُ، نَجَاحًا"),
                "u3s2-deprive": ("to deprive", "حَرَمَ، يَحْرِمُ، حِرْمَانًا"),
            },
            264: {
                "u3s2-surpass": ("to surpass, excel", "فَاقَ، يَفُوقُ، فَوْقًا"),
                "u3s2-search": ("to search", "اِبْتَغَى، يَبْتَغِي، اِبْتِغَاءً"),
                "u3s2-do": ("to do", "فَعَلَ، يَفْعَلُ، فِعْلًا"),
                "u3s2-seal": ("to seal, complete", "خَتَمَ، يَخْتِمُ، خَتْمًا"),
                "u3s2-wear": ("to wear", "لَبِسَ، يَلْبَسُ، لُبْسًا"),
                "u3s2-remain-hidden": ("to remain hidden", "خَفِيَ، يَخْفَى، خَفَاءً"),
                "u3s2-blow": ("to blow", "نَفَخَ، يَنْفُخُ، نَفْخًا"),
                "u3s2-flow": ("to flow", "فَاضَ، يَفِيضُ، فَيْضَانًا"),
            },
            266: {
                "u3s2-foundation": ("foundation, rule", "قَاعِدَة ج قَوَاعِد"),
                "u3s2-ear": ("ear", "أُذُن ج آذَان"),
                "u3s2-peer": ("peer, fellow", "قَرِين ج أَقْرَان"),
                "u3s2-sight": ("sight", "بَصَر ج أَبْصَار"),
                "u3s2-close-relative": ("close relative", "قَرِيب ج أَقَارِب"),
                "u3s2-teardrop": ("teardrop", "دَمْع ج دُمُوع"),
                "u3s2-prayer-niche": ("prayer niche", "مِحْرَاب ج مَحَارِيب"),
                "u3s2-market": ("market", "سُوق ج أَسْوَاق (مؤنث)"),
                "u3s2-quran-copy": ("Quran (written copy)", "مُصْحَف ج مَصَاحِف"),
                "u3s2-back": ("back", "ظَهْر ج ظُهُور، أَظْهُر"),
                "u3s2-place": ("place", "مَوْضِع ج مَوَاضِع"),
                "u3s2-acquaintance": ("acquaintance, pledge, era", "عَهْد"),
            },
            284: {
                "u3s2-helper": ("helper", "نَصِير"),
                "u3s2-well": ("well", "بِئْر ج آبار (مؤنث)"),
                "u3s2-date-stone": ("groove of a date-stone", "نَقِير"),
                "u3s2-clay": ("clay", "طِين"),
                "u3s2-guardian": ("guardian, friend", "وَلِيّ ج أَوْلِيَاء"),
                "u3s2-cup-koob": ("cup", "كُوب ج أَكْوَاب"),
            },
        }
        expected_counts = {243: 10, 251: 14, 256: 14, 260: 12, 264: 8, 266: 12, 284: 6}
        map_match = re.search(r"const additionalUnit3Section2VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(map_match)
        references = {
            card_id: set(map(int, re.findall(r"\d+", page_list)))
            for card_id, page_list in re.findall(r'"([^\"]+)": \[([\d, ]+)\]', map_match.group(1))
        }
        for page, entries in expected.items():
            self.assertEqual(len(entries), expected_counts[page])
            page_ids = {card_id for card_id, pages in references.items() if page in pages}
            self.assertEqual(page_ids, set(entries), f"p. {page} source mapping")
            for card_id, expected_pair in entries.items():
                self.assertEqual(cards.get(card_id), expected_pair, f"p. {page}: {card_id}")

        # The same canonical card carries both source glosses on p. 260 and p. 295.
        self.assertIn('"u3s2-get-late": "Unit 3 Section 2 Part 1, p. 260 labels this item `to be late`', source)

    def test_newly_checked_vocabulary_pages_are_crosswalked_without_duplicate_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        expected_pages = {
            "additionalUnit3Section2VocabularyReferences": {243: 10, 251: 14, 256: 14, 260: 12, 264: 8, 266: 12, 284: 6},
            "additionalUnit4Section1VocabularyReferences": {305: 8, 317: 12, 342: 10},
            "additionalUnit4Section2VocabularyReferences": {366: 10, 367: 10, 402: 6},
            "additionalUnit5Section1VocabularyReferences": {423: 7, 447: 6, 449: 14, 466: 8},
            "additionalUnit5Section3VocabularyReferences": {507: 8, 509: 8, 511: 8, 512: 14, 518: 16, 559: 1},
        }
        for map_name, page_counts in expected_pages.items():
            match = re.search(r"const " + map_name + r" = \{(.*?)\n\};", source, re.S)
            self.assertIsNotNone(match, map_name)
            rows = re.findall(r'"([^"]+)": \[([\d, ]+)\]', match.group(1))
            self.assertEqual(len({card_id for card_id, _ in rows}), len(rows), map_name)
            self.assertTrue({card_id for card_id, _ in rows} <= card_ids, map_name)
            pages = [int(page) for _, page_list in rows for page in re.findall(r"\d+", page_list)]
            self.assertEqual(Counter(pages), Counter(page_counts), map_name)
        self.assertIn('"u4s2-intellect": [507, 559]', source)

        for card in (
            'card("u5s3-lengthen", 5, 3, 518, "to lengthen", "أَطَالَ، يُطِيلُ، إِطَالَةً")',
            'card("u5s3-do-abundantly", 5, 3, 518, "to do abundantly", "أَكْثَرَ، يُكْثِرُ، إِكْثَارًا")',
        ):
            self.assertIn(card, source)
        self.assertEqual(len(re.findall(r'card\("u5s3-lengthen"|card\("u5s3-do-abundantly"', source)), 2)
        self.assertIn("Unit 3 Section 2 vocabulary, p. ${sectionPage}.", source)
        self.assertIn("Unit 4 Section 1 vocabulary, p. ${sectionPage}.", source)
        self.assertIn("Unit 4 Section 2 vocabulary, p. ${sectionPage}.", source)
        self.assertIn("Unit 5 Section 3 vocabulary, p. ${unit5Page}.", source)

    def test_unit5_section3_p559_nouns_match_the_printed_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        p559 = re.findall(
            r'card\("(u5s3-[^"]+)",\s*5,\s*3,\s*559,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p559), 15)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p559},
            {
                "u5s3-major-sin": ("major sin", "كَبِيرَةٌ ج كَبَائِرُ"),
                "u5s3-manner-etiquette": ("manner, etiquette", "أَدَبٌ ج آدَابٌ"),
                "u5s3-tongue": ("tongue", "لِسَانٌ ج أَلْسِنَةٌ"),
                "u5s3-soul": ("soul", "رُوحٌ ج أَرْوَاحٌ"),
                "u5s3-language": ("language", "لُغَةٌ ج لُغَاتٌ"),
                "u5s3-swift": ("swift", "سَرِيعٌ ج سِرَاعٌ، سُرْعَانٌ"),
                "u5s3-futile-activity": ("futile activity", "لَهْوٌ"),
                "u5s3-lip": ("lip", "شَفَةٌ ج شِفَاهٌ"),
                "u5s3-ruling": ("ruling", "مَسْأَلَةٌ ج مَسَائِلُ"),
                "u5s3-ashura": ("Ashura (10th Muharram)", "عَاشُورَاءُ"),
                "u5s3-disobedience": ("disobedience", "مَعْصِيَةٌ ج مَعَاصٍ"),
                "u5s3-punishment": ("punishment", "عِقَابٌ"),
                "u5s3-known": ("known", "مَعْلُومٌ"),
                "u5s3-ritual": ("ritual", "مَنْسَكٌ ج مَنَاسِكُ"),
                "u5s3-sign": ("sign", "عَلَّامَةٌ ج عَلَامَاتٌ"),
            },
        )
        # The sixteenth p. 559 noun, “intellect,” reuses the Unit 4 card without a new progress ID.
        self.assertIn('card("u4s2-intellect", 4, 2, 415, "intellect", "عَقْلٌ ج عُقُولٌ")', source)
        self.assertIn('"u4s2-intellect": [507, 559]', source)

    def test_unit5_section3_p560_verbs_match_the_printed_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        p560 = re.findall(
            r'card\("(u5s3-[^"]+)",\s*5,\s*3,\s*560,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p560), 38)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p560},
            {
                "u5s3-recompense": ("to recompense", "جَزَى، يَجْزِي، جَزَاءً"),
                "u5s3-refuse": ("to refuse", "أَبَى، يَأْبَى، إِبَاءً"),
                "u5s3-permissible": ("to be permissible", "حَلَّ، يَحِلُّ، حَلَالًا"),
                "u5s3-fulfil-complete": ("to fulfil, complete", "أَدَّى، يُؤَدِّي، تَأْدِيَةً، أَدَاءً"),
                "u5s3-know": ("to know", "دَرَى، يَدْرِي، دِرَايَةً"),
                "u5s3-sin": ("to sin", "أَذْنَبَ، يُذْنِبُ، إِذْنَابًا"),
                "u5s3-push-repel": ("to push, repel", "دَفَعَ، يَدْفَعُ، دَفْعًا"),
                "u5s3-intend": ("to intend", "أَرَادَ، يُرِيدُ، إِرَادَةً"),
                "u5s3-raise-rear-nurture": ("to raise, rear, nurture", "رَبَّى، يُرَبِّي، تَرْبِيَةً"),
                "u5s3-ashamed": ("to be ashamed", "اِسْتَحْيَى، يَسْتَحْيِي، اِسْتِحْيَاءً"),
                "u5s3-visit": ("to visit", "زَارَ، يَزُورُ، زِيَارَةً"),
                "u5s3-seek-advice": ("to seek advice or counsel", "اِسْتَشَارَ، يَسْتَشِيرُ، اِسْتِشَارَةً"),
                "u5s3-make-happy": ("to make happy", "سَرَّ، يَسُرُّ، سُرُورًا، مَسَرَّةً"),
                "u5s3-able": ("to be able to", "اِسْتَطَاعَ، يَسْتَطِيعُ، اِسْتِطَاعَةً"),
                "u5s3-rest-reside": ("to rest, reside", "سَكَنَ، يَسْكُنُ، سُكُونًا"),
                "u5s3-make-witness": ("to make witness", "أَشْهَدَ، يُشْهِدُ، إِشْهَادًا"),
                "u5s3-explain": ("to explain", "شَرَحَ، يَشْرَحُ، شَرْحًا"),
                "u5s3-acknowledge": ("to acknowledge", "اِعْتَرَفَ، يَعْتَرِفُ، اِعْتِرَافًا"),
                "u5s3-testify-witness": ("to testify, witness", "شَهِدَ، يَشْهَدُ، شَهَادَةً"),
                "u5s3-believe": ("to believe", "اِعْتَقَدَ، يَعْتَقِدُ، اِعْتِقَادًا"),
                "u5s3-apparent": ("to become apparent", "ظَهَرَ، يَظْهَرُ، ظُهُورًا"),
                "u5s3-please-delight": ("to please, delight", "أَعْجَبَ، يُعْجِبُ، إِعْجَابًا"),
                "u5s3-understand": ("to understand", "عَقَلَ، يَعْقِلُ، عَقْلًا"),
                "u5s3-make-angry": ("to make angry", "أَغْضَبَ، يُغْضِبُ، إِغْضَابًا"),
                "u5s3-able-qadara": ("to be able to", "قَدَرَ، يَقْدِرُ، قُدْرَةً"),
                "u5s3-possible": ("to be possible", "أَمْكَنَ، يُمْكِنُ، إِمْكَانًا"),
                "u5s3-dislike": ("to dislike", "كَرِهَ، يَكْرَهُ، كَرَاهَةً"),
                "u5s3-suitable-necessary": ("to be suitable, appropriate, necessary", "اِنْبَغَى، يَنْبَغِي، اِنْبِغَاءً"),
                "u5s3-meet": ("to meet", "لَقِيَ، يَلْقَى، لِقَاءً"),
                "u5s3-finish-complete": ("to finish, complete", "اِنْتَهَى، يَنْتَهِي، اِنْتِهَاءً"),
                "u5s3-stop-prohibit": ("to stop, prohibit, forbid", "مَنَعَ، يَمْنَعُ، مَنْعًا"),
                "u5s3-glad-tidings": ("to give glad tidings", "بَشَّرَ، يُبَشِّرُ، تَبْشِيرًا"),
                "u5s3-regret": ("to regret", "نَدِمَ، يَنْدَمُ، نَدَامَةً، نَدَمًا"),
                "u5s3-tired": ("to be tired", "تَعِبَ، يَتْعَبُ، تَعَبًا"),
                "u5s3-prohibit": ("to prohibit", "نَهَى، يَنْهَى، نَهْيًا"),
                "u5s3-desire": ("to desire", "تَمَنَّى، يَتَمَنَّى، تَمَنِّيًا"),
                "u5s3-compulsory": ("to be compulsory", "وَجَبَ، يَجِبُ، وُجُوبًا"),
                "u5s3-flow": ("to flow", "جَرَى، يَجْرِي، جَرَيَانًا"),
            },
        )

    def test_unit5_section1_summary_vocabulary_matches_pages_470_and_471(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        p470 = re.findall(
            r'card\("(u5s1-[^"]+)",\s*5,\s*1,\s*470,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p470), 20)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p470},
            {
                "u5s1-write-enjoin": ("to write, enjoin", "كَتَبَ، يَكْتُبُ، كِتَابَةً"),
                "u5s1-send": ("to send", "أَرْسَلَ، يُرْسِلُ، إِرْسَالًا"),
                "u5s1-call-out": ("to call out", "نَادَى، يُنَادِي، مُنَادَاةً"),
                "u5s1-inspire-reveal": ("to inspire, reveal", "أَوْحَى، يُوحِي، إِيحَاءً"),
                "u5s1-advise-order": ("to advise, order", "وَصَّى، يُوصِي، تَوْصِيَةً"),
                "u5s1-make-covenant": ("to make a covenant", "عَاهَدَ، يُعَاهِدُ، عَهْدًا"),
                "u5s1-medicine": ("medicine", "دَوَاء ج أَدْوِيَة"),
                "u5s1-name": ("name", "اِسْم ج أَسْمَاء"),
                "u5s1-jail": ("jail", "سِجْن ج سُجُون"),
                "u5s1-finger": ("finger", "إِصْبَع ج أَصَابِع (مؤنث)"),
                "u5s1-misguided": ("misguided", "ضَالّ ج وَن"),
                "u5s1-exam": ("exam", "اِمْتِحَان ج اِمْتِحَانَات"),
                "u5s1-doctor": ("doctor", "طَبِيب ج أَطِبَّاء"),
                "u5s1-people": ("people", "أَهْل"),
                "u5s1-evening": ("evening", "عِشَاء"),
                "u5s1-stomach": ("stomach", "بَطْن ج بُطُون"),
                "u5s1-religion-creed": ("religion, creed", "مِلَّة ج مِلَل"),
                "u5s1-body": ("body", "جَسَد ج أَجْسَاد"),
                "u5s1-crescent": ("crescent", "هِلَال ج أَهِلَّة"),
                "u5s1-news": ("news", "خَبَر ج أَخْبَار"),
            },
        )

        p471 = re.findall(
            r'card\("(u5s1-[^"]+)",\s*5,\s*1,\s*471,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p471), 38)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p471},
            {
                "u5s1-narrate-relate": ("to narrate, relate", "حَدَّثَ، يُحَدِّثُ، تَحْدِيثًا"),
                "u5s1-see": ("to see", "أَبْصَرَ، يُبْصِرُ، إِبْصَارًا"),
                "u5s1-disgraced": ("to be disgraced", "خَزِيَ، يَخْزَى، خِزْيًا"),
                "u5s1-abstain": ("to abstain", "اِجْتَنَبَ، يَجْتَنِبُ، اِجْتِنَابًا"),
                "u5s1-study": ("to study", "دَرَسَ، يَدْرُسُ، دَرْسًا"),
                "u5s1-burn": ("to burn", "اِحْتَرَقَ، يَحْتَرِقُ، اِحْتِرَاقًا"),
                "u5s1-bury": ("to bury", "دَفَنَ، يَدْفِنُ، دَفْنًا"),
                "u5s1-take-out": ("to take out", "أَخْرَجَ، يُخْرِجُ، إِخْرَاجًا"),
                "u5s1-raise-marfoo": ("to make مَرْفُوعٌ", "رَفَعَ، يَرْفَعُ، رَفْعًا"),
                "u5s1-rest": ("to rest", "اِسْتَرَاحَ، يَسْتَرِيحُ، اِسْتِرَاحَةً"),
                "u5s1-scold": ("to scold", "زَجَرَ، يَزْجُرُ، زَجْرًا"),
                "u5s1-seek-refuge": ("to seek refuge", "اِسْتَعَاذَ، يَسْتَعِيذُ، اِسْتِعَاذَةً"),
                "u5s1-flow-sal": ("to flow", "سَالَ، يَسِيلُ، سَيْلًا"),
                "u5s1-face-turn-towards": ("to face, turn towards", "اِسْتَقْبَلَ، يَسْتَقْبِلُ، اِسْتِقْبَالًا"),
                "u5s1-wish-desire": ("to wish, desire", "شَاءَ، يَشَاءُ، مَشِيئَةً"),
                "u5s1-act-proudly": ("to act proudly", "اِسْتَكْبَرَ، يَسْتَكْبِرُ، اِسْتِكْبَارًا"),
                "u5s1-read-study": ("to read, study", "طَالَعَ، يُطَالِعُ، مُطَالَعَةً"),
                "u5s1-listen": ("to listen", "اِسْتَمَعَ، يَسْتَمِعُ، اِسْتِمَاعًا"),
                "u5s1-clean": ("to clean", "طَهُرَ، يَطْهُرُ، طُهْرًا"),
                "u5s1-emphasise": ("to emphasise", "أَكَّدَ، يُؤَكِّدُ، تَأْكِيدًا، تَوْكِيدًا"),
                "u5s1-live": ("to live", "عَاشَ، يَعِيشُ، عَيْشًا"),
                "u5s1-wait": ("to wait", "اِنْتَظَرَ، يَنْتَظِرُ، اِنْتِظَارًا"),
                "u5s1-sneeze": ("to sneeze", "عَطَسَ، يَعْطِسُ، عُطَاسًا"),
                "u5s1-save": ("to save", "أَنْجَى، يُنْجِي، إِنْجَاءً"),
                "u5s1-disobey-parents": ("to disobey (parents)", "عَقَّ، يَعُقُّ، عُقُوقًا"),
                "u5s1-obedient-parents": ("to be dutiful/obedient (to parents)", "بَرَّ، يَبَرُّ، بِرًّا"),
                "u5s1-uncover-remove": ("to uncover, remove", "كَشَفَ، يَكْشِفُ، كَشْفًا"),
                "u5s1-repent": ("to repent", "تَابَ، يَتُوبُ، تَوْبَةً"),
                "u5s1-pass": ("to pass", "مَرَّ، يَمُرُّ، مُرُورًا"),
                "u5s1-get-married": ("to get married", "تَزَوَّجَ، يَتَزَوَّجُ، تَزَوُّجًا"),
                "u5s1-make-mansub": ("to make مَنْصُوبٌ", "نَصَبَ، يَنْصِبُ، نَصْبًا"),
                "u5s1-speak": ("to speak", "تَكَلَّمَ، يَتَكَلَّمُ، تَكَلُّمًا"),
                "u5s1-negate": ("to negate", "نَفَى، يَنْفِي، نَفْيًا"),
                "u5s1-take-life-die": ("to take (life), to die", "تَوَفَّى، يَتَوَفَّى، تَوَفِّيًا"),
                "u5s1-grant-ability": ("to grant ability", "وَفَّقَ، يُوَفِّقُ، تَوْفِيقًا"),
                "u5s1-make-majrur": ("to make مَجْرُورٌ", "جَرَّ، يَجُرُّ، جَرًّا"),
                "u5s1-dry": ("to be dry", "يَبِسَ، يَيْبَسُ، يَبَسًا"),
                "u5s1-make-majzum": ("to make مَجْزُومٌ", "جَزَمَ، يَجْزِمُ، جَزْمًا"),
            },
        )

    def test_unit_six_vocative_vocabulary_reuses_summary_ids_and_source_form(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit6VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u6-criticise", "u6-safe", "u6-live", "u6-deal", "u6-protect", "u6-praise",
            "u6-advise", "u6-dislike", "u6-fear", "u6-reward", "u6-inform", "u6-please",
            "u6-bless", "u6-sad",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"566"})
        self.assertIn("Unit 6 Part 1 vocabulary, p. ${unit6Page}.", source)
        # The same form appears on both printed p. 566 and the Unit 6 summary p. 602.
        self.assertIn('card("u6-sad", 6, "Summary", 602, "to make sad", "حَزَنَ، يُحْزِنُ، حُزْنًا")', source)
        self.assertIn('"u6-sad": [566]', references.group(1))

    def test_unit_six_vocative_exercise_lexicon_reuses_cards_and_adds_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit6ExerciseVocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-ask", "u1-create", "u1-forgive", "u1-make", "u1-oppress", "u1-provide", "u1-worship",
            "u1n-fire", "u1n-garden-heaven", "u1n-lord", "u1n-messenger", "u1n-nation", "u1n-people",
            "u1n-pious", "u1n-soul", "u1v-believe", "u1v-give", "u2s1p2-p70-ex-disbelieving",
            "u2s1p2-p78-blessing", "u2s1p2-p78-gift", "u2s2-better-goodness", "u2s2-day",
            "u2s2-ex-p105-allah", "u2s2-ex-p115-all", "u2s2-sins", "u2s2-worse", "u2v-do-work",
            "u2v-guide", "u2v-love", "u2v-obey", "u2v-say", "u3s1-deed", "u3s1-last-ending",
            "u3s1-one", "u3s1-pass-spend", "u3s1-pure-khalis", "u3s1-reach", "u3s1-remain",
            "u3s1-spouse", "u3s2-deprive", "u4s1-seek-protection", "u5s1-repent", "u5s3-meet",
            "u6-fear", "u6-protect",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"566"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p566-[^"]+)",\s*6,\s*"Part 1 Exercise 2",\s*566,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p566-morals": ("morals, good character", "الْأَخْلَاقِ"),
            "u6-ex-p566-lifetime": ("my life, my lifetime", "عُمْرِي"),
            "u6-ex-p566-bring-near": ("to bring near, bring closer", "قَرَّبَ"),
        })
        for card_id, item in (
            ("u6-ex-p566-morals", "item 3"),
            ("u6-ex-p566-lifetime", "item 7"),
            ("u6-ex-p566-bring-near", "item 16"),
        ):
            self.assertIn(f'"{card_id}": "Course-provided gloss;', source)
            self.assertIn(f'{item}, p. 566', source)
        self.assertIn("Unit 6 Part 1 Exercise 2, p. ${unit6Page}.", source)

        base_vocabulary = read("data/vocabulary.js")
        self.assertIn('"id": "vocab-zarf-nouns-by-at-the-time-of"', base_vocabulary)
        self.assertIn("as عِنْدَكَ / عِنْدَنَا", base_vocabulary)
        self.assertIn('"id": "vocab-sarf-unit-1-to-remember"', base_vocabulary)
        self.assertIn("imperative اِذْكُرُوا", base_vocabulary)

    def test_unit_six_vocative_exercise_one_reuses_cards_and_maps_missing_lexemes(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Exercise1VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-help", "u1-go", "u1n-child-son", "u1n-father", "u1n-garden-heaven",
            "u1n-guest", "u1n-lord", "u1n-messenger", "u1n-mother", "u1n-servant",
            "u1v-eat", "u2s1p2-p70-idol", "u2s1p2-p78-gift", "u2s2-ex-p105-allah",
            "u2s2-ex-p88-pharaoh", "u2s2-ex-p94-adam", "u2s2-ex-p94-musa",
            "u2s2-lesson", "u2s2-world", "u2v-favour", "u2v-respect",
            "u3s1-ascribe-partners", "u3s1-knife", "u3s1-shaykh", "u3s1-spouse",
            "u3s2-child", "u3s2-get-late", "u4s1-benefit", "u4s1-command",
            "u4s1-play", "u4s2-dinner", "u5s3-intend", "u5s3-rest-reside",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"564"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p564-[^"]+)",\s*6,\s*"Part 1 Exercise 1",\s*564,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p564-son-vocative": ("my dear son (vocative)", "بُنَيَّ"),
            "u6-ex-p564-meddle": ("to meddle, tamper with", "تَعْبَثُ"),
            "u6-ex-p564-affairs": ("your affairs, your matters", "أُمُورِكَ"),
            "u6-ex-p564-sumayya": ("Sumayya", "سُمَيَّةُ"),
            "u6-ex-p564-worshippers": ("worshippers (construct form)", "عَابِدِي"),
            "u6-ex-p564-bani-israel": ("Children of Israel", "بَنِي إِسْرَائِيلَ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^"]*p\. 564')
        self.assertIn("Unit 6 Part 1 Exercise 1, p. ${unit6Page}.", source)

    def test_unit_six_oath_exercise_lexicon_reuses_cards_and_maps_missing_lexemes(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part2ExerciseVocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-loss", "u1-provide", "u1n-fire", "u1n-house", "u1n-lord", "u1n-messenger",
            "u1n-people", "u1n-truthful", "u2s1p2-p78-duty", "u2s2-devil",
            "u2s2-ex-p91-muhammad", "u2s2-ex-p105-allah", "u2v-come-out", "u2v-enter",
            "u2v-misguide", "u2v-respect", "u3s1-accept", "u3s1-hajj-verb",
            "u3s1-teacher", "u3s2-sacred", "u4s1-follow", "u5s1-body", "u5s1-repent",
            "u5s3-desire", "u5s3-fulfil-complete", "u5s3-please-delight", "u5s3-soul",
            "u5s3-visit", "u6-footstep", "u6-inform", "u6-time",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"569"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p569-[^"]+)",\s*6,\s*"Part 2 Exercise 1",\s*569,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p569-human": ("the human being, mankind", "الْإِنْسَانَ"),
            "u6-ex-p569-loss": ("loss, ruin", "خُسْرٍ"),
            "u6-ex-p569-absence": ("absence, lack", "عَدَمُ"),
            "u6-ex-p569-way": ("way, path", "سَبِيلِ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^"]*p\. 569')
        self.assertIn("Unit 6 Part 2 Exercise 1, p. ${unit6Page}.", source)

    def test_unit_six_condition_exercise_one_reuses_cards_and_maps_missing_lexemes(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part3Exercise1VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-angry", "u1-ask", "u1-die", "u1-forgive", "u1-hear", "u1n-book",
            "u1n-garden-heaven", "u1n-people", "u1n-pious",
            "u1n-student-m", "u1n-teacher-m", "u1-oppress", "u1-resurrect", "u1-truthful",
            "u1v-believe", "u2s1p2-p78-verse", "u2s2-better-goodness", "u2s2-day",
            "u2s2-ex-p105-allah", "u2s2-ex-p92-islam", "u2s2-knowledge", "u2s2-sins",
            "u2s2-worse", "u2v-approve", "u2v-call-supplicate", "u2v-come-ata",
            "u2v-do-work", "u2v-earn", "u2v-envy", "u2v-give-ata", "u2v-guide", "u2v-increase-zada",
            "u2v-memorise-protect", "u2v-seek-forgiveness", "u2v-spend", "u2v-write-prescribe",
            "u3s1-account", "u3s1-destroy", "u3s1-gather-hashara", "u3s1-punish",
            "u3s1-river", "u3s1-seek", "u3s2-answer-call", "u4s1-benefit", "u5s1-repent", "u5s3-flow",
            "u5s3-tongue", "u6-bless", "u6-deal", "u6-footstep", "u6-protect",
            "u6-reward", "u6-safe",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"575"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p575-[^"]+)",\s*6,\s*"Part 3 Exercise 1",\s*575,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p575-suffice": ("to suffice, be enough for him", "يَكْفِيهِ"),
            "u6-ex-p575-sunnah": ("Sunnah, prophetic practice", "سُنَّةِ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^"]*p\. 575')
        self.assertIn("Unit 6 Part 3 Exercise 1, p. ${unit6Page}.", source)

    def test_unit_six_causal_vocabulary_reuses_summary_ids(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit6Part5VocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        self.assertEqual(
            mapped,
            {
                "u6-form-picture": "594",
                "u6-time": "594",
                "u6-footstep": "594",
                "u6-body": "594",
            },
        )
        for card in (
            'card("u6-form-picture", 6, "Summary", 602, "form, picture", "صُورَة ج صُوَر")',
            'card("u6-time", 6, "Summary", 602, "time", "عَصْر ج عُصُور")',
            'card("u6-footstep", 6, "Summary", 602, "footsteps", "خُطْوَة ج خُطُوَات")',
            'card("u6-body", 6, "Summary", 602, "body", "جِسْم ج أَجْسَام")',
        ):
            self.assertIn(card, source)
        self.assertIn("Unit 6 Part 5 vocabulary, p. ${unit6Page}.", source)

    def test_unit_six_part_five_exercise_vocabulary_crosswalks_match_reviewed_pages(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        cards = set(re.findall(r'card\("([^"]+)"', source))
        maps = {
            594: "additionalUnit6Part5Exercise1VocabularyReferences",
            595: "additionalUnit6Part5Exercise2VocabularyReferences",
            596: "additionalUnit6Part5Exercise3VocabularyReferences",
            597: "additionalUnit6Part5Exercise4VocabularyReferences",
        }
        expected_counts = {594: 36, 595: 37, 596: 51, 597: 20}
        expected_additions = {
            594: {"u4s1-clear", "u6-ex-p594-extravagant"},
            595: {
                "u2v-show", "u5s3-understand", "u4s2-gift-bounty", "u1-make",
                "u1-provide", "u2v-give-ata", "u1-hear", "u3s2-do",
                "u2v-approve", "u6-ex-p595-arabic",
            },
            596: {
                "u2v-love", "u3s1-acquire", "u4s2-waste", "u2s2-businessman",
                "u1-sit", "u5s3-manner-etiquette", "u5s3-able", "u2s1p2-p67-long",
                "u5s3-push-repel", "u3s2-sacred", "u6-ex-p596-responsible",
                "u6-ex-p596-humbly", "u6-ex-p596-very",
            },
            597: {"u2v-love", "u2v-enter", "u3s1-acquire", "u6-ex-p597-merit"},
        }
        for page, name in maps.items():
            match = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
            self.assertIsNotNone(match, name)
            pairs = re.findall(r'"([^"]+)": \[(\d+)\]', match.group(1))
            refs = dict(pairs)
            self.assertEqual(len(pairs), len(refs), f"Duplicate ID in p. {page} crosswalk.")
            self.assertEqual(len(refs), expected_counts[page])
            self.assertEqual(set(refs.values()), {str(page)})
            self.assertTrue(expected_additions[page] <= set(refs))
            self.assertTrue(set(refs) <= cards, f"p. {page} references a missing vocabulary card.")

        p597 = source.split("const additionalUnit6Part5Exercise4VocabularyReferences = {", 1)[1].split("};", 1)[0]
        self.assertNotIn('"u3s2-surpass": [597]', p597)
        expected_new_cards = {
            "u6-ex-p594-extravagant": ("extravagant people, spendthrifts", "الْمُسْرِفِينَ"),
            "u6-ex-p595-arabic": ("Arabic", "عَرَبِيًّا"),
            "u6-ex-p596-responsible": ("responsible, accountable", "مَسْؤُولٌ"),
            "u6-ex-p596-humbly": ("humbly, modestly", "مُتَوَاضِعًا"),
            "u6-ex-p596-very": ("very", "جِدًّا"),
            "u6-ex-p597-merit": ("merit, excellence", "الْفَضْلَ"),
        }
        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p59[4-7]-[^"]+)",\s*6,\s*"Part 5 Exercise [1-4]",\s*59[4-7],\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, expected_new_cards)
        notes = source.split("const additionalFstuVocabularyNotes = {", 1)[1].split("};", 1)[0]
        for card_id in expected_new_cards:
            self.assertRegex(notes, rf'"{re.escape(card_id)}": "Course-provided gloss; Unit 6 Part 5')

    def test_unit_six_summary_vocabulary_matches_pages_601_and_602(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        p601 = re.findall(
            r'card\("(u6-[^"]+)",\s*6,\s*"Summary",\s*601,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p601), 12)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p601},
            {
                "u6-condition-kayfa": ("however", "كَيْفَ"),
                "u6-condition-anna": ("from wherever, however", "أَنَّى"),
                "u6-condition-kam": ("however many", "كَمْ"),
                "u6-condition-ayy": ("whichever", "أَيُّ"),
                "u6-condition-man": ("whoever", "مَنْ"),
                "u6-condition-ma": ("whatever", "مَا"),
                "u6-condition-ayn": ("wherever", "أَيْنَ"),
                "u6-condition-mata": ("whenever", "مَتَى"),
                "u6-condition-ayyana": ("whenever", "أَيَّانَ"),
                "u6-condition-lawla": ("if", "لَوْلَا"),
                "u6-condition-in": ("if", "إِنْ"),
                "u6-condition-law": ("if", "لَوْ"),
            },
        )

        p602 = re.findall(
            r'card\("(u6-[^"]+)",\s*6,\s*"Summary",\s*602,\s*"([^"]+)",\s*"([^"]+)"\)',
            source,
        )
        self.assertEqual(len(p602), 18)
        self.assertEqual(
            {card_id: (english, arabic) for card_id, english, arabic in p602},
            {
                "u6-form-picture": ("form, picture", "صُورَة ج صُوَر"),
                "u6-time": ("time", "عَصْر ج عُصُور"),
                "u6-footstep": ("footsteps", "خُطْوَة ج خُطُوَات"),
                "u6-body": ("body", "جِسْم ج أَجْسَام"),
                "u6-criticise": ("to criticise", "ذَمَّ، يَذُمُّ، ذَمًّا"),
                "u6-safe": ("to be safe", "سَلِمَ، يَسْلَمُ، سَلَامَةً"),
                "u6-live": ("to live", "عَاشَ، يَعِيشُ، عَيْشًا"),
                "u6-deal": ("to deal", "عَامَلَ، يُعَامِلُ، مُعَامَلَةً"),
                "u6-protect": ("to protect", "عَصَمَ، يَعْصِمُ، عِصْمَةً"),
                "u6-praise": ("to praise", "مَدَحَ، يَمْدَحُ، مَدْحًا"),
                "u6-advise": ("to advise", "وَعَظَ، يَعِظُ، وَعْظًا"),
                "u6-dislike": ("to dislike, hate", "أَبْغَضَ، يُبْغِضُ، إِبْغَاضًا"),
                "u6-fear": ("to fear", "اِتَّقَى، يَتَّقِي، اِتِّقَاءً"),
                "u6-reward": ("to reward", "أَجَرَ، يَأْجُرُ، أَجْرًا"),
                "u6-inform": ("to inform", "أَخْبَرَ، يُخْبِرُ، إِخْبَارًا"),
                "u6-please": ("to please", "أَرْضَى، يُرْضِي، إِرْضَاءً"),
                "u6-bless": ("to bless", "بَارَكَ، يُبَارِكُ، مُبَارَكَةً"),
                "u6-sad": ("to make sad", "حَزَنَ، يُحْزِنُ، حُزْنًا"),
            },
        )

    def test_unit_six_oath_practice_covers_the_checked_p569_table(self) -> None:
        source = read("data/rules/lessons/joining-sentences.js")
        catalog = json.loads(read("data/rules/index.js").split("export default", 1)[1].strip().rstrip(";"))
        for concept in (
            "لَقَدْ + ماضٍ", "لَـ + مضارع", "نُون التَّوْكِيد",
            "مَا with past and present verbs", "لَنْ with a future verb",
            "إِنَّ خَالِدًا لَصَادِقٌ", "مَا هُوَ بِكَاذِبٍ",
            "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ",
            "prepositional phrase naming what is sworn by is مَفْعُولٌ بِهِ غَيْرُ صَرِيحٍ of the oath verb",
            "the noun inside it is مجرور after its particle",
        ):
            self.assertIn(concept, source)
        for example_id in range(13, 19):
            self.assertEqual(source.count(f'"joining-sentences-ex-{example_id}"'), 1)
        self.assertIn('page: 569', source)
        self.assertIn('page: 570', source)
        self.assertIn("What syntactic role does the source give to the prepositional phrase stating what is sworn by?", source)
        self.assertIn("How does the source classify the prepositional phrase stating what is sworn by?", source)
        oath_lesson = next(node for group in catalog["taxonomy"] for node in group.get("children", []) if node["id"] == "joining-sentences")
        oaths = next(node for node in oath_lesson["curriculumNodes"] if node["id"] == "part-2")
        self.assertEqual((oaths["cardCount"], oaths["quizCount"]), (10, 7))

    def test_unit_six_vocative_suffix_omission_matches_checked_page(self) -> None:
        source = read("data/rules/lessons/joining-sentences.js")
        self.assertIn("When the مُنَادَى is definite with الْـ, the source uses أَيُّهَا for masculine and أَيَّتُهَا for feminine address", source)
        self.assertIn('"When the مُنَادَى is definite with الْـ, which two forms does the source use for masculine and feminine address?", "أَيُّهَا for masculine address and أَيَّتُهَا for feminine address; either may be preceded by يَا."', source)
        self.assertIn('"When may the source\'s vocative particle be omitted?", "When the address is clear from context."', source)
        self.assertIn("The source illustrates this with رَبَّنَا in place of يَا رَبَّنَا. (p. 565)", source)
        self.assertIn("When the مُنَادَى is مُضَافٌ to يَاءُ الْمُتَكَلِّمِ, that ياء may be omitted while the مُضَاف keeps its kasra.", source)
        self.assertIn('"When may يَاءُ الْمُتَكَلِّمِ be omitted from the مُنَادَى?", "When the مُنَادَى is مُضَافٌ to it; the مُضَاف keeps its kasra."', source)
        self.assertIn("The source illustrates this omission in the vocative pattern. (p. 565)", source)
        self.assertNotIn("The omission is shown in the source's vocative patterns. (p. 566)", source)

    def test_unit_six_vocative_arabic_responses_are_labeled_as_course_composed(self) -> None:
        source = read("data/rules/lessons/joining-sentences.js")
        for example_id, note in (
            (1, "the source supplies the English illustration and Arabic call, not a printed Arabic response"),
            (2, "this Arabic response and English rendering are not quoted from the source"),
        ):
            example = re.search(rf'\{{ id: "joining-sentences-ex-{example_id}".*?sourceReference: "([^"]+)"', source)
            self.assertIsNotNone(example)
            self.assertIn(note, example.group(1))

    def test_unit_six_conditional_practice_matches_checked_source_patterns(self) -> None:
        source = read("data/rules/lessons/joining-sentences.js")
        catalog = read("data/rules/index.js")
        for concept in (
            "bare مجزوم مضارع nor a ماضٍ verb used with a مضارع meaning",
            "The condition verb is usually مضارع مجزوم, but the source also shows a فعل ماضٍ or كان الناقصة",
            "لَمْ; the result verb may be negated with مَا or لَا",
            "already-fronted result clause",
            "كانَ as a ناقص verb",
            "لَوْلَا in the source's third-conditional pattern",
            "وَاوُ الْحَالِيَّةُ",
            "would/should/could/might have + past participle",
        ):
            self.assertIn(concept, source)
        for example_id, page in ((19, 585), (20, 586), (24, 587), (34, 585), (35, 580), (36, 581), (37, 581), (38, 583)):
            self.assertIn(f'id: "joining-sentences-ex-{example_id}"', source)
            self.assertIn(f'page: {page}', source)
        p577_example = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-28"' in line)
        self.assertIn('arabic: "إِنْ يَضْرِبْكَ زَيْدٌ فَلَا تَضْرِبْهُ"', p577_example)
        self.assertIn('exact teaching example, printed translation, and Tarkīb', p577_example)
        for role in ("فِعْلٌ وَمَفْعُولٌ بِهِ", "فَاعِلٌ", "رَابِطَةٌ", "جَوَابُ الشَّرْطِ"):
            self.assertIn(role, p577_example)
        self.assertIn("Besides a مضارع مجزوم, which verb forms does the source show in a شرط clause?", source)
        self.assertIn("How does the source use كانَ in إِنْ كُنْتَ صَادِقًا?", source)
        for example_id, arabic, english in (
            (31, "إِنْ تَصْدُقْ", "If you speak the truth"),
            (32, "إِنْ صَدَقْتَ", "If you speak the truth"),
            (33, "إِنْ كُنْتَ صَادِقًا", "If you are truthful"),
        ):
            example = next(line for line in source.splitlines() if f'id: "joining-sentences-ex-{example_id}"' in line)
            self.assertIn(f'arabic: "{arabic}"', example)
            self.assertIn(english, example)
            self.assertIn("p. 576", example)
        p588_request = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-29"' in line)
        p588_wish = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-30"' in line)
        self.assertIn('arabic: "لَوْ جَلَسْتَ هُنَاكَ"', p588_request)
        self.assertIn('Could you kindly sit over there.', p588_request)
        self.assertIn('arabic: "لَوْ لَمْ أُضَيِّعْ وَقْتِي"', p588_wish)
        self.assertIn('If only I did not waste my time.', p588_wish)
        self.assertIn('جَوَابُ الشَّرْطِ (مَحْذُوفٌ)', p588_request)
        self.assertIn('جَوَابُ الشَّرْطِ (مَحْذُوفٌ)', p588_wish)
        self.assertIn('رَابِطَةٌ', source)
        p587_example = re.search(r'\{ id: "joining-sentences-ex-24".*?sourceReference: "FSTU Arabic \(2024\), Unit 6 Part 3, p\. 587; textbook teaching example and Tarkīb\.", breakdown: \[(.*?)\] \}', source)
        p585_nominal_example = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-34"' in line)
        self.assertIn('arabic: "لَوْ أَنَّكَ اجْتَهَدْتَ ... لَنَجَحْتَ"', p585_nominal_example)
        self.assertIn("If you worked hard, you would be successful. / If you had worked hard, you would have been successful.", p585_nominal_example)
        for role in ("مَصْدَرٌ مُؤَوَّلٌ · مُبْتَدَأٌ", "خَبَرٌ مَحْذُوفٌ", "لَامُ الْجَوَابِ", "جَوَابُ الشَّرْطِ"):
            self.assertIn(role, p585_nominal_example)
        expected_conditional_examples = {
            35: (580, "أَجْتَهِدُ إِنْ اجْتَهَدْتَ", "I will work hard if you work hard.", "Tarkīb"),
            36: (581, "إِنْ تَذْهَبْ", "If you go", "Breakdown labels are course-provided"),
            37: (581, "إِذَا ذَهَبْتَ", "When you go", "Breakdown labels are course-provided"),
            38: (583, "لَوْ اجْتَهَدْتَ لَنَجَحْتَ", "If you worked hard, you would be successful. / If you had worked hard, you would have been successful.", "Tarkīb"),
        }
        for example_id, (page, arabic, english, analysis_note) in expected_conditional_examples.items():
            example = next(line for line in source.splitlines() if f'id: "joining-sentences-ex-{example_id}"' in line)
            self.assertIn(f'arabic: "{arabic}"', example)
            self.assertIn(english, example)
            self.assertIn(f"p. {page};", example)
            self.assertIn(analysis_note, example)
        corrective_example = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-39"' in line)
        self.assertIn('arabic: "صَامَتْ زَيْنَبُ وَلَكِنْ فَاطِمَةُ مَا صَامَتْ"', corrective_example)
        self.assertIn('english: "Zainab fasted, but Fatima did not fast."', corrective_example)
        self.assertIn('p. 600; exact teaching example and printed translation.', corrective_example)
        self.assertIn('word: "وَ", role: "حَرْفُ عَطْفٍ"', corrective_example)
        self.assertIn('word: "لَكِنْ", role: "حَرْفُ عَطْفٍ"', corrective_example)
        no_waw_corrective_example = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-40"' in line)
        self.assertIn('arabic: "صَامَتْ زَيْنَبُ لَكِنْ فَاطِمَةُ مَا صَامَتْ"', no_waw_corrective_example)
        self.assertIn('english: "Zainab fasted, but Fatima did not fast."', no_waw_corrective_example)
        self.assertIn('exact no-waw teaching example with its shared printed translation.', no_waw_corrective_example)
        self.assertIn("جَوَابُ شَرْطٍ مُقَدَّمٌ", source)
        self.assertIn("شَرْطٌ مُؤَخَّرٌ", source)
        self.assertIn('const examples = [', source)
        examples_block = source.split('const examples = [', 1)[1].split('\n];\n\nconst flashcardQuizzes', 1)[0]
        example_ids = re.findall(r'id: "joining-sentences-ex-(\d+)"', examples_block)
        self.assertEqual(len(example_ids), 40)
        self.assertEqual(example_ids[-4:], ["37", "38", "39", "40"])
        p573_example = next(line for line in source.splitlines() if 'id: "joining-sentences-ex-27"' in line)
        self.assertIn('arabic: "مَنْ يَجْتَهِدْ تَنْجَحْ"', p573_example)
        self.assertIn('p. 573; exact Arabic teaching example and Tarkīb. English rendering is course-provided.', p573_example)
        for role in ("اِسْمُ الشَّرْطِ · مُبْتَدَأٌ", "خَبَرٌ · فِعْلُ الشَّرْطِ", "جَوَابُ الشَّرْطِ", "فِعْلٌ وَفَاعِلٌ (أَنْتَ)"):
            self.assertIn(role, p573_example)
        self.assertIsNotNone(p587_example)
        self.assertIn('"أَنْصِفُوا النَّاسَ وَلَوْ ظَلَمُوكَ"', source)
        self.assertIn('"Be fair to people even though they wronged you."', source)
        for role in ("وَاوُ الْحَالِيَّةِ", "حَالٌ · شَرْطٌ", "جَوَابُ الشَّرْطِ"):
            self.assertIn(role, p587_example.group(1))
        for array_name, expected_count in (("terminologyCards", 25), ("flashcards", 56), ("flashcardQuizzes", 35)):
            match = re.search(rf"const {array_name} = \[(.*?)\]\.map", source, re.S)
            self.assertIsNotNone(match)
            rows = [line.strip() for line in match.group(1).splitlines() if line.lstrip().startswith('["')]
            self.assertEqual(len(rows), expected_count, array_name)
            if array_name == "terminologyCards":
                self.assertIn('"Linking particle"', rows[-3])
                self.assertIn('"جَوَابُ شَرْطٍ مُقَدَّمٌ"', rows[-2])
                self.assertIn('"شَرْطٌ مُؤَخَّرٌ"', rows[-1])
            elif array_name == "flashcards":
                self.assertIn("p. 577", rows[-4])
                self.assertIn("p. 576", rows[-3])
                self.assertIn("p. 580", rows[-2])
                self.assertIn("p. 580", rows[-1])
            else:
                self.assertIn("p. 580", rows[-1])
        self.assertRegex(catalog, r'"id": "part-3"[^\n]+"cardCount": 26, "quizCount": 18')
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("Part 3 numbered exercise skill crosswalk", curriculum)
        self.assertIn("| 1 | 575 | 22 |", curriculum)
        self.assertIn("| 9 | 587 | 6 |", curriculum)

    def test_unit_six_conditional_exercise_two_lexicon_reuses_cards_and_maps_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part3Exercise2VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u2v-love", "u2s2-ex-p105-allah", "u4s1-follow", "u5s3-make-happy",
            "u6-praise", "u1n-people", "u6-sad", "u6-criticise", "u2v-reject",
            "u2v-say", "u3s1-deed", "u5s3-make-angry", "u2s2-day", "u1-die",
            "u1n-prophet", "u2s2-ex-p91-muhammad", "u3s1-living", "u2s1p2-p78-wealth",
            "u3s1-abundance", "u5s3-compulsory", "u1-patient", "u6-fear", "u2v-give-ata",
            "u2s2-reward", "u3s1-great", "u1-disbelieve", "u1n-sky", "u1n-earth",
            "u3s1-descend", "u2s1p2-p67-punishment", "u2s2-helper", "u3s2-afflict",
            "u2s1p2-p78-calamity", "u2v-know", "u1n-patient", "u2s1p2-p67-sick",
            "u2s2-month", "u3s1-ramadhan", "u1-fast", "u3s2-test", "u2s1p2-p78-gift",
            "u2v-favour",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"578"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p578-[^"]+)",\s*6,\s*"Part 3 Exercise 2",\s*578,\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p578-zakat": ("zakat, obligatory almsgiving", "الزَّكَاةُ"),
            "u6-ex-p578-repeatedly": ("repeatedly, many times", "مِرَارًا"),
            "u6-ex-p578-other": ("other, outside of", "غَيْرِ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^\"]*p\. 578')
        self.assertIn("Unit 6 Part 3 Exercise 2, p. ${unit6Page}.", source)

    def test_unit_six_conditional_exercise_three_lexicon_reuses_cards_and_maps_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part3Exercise3VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1v-work-hard", "u3s1-successful", "u2v-obey", "u1n-father", "u1-sad",
            "u1-truthful", "u2v-love", "u1n-people", "u1v-hasten", "u3s1-answer",
            "u1-recognise", "u1n-lord", "u6-live", "u3s1-seek", "u2v-know",
            "u1n-small", "u6-fear", "u1-drink", "u1n-water", "u1-thirsty",
            "u1v-eat", "u1-hungry", "u1-attend", "u2s2-lesson", "u2s2-day",
            "u2v-understand", "u3s1-reach", "u1n-guest", "u2v-return", "u1n-house",
            "u1-angry", "u3s1-teacher", "u1-help",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"579"})
        card_ids = set(re.findall(r'card\("([^"]+)"', source))
        self.assertTrue(expected_ids <= card_ids)

        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p579-[^"]+)",\s*6,\s*"Part 3 Exercise 3",\s*579,\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p579-lifestyle": ("way of life, manner of living", "عِيشَةَ"),
            "u6-ex-p579-beasts": ("beasts, animals", "الْبَهَائِمِ"),
            "u6-ex-p579-correct": ("correct, sound", "صَحِيحًا / صَحِيحَةً"),
            "u6-ex-p579-sunset": ("sunset, evening (al-Maghrib)", "الْمَغْرِبِ"),
            "u6-ex-p579-ignorant": ("ignorant (ones)", "جَاهِلِينَ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^\"]*p\. 579')
        self.assertIn("Unit 6 Part 3 Exercise 3, p. ${unit6Page}.", source)
        generic = read("data/vocabulary.js")
        self.assertIn("قَبْلَ الْمَغْرِبِ in Exercise 3, p. 579", generic)

    def test_unit_six_conditional_exercise_four_lexicon_reuses_cards_and_maps_missing_form(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part3Exercise4VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1v-eat", "u1-fast", "u2s1p2-p67-sick", "u6-fear", "u2s2-ex-p105-allah",
            "u1n-believer", "u1-help", "u1n-destitute", "u3s1-poor", "u2s1p2-p78-wealth",
            "u1-go", "u1n-school", "u1-ask", "u3s1-family-people", "u2s2-knowledge",
            "u2v-know", "u1-thank", "u2s1p2-p78-gift", "u1-worship", "u2v-do-work",
            "u1n-pious", "u2v-hope-raja", "u2s2-day", "u3s1-last-ending",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"580"})
        self.assertTrue(expected_ids <= set(re.findall(r'card\("([^\"]+)"', source)))
        new_cards = re.findall(
            r'card\("(u6-ex-p580-[^\"]+)",\s*6,\s*"Part 3 Exercise 4",\s*580,\s*"([^\"]+)",\s*"([^\"]+)"\)',
            source,
        )
        self.assertEqual(new_cards, [("u6-ex-p580-hungry", "hungry", "جَائِعًا")])
        self.assertIn('"u6-ex-p580-hungry": "Course-provided', source)
        self.assertIn("Unit 6 Part 3 Exercise 4, p. ${unit6Page}.", source)
        generic = read("data/vocabulary.js")
        self.assertIn("Unit 6 Part 3 Exercise 4, p. 580, as عِنْدَكَ", generic)
        self.assertIn("Unit 6 Part 3 Exercises 4–5, pp. 580–581, use الذِّكْر", generic)

    def test_unit_six_conditional_exercise_five_lexicon_reuses_cards_and_maps_missing_forms(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(
            r"const additionalUnit6Part3Exercise5VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        )
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected_ids = {
            "u1-help", "u2s2-ex-p105-allah", "u1v-wake", "u1-come", "u1-truthful",
            "u1-lie", "u1-see", "u1n-brother", "u2s2-ex-p95-kaaba", "u1n-eye-spring",
            "u5s3-please-delight", "u1-sit", "u1n-scholar", "u4s1-benefit",
            "u2s2-knowledge", "u1-ask", "u3s1-teacher", "u2s2-lesson", "u5s1-listen",
        }
        self.assertEqual(set(mapped), expected_ids)
        self.assertEqual(set(mapped.values()), {"581"})
        self.assertTrue(expected_ids <= set(re.findall(r'card\("([^\"]+)"', source)))
        new_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p581-[^\"]+)",\s*6,\s*"Part 3 Exercise 5",\s*581,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(new_cards, {
            "u6-ex-p581-help-noun": ("help, support", "نَصْرُ"),
            "u6-ex-p581-glorify": ("to glorify", "سَبِّحُوا"),
            "u6-ex-p581-greet": ("to greet, give salām", "سَلِّمْ"),
        })
        for card_id in new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
            self.assertRegex(source, rf'"{card_id}": "[^"]*p\. 581')
        generic = read("data/vocabulary.js")
        self.assertIn("and قَبْلِي in Exercise 5, p. 581", generic)
        self.assertIn("Exercises 4–5, pp. 580–581", generic)
        self.assertIn("Unit 6 Part 3 Exercise 5, p. 581, uses حُسْن", generic)

    def test_unit_six_conditional_exercises_six_to_nine_reconcile_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        all_card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        for exercise, page, expected_count in ((6, 584, 63), (7, 585, 42), (8, 586, 46), (9, 587, 28)):
            with self.subTest(exercise=exercise):
                references = re.search(
                    rf"const additionalUnit6Part3Exercise{exercise}VocabularyReferences = \{{(.*?)\n\}};",
                    source,
                    re.S,
                )
                self.assertIsNotNone(references)
                rows = re.findall(r'"([^\"]+)": \[(\d+)\]', references.group(1))
                self.assertEqual(len(rows), expected_count)
                self.assertEqual({page_number for _, page_number in rows}, {str(page)})
                self.assertEqual(len({card_id for card_id, _ in rows}), expected_count)
                self.assertTrue({card_id for card_id, _ in rows} <= all_card_ids)

        expected_new_cards = {
            "u6-ex-p584-creator": ("Part 3 Exercise 6", "creator", "خَالِقًا"),
            "u6-ex-p584-upright": ("Part 3 Exercise 6", "upright, sound", "قَيِّمًا"),
            "u6-ex-p584-sweetness": ("Part 3 Exercise 6", "sweetness", "حَلَاوَةَ"),
            "u6-ex-p584-prescribed": ("Part 3 Exercise 6", "prescribed, obligatory", "الْمَكْتُوبَةَ"),
            "u6-ex-p584-transgression": ("Part 3 Exercise 6", "transgression, tyranny", "طُغْيَانًا"),
            "u6-ex-p584-makkah": ("Part 3 Exercise 6", "Makkah", "مَكَّةَ"),
            "u6-ex-p584-mistake": ("Part 3 Exercise 6", "to err, make a mistake", "أَخْطَأْتَ"),
            "u6-ex-p584-need": ("Part 3 Exercise 6", "to need", "اِحْتَجْتُمْ"),
            "u6-ex-p584-reflection": ("Part 3 Exercise 6", "thought, reflection", "فِكْرًا"),
            "u6-ex-p585-pure": ("Part 3 Exercise 7", "pure", "طَاهِرًا"),
            "u6-ex-p586-lost": ("Part 3 Exercise 8", "to be lost", "ضَاعَ"),
            "u6-ex-p586-illness": ("Part 3 Exercise 8", "illness, sickness", "مَرَضُ"),
            "u6-ex-p586-every": ("Part 3 Exercise 8", "every", "كُلَّ"),
            "u6-ex-p586-life": ("Part 3 Exercise 8", "life", "الْحَيَاةِ"),
            "u6-ex-p587-heads": ("Part 3 Exercise 9", "heads", "رُؤُوسَكُمْ"),
            "u6-ex-p587-kana": ("Part 3 Exercise 9", "she was", "كَانَتْ"),
            "u6-ex-p587-sulayman": ("Part 3 Exercise 9", "Sulayman", "سُلَيْمَانُ"),
            "u6-ex-p587-wrongdoer": ("Part 3 Exercise 9", "wrongdoer, oppressor", "الظَّالِمُ"),
            "u6-ex-p587-all": ("Part 3 Exercise 9", "all of them", "كُلَّهَا"),
            "u6-ex-p585-have": ("Part 3 Exercise 7", "to have (with عِنْد)", "عِنْدَهَا / عِنْدِي"),
            "u6-ex-p585-like": ("Part 3 Exercise 7", "like, similar to", "مِثْلَ"),
            "u6-ex-p585-this": ("Part 3 Exercise 7", "this (feminine singular)", "هَذِهِ"),
        }
        actual_new_cards = {
            card_id: (location, english, arabic)
            for card_id, location, english, arabic in re.findall(
                r'card\("(u6-ex-p58[4-7]-[^\"]+)",\s*6,\s*"([^"]+)",\s*(?:584|585|586|587),\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
        }
        self.assertEqual(actual_new_cards, expected_new_cards)
        for card_id in expected_new_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
        self.assertIn("Unit 6 Part 3 Exercise 6, p. ${unit6Page}.", source)
        self.assertIn("Unit 6 Part 3 Exercise 9, p. ${unit6Page}.", source)
        p584 = re.search(
            r"const additionalUnit6Part3Exercise6VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        for card_id in (
            "u6-ex-p584-creator", "u6-ex-p584-upright", "u6-ex-p584-sweetness",
            "u6-ex-p584-prescribed", "u6-ex-p584-transgression", "u6-ex-p584-makkah",
            "u6-ex-p584-mistake", "u6-ex-p584-need", "u6-ex-p584-reflection",
            "u2s2-ex-p105-allah", "u4s1-give-preference",
        ):
            self.assertIn(f'"{card_id}": [584]', p584)
        for wrong_id in (
            "u1-provide", "u1n-lord", "u1-create", "u3s1-need", "u2s1p2-p67-sweet",
        ):
            self.assertNotIn(f'"{wrong_id}": [584]', p584)
        source_vocab = json.loads(read("data/vocabulary.js").split("export default", 1)[1].strip().rstrip(";"))
        self.assertEqual(source_vocab["cardIdAliases"].get("u6-ex-p584-enrich"), "fstu-arabic-u4s1-give-preference")
        p585 = re.search(
            r"const additionalUnit6Part3Exercise7VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertEqual(
            {card_id for card_id, _ in re.findall(r'"([^\"]+)": \[(\d+)\]', p585)},
            {
                "u2v-fear-khafa", "u2s2-ex-p105-allah", "u2v-disobey", "u3s2-cloth",
                "u6-ex-p585-pure", "u3s2-wear", "u3s2-cup-kaas", "u1n-water", "u1-drink",
                "u2s2-door", "u2v-open", "u2v-enter", "u2s1p2-p70-god", "u2s1p2-p70-idol",
                "u4s1-benefit", "u1-hear", "u2s2-lesson", "u2v-understand", "u2v-know",
                "u1-worship", "u3s2-intelligent", "u3s2-do", "u1n-thing", "u6-ex-p585-like",
                "u6-ex-p585-this", "u3s2-prayer-niche", "u1-stand", "u1n-mosque", "u1n-imam",
                "u6-ex-p585-have", "u2s1p2-p78-wealth", "u1-go", "u3s1-hajj-verb", "u1-sleep",
                "u1n-child-son", "u1v-wake", "u5s1-evening", "u3s1-prayer", "u3s2-wash",
                "u1n-hand", "u3s1-dirty", "u6-ex-p584-makkah",
            },
        )
        self.assertNotIn('"u2s2-ex-p95-kaaba": [585]', p585)
        self.assertNotIn('"u5s1-listen": [585]', p585)
        p586 = re.search(
            r"const additionalUnit6Part3Exercise8VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertEqual(
            {card_id for card_id, _ in re.findall(r'"([^\"]+)": \[(\d+)\]', p586)},
            {
                "u2s1p2-p78-calamity", "u2s1p2-p78-gift", "u1n-pen", "u1n-book",
                "u2s2-knowledge", "u5s3-sign", "u1-recognise", "u1n-house", "u1n-guest",
                "u4s1-establish-stay", "u1n-night", "u1-attend", "u2s2-lesson",
                "u6-ex-p586-lost", "u2s2-ex-p95-kaaba", "u1-travel", "u6-ex-p584-makkah",
                "u1n-mosque", "u2s2-door", "u3s1-closed", "u2v-perform-salah",
                "u1n-grandfather", "u6-ex-p586-illness", "u1-fast", "u3s1-two",
                "u2s2-day", "u6-ex-p586-every", "u2s2-week", "u3s1-ramadhan",
                "u2v-recite", "u2s1p2-p79-quran", "u3s1-abundance", "u1n-people",
                "u1n-scholar", "u3s1-reach", "u4s2-hadith", "u5s3-manner-etiquette",
                "u6-live", "u6-ex-p579-lifestyle", "u3s1-lion", "u3s1-cow", "u1-worship",
                "u3s1-seek", "u3s1-taste", "u6-ex-p584-sweetness", "u6-ex-p586-life",
            },
        )
        for wrong_id in ("u1n-paper", "u2s1p2-p78-blessing", "u3s1-prayer", "u1-sick"):
            self.assertNotIn(f'"{wrong_id}": [586]', p586)
        p587 = re.search(
            r"const additionalUnit6Part3Exercise9VocabularyReferences = \{(.*?)\n\};",
            source,
            re.S,
        ).group(1)
        self.assertEqual(
            {card_id for card_id, _ in re.findall(r'"([^\"]+)": \[(\d+)\]', p587)},
            {
                "u1-oppress", "u1n-people", "u3s1-perform-wudu", "u3s1-prayer",
                "u2s1p2-p67-sick", "u2s2-ex-p122-succeed", "u6-ex-p587-wrongdoer",
                "u1n-mountain", "u4s1-gold", "u2v-prostrate", "u2s2-ex-p89-one-anyone",
                "u3s1-cut", "u1n-mother", "u1-ask", "u2v-call-supplicate",
                "u1n-child-son", "u1n-grandfather", "u1n-mosque", "u2s2-ex-p105-allah",
                "u2v-collect", "u6-ex-p587-heads", "u2s2-always-daim", "u2v-say",
                "u2v-perform-salah", "u2s2-ex-p89-ahmad", "u6-ex-p587-sulayman",
                "u6-ex-p587-all", "u6-ex-p587-kana",
            },
        )
        for wrong_id in (
            "u2s2-ex-p100-dhalimun", "u2v-bow", "u2s2-one", "u2s1p2-p70-god",
            "u1n-scholar", "u1v-believe", "u1-sick",
        ):
            self.assertNotIn(f'"{wrong_id}": [587]', p587)

    def test_unit_six_command_and_prohibition_exercises_reconcile_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        all_card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        expected = (
            ("additionalUnit6Part4Exercise1VocabularyReferences", 589, 39),
            ("additionalUnit6Part4Exercise2VocabularyReferences", 590, 28),
            ("additionalUnit6Part4Exercise3VocabularyReferences", 591, 29),
            ("additionalUnit6Part4Exercise4VocabularyReferences", 592, 27),
        )
        for name, page, expected_count in expected:
            with self.subTest(page=page):
                references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
                self.assertIsNotNone(references)
                rows = re.findall(r'"([^\"]+)": \[(\d+)\]', references.group(1))
                self.assertEqual(len(rows), expected_count)
                self.assertEqual(len({card_id for card_id, _ in rows}), expected_count)
                self.assertEqual({page_number for _, page_number in rows}, {str(page)})
                self.assertTrue({card_id for card_id, _ in rows} <= all_card_ids)

        self.assertIn(
            'card("u6-ex-p589-remember", 6, "Part 4 Exercise 1", 589, "to remember", "ذَكَرَ، يَذْكُرُ، ذِكْرًا")',
            source,
        )
        self.assertIn('"u6-ex-p589-remember": "Course-provided gloss;', source)
        self.assertIn('card("u6-ex-p592-avoid", 6, "Part 4 Exercise 4", 592, "to avoid (plural imperative)", "اِجْتَنِبُوا")', source)
        self.assertIn('card("u6-ex-p592-review", 6, "Part 4 Exercise 4", 592, "to review (plural imperative)", "رَاجِعُوا")', source)
        self.assertIn("Unit 6 Part 4 Exercise 1, p. ${unit6Page}.", source)
        self.assertIn("Unit 6 Part 4 Exercise 4, p. ${unit6Page}.", source)

    def test_unit_six_causal_and_corrective_exercises_reconcile_vocabulary(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        all_card_ids = set(re.findall(r'card\("([^\"]+)"', source))
        expected = (
            ("additionalUnit6Part5Exercise1VocabularyReferences", 594, 36),
            ("additionalUnit6Part5Exercise2VocabularyReferences", 595, 37),
            ("additionalUnit6Part5Exercise3VocabularyReferences", 596, 51),
            ("additionalUnit6Part5Exercise4VocabularyReferences", 597, 20),
            ("additionalUnit6Part6Exercise1VocabularyReferences", 599, 24),
            ("additionalUnit6Part6Exercise2VocabularyReferences", 600, 54),
        )
        for name, page, expected_count in expected:
            with self.subTest(page=page):
                references = re.search(rf"const {name} = \{{(.*?)\n\}};", source, re.S)
                self.assertIsNotNone(references)
                rows = re.findall(r'"([^\"]+)": \[(\d+)\]', references.group(1))
                self.assertEqual(len(rows), expected_count)
                self.assertEqual(len({card_id for card_id, _ in rows}), expected_count)
                self.assertEqual({page_number for _, page_number in rows}, {str(page)})
                self.assertTrue({card_id for card_id, _ in rows} <= all_card_ids)

        p599 = source.split("const additionalUnit6Part6Exercise1VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for expected_id in ("u1-lie", "u3s2-do", "u5s3-intend", "u5s3-desire"):
            self.assertIn(f'"{expected_id}": [599]', p599)
        self.assertNotIn('"u1n-fire": [599]', p599)
        p600 = source.split("const additionalUnit6Part6Exercise2VocabularyReferences = {", 1)[1].split("};", 1)[0]
        for expected_id in (
            "u1n-prophet", "u2v-misled", "u5s3-able", "u2v-say", "u1v-eat",
            "u2v-give-ata", "u5s3-intend", "u5s3-refuse",
        ):
            self.assertIn(f'"{expected_id}": [600]', p600)

        expected_cards = {
            "u6-ex-p600-heart": ("your hearts", "قُلُوبِكُمْ"),
            "u6-ex-p600-filthy": ("filthy, impure things", "الْخَبَائِثَ"),
            "u6-ex-p600-wholesome": ("good, wholesome things", "الطَّيِّبَاتِ"),
            "u6-ex-p600-harun": ("Aaron", "هَارُونَ"),
            "u6-ex-p600-arrogant": ("arrogant, acting with pride", "مُسْتَكْبِرًا"),
            "u6-ex-p600-most-high": ("the Most High", "الْأَعْلَى"),
        }
        actual_cards = {
            card_id: (english, arabic)
            for card_id, english, arabic in re.findall(
                r'card\("(u6-ex-p600-[^\"]+)",\s*6,\s*"Part 6 Exercise 2",\s*600,\s*"([^\"]+)",\s*"([^\"]+)"\)',
                source,
            )
        }
        self.assertEqual(actual_cards, expected_cards)
        for card_id in expected_cards:
            self.assertIn(f'"{card_id}": "Course-provided', source)
        for part, exercise, page in ((5, 1, 594), (5, 4, 597), (6, 1, 599), (6, 2, 600)):
            self.assertIn(f"Unit 6 Part {part} Exercise {exercise}, p. ${{unit6Page}}.", source)

    def test_unit_six_parts_four_to_six_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        self.assertIn("Parts 4–6 numbered exercise skill crosswalks", curriculum)
        for row in (
            "| Part 4 — الأمر / النهي | 1 | 589 | 14 |",
            "| Part 4 — الأمر / النهي | 4 | 592 | 10 |",
            "| Part 5 — جُمْلَة تَعْلِيلِيَّة | 1 | 594 | 10 |",
            "| Part 5 — جُمْلَة تَعْلِيلِيَّة | 4 | 597 | 6 |",
            "| Part 6 — جُمْلَة اِسْتِدْرَاكِيَّة | 1 | 599 | 6 |",
            "| Part 6 — جُمْلَة اِسْتِدْرَاكِيَّة | 2 | 600 | 10 |",
        ):
            self.assertIn(row, curriculum)
        self.assertIn("Parts 4–6 contain 103 numbered exercise items", curriculum)

    def test_unit_six_parts_four_to_six_rules_and_examples_match_checked_pages(self) -> None:
        source = read("data/rules/lessons/joining-sentences.js")
        self.assertIn("describes the result of obeying; with فَـ, a مضارع منصوب describes the result of not obeying", source)
        self.assertIn("with no added particle, with فَـ (a حَرْفُ عَطْفٍ called فَاءُ السَّبَبِيَّةِ), or with لَعَلَّ", source)
        self.assertIn("The latter may translate with “lest,” “otherwise,” or “or.”", source)
        self.assertIn("English may supply “for,” “because,” “so that,” or “perhaps,” and sometimes adds no connector.", source)
        self.assertIn("the reason may come before or after the action", source)
        self.assertIn('summary: "A sentence that gives the reason for a related sentence or action, which may come before or after it."', source)
        self.assertIn('"What relation does جُمْلَةٌ تَعْلِيلِيَّةٌ express?", "It gives a reason for a related sentence or action."', source)
        self.assertNotIn('"It gives a reason for the previous sentence."', source)
        self.assertIn('"It gives the reason for a related sentence or action"', source)
        for example_id, page in ((7, 592), (8, 591), (9, 596), (10, 595), (21, 594), (22, 596), (23, 598), (25, 590), (26, 589)):
            match = re.search(rf'\{{ id: "joining-sentences-ex-{example_id}".*?page: {page}', source)
            self.assertIsNotNone(match, f"example {example_id} should retain its checked source page {page}")
        p589_example = re.search(r'\{ id: "joining-sentences-ex-26".*?sourceReference: "FSTU Arabic \(2024\), Unit 6 Part 4, p\. 589; textbook teaching example and Tarkīb\.", breakdown: \[(.*?)\] \}', source)
        self.assertIsNotNone(p589_example)
        self.assertIn('arabic: "اُعْبُدِ اللّٰهَ تَدْخُلِ الْجَنَّةَ"', source)
        self.assertIn('english: "Worship Allah, you will enter Jannah. / Worship Allah and you will enter Jannah."', source)
        for role in ("فِعْلٌ وَفَاعِلٌ (أَنْتَ)", "مَفْعُولٌ بِهِ", "جَوَابُ أَمْرٍ"):
            self.assertIn(role, p589_example.group(1))
        self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 6 Part 4, p. 592; summary example."', source)
        p590_example = re.search(r'\{ id: "joining-sentences-ex-25".*?sourceReference: "FSTU Arabic \(2024\), Unit 6 Part 4, p\. 590; textbook teaching example and Tarkīb\.", breakdown: \[(.*?)\] \}', source)
        self.assertIsNotNone(p590_example)
        self.assertIn('"لَا تَكْفُرْ تَدْخُلِ الْجَنَّةَ"', source)
        self.assertIn('"Do not disbelieve, you will enter Jannah."', source)
        for role in ("فِعْلُ نَهْيٍ وَفَاعِلٌ", "جَوَابُ النَّهْيِ", "مَفْعُولٌ بِهِ"):
            self.assertIn(role, p590_example.group(1))
        self.assertIn('english: "Fear Allah so that you may be successful."', source)
        tarkib_example = re.search(r'\{ id: "joining-sentences-ex-10".*?page: 595, sourceReference: "FSTU Arabic \(2024\), Unit 6 Part 5, p\. 595; textbook teaching example and Tarkīb\.", breakdown: \[(.*?)\] \}', source)
        self.assertIsNotNone(tarkib_example)
        for role in ("حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ", "اِسْمُ لَعَلَّ", "خَبَرُ لَعَلَّ · فِعْلٌ وَفَاعِلٌ"):
            self.assertIn(role, tarkib_example.group(1))
        for arabic, english in (
            ("أَحْسِنُوا إِنَّ اللهَ يُحِبُّ الْمُحْسِنِينَ.", "Do good, for verily Allah loves those who do good."),
            ("اعْبُدُوا اللهَ فَإِنَّهُ خَلَقَكُمْ.", "Worship Allah because He created you."),
            ("اِتَّقُوا اللهَ لَعَلَّكُمْ تُفْلِحُونَ.", "Fear Allah so that you may be successful."),
            ("اللهُ رَبِّي وَرَبُّكُمْ فَاعْبُدُوهُ.", "Allah is my Lord and your Lord, so worship Him."),
            ("صَامَتْ زَيْنَبُ لَكِنَّ فَاطِمَةَ مَا صَامَتْ.", "Zainab fasted, but Fatimah did not fast."),
        ):
            self.assertIn(f'arabic: "{arabic}"', source)
            self.assertIn(f'english: "{english}"', source)
        for example_id, page in ((11, 598), (12, 600)):
            match = re.search(rf'\{{ id: "joining-sentences-ex-{example_id}".*?sourceReference: "Course-composed example; rule scope: FSTU Arabic \(2024\), Unit 6 Part 6, p\. {page}\."', source)
            self.assertIsNotNone(match, f"course-created example {example_id} should not be presented as a textbook quotation")

    def test_unit4_source_pronoun_tables_keep_all_fourteen_printed_rows(self) -> None:
        source = read("data/rules/lessons/personal-pronouns.js")
        expected = {
            299: ("هُوَ", "هِيَ", "هُنَّ", "أَنْتَ", "أَنْتِ", "أَنْتُمَا", "أَنَا", "نَحْنُ"),
            326: ("إِنِّي", "سَمِعْتُنِي", "إِنَّنَا", "سَمِعْتُنَا", "إِنَّكُنَّ", "سَمِعْتُكُنَّ"),
            334: ("لِي / لِيَ", "رَبِّي", "لَنَا", "رَبُّنَا", "لَكُنَّ", "رَبُّكُنَّ"),
        }
        for page, forms in expected.items():
            marker = f"p. {page})."
            start = source.index(marker)
            rows_match = re.search(r"rows: \[(.*?)\n\s+\]", source[start:], re.S)
            self.assertIsNotNone(rows_match, f"table on p. {page} should be present")
            rows_text = rows_match.group(1)
            self.assertEqual(len(re.findall(r"^\s+\[", rows_text, re.M)), 14, f"p. {page}")
            for form in forms:
                self.assertIn(form, rows_text, f"missing {form!r} from p. {page} table")

    def test_unit4_pronoun_supplement_kazalika_examples_match_printed_p340(self) -> None:
        source = read("data/rules/lessons/personal-pronouns.js")
        expected_examples = {
            "personal-pronouns-ex-12": (
                "كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَى",
                "Likewise, Allah will resurrect the dead.",
                "مَفْعُولٌ مُطْلَقٌ",
            ),
            "personal-pronouns-ex-13": (
                "كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ",
                "The recompense of the disbelievers will be like that.",
                "خَبَرٌ مُقَدَّمٌ",
            ),
        }
        examples = source.split("const examples = [", 1)[1].split("\n];", 1)[0]
        for example_id, (arabic, english, role) in expected_examples.items():
            match = re.search(rf'\{{ id: "{example_id}".*?\}}\s*,?', examples)
            self.assertIsNotNone(match, example_id)
            row = match.group(0)
            self.assertIn(f'arabic: "{arabic}"', row)
            self.assertIn(f'english: "{english}"', row)
            self.assertIn('page: 340', row)
            self.assertIn(role, row)
            self.assertIn("Exact Arabic example and English translation: FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. 340.", row)
        self.assertIn('"examples": 22, "flashcards": 39, "quiz": 21', read("data/rules/index.js"))

    def test_unit4_pronoun_supplement_examples_match_printed_pp341_347(self) -> None:
        source = read("data/rules/lessons/personal-pronouns.js")
        expected_examples = {
            "personal-pronouns-ex-14": ("الرَّجُلُ الصَّالِحُ", "The man is pious. / the pious man", 341),
            "personal-pronouns-ex-15": ("هُمُ الصَّالِحُونَ", "They are the pious ones. / It is they who are the pious.", 341),
            "personal-pronouns-ex-16": ("أُولَٰئِكَ هُمُ الْفَاسِقُونَ", "They are the ones who are transgressors. / It is these (people) who are the transgressors.", 342),
            "personal-pronouns-ex-17": ("الْإِسْلَامُ هُوَ دِينِي", "Islam is my religion.", 342),
            "personal-pronouns-ex-18": ("رَأَى الرَّجُلُ نَفْسَهُ", "The man saw himself.", 344),
            "personal-pronouns-ex-19": ("رَأَى الرَّجُلَانِ أَنْفُسَهُمَا", "The two men saw themselves.", 344),
            "personal-pronouns-ex-20": ("رَأَى الرِّجَالُ أَنْفُسَهُمْ", "The men saw themselves.", 344),
            "personal-pronouns-ex-21": ("رَفَعَ اللهُ بَعْضَكُمْ فَوْقَ بَعْضٍ", "Allah elevated some of you over others.", 346),
            "personal-pronouns-ex-22": ("ابْتَلَى إِبْرَاهِيمَ رَبُّهُ", "Ibrahim's Lord tested him.", 347),
        }
        examples = source.split("const examples = [", 1)[1].split("\n];", 1)[0]
        for example_id, (arabic, english, page) in expected_examples.items():
            match = re.search(rf'\{{ id: "{example_id}".*?\}}\s*,?', examples)
            self.assertIsNotNone(match, example_id)
            row = match.group(0)
            self.assertIn(f'arabic: "{arabic}"', row)
            self.assertIn(f'english: "{english}"', row)
            self.assertIn(f'page: {page}', row)
            self.assertIn(f"FSTU Arabic (2024), Unit 4 Section 1 Supplement, p. {page}.", row)
        self.assertIn('"examples": 22, "flashcards": 39, "quiz": 21', read("data/rules/index.js"))

    def test_unit4_reciprocal_pronoun_mapping_matches_printed_p345(self) -> None:
        source = read("data/rules/lessons/personal-pronouns.js")
        caption = "The source’s reciprocal بَعْض construction and word-by-word English mapping (FSTU Arabic, Unit 4 Section 1 Supplement, p. 345)."
        table_start = source.index(caption)
        table_end = source.index("\n    }", table_start)
        table = source[table_start:table_end]
        self.assertEqual(len(re.findall(r'^\s+\["', table, re.M)), 4)
        for row in (
            '["نَصَرَ", "فِعْلٌ", "helped"]',
            '["بَعْضُ", "فَاعِلٌ · مُضَافٌ", "each …"]',
            '["الْأَوْلَادِ", "مُضَافٌ إِلَيْهِ", "the children"]',
            '["بَعْضًا", "مَفْعُولٌ بِهِ · نَكِرَةٌ", "… other"]',
        ):
            self.assertIn(row, table)

    def test_unit_three_number_phrase_vocabulary_reuses_summary_cards(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        references = re.search(r"const additionalUnit3ExerciseVocabularyReferences = \{(.*?)\n\};", source, re.S)
        self.assertIsNotNone(references)
        mapped = dict(re.findall(r'"([^"]+)": \[(\d+)\]', references.group(1)))
        expected = {
            "u3s1-prayer": "199", "u3s1-pure-tayyib": "199", "u3s1-room": "199",
            "u3s1-farmer": "199", "u3s1-drop": "199", "u3s1-mile": "199",
            "u3s1-time": "199", "u3s1-call-to-prayer": "199", "u3s1-wing": "199",
            "u3s1-pound": "199", "u3s1-status": "199", "u3s1-shop": "199",
            "u3s1-dinar": "199", "u3s1-ship": "199", "u3s1-knife": "199",
            "u3s1-remain-spend-time": "206", "u3s1-pass-spend": "206",
            "u3s1-remain": "206", "u3s1-reach": "206", "u3s1-fly": "206",
            "u3s1-acquire": "206", "u3s1-gather-ijtamaa": "206", "u3s1-accept": "206",
            "u3s1-house": "212", "u3s1-leader-amir": "212", "u3s1-year": "212",
            "u3s1-stingy": "212", "u3s1-dirty": "212", "u3s1-city-balad": "212",
        }
        self.assertEqual(mapped, expected)
        self.assertIn('card("u3s1-charity", 3, "Section 1, Part 6", 199, "charity", "صَدَقَة ج صَدَقَات")', source)
        self.assertIn("Unit 3 Section 1 Part 6 vocabulary, p. ${exercisePage}.", source)

    def test_unit_three_section_two_summary_terms_and_vocabulary_match_checked_pages(self) -> None:
        source_vocab = read("data/fstu-arabic-vocabulary.js")
        page_counts = Counter(
            int(page)
            for _, page in re.findall(r'card\("([^\"]+)",\s*3,\s*2,\s*(\d+),', source_vocab)
        )
        self.assertEqual(page_counts, Counter({294: 36, 295: 40}))
        self.assertIn(
            'card("u3s2-search", 3, 2, 295, "to search", "اِبْتَغَى، يَبْتَغِي، اِبْتِغَاءً")',
            source_vocab,
        )
        self.assertNotIn('card("u3s2-search", 3, 2, 295, "to search", "اِنْتَقَى', source_vocab)

        vocabulary = json.loads(read("data/vocabulary.js").split("export default", 1)[1].strip().rstrip(";"))
        noun_prepositions = [
            card for card in vocabulary["cards"]
            if card.get("category") == "Zarf (Nouns)"
            and not card["id"].startswith("vocab-zarf-nouns-there-")
            and not card["id"].startswith("vocab-zarf-nouns-here-")
        ]
        particle_prepositions = [
            card for card in vocabulary["cards"] if card.get("category") == "Harf Jarr"
        ]
        self.assertEqual(len(noun_prepositions), 12)
        self.assertEqual(len(particle_prepositions), 9)
        for card in noun_prepositions + particle_prepositions:
            self.assertIn("pp. 242, 293", card.get("extra", ""), card["id"])

        expansion = read("data/rules/lessons/phrases-full-book-expansion.js")
        self.assertIn(
            '["la-nafy-al-jins", "Prepositional Phrases", "لَا to create emphatic negative meaning", '
            '"لَا لِنَفْيِ الْجِنْس"',
            expansion,
        )
        self.assertIn("Unit 3 Section 2, pp. 251, 293", expansion)
        for term_id in (
            "indirect-slot", "linking-particle", "subsentence",
            "noun-preposition", "fronted-predicate", "la-nafy-al-jins",
        ):
            self.assertIn(f'["{term_id}",', expansion)
        term_block = expansion.split("const terminologyCards = [", 1)[1].split("].map", 1)[0]
        expected_summary_terms = {
            "لَا لِنَفْيِ الْجِنْس": "pp. 251, 293",
            "غَيْرُ صَرِيحٍ": "p. 293",
            "حَرْفُ صِلَةٍ": "pp. 282–285, 293",
            "شِبْهُ الْجُمْلَةِ": "pp. 242–243, 293",
            "ظَرْفٌ": "pp. 243, 293",
            "خَبَرٌ مُقَدَّمٌ": "pp. 246, 293",
        }
        for arabic, page_reference in expected_summary_terms.items():
            matching = [line for line in term_block.splitlines() if f'"{arabic}"' in line]
            self.assertEqual(len(matching), 1, arabic)
            self.assertIn(page_reference, matching[0], arabic)
        self.assertIn("summary prints its plural as ظُرُوف", term_block)
        self.assertIn("summary gloss is “Particle of emphasis.”", term_block)

    def test_verbal_additional_rule_example_uses_source_checked_emphasis_page(self) -> None:
        source = read("data/rules/lessons/verbal-additional-rules.js")
        match = re.search(r'\{\s*id: "verbal-additional-rules-ex-04".*?\n  \},', source, re.S)
        self.assertIsNotNone(match)
        self.assertIn('english: "The student will most certainly strive."', match.group(0))
        self.assertIn("page: 115", match.group(0))
        self.assertIn('role: "لَامُ الِابْتِدَاءِ"', match.group(0))
        self.assertIn("Distinguish emphasis from a governing particle. (p. 114)", source)
        self.assertIn('"verbal-additional-rules-term-lam-ibtida": "p. 114; Unit 2 Section 2 Summary, p. 130"', source)
        self.assertIn('"verbal-additional-rules-term-nun-tawkid": "pp. 115–116; Unit 2 Section 2 Summary, p. 130"', source)
        self.assertIn('"verbal-additional-rules-term-harf-hasr": "pp. 119, 121, 124; Unit 2 Section 2 Summary, p. 130"', source)
        self.assertIn('"verbal-additional-rules-term-in-nafiyah": "p. 123; Unit 2 Section 2 Summary, p. 130"', source)
        self.assertIn("page: [111, 112, 114, 115", source)
        self.assertIn('"سَـ marks the near future and is translated “soon”', source)
        self.assertIn('id: "verbal-additional-rules-ex-12"', source)
        self.assertIn('arabic: "لَقَدْ سَمِعَ اللَّهُ."', source)
        self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 114."', source)
        source_examples = {
            "verbal-additional-rules-ex-20": ("سَيَذْهَبُ زَيْدٌ", "Zaid will soon go.", 111),
            "verbal-additional-rules-ex-21": ("سَوْفَ يَذْهَبُ زَيْدٌ", "Zaid will go.", 111),
            "verbal-additional-rules-ex-22": ("قَدْ ذَهَبَ زَيْدٌ", "Indeed, Zaid went.", 112),
            "verbal-additional-rules-ex-23": ("قَدْ يَعْلَمُ اللَّهُ", "Indeed, Allah knows.", 112),
            "verbal-additional-rules-ex-24": ("قَدْ يَصْدُقُ الْكَذُوبُ", "Sometimes, a liar speaks the truth.", 112),
            "verbal-additional-rules-ex-25": ("قَدْ كَانَ مُحَمَّدٌ صَادِقًا", "Indeed, Muhammad was honest.", 113),
            "verbal-additional-rules-ex-26": ("لَيَفْتَحُ الرَّجُلُ الْبَابَ", "Indeed, the man is opening the door.", 114),
            "verbal-additional-rules-ex-27": ("لَيَنْصُرَنَّ اللَّهُ الْمُسْلِمِينَ", "Allah will most definitely help the Muslims.", 115),
        }
        for example_id, (arabic, english, page) in source_examples.items():
            match = re.search(r'\{\s*id: "' + re.escape(example_id) + r'".*?\n  \},', source, re.S)
            self.assertIsNotNone(match, example_id)
            self.assertIn(f'arabic: "{arabic}"', match.group(0))
            self.assertIn(f'english: "{english}"', match.group(0))
            self.assertIn(f'page: {page}', match.group(0))
            self.assertIn(f'Unit 2 Section 2 Part 2, p. {page}.', match.group(0))
        self.assertIn('id: "verbal-additional-rules-q-13"', source)
        self.assertIn('id: "verbal-additional-rules-q-14"', source)
        self.assertIn('id: "verbal-additional-rules-ex-13"', source)
        self.assertIn('arabic: "مَا كَذَبَ الْوَلَدُ قَطُّ"', source)
        self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 116."', source)
        self.assertIn('id: "verbal-additional-rules-q-15"', source)
        self.assertIn('"It negates the future action and makes the following الْمُضَارِع مَنْصُوبًا."', source)
        self.assertIn('"How does the p. 116 summary distinguish emphatic past negation from future negation?"', source)
        self.assertIn('لَنْ rendering the future verb مَنْصُوبًا', source)
        self.assertIn('id: "verbal-additional-rules-term-fa-il-muakhkhar"', source)
        self.assertIn('arabic: "لَا يَعْبُدُ اللَّهَ إِلَّا مُؤْمِنٌ."', source)
        self.assertIn('role: "فَاعِلٌ مُؤَخَّرٌ"', source)
        self.assertIn('id: "verbal-additional-rules-ex-17"', source)
        self.assertIn('arabic: "مَا جَاءَ إِلَّا زَيْدٌ."', source)
        self.assertIn('arabic: "إِنْ الرَّجُلُ إِلَّا قَائِمٌ."', source)
        self.assertIn('arabic: "إِنْ يَرْجُو الْمُؤْمِنُونَ إِلَّا الْجَنَّةَ."', source)
        self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 123."', source)
        self.assertIn('id: "verbal-additional-rules-q-17"', source)
        self.assertIn('The source uses this label for restrictive إِلَّا', source)
        index = read("data/rules/index.js")
        source_examples = {
            "verbal-additional-rules-ex-28": ("قَدْ صَدَقَ الْوَلَدُ", 116),
            "verbal-additional-rules-ex-29": ("لَيَصْدُقُ الْوَلَدُ", 116),
            "verbal-additional-rules-ex-30": ("لَيَصْدُقَنَّ الْوَلَدُ", 116),
            "verbal-additional-rules-ex-31": ("لَنْ يَكْذِبَ الْوَلَدُ", 116),
            "verbal-additional-rules-ex-32": ("لَنْ يَذْهَبَ زَيْدٌ", 116),
            "verbal-additional-rules-ex-33": ("يَعْبُدُ الْمُسْلِمُونَ اللَّهَ", 117),
            "verbal-additional-rules-ex-34": ("يَعْبُدُ اللَّهَ الْمُسْلِمُونَ", 117),
            "verbal-additional-rules-ex-35": ("اللَّهَ يَعْبُدُ الْمُسْلِمُونَ", 117),
            "verbal-additional-rules-ex-36": ("مَا مُحَمَّدٌ ﷺ إِلَّا رَسُولٌ", 119),
            "verbal-additional-rules-ex-37": ("لَا يَعْبُدُ الْمُسْلِمُونَ أَحَدًا إِلَّا اللَّهَ", 119),
            "verbal-additional-rules-ex-38": ("لَا يَعْبُدُ الْمُسْلِمُونَ إِلَّا اللَّهَ", 119),
            "verbal-additional-rules-ex-39": ("إِنَّمَا الرَّجُلُ كَاذِبٌ", 124),
            "verbal-additional-rules-ex-40": ("إِنَّمَا يَنَامُ الطِّفْلُ نَهَارًا", 124),
            "verbal-additional-rules-ex-41": ("إِنَّ زَيْدًا قَائِمٌ", 125),
            "verbal-additional-rules-ex-42": ("لَزَيْدٌ قَائِمٌ", 125),
            "verbal-additional-rules-ex-43": ("إِنَّ زَيْدًا لَقَائِمٌ", 125),
            "verbal-additional-rules-ex-44": ("قَدْ صَامَ زَيْدٌ", 125),
            "verbal-additional-rules-ex-45": ("لَيَصُومَنَّ زَيْدٌ", 125),
            "verbal-additional-rules-ex-46": ("لَنْ يَصُومَ زَيْدٌ", 125),
            "verbal-additional-rules-ex-47": ("أَمْسِ صَامَ زَيْدٌ", 125),
            "verbal-additional-rules-ex-48": ("مَا صَامَ زَيْدٌ إِلَّا أَمْسِ", 125),
            "verbal-additional-rules-ex-49": ("إِنَّمَا صَامَ زَيْدٌ أَمْسِ", 125),
            "verbal-additional-rules-ex-50": ("إِنَّمَا زَيْدٌ صَائِمٌ", 125),
        }
        for example_id, (arabic, page) in source_examples.items():
            match = re.search(r'\{\s*id: "' + re.escape(example_id) + r'".*?\n  \},', source, re.S)
            self.assertIsNotNone(match, example_id)
            self.assertIn(f'arabic: "{arabic}"', match.group(0))
            if example_id == "verbal-additional-rules-ex-44":
                self.assertIn('english: "Indeed, Zaid fasted."', match.group(0))
                self.assertIn('{ word: "صَامَ", role: "فِعْلٌ مَاضٍ", meaning: "fasted" }', match.group(0))
            expected_reference = (
                f'Unit 2 Section 2 Summary, p. {page}.' if page == 125
                else 'Unit 2 Section 2 Part 2, p. 116' if example_id == "verbal-additional-rules-ex-32"
                else f'Unit 2 Section 2 Part 2, p. {page}.'
            )
            self.assertIn(expected_reference, match.group(0))
        self.assertIn('"cardCount": 28, "quizCount": 17, "exampleCount": 53', index)

    def test_unit2_section2_summary_negative_particle_examples_are_mapped(self) -> None:
        sources = {
            "data/rules/lessons/nominal-sentence-mastery.js": {
                "nominal-ex-laysa": ("لَيْسَ زَيْدٌ مَرِيضًا", "Unit 2 Section 1, p. 70"),
                "nominal-ex-ma": ("مَا زَيْدٌ مَرِيضًا", "Unit 2 Section 2 Summary, p. 125."),
                "nominal-ex-summary-la-yakun": ("لَا يَكُونُ زَيْدٌ مَرِيضًا", "Unit 2 Section 2 Summary, p. 125."),
                "nominal-ex-summary-ma-kana": ("مَا كَانَ زَيْدٌ مَرِيضًا", "Unit 2 Section 2 Summary, p. 125."),
            },
            "data/rules/lessons/word-foundations.js": {
                "word-foundations-ex-17": ("مَا ذَهَبَ زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
                "word-foundations-ex-18": ("لَمْ يَذْهَبْ زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
                "word-foundations-ex-19": ("لَا يَذْهَبُ زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
                "word-foundations-ex-20": ("مَا يَذْهَبُ زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
            },
            "data/rules/lessons/verbal-additional-rules.js": {
                "verbal-additional-rules-ex-32": ("لَنْ يَذْهَبَ زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
                "verbal-additional-rules-ex-51": ("إِنْ زَيْدٌ إِلَّا مَرِيضٌ", "Unit 2 Section 2 Summary, p. 125."),
                "verbal-additional-rules-ex-52": ("إِنْ ذَهَبَ إِلَّا زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
                "verbal-additional-rules-ex-53": ("إِنْ يَذْهَبُ إِلَّا زَيْدٌ", "Unit 2 Section 2 Summary, p. 125."),
            },
        }
        for filename, expected in sources.items():
            source = read(filename)
            for example_id, (arabic, reference) in expected.items():
                match = re.search(r'\{\s*id: "' + re.escape(example_id) + r'".*?(?=\n  \{|\n\];)', source, re.S)
                self.assertIsNotNone(match, example_id)
                self.assertIn(f'arabic: "{arabic}"', match.group(0))
                self.assertIn(reference, match.group(0))
        index = read("data/rules/index.js")
        self.assertIn('"counts": { "examples": 36, "flashcards": 94, "quiz": 64 }', index)
        self.assertIn('"counts": { "examples": 26, "flashcards": 87, "quiz": 42 }', index)
        self.assertIn('"examples": 107', index)

    def test_unit2_page78_vocabulary_and_predicate_examples_match_reviewed_source(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        p78_rows = re.findall(
            r'card\("(u2s1p2-p78-[^"]+)", 2, "Section 1, Part 2", 78, "([^"]+)", "([^"]+)"\)',
            vocabulary,
        )
        self.assertEqual(
            p78_rows,
            [
                ("u2s1p2-p78-eid", "Eid", "عِيدٌ ج أَعْيَادٌ"),
                ("u2s1p2-p78-legend", "legend, tale, myth", "أُسْطُورَةٌ ج أَسَاطِيرُ"),
                ("u2s1p2-p78-trial", "trial, test", "فِتْنَةٌ ج فِتَنٌ"),
                ("u2s1p2-p78-nation", "nation", "أُمَّةٌ ج أُمَمٌ"),
                ("u2s1p2-p78-duty", "religious duty, obligation", "فَرِيضَةٌ ج فَرَائِضُ"),
                ("u2s1p2-p78-verse", "verse, sign", "آيَةٌ ج آيَاتٌ"),
                ("u2s1p2-p78-type", "type", "قِسْمٌ ج أَقْسَامٌ"),
                ("u2s1p2-p78-blessing", "blessing", "بَرَكَةٌ ج بَرَكَاتٌ"),
                ("u2s1p2-p78-wealth", "wealth", "مَالٌ ج أَمْوَالٌ"),
                ("u2s1p2-p78-proof", "proof", "بُرْهَانٌ ج بَرَاهِينُ"),
                ("u2s1p2-p78-calamity", "calamity", "مُصِيبَةٌ ج مَصَائِبُ"),
                ("u2s1p2-p78-friday", "Friday", "جُمُعَةٌ ج جُمُعَاتٌ"),
                ("u2s1p2-p78-gift", "gift", "نِعْمَةٌ ج نِعَمٌ"),
                ("u2s1p2-p78-shield", "shield", "جُنَّةٌ ج جُنَنٌ"),
                ("u2s1p2-p78-light", "light", "نُورٌ ج أَنْوَارٌ"),
                ("u2s1p2-p78-darkness", "darkness", "ظُلْمَةٌ ج ظُلُمَاتٌ"),
            ],
            "Recheck the p. 78 vocabulary table image before changing this ordered transcription.",
        )

        lesson = read("data/rules/lessons/nominal-sentence-mastery.js")
        for example_id, arabic, english, predicate in (
            ("nominal-ex-2024-khabar-noun-dual", "الْحَرْفُ قِسْمَانِ", "Harf is two types.", "قِسْمَانِ"),
            ("nominal-ex-2024-khabar-noun-gender", "الصِّدْقُ نَجَاةٌ", "Truth is salvation.", "نَجَاةٌ"),
        ):
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', lesson)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn('page: 78', item.group(0))
            self.assertIn("Exact Arabic example and printed English translation: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78.", item.group(0))
            self.assertIn(f'{{ word: "{predicate}", role: "خَبَرٌ اِسْمٌ"', item.group(0))

        rule_card = re.search(r'\["source-khabar-noun-vs-adjective"[^\n]+', lesson)
        self.assertIsNotNone(rule_card)
        self.assertIn('"FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 78.", 78', rule_card.group(0))
        voice_card = re.search(r'\["source-khabar-participle-voice"[^\n]+', lesson)
        self.assertIsNotNone(voice_card)
        self.assertIn("فِعْلٌ مَعْلُومٌ", voice_card.group(0))
        self.assertIn("فِعْلٌ مَجْهُولٌ", voice_card.group(0))
        voice_quiz = re.search(r'\{ id: "source-khabar-participle-voice"[^\n]+', lesson)
        self.assertIsNotNone(voice_quiz)
        self.assertIn("Unit 2 Section 1 Part 2, p. 80", voice_quiz.group(0))
        quiz_block = lesson.split("const quiz = [", 1)[1].split("\n].map", 1)[0]
        quiz_ids = re.findall(r'\bid:\s*"([^"]+)"', quiz_block)
        self.assertEqual(len(quiz_ids), len(set(quiz_ids)))
        self.assertEqual(len(quiz_ids), 42)
        self.assertEqual(quiz_ids.count("source-khabar-participle-voice"), 1)
        self.assertIn('"cardCount": 37, "quizCount": 28', read("data/rules/index.js"))
        self.assertIn('"cardCount": 26, "quizCount": 6', read("data/rules/index.js"))
        for question_id in ("summary-states", "classify-forms"):
            question = re.search(r'\{ id: "' + re.escape(question_id) + r'"[^\n]+', quiz_block)
            self.assertIsNotNone(question, question_id)
            self.assertIn('curriculumPartId: "part-2"', question.group(0))
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 1 Part 1 Summary, p. 81", question.group(0))

    def test_nominal_p81_ing_summary_is_qualified_by_p78_noun_predicate_rule(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        card = re.search(r'\["own-ing"[^\n]+', source)
        self.assertIsNotNone(card)
        self.assertIn("adjective خَبَر", card.group(0))
        self.assertIn("noun خَبَر need not match in number or gender", card.group(0))
        question = re.search(r'\{ id: "own-match"[^\n]+', source)
        self.assertIsNotNone(question)
        self.assertIn("adjective-agreement grid", question.group(0))
        self.assertIn("noun خَبَر need not match in number or gender", question.group(0))
        self.assertIn("the adjective-agreement pattern follows I‘rāb, Number, and Gender (ING)", source)
        self.assertIn("a noun خَبَر need not agree in number or gender", source)
        self.assertIn("Adjective-predicate agreement across the six masculine/feminine number forms", source)
        summary_question = re.search(r'\{ id: "source-khabar-summary-qualification"[^\n]+', source)
        self.assertIsNotNone(summary_question)
        self.assertIn("Part 1 Summary, p. 81", summary_question.group(0))
        self.assertIn("Part 2, p. 78", summary_question.group(0))

    def test_nominal_laysa_and_ma_examples_use_their_printed_2024_pages_and_glosses(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        expected = {
            "nominal-ex-laysa": (
                "لَيْسَ زَيْدٌ مَرِيضًا", "Zaid is not ill.", 70,
                "FSTU Arabic (2024), Unit 2 Section 1, p. 70"
            ),
            "nominal-ex-ma": (
                "مَا زَيْدٌ مَرِيضًا", "Zaid is not ill.", 72,
                "FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 72; repeated with the gloss “Zaid is not sick” in Unit 2 Section 2 Summary, p. 125."
            ),
        }
        for example_id, (arabic, english, page, citation) in expected.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f'page: {page}', item.group(0))
            self.assertIn(citation, item.group(0))
            self.assertNotRegex(item.group(0), r'FSTU Arabic \(2024\)[^\n]*p\. 3[67]')

    def test_nominal_unit2_activity_crosswalks_use_reviewed_2024_pages(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        expected_examples = {
            "nominal-ex-kana": ("كَانَ زَيْدٌ مَرِيضًا", "Zaid was ill.", "Unit 2 Section 1, p. 67"),
            "nominal-ex-kana-fem": ("كَانَتْ فَاطِمَةُ صَائِمَةً", "Fatimah was fasting.", "Exact Arabic example: FSTU Arabic (2024), Unit 2 Section 1, p. 67"),
            "nominal-ex-laysa": ("لَيْسَ زَيْدٌ مَرِيضًا", "Zaid is not ill.", "Unit 2 Section 1, p. 70"),
            "nominal-ex-ma": ("مَا زَيْدٌ مَرِيضًا", "Zaid is not ill.", "Unit 2 Section 1 Part 2, p. 72"),
            "nominal-ex-2024-inna-zayd": ("إِنَّ زَيْدًا صَادِقٌ", "Indeed, Zaid is truthful.", "Unit 2 Section 1, p. 74"),
        }
        for example_id, (arabic, english, citation) in expected_examples.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(citation, item.group(0))
        laysa = re.search(r'\{ id: "nominal-ex-laysa"[^\n]+', source)
        self.assertIsNotNone(laysa)
        self.assertIn('“Zaid is not sick.”', laysa.group(0))
        for card_id, page in {
            "kana-renaming": 67,
            "kana-t-feminine": 67,
            "laysa-tarkib": 70,
            "ma-mushabbaha": 72,
            "mushabbaha-definition": 74,
            "inna-ism-state": 74,
            "inna-khabar-state": 74,
            "inna-tarkib": 74,
            "inna-translation": 74,
        }.items():
            self.assertRegex(source, rf'"{re.escape(card_id)}": "FSTU Arabic \(2024\), Unit 2 Section 1, p\. {page}\."')
        for quiz_id, page in {
            "kana-rules": 67,
            "laysa-roles": 70,
            "ma-laysa": 72,
            "inna-rule": 74,
            "full-tarkib": 74,
        }.items():
            self.assertRegex(source, rf'"{re.escape(quiz_id)}": "FSTU Arabic \(2024\), Unit 2 Section 1, p\. {page}\."')

    def test_unit2_page117_vocabulary_pairs_match_reviewed_source(self) -> None:
        source = read("data/fstu-arabic-vocabulary.js")
        expected = {
            "u2v-cure": ("to cure", "شَفَى، يَشْفِي، شِفَاءً"),
            "u2s2-thing": ("thing", "شَيْء ج أَشْيَاء"),
            "u2s2-world": ("world", "عَالَم ج وَن"),
            "u2s2-room-ghurfa": ("room", "غُرْفَة ج غُرَف، ات"),
            "u2s2-window": ("window", "نَافِذَة ج نَوَافِذ"),
            "u2s2-one": ("one", "وَاحِد"),
            "u2s2-hereafter": ("hereafter", "آخِرَة"),
            "u2s2-door": ("door", "بَاب ج أَبْوَاب"),
            "u2s2-human": ("human being", "بَشَر"),
            "u2s2-apple": ("apple", "تُفَّاحَة ج تُفَّاحَات"),
            "u2s2-stone": ("stone", "حَجَر ج أَحْجَار، حِجَارَة"),
        }
        for card_id, expected_pair in expected.items():
            match = re.search(
                r'card\("' + re.escape(card_id) + r'",\s*2,\s*2,\s*\d+,\s*"([^"]+)",\s*"([^"]+)"\)',
                source,
            )
            self.assertIsNotNone(match, card_id)
            self.assertEqual(match.groups(), expected_pair, card_id)
            self.assertIn(f'"{card_id}": [117]', source)

    def test_verbal_fronting_example_translation_preserves_emphasis(self) -> None:
        source = read("data/rules/lessons/verbal-additional-rules.js")
        match = re.search(r'\{\s*id: "verbal-additional-rules-ex-08".*?\n  \},', source, re.S)
        self.assertIsNotNone(match)
        self.assertIn('english: "It was the lesson that Maryam read."', match.group(0))
        self.assertIn("sentence-restructuring emphasis strategy", match.group(0))
        self.assertIn("pp. 117–118", match.group(0))

    def test_fstu_arabic_summary_key_terms_are_source_cited(self) -> None:
        source = read("data/terminology.js")
        ids = re.findall(r'"id"\s*:\s*"(term-fstu-[^"]+)"', source)
        self.assertEqual(len(ids), 95)
        self.assertEqual(len(ids), len(set(ids)))
        for term_id in ids:
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertRegex(entry.group(0), r'"english"\s*:\s*"[^"\s][^"]*"')
            self.assertRegex(entry.group(0), r'"arabic"\s*:\s*"[^"\s][^"]*"')
            self.assertRegex(entry.group(0), r'"sourceReference"\s*:\s*"FSTU Arabic \(2024\), .*p\. \d+\."')

        for term_id in ("term-fstu-u1-p56-tanwin", "term-fstu-u1-p56-masculine", "term-fstu-u1-p56-feminine"):
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn("Unit 1 Part 1 noun summary on p. 31", entry.group(0))

        p130 = {
            "term-fstu-u2-p130-jumla-filiyyah": ("a sentence that begins with a فِعْل", "جُمْلَةٌ فِعْلِيَّةٌ"),
            "term-fstu-u2-p130-fail": ("subject", "فَاعِلٌ"),
            "term-fstu-u2-p130-naib-fail": ("substitute subject", "نَائِبُ الْفَاعِلِ"),
            "term-fstu-u2-p130-mafool-bihi": ("object", "مَفْعُولٌ بِهِ"),
            "term-fstu-u2-p130-mafool-bihi-thani": ("indirect object", "مَفْعُولٌ بِهِ ثَانٍ"),
            "term-fstu-u2-p130-mafool-fihi": ("adverb of time/place", "مَفْعُولٌ فِيهِ"),
            "term-fstu-u2-p130-mafool-mutlaq": ("adverb of degree", "مَفْعُولٌ مُطْلَقٌ"),
            "term-fstu-u2-p130-mafool-lahu": ("adverb of reason", "مَفْعُولٌ لَهُ"),
            "term-fstu-u2-p130-hal": ("state", "حَالٌ"),
            "term-fstu-u2-p130-tamyiz": ("clarification", "تَمْيِيزٌ"),
            "term-fstu-u2-p130-mustathna": ("exclusion", "مُسْتَثْنًى"),
            "term-fstu-u2-p130-nun-tawkid": ("a particle of emphasis", "نُونُ التَّأْكِيدِ"),
            "term-fstu-u2-p130-harf-hasr": ("a particle of restriction", "حَرْفُ حَصْرٍ"),
            "term-fstu-u2-p130-jumla-ismiyyah": ("a sentence comprised of a مُبْتَدَأ and خَبَر", "جُمْلَةٌ اسْمِيَّةٌ"),
            "term-fstu-u2-p130-mubtada": ("subject", "مُبْتَدَأٌ"),
            "term-fstu-u2-p130-khabar": ("information", "خَبَرٌ"),
            "term-fstu-u2-p130-fiil-naqis": ("auxiliary verb", "فِعْلٌ نَاقِصٌ"),
            "term-fstu-u2-p130-kana": ("was", "كَانَ"),
            "term-fstu-u2-p130-laysa": ("is not", "لَيْسَ"),
            "term-fstu-u2-p130-in-nafiyah": ("a negative particle", "إِنْ النَّافِيَةُ"),
            "term-fstu-u2-p130-lam-ibtida": ("a لَام for emphasis", "لَامُ الِابْتِدَاءِ"),
            "term-fstu-u2-p130-harf-tahqiq": ("a particle of emphasis", "حَرْفُ تَحْقِيقٍ"),
            "term-fstu-u2-p130-huruf-mushabbaha": ("*", "حُرُوفٌ مُشَبَّهَةٌ بِالْفِعْلِ"),
            "term-fstu-u2-p130-tarkib": ("grammatical analysis of a sentence", "تَرْكِيبٌ"),
            "term-fstu-u2-p130-yakun": ("will be", "يَكُونُ"),
            "term-fstu-u2-p130-ma-kana": ("was not", "مَا كَانَ"),
            "term-fstu-u2-p130-la-yakun": ("will not be", "لَا يَكُونُ"),
            "term-fstu-u2-p130-ism-kana-inna": ("the subject of a sentence with كَانَ or إِنَّ", "اِسْمُ كَانَ / إِنَّ"),
            "term-fstu-u2-p130-khabar-kana-inna": ("the information of a sentence with كَانَ or إِنَّ", "خَبَرُ كَانَ / إِنَّ"),
            "term-fstu-u2-p130-ma-nafiyah": ("not", "مَا النَّافِيَةُ"),
            "term-fstu-u2-p130-innama": ("a particle of emphasis", "إِنَّمَا"),
            "term-fstu-u2-p130-lam-muzahliqa": ("a لَام for emphasis", "لَامٌ مُزَحْلَقَةٌ"),
        }
        self.assertEqual(len(p130), 32)
        parsed = json.loads(source.split("export default", 1)[1].strip().rstrip(";"))
        p130_ids = {card["id"] for card in parsed["cards"] if card["id"].startswith("term-fstu-u2-p130-")}
        self.assertEqual(p130_ids, set(p130))
        for term_id, (english, arabic) in p130.items():
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn(f'"english": "{english}"', entry.group(0))
            self.assertIn(f'"arabic": "{arabic}"', entry.group(0))
            self.assertIn("Unit 2 Section 2 Summary, p. 130", entry.group(0))

        p601 = {
            "term-fstu-u6-p601-nida": ("Vocative Sentence", "نِدَاءٌ"),
            "term-fstu-u6-p601-jawab-nida": ("Sentence After Vocative Sentence", "جَوَابُ النِّدَاءِ"),
            "term-fstu-u6-p601-harf-nida": ("Particle of Vocation", "حَرْفُ النِّدَاءِ"),
            "term-fstu-u6-p601-qasam": ("Oath", "قَسَمٌ"),
            "term-fstu-u6-p601-jawab-qasam": ("Sentence After Oath", "جَوَابُ الْقَسَمِ"),
            "term-fstu-u6-p601-adaat-shart": ("Conditional Conjunction", "أَدَاةُ الشَّرْطِ"),
            "term-fstu-u6-p601-shart": ("Condition Clause", "شَرْطٌ"),
            "term-fstu-u6-p601-jawab-shart": ("Result Clause", "جَوَابُ الشَّرْطِ"),
            "term-fstu-u6-p601-fa-rabita": ("ف added to جَوَابُ الشَّرْطِ", "فَاءٌ رَابِطَةٌ"),
            "term-fstu-u6-p601-lam-jawab": ("لَامٌ added to جَوَابُ الشَّرْطِ", "لَامُ الْجَوَابِ"),
            "term-fstu-u6-p601-jawab-amr": ("Sentence After an أمر", "جَوَابُ الْأَمْرِ"),
            "term-fstu-u6-p601-jawab-nahy": ("Sentence After an نَهْي", "جَوَابُ النَّهْيِ"),
            "term-fstu-u6-p601-jumla-taleeliyah": ("Sentence that shows reason", "جُمْلَةٌ تَعْلِيلِيَّةٌ"),
            "term-fstu-u6-p601-jumla-istidrakiyah": ("Sentence that removes a presumption", "جُمْلَةٌ اِسْتِدْرَاكِيَّةٌ"),
            "term-fstu-u6-p601-laalla": ("حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, so that", "لَعَلَّ"),
            "term-fstu-u6-p601-lakin": ("حَرْفٌ مُشَبَّهٌ بِالْفِعْلِ, however", "لَكِنَّ"),
        }
        parsed = json.loads(source.split("export default", 1)[1].strip().rstrip(";"))
        p601_entries = {
            card["id"]: (card["english"], card["arabic"])
            for card in parsed["cards"]
            if card["id"].startswith("term-fstu-u6-p601-")
        }
        self.assertEqual(p601_entries, p601)
        for term_id in p601:
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn("FSTU Arabic (2024), Unit 6 Summary, p. 601", entry.group(0))
        tarkib = re.search(r'\{[^{}]*"id"\s*:\s*"term-fstu-u2-p130-tarkib"[^{}]*\}', source)
        self.assertIsNotNone(tarkib)
        self.assertIn("Unit 2 Section 1, p. 63", tarkib.group(0))

        p234 = {
            "term-fstu-u3-p234-madud": ("The item being quantified", "مَعْدُودٌ"),
        }
        for term_id, (english, arabic) in p234.items():
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn(f'"english": "{english}"', entry.group(0))
            self.assertIn(f'"arabic": "{arabic}"', entry.group(0))
            self.assertIn("Unit 3 Section 1 Summary, p. 234", entry.group(0))

        phrases = read("data/rules/lessons/phrases-2024-expansion.js")
        self.assertIn('The p. 234 summary glosses the term “the five (special) nouns.”', phrases)
        self.assertIn('id === "five-nouns" ? "p. 183; Summary, p. 234"', phrases)

        verbal_additional = read("data/rules/lessons/verbal-additional-rules.js")
        self.assertIn('english: "Particle of verification", arabic: "حَرْفُ تَحْقِيقٍ"', verbal_additional)
        self.assertIn('"verbal-additional-rules-term-harf-tahqiq": "p. 112; Unit 2 Section 2 Summary, p. 130"', verbal_additional)
        self.assertIn('"verbal-additional-rules-term-nun-tawkid": "pp. 115–116; Unit 2 Section 2 Summary, p. 130"', verbal_additional)
        self.assertIn('the p. 130 summary glosses it “a particle of emphasis.”', verbal_additional)

        p413 = {
            "term-fstu-u4-p413-kam-khabariyyah": ("Rhetorical", "كَمُ الْخَبَرِيَّةُ"),
            "term-fstu-u4-p413-tawkid-lafzi": ("Emphasis (with repeated word)", "تَأْكِيدٌ لَفْظِيٌّ"),
            "term-fstu-u4-p413-tawkid-manawi": ("Emphasis (with specific word)", "تَأْكِيدٌ مَعْنَوِيٌّ"),
            "term-fstu-u4-p413-istifham": ("Question", "اِسْتِفْهَامٌ"),
            "term-fstu-u4-p413-adat-istifham": ("Interrogative Pronoun", "أَدَاةُ الْاِسْتِفْهَامِ"),
            "term-fstu-u4-p413-harf-istifham": ("Particle Interrogative", "حَرْفُ الْاِسْتِفْهَامِ"),
            "term-fstu-u4-p413-ism-istifham": ("Noun Interrogative", "اِسْمُ الْاِسْتِفْهَامِ"),
            "term-fstu-u4-p413-ahruf-jawab": ("Particles for affirmation/negation", "أَحْرُفُ الْجَوَابِ"),
        }
        for term_id, (english, arabic) in p413.items():
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn(f'"english": "{english}"', entry.group(0))
            self.assertIn(f'"arabic": "{arabic}"', entry.group(0))
            self.assertIn("Unit 4 Section 2 Summary, p. 413", entry.group(0))

        p470 = {
            "term-fstu-u5-p470-an-tafsiriyyah": ("أن used in quotations", "أَنْ التَّفْسِيرِيَّةُ"),
            "term-fstu-u5-p470-waw-haliyyah": ("وَاو used before a sentence حَالٌ", "وَاوٌ حَالِيَّةٌ"),
            "term-fstu-u5-p470-ma-silah": ("مَا placed after إِذَا", "مَا الصِّلَةُ"),
            "term-fstu-u5-p470-dameer-shan": ("Anticipatory Pronoun", "ضَمِيرُ الشَّأْنِ"),
            "term-fstu-u5-p470-dameer-qissa": ("Anticipatory Pronoun", "ضَمِيرُ الْقِصَّةِ"),
        }
        for term_id, (english, arabic) in p470.items():
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn(f'"english": "{english}"', entry.group(0))
            self.assertIn(f'"arabic": "{arabic}"', entry.group(0))
            self.assertIn("Unit 5 Section 1 Summary, p. 470", entry.group(0))
        nested = read("data/rules/lessons/nested-clauses.js")
        for label, arabic in (
            ("Small sentence", "جُمْلَةٌ صُغْرَى"),
            ("Return pronoun", "عَائِدٌ"),
            ("Connecting fa", "فَاءٌ رَابِطَةٌ"),
        ):
            match = re.search(r'\[[^\[\]]*"' + re.escape(label) + r'"[^\[\]]*\]', nested)
            self.assertIsNotNone(match, label)
            self.assertIn(arabic, match.group(0))
            self.assertIn("Unit 5 Section 1 Summary, p. 470", match.group(0))

        p558 = {
            "term-fstu-u5-p558-ma-dama": ("مَا دَام (time)", "مَا دَامَ"),
            "term-fstu-u5-p558-an-mawsul-marfuu": ("أَنْ (indicative) موصولٌ", "أَنْ"),
            "term-fstu-u5-p558-ma-mawsul": ("مَا (indicative) موصولٌ", "مَا"),
            "term-fstu-u5-p558-an-mawsul-mansub": ("أَنْ (subjunctive) موصولٌ", "أَنْ"),
            "term-fstu-u5-p558-kay-mawsul": ("كَيْ (subjunctive) موصولٌ", "كَيْ"),
        }
        for term_id, (english, arabic) in p558.items():
            entry = re.search(r'\{[^{}]*"id"\s*:\s*"' + re.escape(term_id) + r'"[^{}]*\}', source)
            self.assertIsNotNone(entry, term_id)
            self.assertIn(f'"english": "{english}"', entry.group(0))
            self.assertIn(f'"arabic": "{arabic}"', entry.group(0))
            self.assertIn("Unit 5 Section 3 Summary, p. 558", entry.group(0))

        nested = read("data/rules/lessons/nested-clauses.js")
        self.assertIn('"Adverbial ما", "مَا الظَّرْفِيَّةُ"', nested)
        self.assertIn('"Explanatory أن", "أَنْ تَفْسِيرِيَّةٌ"', nested)
        self.assertIn("Section 3 Summary, p. 558", nested)

    def test_unit_three_p234_summary_terms_are_represented_in_terminology(self) -> None:
        base = json.loads(read("data/terminology.js").split("export default", 1)[1].strip().rstrip(";"))
        cards = {card["id"]: card for card in base["cards"]}
        summary_cards = {
            "term-fstu-u3-p234-mithl": ("Like, similar", "مِثْلٌ"),
            "term-fstu-u3-p234-amthal": ("Like, similar", "أَمْثَالٌ"),
            "term-fstu-u3-p234-ghayr": ("Un-, other than", "غَيْرٌ"),
            "term-fstu-u3-p234-siwa": ("Un-, other than", "سِوَى"),
            "term-fstu-u3-p234-bidun": ("Few, -odd", "بِضْعٌ"),
            "term-fstu-u3-p234-madud": ("The item being quantified", "مَعْدُودٌ"),
            "term-fstu-u3-p234-nayyif": ("Few, -odd", "نَيِّفٌ"),
            "term-fstu-u3-p234-ism-manqus": (
                "A word which ends in a يَاء which is preceded by a كَسْرَةٌ",
                "اِسْمٌ مَنْقُوصٌ",
            ),
            "term-fstu-u3-p234-ism-maqsur": (
                "A noun which ends in a يَاء with a standing أَلِف",
                "اِسْمٌ مَقْصُورٌ",
            ),
            "term-fstu-u3-p234-second-naat": ("The second نَعْت", "نَعْتٌ ثَانٍ"),
        }
        self.assertTrue(set(summary_cards).issubset(cards))
        for term_id, (english, arabic) in summary_cards.items():
            card = cards[term_id]
            self.assertEqual((card["english"], card["arabic"]), (english, arabic), term_id)
            self.assertIn("Unit 3 Section 1 Summary, p. 234", card["sourceReference"], term_id)

        strip_marks = lambda value: re.sub(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", value)
        terminology_arabic = {strip_marks(card.get("arabic", "")).replace(" ", "") for card in cards.values()}
        for relative in (
            "data/rules/lessons/unit-3-phrases-mastery.js",
            "data/rules/lessons/phrases-2024-expansion.js",
            "data/rules/lessons/phrases-full-book-expansion.js",
        ):
            source = read(relative)
            block = source.split("terminologyCards = [", 1)[1].split("].map", 1)[0]
            tuples = re.findall(r'\["[^"]+",\s*"[^"]+",\s*"[^"]+",\s*"([^"]+)"', block)
            terminology_arabic.update(strip_marks(arabic).replace(" ", "") for arabic in tuples)

        printed_terms = (
            "الْأَسْمَاءُ الْخَمْسَةُ", "مَنْعُوتٌ", "نَعْتٌ", "جَمْعُ غَيْرِ الْعُقَلَاءِ",
            "اِسْمُ الْإِشَارَةِ", "مُشَارٌ إِلَيْهِ", "حَرْفُ عَطْفٍ", "مَعْطُوفٌ عَلَيْهِ",
            "مَعْطُوفٌ", "خَبَرٌ ثَانٍ", "نَعْتٌ ثَانٍ", "مُبْدَلٌ مِنْهُ", "بَدَلٌ",
            "مُضَافٌ", "مُضَافٌ إِلَيْهِ", "مِثْلٌ", "أَمْثَالٌ", "غَيْرٌ", "سِوَى",
            "ذُو", "عَدَدٌ", "مَعْدُودٌ", "بِضْعٌ", "نَيِّفٌ", "اِسْمٌ مَنْقُوصٌ", "اِسْمٌ مَقْصُورٌ",
        )
        missing = [term for term in printed_terms if strip_marks(term).replace(" ", "") not in terminology_arabic]
        self.assertEqual(missing, [])

    def test_unit_four_p348_summary_terms_are_source_mapped(self) -> None:
        base = json.loads(read("data/terminology.js").split("export default", 1)[1].strip().rstrip(";"))
        strip_marks = lambda value: re.sub(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]", "", value)
        term_arabic = {strip_marks(card.get("arabic", "")) for card in base["cards"]}
        source_evidence = {}
        for card in base["cards"]:
            key = strip_marks(card.get("arabic", ""))
            source_evidence.setdefault(key, []).append(" ".join(str(card.get(field, "")) for field in ("english", "extra", "sourceReference", "sourceReferences")))
        for relative, marker in (
            ("data/rules/lessons/personal-pronouns.js", "terminologyCards = ["),
            ("data/rules/lessons/word-foundations.js", "terminologyTopics = ["),
        ):
            source = read(relative)
            block = source.split(marker, 1)[1].split("].map", 1)[0]
            for match in re.finditer(r'\["[^\"]+",\s*"[^\"]+",\s*"([^\"]+)",\s*"([^\"]+)",\s*"([^\"]+)"', block):
                english, arabic, extra = match.groups()
                key = strip_marks(arabic)
                term_arabic.add(key)
                source_evidence.setdefault(key, []).append(f"{english} {extra}")

        printed_terms = (
            "الْأَمْرُ", "الْأَمْرُ لِلْغَائِبِ", "النَّهْيُ", "حَرْفُ نَهْيٍ", "حَرْفُ الْعِلَّةِ",
            "نُونُ الْإِعْرَابِ", "نُونُ النِّسْوَةِ", "نُونُ الضَّمِيرِ", "ضَمِيرُ الْفَصْلِ", "نَفْسٌ",
            "بَعْضٌ + بَعْضًا", "ضَمِيرٌ", "مُتَكَلِّمٌ", "مُخَاطَبٌ", "غَائِبٌ", "ضَمِيرٌ مُسْتَتِرٌ",
            "ضَمِيرٌ بَارِزٌ", "ضَمِيرٌ مُتَّصِلٌ", "ضَمِيرٌ مُنْفَصِلٌ", "ضَمِيرٌ مَرْفُوعٌ",
            "ضَمِيرٌ مَنْصُوبٌ", "ضَمِيرٌ مَجْرُورٌ",
        )
        self.assertEqual(len(printed_terms), 22)  # 21 printed rows; the نون row names two forms.
        missing = [term for term in printed_terms if strip_marks(term) not in term_arabic]
        self.assertEqual(missing, [])
        for term in printed_terms:
            evidence = " ".join(source_evidence.get(strip_marks(term), []))
            self.assertIn("p. 348", evidence, term)
        self.assertIn("ج ضمائر", " ".join(source_evidence[strip_marks("ضَمِيرٌ")]))
        self.assertIn("differentiate between خَبَر and نَعْت", " ".join(source_evidence[strip_marks("ضَمِيرُ الْفَصْلِ")]))
        nominal = read("data/rules/lessons/nominal-sentence-mastery.js")
        self.assertIn('id: "term-rules-nominal-dameer"', nominal)
        self.assertIn("The plural is ضَمَائِرُ", nominal)

        summary_ids = re.findall(r'"id"\s*:\s*"(term-fstu-u4-p348-[^"]+)"', read("data/terminology.js"))
        self.assertEqual(len(summary_ids), 10)

    def test_unit5_relative_pronoun_table_matches_checked_source_page(self) -> None:
        source = read("data/rules/lessons/nested-clauses.js")
        self.assertIn("FSTU Arabic (2024), Unit 5 Section 2, p. 476.", source)
        self.assertIn('headers: ["Gender", "Number", "اِسْمٌ مَوْصُولٌ"]', source)
        for form in ("الَّذِي", "اللَّذَانِ", "الَّذِينَ", "الَّتِي", "اللَّتَانِ", "اللَّاتِي", "اللَّائِي"):
            self.assertIn(form, source)
        self.assertIn("dual forms change like ordinary dual nouns", source)
        self.assertIn("used for both people and things", source)

    def test_unit5_p495_summary_key_terms_keep_printed_labels_and_sources(self) -> None:
        base = json.loads(read("data/terminology.js").split("export default", 1)[1].strip().rstrip(";"))
        expected_base = {
            "term-fstu-u5-p495-mawsul": ("Relative pronoun", "مَوْصُولٌ"),
            "term-fstu-u5-p495-nakirah-mawsufah": ("نَكِرَةٌ and مَا which become مَنْعُوتٌ", "نَكِرَةٌ مَوْصُوفَةٌ"),
            "term-fstu-u5-p495-harf-mawsul": ("Relative pronoun", "حَرْفٌ مَوْصُولٌ"),
        }
        cards = {card["id"]: card for card in base["cards"]}
        for card_id, (english, arabic) in expected_base.items():
            self.assertIn(card_id, cards)
            self.assertEqual(cards[card_id]["english"], english)
            self.assertEqual(cards[card_id]["arabic"], arabic)
            self.assertIn("Unit 5 Section 2 Summary, p. 495", cards[card_id]["sourceReference"])

        lesson = read("data/rules/lessons/nested-clauses.js")
        expected_lesson_terms = (
            '["s2-introduction", "Relative constructions", "Relative pronoun", "اِسْمٌ مَوْصُولٌ"',
            '["s2-introduction", "Relative constructions", "Relative clause", "صِلَةٌ"',
        )
        for term in expected_lesson_terms:
            row = next((line for line in lesson.splitlines() if term in line), "")
            self.assertTrue(row, term)
            self.assertIn("Summary, p. 495", row)

    def test_unit4_section1_part1_numbered_exercises_are_crosswalked(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        specifications = (
            ("Part 1 numbered exercise skill crosswalk (printed Exercises 1–27)", "Part 1 crosswalk total", 27, 399),
            ("Part 2 numbered exercise skill crosswalk (printed Exercises 1–8)", "Part 2 crosswalk total", 8, 121),
            ("Part 3 numbered exercise skill crosswalk (printed Exercises 1–5)", "Part 3 crosswalk total", 5, 75),
            ("Supplement numbered exercise skill crosswalk (printed Exercises 1–9)", "Supplement crosswalk total", 9, 104),
        )
        for heading, total_label, group_count, item_count in specifications:
            crosswalk = curriculum.split(f"**{heading}:**", 1)[1]
            crosswalk = crosswalk.split(f"**{total_label}:**", 1)[0]
            rows = re.findall(r"^\| (\d+) \| (\d+) \| (\d+) \|", crosswalk, re.MULTILINE)
            self.assertEqual(len(rows), group_count)
            self.assertEqual([int(row[0]) for row in rows], list(range(1, group_count + 1)))
            self.assertEqual(sum(int(row[2]) for row in rows), item_count)
        self.assertIn("**Section 1 exercise crosswalk total:** 49 groups / 699 numbered items", curriculum)

    def test_unit5_section1_exercises_are_crosswalked_by_original_part(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        crosswalk = curriculum.split("**Unit 5 Section 1 numbered exercise skill crosswalk:**", 1)[1]
        crosswalk = crosswalk.split("**Section 1 exercise crosswalk total:**", 1)[0]
        rows = re.findall(r"^\| Part (\d+) — .*? \| (\d+) \| (\d+) \| (\d+) \|", crosswalk, re.MULTILINE)
        self.assertEqual(len(rows), 38)
        counts: dict[int, list[tuple[int, int, int]]] = {}
        for part, exercise, page, items in rows:
            counts.setdefault(int(part), []).append((int(exercise), int(page), int(items)))
        expected = {
            1: (8, 112),
            2: (2, 27),
            3: (5, 60),
            4: (1, 14),
            6: (15, 190),
            7: (7, 86),
        }
        self.assertEqual(set(counts), set(expected))
        for part, (exercise_count, item_total) in expected.items():
            exercises = counts[part]
            self.assertEqual(len(exercises), exercise_count)
            self.assertEqual([row[0] for row in exercises], list(range(1, exercise_count + 1)))
            self.assertEqual(sum(row[2] for row in exercises), item_total)
            self.assertTrue(all(row[1] in range(417, 473) for row in exercises))
        self.assertIn("Part 5: no numbered exercise", curriculum)
        self.assertIn("**Section 1 exercise crosswalk total:** 38 exercise groups / 489 numbered items", curriculum)

    def test_unit5_section2_exercises_are_crosswalked_by_original_subsection(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        crosswalk = curriculum.split("**Unit 5 Section 2 numbered exercise skill crosswalk:**", 1)[1]
        crosswalk = crosswalk.split("**Section 2 exercise crosswalk total:**", 1)[0]
        rows = re.findall(
            r"^\| (Introduction|Part 1|Part 2|Supplement) — .*? \| (\d+) \| (\d+) \| (\d+) \|",
            crosswalk,
            re.MULTILINE,
        )
        self.assertEqual(len(rows), 20)
        observed: dict[str, list[tuple[int, int, int]]] = {}
        for subsection, exercise, page, items in rows:
            observed.setdefault(subsection, []).append((int(exercise), int(page), int(items)))
        expected = {
            "Introduction": [
                (1, 479, 18), (2, 479, 12), (3, 480, 18), (4, 480, 12), (5, 481, 15),
                (6, 481, 12), (7, 482, 15), (8, 482, 12), (9, 483, 16), (10, 483, 12),
            ],
            "Part 1": [(1, 485, 20)],
            "Part 2": [(1, 486, 8), (2, 487, 12), (3, 487, 10), (4, 488, 12), (5, 490, 10), (6, 490, 8)],
            "Supplement": [(1, 491, 12), (2, 492, 12), (3, 494, 15)],
        }
        self.assertEqual(observed, expected)
        self.assertEqual(sum(item_count for group in observed.values() for _, _, item_count in group), 261)
        self.assertIn("**Section 2 exercise crosswalk total:** 20 exercise groups / 261 numbered items", curriculum)

    def test_unit5_section3_exercises_are_crosswalked_by_original_subsection(self) -> None:
        curriculum = read("CURRICULUM_MAP.md")
        crosswalk = curriculum.split("**Unit 5 Section 3 numbered exercise skill crosswalk:**", 1)[1]
        crosswalk = crosswalk.split("**Section 3 exercise crosswalk total:**", 1)[0]
        rows = re.findall(
            r"^\| (Introduction|Part [1-9]|Supplement) — .*? \| (\d+) \| (\d+) \| (\d+) \|",
            crosswalk,
            re.MULTILINE,
        )
        self.assertEqual(len(rows), 36)
        observed: dict[str, list[tuple[int, int, int]]] = {}
        for subsection, exercise, page, items in rows:
            observed.setdefault(subsection, []).append((int(exercise), int(page), int(items)))
        expected = {
            "Introduction": [(1, 499, 12), (2, 500, 15), (3, 501, 12), (4, 503, 15), (5, 504, 12)],
            "Part 1": [(1, 507, 16), (2, 508, 12)],
            "Part 2": [(1, 509, 6)],
            "Part 3": [(1, 511, 18)],
            "Part 4": [(1, 513, 14), (2, 514, 11), (3, 515, 6)],
            "Part 5": [(1, 517, 16), (2, 517, 8), (3, 519, 12), (4, 519, 12), (5, 521, 14)],
            "Part 6": [(1, 523, 13), (2, 523, 10), (3, 525, 16), (4, 526, 11)],
            "Part 7": [(1, 528, 12)],
            "Part 8": [(1, 529, 10), (2, 530, 12)],
            "Part 9": [(1, 532, 16)],
            "Supplement": [(1, 537, 21), (2, 539, 30), (3, 540, 14), (4, 545, 10), (5, 545, 20),
                           (6, 546, 10), (7, 546, 10), (8, 550, 12), (9, 551, 14), (10, 556, 16), (11, 557, 7)],
        }
        self.assertEqual(observed, expected)
        self.assertEqual(sum(item_count for group in observed.values() for _, _, item_count in group), 475)
        self.assertIn("**Section 3 exercise crosswalk total:** 36 exercise groups / 475 numbered items", curriculum)

    def test_unit5_section3_uses_source_particle_terms_and_accurate_example_translation(self) -> None:
        lesson = read("data/rules/lessons/nested-clauses.js")
        self.assertIn('"اسْمٌ مُؤَوَّلٌ مَعَ حَرْفٍ مَوْصُولٍ"', lesson)
        self.assertIn('"Relative particle", "حَرْفٌ مَوْصُولٌ"', lesson)
        self.assertNotIn("source-forming", lesson.lower())
        self.assertNotIn("source particle", lesson)
        self.assertIn('"Follow the page\'s construction and role, not the isolated word alone.", 501]', lesson)
        self.assertIn('"The source compares their clause function and translation.", 515]', lesson)
        self.assertIn('"The book treats this with the purpose clause, not as a general spelling variation.", 523]', lesson)
        self.assertIn('english: "I sit as long as you are here."', lesson)
        self.assertIn('meaning: "I sit"', lesson)
        self.assertIn('id: "nested-clauses-ex-12"', lesson)
        self.assertIn('arabic: "يَقْرَؤُونَ مِثْلَ مَا يَقْرَأُ الْقُرَّاءُ."', lesson)
        self.assertIn('role: "مَفْعُولٌ مُطْلَقٌ غَيْرُ صَرِيحٍ"', lesson)
        self.assertIn('english: "I study to succeed."', lesson)
        self.assertIn('["Until", "Because", "Although"]', lesson)

    def test_unit4_section2_emphasis_scope_vocabulary_and_crosswalk(self) -> None:
        lesson = read("data/rules/lessons/interrogatives-emphasis.js")
        flashcards = lesson.split("const flashcards = [", 1)[1].split("].map(([curriculumPartId, question", 1)[0]
        quiz = lesson.split("const quiz = [", 1)[1].split("].map(([curriculumPartId, prompt", 1)[0]
        terms = lesson.split("const terminologyCards = [", 1)[1].split("].map(([curriculumPartId, category", 1)[0]
        examples = lesson.split("const examples = [", 1)[1].split("\n];", 1)[0]
        self.assertEqual(len(re.findall(r'^\s*\["part-[12]"', flashcards, re.MULTILINE)), 60)
        self.assertEqual(len(re.findall(r'^\s*\["part-[12]"', quiz, re.MULTILINE)), 43)
        self.assertEqual(len(re.findall(r'^\s*\["part-[12]"', terms, re.MULTILINE)), 25)
        self.assertEqual(len(re.findall(r'\bid: "interrogatives-emphasis-ex-\d+"', examples)), 37)
        example_ids = re.findall(r'\bid: "(interrogatives-emphasis-ex-\d+)"', examples)
        self.assertEqual(len(set(example_ids)), 37)
        self.assertIn("The source lists eight entries: مَنْ، مَا، مَاذَا، أَيْنَ، مَتَى، كَيْفَ، أَنَّى، كَمْ، and أَيُّ", lesson)
        self.assertIn('"Which eight interrogative noun entries does the source list?"', flashcards)
        self.assertIn('"What happens when a حرف جر precedes interrogative مَا?"', flashcards)
        self.assertIn('"What additional patterns does the source allow for the تَمْيِيز of rhetorical كَمْ?"', flashcards)
        self.assertIn('arabic: "مِمَّ يَطُوفُ الْحُجَّاجُ؟"', examples)
        self.assertIn('arabic: "هَلْ يَعْبُدُ الْمُسْلِمُونَ إِلَّا اللَّهَ؟"', examples)
        self.assertIn('arabic: "أَزَيْدًا رَأَيْتَ أَمْسِ؟"', examples)
        self.assertIn('arabic: "أَمْسِ رَأَيْتَ زَيْدًا؟"', examples)
        self.assertIn('arabic: "أَزَيْدًا رَأَيْتَ أَمْ خَالِدًا؟"', examples)
        self.assertIn('arabic: "مَنْ رَبُّكَ؟"', examples)
        self.assertIn('arabic: "مَنْ خَالِدٌ؟"', examples)
        self.assertIn('arabic: "خَالِدٌ صَدِيقِي"', examples)
        self.assertIn('incorrect: "أَرَأَيْتَ زَيْدًا أَمْ خَالِدًا؟", correct: "أَزَيْدًا رَأَيْتَ أَمْ خَالِدًا؟"', lesson)
        self.assertIn('incorrect: "أَزَيْدًا أَمْ خَالِدًا رَأَيْتَ؟", correct: "أَزَيْدًا رَأَيْتَ أَمْ خَالِدًا؟"', lesson)
        self.assertIn('"Element to which another is joined", "مَعْطُوفٌ عَلَيْهِ"', terms)
        self.assertIn('"Coordinated element", "مَعْطُوفٌ"', terms)
        self.assertIn('"Tanwīn of substitution", "تَنْوِينُ الْعِوَضِ"', terms)
        self.assertIn('arabic: "جَاءَ زَيْدٌ زَيْدٌ.", english: "Zayd came; repeating his name emphasizes that Zayd, not someone else, came.", page: 385', examples)
        self.assertIn('arabic: "جَاءَ الْمَلِكُ نَفْسُهُ.", english: "The king himself came.", page: 390', examples)
        self.assertIn('arabic: "الْمَاءُ حَارٌّ حَارٌّ.", english: "The water is extremely hot / scalding.", page: 387', examples)
        self.assertIn('arabic: "ذَهَبَ ذَهَبَ زَيْدٌ.", english: "Zaid did go / Indeed, Zaid went / Certainly, Zaid went.", page: 388', examples)
        self.assertIn('arabic: "لَا لَا أَغْتَابُ أَحَدًا.", english: "I will definitely not backbite anyone.", page: 389', examples)
        self.assertIn('arabic: "إِنَّ إِنَّ زَيْدًا قَائِمٌ.", english: "Surely, Zaid is standing.", page: 389', examples)
        self.assertIn('arabic: "جَاءَ الرِّجَالُ جَمِيعُهُمْ.", english: "All the men came.", page: 402', examples)
        self.assertIn('arabic: "جَاءَ جَمِيعُ الرِّجَالِ.", english: "All the men came.", page: 402', examples)
        self.assertIn('arabic: "جَاءَ الرِّجَالُ جَمِيعًا.", english: "The men all came.", page: 402', examples)
        self.assertIn('arabic: "كُلًّا هَدَيْنَا.", english: "We guided all (of them).", page: 401', examples)
        self.assertIn('arabic: "كُلٌّ ... قَانِتُونَ.", english: "Every (thing) is submissive.", page: 401', examples)
        self.assertIn('"What is named for the tanwīn that replaces an omitted مُضَاف إِلَيْهِ after كُلّ?", "تَنْوِينُ الْعِوَضِ."', flashcards)
        self.assertIn('"In the source example كُلٌّ ... قَانِتُونَ, what sentence role does كُلٌّ fill?", "مُبْتَدَأٌ مَرْفُوعٌ; the omitted مُضَاف إِلَيْهِ is understood from context."', flashcards)
        self.assertIn('"What are the source\'s two purposes for emphasizing a noun?", "To specify that the noun itself is intended, or to quantify its parts or members."', flashcards)
        self.assertIn('"What ambiguity does the emphatic pronoun resolve in the source\'s desk example?", "It makes clear that Ahmad built the desks himself, rather than having a carpenter build them."', flashcards)
        self.assertIn('"What five English strategies does the source give for translating noun تَأْكِيد لَفْظِي?"', flashcards)
        self.assertIn('"Which plural emphatic forms of نَفْس and عَيْن does the source use when the emphasized noun is dual or plural?", "أَنْفُسٌ for نَفْسٌ and أَعْيُنٌ for عَيْنٌ."', flashcards)
        self.assertIn('"How is تأكيد formed for an attached accusative or genitive pronoun?", "Add the corresponding detached nominative pronoun as the emphatic form."', flashcards)
        self.assertIn('"When the emphasized pronoun is governed by a preposition, what two emphatic forms does the source allow?", "Use a detached nominative pronoun, or repeat the complete prepositional phrase."', flashcards)
        self.assertIn('"When may the separate nominative pronoun before a coordinated emphatic element be omitted?", "When another word occurs between the conjunction and the coordinated element."', flashcards)
        self.assertIn('"What is distinctive about جِدًّا, حَقًّا, and يَقِينًا in the source\'s emphatic مَفْعُول مُطْلَق use?", "They are not the main verb\'s own maṣdar, but still occur as emphatic مَفْعُول مُطْلَق expressions."', flashcards)
        self.assertIn('"What exact test distinguishes emphatic نَفْس from reflexive نَفْس in the source?"', flashcards)
        self.assertIn('arabic: "أَنْظُرُ إِلَيْكَ أَنْتَ.", english: "It is you whom I am looking at.", page: 408', examples)
        self.assertIn('arabic: "أَنْظُرُ إِلَيْكَ إِلَيْكَ.", english: "It is you whom I am looking at.", page: 408', examples)
        self.assertIn('"Which ambiguity does the source\'s emphatic pronoun remove in the desk example?"', quiz)
        self.assertIn('"Which set contains all five English strategies the source lists for noun تَأْكِيد لَفْظِي?"', quiz)
        self.assertIn('"Which condition makes نَفْس emphatic rather than reflexive?"', quiz)
        self.assertIn('"Which plural emphatic pronoun forms are used for dual or plural nouns?"', quiz)
        self.assertIn('"When does the source say the separate pronoun before coordination is unnecessary?"', quiz)
        self.assertIn('"Why are جِدًّا, حَقًّا, and يَقِينًا irregular emphatic مَفْعُول مُطْلَق expressions?"', quiz)
        self.assertIn('"Which term names the tanwīn that substitutes for an omitted مُضَاف إِلَيْهِ after كُلّ?"', quiz)
        self.assertIn('"In كُلٌّ ... قَانِتُونَ, what is the role of كُلٌّ?", ["مُبْتَدَأٌ مَرْفُوعٌ", "مَفْعُولٌ بِهِ مَنْصُوبٌ", "حَرْفُ جَرٍّ"]', quiz)
        self.assertNotIn("قَرَأَ الدَّرْسَ الدَّرْسَ", examples)
        catalog = json.loads(read("data/rules/index.js").split("export default", 1)[1].strip().rstrip(";"))
        self.assertIn('"cardCount": 25, "quizCount": 17, "exampleCount": 18', read("data/rules/index.js"))
        self.assertIn('"cardCount": 35, "quizCount": 26, "exampleCount": 19', read("data/rules/index.js"))
        self.assertIn('"counts": { "examples": 37, "flashcards": 60, "quiz": 43 }', read("data/rules/index.js"))
        self.assertEqual(
            {key: sum(lesson["counts"].get(key, 0) for lesson in catalog["lessons"]) for key in ("flashcards", "quiz", "examples")},
            {"flashcards": 816, "quiz": 412, "examples": 405},
        )

        source_vocab = read("data/fstu-arabic-vocabulary.js")
        p414 = re.findall(r'card\("(u4s2-[^"]+)",\s*4,\s*2,\s*414,\s*"([^"]+)",\s*"([^"]+)"\)', source_vocab)
        self.assertEqual(len(p414), 19)
        p414_by_id = {card_id: (english, arabic) for card_id, english, arabic in p414}
        self.assertEqual(
            p414_by_id,
            {
                "u4s2-interrogative-ayyana": ("when", "أَيَّانَ"),
                "u4s2-interrogative-kayfa": ("how", "كَيْفَ"),
                "u4s2-interrogative-anna": ("from where, how", "أَنَّى"),
                "u4s2-interrogative-kam": ("how many", "كَمْ"),
                "u4s2-interrogative-ay": ("which", "أَيُّ"),
                "u4s2-interrogative-lima": ("why", "لِمَ"),
                "u4s2-interrogative-limadha": ("why", "لِمَاذَا"),
                "u4s2-interrogative-liman": ("who does it belong to", "لِمَنْ"),
                "u4s2-interrogative-hamza": ("(interrogative particle)", "أَ"),
                "u4s2-interrogative-hal": ("(yes/no interrogative particle)", "هَلْ"),
                "u4s2-interrogative-man": ("who", "مَنْ"),
                "u4s2-interrogative-man-dha": ("who", "مَنْ ذَا"),
                "u4s2-interrogative-ma": ("what", "مَا"),
                "u4s2-interrogative-madha": ("what", "مَاذَا"),
                "u4s2-interrogative-ayn": ("where", "أَيْنَ"),
                "u4s2-interrogative-mata": ("when", "مَتَى"),
                "u4s2-quantifier-bad": ("some, one", "بَعْضٌ"),
                "u4s2-quantifier-sair": ("remaining, rest of, all", "سَائِرٌ"),
                "u4s2-quantifier-baqiyya": ("remainder, rest", "بَقِيَّةٌ"),
            },
        )
        self.assertIn("p. 414 source table leaves the English cell blank", source_vocab)
        p415 = re.findall(r'card\("(u4s2-[^"]+)",\s*4,\s*2,\s*415,\s*"([^"]+)",\s*"([^"]+)"\)', source_vocab)
        self.assertEqual(len(p415), 26)
        self.assertEqual(len({row[0] for row in p415}), 26)
        p415_english = {card_id: english for card_id, english, _arabic in p415}
        self.assertEqual(
            {card_id: p415_english[card_id] for card_id in (
                "u4s2-form-of-verb", "u4s2-family-followers", "u4s2-honour",
                "u4s2-gift-bounty", "u4s2-dinner", "u4s2-rope", "u4s2-intellect",
                "u4s2-hadith", "u4s2-breakfast-lunch", "u4s2-peace", "u4s2-messenger",
                "u4s2-leader", "u4s2-time", "u4s2-left", "u4s2-right", "u4s2-round-course",
            )},
            {
                "u4s2-form-of-verb": "(form of a verb)",
                "u4s2-family-followers": "family, followers",
                "u4s2-honour": "honour",
                "u4s2-gift-bounty": "gift, bounty",
                "u4s2-dinner": "dinner",
                "u4s2-rope": "rope",
                "u4s2-intellect": "intellect",
                "u4s2-hadith": "discourse, Prophetic narration",
                "u4s2-breakfast-lunch": "breakfast, lunch",
                "u4s2-peace": "peace",
                "u4s2-messenger": "messenger",
                "u4s2-leader": "leader",
                "u4s2-time": "time",
                "u4s2-left": "left",
                "u4s2-right": "right",
                "u4s2-round-course": "round, course",
            },
        )
        p415_arabic = {card_id: arabic for card_id, _english, arabic in p415}
        self.assertEqual(
            {card_id: p415_arabic[card_id] for card_id in (
                "u4s2-form-of-verb", "u4s2-family-followers", "u4s2-honour",
                "u4s2-gift-bounty", "u4s2-dinner", "u4s2-rope", "u4s2-intellect",
                "u4s2-hadith", "u4s2-breakfast-lunch", "u4s2-peace", "u4s2-messenger",
                "u4s2-leader", "u4s2-time", "u4s2-left", "u4s2-right", "u4s2-round-course",
            )},
            {
                "u4s2-form-of-verb": "صِيغَةٌ",
                "u4s2-family-followers": "آلٌ",
                "u4s2-honour": "عِزَّةٌ",
                "u4s2-gift-bounty": "أَلًى ج آلَاءٌ",
                "u4s2-dinner": "عَشَاءٌ ج أَعْشِيَةٌ",
                "u4s2-rope": "حَبْلٌ ج حِبَالٌ",
                "u4s2-intellect": "عَقْلٌ ج عُقُولٌ",
                "u4s2-hadith": "حَدِيثٌ ج أَحَادِيثٌ",
                "u4s2-breakfast-lunch": "غَدَاءٌ ج أَغْدِيَةٌ",
                "u4s2-peace": "سَلَامٌ",
                "u4s2-messenger": "مُرْسَلٌ ج وَن",
                "u4s2-leader": "سَيِّدٌ",
                "u4s2-time": "وَقْتٌ ج أَوْقَاتٌ",
                "u4s2-left": "شِمَالٌ",
                "u4s2-right": "يَمِينٌ ج أَيْمَانٌ",
                "u4s2-round-course": "شَوْطٌ ج أَشْوَاطٌ",
            },
        )
        self.assertEqual(
            {card_id: p415_english[card_id] for card_id in (
                "u4s2-go-over-recap", "u4s2-give-life", "u4s2-change", "u4s2-complain",
                "u4s2-waste", "u4s2-adhere", "u4s2-rise", "u4s2-drown",
                "u4s2-set", "u4s2-initiate-start",
            )},
            {
                "u4s2-go-over-recap": "to go over, recap",
                "u4s2-give-life": "to give life",
                "u4s2-change": "to change",
                "u4s2-complain": "to complain",
                "u4s2-waste": "to waste",
                "u4s2-adhere": "to adhere to",
                "u4s2-rise": "to rise",
                "u4s2-drown": "to drown",
                "u4s2-set": "to set",
                "u4s2-initiate-start": "to initiate, start",
            },
        )
        self.assertEqual(
            {card_id: p415_arabic[card_id] for card_id in (
                "u4s2-go-over-recap", "u4s2-give-life", "u4s2-change", "u4s2-complain",
                "u4s2-waste", "u4s2-adhere", "u4s2-rise", "u4s2-drown",
                "u4s2-set", "u4s2-initiate-start",
            )},
            {
                "u4s2-go-over-recap": "رَاجَعَ، يُرَاجِعُ، مُرَاجَعَةً",
                "u4s2-give-life": "أَحْيَا، يُحْيِي، إِحْيَاءً",
                "u4s2-change": "صَرَّفَ، يُصَرِّفُ، تَصْرِيفًا",
                "u4s2-complain": "اِشْتَكَى، يَشْتَكِي، اِشْتِكَاءً",
                "u4s2-waste": "ضَيَّعَ، يُضَيِّعُ، تَضْيِيعًا",
                "u4s2-adhere": "اِعْتَصَمَ، يَعْتَصِمُ، اِعْتِصَامًا",
                "u4s2-rise": "طَلَعَ، يَطْلُعُ، طُلُوعًا",
                "u4s2-drown": "أَغْرَقَ، يُغْرِقُ، إِغْرَاقًا",
                "u4s2-set": "غَرَبَ، يَغْرُبُ، غُرُوبًا",
                "u4s2-initiate-start": "بَدَأَ، يَبْدَأُ، بَدْءًا",
            },
        )

        curriculum = read("CURRICULUM_MAP.md")
        crosswalk = curriculum.split("**Part 2 numbered exercise skill crosswalk (printed Exercises 1–29):**", 1)[1].split("## Unit 5", 1)[0]
        rows = re.findall(r'^\| (\d+) \| (\d+) \| (\d+) \|', crosswalk, re.MULTILINE)
        self.assertEqual([int(row[0]) for row in rows], list(range(1, 30)))
        self.assertEqual(sum(int(row[2]) for row in rows), 298)
        self.assertIn("**Section 2 crosswalk total:** 60 exercise groups / 711 numbered items", crosswalk)

    def test_verbal_intro_separates_2024_slots_from_earlier_prospect_mnemonic(self) -> None:
        source = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn('"In the earlier FSTU Nahw mnemonic, what does PROSPECT help students remember?"', source)
        self.assertIn("FSTU Arabic (2024), p. 84, lists the essential and non-essential slots but does not use the PROSPECT mnemonic.", source)
        self.assertIn('"summary": "Essential and non-essential slots, with the PROSPECT mnemonic retained from an earlier edition."', source)
        self.assertIn("FSTU Arabic (2024) lists the eight non-essential slots on p. 84.", source)
        self.assertIn('"Earlier-edition FSTU Nahw, Unit 2 Section 2, p. 46. FSTU Arabic (2024), p. 84, lists the essential and non-essential slots but does not use the PROSPECT mnemonic."', source)
        crosswalk = read("CURRICULUM_MAP.md")
        self.assertIn("PROSPECT is not on this page; the retained mnemonic is explicitly attributed to the earlier FSTU Nahw edition, p. 46.", crosswalk)

    def test_unit_two_verbal_stative_dynamic_rules_match_p87(self) -> None:
        source = read("data/rules/lessons/verbal-sentence-slots.js")
        for phrase in (
            "What do dynamic verbs show in the source's classification?",
            "The occurrence of an action.",
            "What do stative verbs show?",
            "A state; the source says they are usually verbs translated with “to be.”",
            "Use an auxiliary verb to show tense, followed by the state.",
            "is, was, and will be.",
            "Past: “was” or “became” + the state; present habitual/continuous: “is” + the state; future: “will be” + the state.",
        ):
            self.assertIn(phrase, source)
        for example_id in range(14, 17):
            self.assertIn(f'"id": "verbal-sentence-slots-ex-{example_id}"', source)
        self.assertIn('"source": "Course-created illustration of a stative verb using the p. 87 vocabulary entry', source)
        for quiz_id in range(6, 9):
            self.assertIn(f'"id": "vs-source-q-{quiz_id:02}"', source)
        for phrase in (
            "Use “no” before the subject in English",
            "Use “any” before the object in English",
            "مَفْعُولٌ بِهِ ثَانٍ (direct object), مَنْصُوبٌ and usually after the first",
            "When it is an adjective; a noun second object does not have to agree.",
            "Between the English words that make up the verb translation.",
            '"arabic": "مَا حَضَرَ مُعَلِّمٌ"',
            '"arabic": "مَا شَرِبَ الطَّالِبُ مَاءً"',
            '"arabic": "جَعَلَ الْمُعَلِّمُ الطَّالِبَةَ نَشِيطَةً"',
            '"arabic": "سَقَى أَحْمَدُ فَاطِمَةَ مَاءً"',
            '"english": "Ahmad gave Fatima water to drink."',
        ):
            self.assertIn(phrase, source)
        for example_id in range(17, 21):
            self.assertIn(f'"id": "verbal-sentence-slots-ex-{example_id}"', source)
        for quiz_id in range(9, 13):
            self.assertIn(f'"id": "vs-source-q-{quiz_id:02}"', source)
        for phrase in (
            "Label the passive verb as فِعْلٌ مَجْهُولٌ; the active form is the default and need not be labeled مَعْلُومٌ.",
            "Past: “was heard”; present habitual: “is heard”; present continuous: “is being heard”; future: “will be heard.”",
            "The first becomes a مَرْفُوعٌ نَائِبُ الْفَاعِلِ; the second remains مَفْعُولٌ بِهِ and مَنْصُوبٌ.",
            '"arabic": "أُعْطِيَ الطَّالِبُ كِتَابًا"',
        ):
            self.assertIn(phrase, source)
        self.assertIn('"id": "verbal-sentence-slots-ex-21"', source)
        self.assertIn('"id": "vs-source-q-13"', source)
        self.assertIn('"id": "vs-source-q-14"', source)
        for phrase in (
            "Prepositions such as “at,” “on,” or “in,” depending on the context.",
            "يَوْمٌ means “day”; الْيَوْمُ means “today.”",
            "“Sometimes”; it is the plural of حِينٌ (“time”).",
            '"arabic": "دَرَسَ الطَّالِبُ لَيْلًا"',
            '"arabic": "الْيَوْمَ يَزُورُ الطَّالِبُ الْمَكْتَبَةَ"',
            '"arabic": "يَزُورُ الْأَصْدِقَاءُ الْمَدِينَةَ أَحْيَانًا"',
        ):
            self.assertIn(phrase, source)
        for example_id in range(22, 25):
            self.assertIn(f'"id": "verbal-sentence-slots-ex-{example_id}"', source)
        for quiz_id in range(15, 18):
            self.assertIn(f'"id": "vs-source-q-{quiz_id:02}"', source)
        for phrase in (
            "As مَفْعُولٌ مُطْلَقٌ; it is مَنْصُوبٌ and نَكِرَةٌ.",
            "The مَصْدَر of the main verb, or the مَصْدَر of a synonym of that verb.",
            "Its translation varies, and sometimes it is not reflected in English.",
            "A form on فَعْلَة, with singular, dual, and plural forms to count occurrences.",
            "مَرَّةٌ (plural: مَرَّاتٌ).",
            "The reason's مَصْدَر comes from another verb; the degree مَصْدَر comes from the main verb or its synonym.",
            '"arabic": "جَلَسَ الْوَلَدُ جَلْسَةً"',
            '"arabic": "جَلَسَ الْوَلَدُ جَلْسَاتٍ"',
            '"arabic": "يَصُومُ الرَّجُلُ احْتِسَابًا"',
            '"arabic": "صَبَرَ يَعْقُوبُ عَلَيْهِ السَّلَامُ رَغْبَةً"',
            '"sourceReference": "FSTU Arabic (2024), Unit 2 Section 2 Part 1, pp. 102–103."',
        ):
            self.assertIn(phrase, source)
        for example_id in range(25, 36):
            self.assertIn(f'"id": "verbal-sentence-slots-ex-{example_id}"', source)
        for phrase in (
            "The condition of the subject or object at the time of the verb.",
            "By adding “-ing” or “-ly” to the relevant verb or adjective.",
            "اِسْمُ الْفَاعِلِ or اِسْمُ الْمَفْعُولِ.",
            "“together,” “all together,” or “at the same time.”",
            "It clarifies an ambiguity.",
            "It is نَكِرَةٌ and مَنْصُوبٌ.",
            "Removing someone or something from a judgement.",
            "مُسْتَثْنًى مِنْهُ, the element from which the exclusion is made.",
            '"arabic": "جَاءَ الرَّجُلُ رَاكِبًا"',
            '"arabic": "جَاءَ الضُّيُوفُ مَعًا"',
            '"arabic": "الْإِنَاءُ مَمْلُوءٌ مَاءً"',
            '"arabic": "الطُّلَّابُ أَكْثَرُ احْتِرَامًا"',
            '"arabic": "جَاءَ الطُّلَّابُ إِلَّا زَيْدًا"',
            '"arabic": "الطُّلَّابُ مُجْتَهِدُونَ إِلَّا زَيْدًا"',
        ):
            self.assertIn(phrase, source)
        for quiz_id in range(18, 35):
            self.assertIn(f'"id": "vs-source-q-{quiz_id:02}"', source)
        index = read("data/rules/index.js")
        self.assertIn('"cardCount": 127, "quizCount": 58', index)
        self.assertIn('"cardCount": 19, "quizCount": 6', index)
        self.assertIn('"cardCount": 18, "quizCount": 9', index)
        self.assertIn('"cardCount": 12, "quizCount": 5', index)
        self.assertIn('"cardCount": 10, "quizCount": 7', index)
        self.assertIn('"cardCount": 22, "quizCount": 9', index)
        self.assertIn('"cardCount": 9, "quizCount": 5', index)
        self.assertIn('"cardCount": 12, "quizCount": 6', index)
        self.assertIn('"cardCount": 13, "quizCount": 5', index)
        self.assertIn('"examples": 107,\n        "flashcards": 168,\n        "quiz": 81', index)

    def test_verbal_pronoun_supplement_is_labeled_as_earlier_edition(self) -> None:
        source = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn('"title": "Earlier-edition supplement — Pronouns"', source)
        self.assertIn("FSTU Arabic (2024) does not include it as a separate Unit 2 Section 2 supplement", source)
        self.assertIn("That is a forms reference, not a claim", source)
        for question_id in ("vs-q25", "vs-q26", "vs-q27"):
            self.assertIn(f'"id": "{question_id}"', source)
        self.assertIn("No equivalent addressee note is asserted for FSTU Arabic (2024)", source)
        nominal = read("data/rules/lessons/nominal-sentence-mastery.js")
        self.assertIn('title: "Earlier-edition pronoun applications"', nominal)
        self.assertIn("it does not present this same pronoun supplement", nominal)

    def test_nominal_part_two_2024_notes_are_scoped_and_counted(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        index = read("data/rules/index.js")
        for record_id in (
            "source-laysa-form",
            "source-kana-ta-before-al",
            "source-lam-alif-with-al",
        ):
            self.assertIn(record_id, source)
        self.assertIn('"term-nominal-ma-mushabbaha": "Unit 2 Section 1 Part 2, p. 72"', source)
        self.assertIn('"term-nominal-harf-nafy": "Unit 2 Section 1 Part 2, p. 68"', source)
        self.assertIn('"term-nominal-ism-ma": "Unit 2 Section 1 summary, p. 81"', source)
        self.assertIn('"term-nominal-khabar-ma": "Unit 2 Section 1 summary, p. 81"', source)
        self.assertIn('arabic: "اِسْمُ مَا"', source)
        self.assertIn('arabic: "خَبَرُ مَا"', source)
        self.assertIn('id: "nominal-ex-kana-girl-before-al"', source)
        self.assertIn("while خَبَر becomes its خَبَر and is مَنْصُوبٌ", source)
        part_two = re.search(r'\{ id: "part-2", title: "Part 2 — Additional Rules"[^\n]+', source)
        self.assertIsNotNone(part_two)
        self.assertIn("Source discrepancy to keep in view", part_two.group(0))
        self.assertIn("summary diagram on p. 127 labels the خَبَر of كَانَ-patterns مَرْفُوعٌ", part_two.group(0))
        self.assertIn("detailed Unit 2 Section 1 summary on p. 81", part_two.group(0))
        self.assertIn("needs confirmation from a teacher or source editor", part_two.group(0))
        coverage = read("TEXTBOOK_COVERAGE.md")
        self.assertIn("p. 127 orange", coverage)
        self.assertIn("conflicting with the detailed p. 81 summary", coverage)
        self.assertIn('"id": "part-2", "title": "Part 2 — Additional Rules"', index)
        self.assertIn('"cardCount": 37, "quizCount": 28', index)
        self.assertIn('"counts": { "examples": 26, "flashcards": 87, "quiz": 42 }', index)
        for quiz_id, word, expected, alternative in (
            ("source-khabar-active-participle-readings", "شَارِبٌ", "Drinking / going to drink", "Being drunk / will be drunk"),
            ("source-khabar-passive-participle-readings", "مَشْرُوبٌ", "Being drunk / will be drunk", "Drinking / going to drink"),
        ):
            question = re.search(r'\{ id: "' + re.escape(quiz_id) + r'"[^\n]+', source)
            self.assertIsNotNone(question, quiz_id)
            self.assertIn(word, question.group(0))
            self.assertIn(expected, question.group(0))
            self.assertIn(alternative, question.group(0))
            self.assertIn('Unit 2 Section 1 Part 2, p. 80', question.group(0))
        summary_question = re.search(r'\{ id: "source-khabar-summary-qualification"[^\n]+', source)
        self.assertIsNotNone(summary_question)
        self.assertIn('Part 1 Summary, p. 81', summary_question.group(0))
        self.assertIn('Part 2, p. 78', summary_question.group(0))
        self.assertIn('["source-exercise-unmarked-endings", "Nominal sentence on its own"', source)

    def test_nominal_p81_summary_terms_resolve_to_existing_records(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        summary_set = re.search(r"const nominalSummaryTermIds = new Set\(\[(.*?)\]\);", source, re.S)
        self.assertIsNotNone(summary_set)
        mapped_ids = set(re.findall(r'"([^"]+)"', summary_set.group(1)))
        expected_ids = {
            "term-rules-nominal-jumla-ismiyyah", "term-rules-nominal-naqis",
            "term-rules-nominal-kana", "term-rules-nominal-laysa",
            "term-rules-nominal-ism-kana", "term-rules-nominal-khabar-kana",
            "term-rules-nominal-ism-laysa", "term-rules-nominal-khabar-laysa",
            "term-rules-nominal-mushabbah", "term-rules-nominal-inna",
            "term-rules-nominal-ism-inna", "term-rules-nominal-khabar-inna",
            "term-nominal-ma-mushabbaha", "term-nominal-ism-ma",
            "term-nominal-khabar-ma", "term-nominal-lam-ibtida",
            "term-nominal-lam-muzahliqa",
        }
        self.assertEqual(mapped_ids, expected_ids)
        for term_id in expected_ids:
            self.assertIn(f'id: "{term_id}"', source)
        self.assertIn('nominalSummaryTermIds.has(term.id) ? " Summary occurrence: Unit 2 Section 1, p. 81."', source)

    def test_nominal_part_one_legacy_cards_cross_reference_2024_rules(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        source_ids = re.search(r"const nominalPartOneCurrentEditionCardIds = new Set\(\[(.*?)\]\);", source, re.S)
        self.assertIsNotNone(source_ids)
        mapped_ids = set(re.findall(r'"([^"]+)"', source_ids.group(1)))
        expected_ids = {
            "own-definition", "own-mubtada-meaning", "own-khabar-meaning",
            "own-order", "own-irab", "own-definiteness", "own-ing",
            "own-ing-i", "own-ing-n", "own-ing-g", "own-identify-man",
            "own-identify-truthful", "own-translate-order", "own-is-are",
            "own-tarkib", "own-tarkib-definition",
        }
        self.assertEqual(mapped_ids, expected_ids)
        for card_id in expected_ids:
            self.assertIn(f'"{card_id}"', source)
        self.assertIn('sourceReference: `${card.sourceReference} Current-edition concept mapping: FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 63.`', source)

    def test_nominal_source_tables_and_tarkib_match_the_2024_source(self) -> None:
        source = read("data/rules/lessons/nominal-sentence-mastery.js")
        reference_tables = source.split("referenceTables: [", 1)[1].split("}],\n  examples:", 1)[0]
        expected_rows = (
            '["Masculine · singular", "الرَّجُلُ", "صَادِقٌ"]',
            '["Masculine · dual", "الرَّجُلَانِ", "صَادِقَانِ"]',
            '["Masculine · plural", "الرِّجَالُ", "صَادِقُونَ"]',
            '["Feminine · singular", "الأُخْتُ", "صَادِقَةٌ"]',
            '["Feminine · dual", "الأُخْتَانِ", "صَادِقَتَانِ"]',
            '["Feminine · plural", "الأَخَوَاتُ", "صَادِقَاتٌ"]',
        )
        self.assertIn('curriculumPartId: "part-1"', reference_tables)
        self.assertIn("FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 63", reference_tables)
        for row in expected_rows:
            self.assertIn(row, reference_tables)
        self.assertIn('id: "nominal-ex-2024-tarkib-dual"', source)
        self.assertIn('id: "source-exercise-unmarked-endings", curriculumPartId: "part-1"', source)
        self.assertIn('arabic: "النَّبِيَّانِ صَادِقَانِ"', source)
        self.assertIn("Arabic Tarkīb example: FSTU Arabic (2024), Unit 2 Section 1 Part 1, p. 64", source)
        self.assertIn('"counts": { "examples": 26, "flashcards": 87, "quiz": 42 }', read("data/rules/index.js"))
        for record_id, arabic in (
            ("nominal-ex-2024-khabar-noun-dual", "الْحَرْفُ قِسْمَانِ"),
            ("nominal-ex-2024-khabar-noun-gender", "الصِّدْقُ نَجَاةٌ"),
            ("nominal-ex-2024-khabar-noun", "الأَوْلَادُ نِعْمَةٌ"),
            ("nominal-ex-2024-khabar-adjective", "الأَوْلَادُ صَالِحُونَ"),
            ("nominal-ex-2024-lam-ibtida", "لَزَيْدٌ صَادِقٌ"),
            ("nominal-ex-2024-lam-muzahliqa", "إِنَّ زَيْدًا لَصَادِقٌ"),
            ("nominal-ex-2024-khabar-active-participle", "الطَّالِبُ شَارِبٌ"),
            ("nominal-ex-2024-khabar-passive-participle", "الْعَصِيرُ مَشْرُوبٌ"),
        ):
            self.assertIn(f'id: "{record_id}"', source)
            self.assertIn(f'arabic: "{arabic}"', source)
        self.assertIn('id === "source-khabar-noun-vs-adjective" || id.startsWith("source-khabar-participle")', source)
        self.assertIn('? "Predicate Forms"', source)
        self.assertIn('"source-khabar-participle"', source)
        self.assertIn("Unit 2 Section 1 Part 2, p. 78", source)
        for example_id in ("nominal-ex-2024-lam-ibtida", "nominal-ex-2024-lam-muzahliqa"):
            example = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(example, example_id)
            self.assertIn('englishEmphasis: "is"', example.group(0))
            self.assertIn('underlines “is” to show emphasis', example.group(0))
        self.assertIn('"source-lam-ibtida-tarkib"', source)
        self.assertIn("Worked example and Tarkīb: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 75", source)
        self.assertIn('"source-lam-muzahliqa-tarkib"', source)
        self.assertIn("Worked example and Tarkīb: FSTU Arabic (2024), Unit 2 Section 1 Part 2, p. 76", source)
        self.assertIn("Unit 2 Section 1 Part 2, p. 80", source)
        table_start = source.index('className: "nominal-participle-predicate-table"')
        part_two_table = source[table_start:].split("\n  }]", 1)[0]
        self.assertIn('curriculumPartId: "part-2"', source[table_start - 80:table_start])
        self.assertIn("Unit 2 Section 1 Part 2, p. 80", part_two_table)
        for source_row in (
            '["اِسْمُ الْفَاعِلِ", "…ing · drinking", "going to … · going to drink", "شَارِبٌ"]',
            '["اِسْمُ الْمَفْعُولِ", "being … · being drunk", "will be … · will be drunk", "مَشْرُوبٌ"]',
        ):
            self.assertIn(source_row, part_two_table)
        curriculum = read("CURRICULUM_MAP.md")
        part_one_crosswalk = curriculum.split(
            "**Part 1 numbered exercise skill crosswalk (printed Exercises 1–3; source prompts are not copied):**",
            1,
        )[1].split("**Part 2 numbered exercise skill crosswalk", 1)[0]
        for row in (
            "| 1 | 63 | 12 | Translate nominal sentences",
            "| 2 | 64 | 18 | Translate nominal sentences",
            "| 3 | 65 | 16 | Change bracketed words",
        ):
            self.assertIn(row, part_one_crosswalk)
        self.assertIn("This skill map totals 46 numbered items.", part_one_crosswalk)

    def test_rule_examples_preserve_source_translation_emphasis_as_text(self) -> None:
        renderer = read("src/sections/rules.js")
        render_function = renderer.split("function renderRuleExamples", 1)[1].split("function renderRuleMistakes", 1)[0]
        self.assertIn("String(example.englishEmphasis || '')", render_function)
        self.assertIn("document.createTextNode(translationText.slice(0, emphasisIndex))", render_function)
        self.assertIn("el('u', { className: 'lesson-example-emphasis', text: emphasizedText })", render_function)
        self.assertIn("translation.textContent = translationText", render_function)
        self.assertNotIn("innerHTML", render_function)
        self.assertIn(".lesson-example-emphasis { text-decoration-color:var(--accent)", read("luxury.css"))

    def test_harf_jarr_cards_are_unique_and_legacy_ids_resolve(self) -> None:
        source = read("data/vocabulary.js")
        data = json.loads(source.split("export default", 1)[1].strip().rstrip(";"))
        harf_jarr = [card for card in data["cards"] if card.get("category") == "Harf Jarr"]
        normalize = lambda value: re.sub(
            r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", value
        ).replace("ـ", "").strip()
        canonical_ids = {card["id"] for card in data["cards"]}
        legacy_aliases = {
            old_id: new_id
            for old_id, new_id in data["cardIdAliases"].items()
            if old_id.startswith("vocab-harf-jarr-")
        }

        self.assertEqual(len(harf_jarr), 9)
        self.assertEqual(len({normalize(card["arabic"]) for card in harf_jarr}), 9)
        self.assertEqual(
            {normalize(card["arabic"]): card["english"] for card in harf_jarr},
            {
                "ل": "For, belongs to",
                "في": "In",
                "حتى": "Until, even",
                "على": "On",
                "عن": "Regarding, from",
                "إلى": "To, towards, until",
                "ك": "Like",
                "من": "From",
                "ب": "With",
            },
        )
        self.assertEqual(len(legacy_aliases), 9)
        self.assertTrue(all(target in canonical_ids for target in legacy_aliases.values()))
        self.assertTrue(all(old_id not in canonical_ids for old_id in legacy_aliases))

    def test_vocabulary_has_no_exact_same_category_repeats(self) -> None:
        source = read("data/vocabulary.js")
        data = json.loads(source.split("export default", 1)[1].strip().rstrip(";"))
        strip_marks = lambda value: re.sub(
            r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", value
        )
        keys = [
            (
                card.get("category", ""),
                re.sub(r"\s+", " ", strip_marks(card.get("arabic", "")).strip()),
                re.sub(r"[^\w]+", " ", card.get("english", "").casefold()).strip(),
            )
            for card in data["cards"]
        ]
        self.assertEqual(len(keys), len(set(keys)))
        canonical_ids = {card["id"] for card in data["cards"]}
        fstu_source_ids = {"fstu-arabic-" + source_id for source_id in re.findall(
            r'card\("([^\"]+)",\s*\d+,\s*(?:"[^\"]+"|\d+),\s*\d+,',
            read("data/fstu-arabic-vocabulary.js"),
        )}
        canonical_ids.update(fstu_source_ids)
        aliases = data["cardIdAliases"]
        self.assertEqual(len(aliases), 41)
        self.assertTrue(all(target in canonical_ids for target in aliases.values()))
        self.assertTrue(all(alias not in canonical_ids for alias in aliases))

    def test_duplicate_demonstrative_term_is_merged_with_a_progress_alias(self) -> None:
        source = read("data/terminology.js")
        data = json.loads(source.split("export default", 1)[1].strip().rstrip(";"))
        ids = [card["id"] for card in data["cards"]]
        aliases = data["cardIdAliases"]
        canonical = "term-grammar-terms-demonstrative-pronoun"
        removed = "term-grammar-terms-a-demonstrative-noun"

        self.assertEqual(len(ids), len(set(ids)))
        self.assertNotIn(removed, ids)
        self.assertIn(canonical, ids)
        self.assertEqual(aliases.get(removed), canonical)
        self.assertRegex(read("data/manifest.js"), r'"terminology"\s*:\s*\{\s*"cardCount"\s*:\s*350')

    def test_exact_nominal_terms_are_consolidated_with_source_and_progress_aliases(self) -> None:
        data = json.loads(read("data/terminology.js").split("export default", 1)[1].strip().rstrip(";"))
        cards = {card["id"]: card for card in data["cards"]}
        nominal = read("data/rules/lessons/nominal-sentence-mastery.js")
        pairs = {
            "term-rules-nominal-mubtada": "term-grammar-terms-the-topic-of-a-nominal-sentence",
            "term-rules-nominal-khabar": "term-grammar-terms-the-predicate-of-a-nominal-sentence",
        }
        for removed, canonical in pairs.items():
            self.assertEqual(data["cardIdAliases"].get(removed), canonical)
            self.assertIn(canonical, cards)
            self.assertIn("FSTU Arabic (2024), Unit 2 Section 1 Part 1", cards[canonical]["sourceReference"])
            self.assertNotIn(f'id: "{removed}"', nominal)

    def test_registered_rule_modules_exist(self) -> None:
        catalog = read("data/rules/index.js")
        paths = re.findall(r'"modulePath"\s*:\s*"(\./lessons/[^\"]+\.js)"', catalog)
        ids = re.findall(r'"id"\s*:\s*"([^\"]+)"', catalog.split('"lessons"', 1)[1])

        self.assertEqual(len(paths), 9)
        self.assertEqual(len(ids), len(set(ids)))
        for relative_path in paths:
            self.assertTrue((ROOT / "data/rules" / relative_path.removeprefix("./")).is_file(), relative_path)

    def test_every_phrase_quiz_question_has_a_curriculum_section(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        quiz_block = source.split("quiz: [", 1)[1].split("].map(question", 1)[0]
        question_ids = set(re.findall(r'\bid:\s*"(u3-q\d+)"', quiz_block))
        mapping_block = source.split("const baseQuizParts = {", 1)[1].split("};", 1)[0]
        mapping = dict(re.findall(r'"(u3-q\d+)"\s*:\s*"([^"]+)"', mapping_block))

        self.assertEqual(len(question_ids), 15)
        self.assertEqual(set(mapping), question_ids, "Each quiz question needs a part for scoped study.")
        self.assertEqual(set(mapping.values()), {"introduction", "part-1", "part-2", "part-3", "part-4", "part-5"})

    def test_fstu_2024_phrase_expansion_is_scoped_and_preserves_existing_ids(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        expansion = read("data/rules/lessons/phrases-2024-expansion.js")
        new_card_ids = [f"u3-2024-{card_id}" for card_id in re.findall(r'\bcard\("([^"]+)"', expansion)]
        new_example_ids = re.findall(r'\{ id: "(u3-2024-ex-[^"]+)"', expansion)
        new_quiz_ids = re.findall(r'\{ id: "(u3-2024-q-[^"]+)"', expansion)
        term_block = expansion.split("export const terminologyCards = [", 1)[1].split("].map(", 1)[0]
        new_term_ids = re.findall(r'^\s*\["([a-z-]+)"', term_block, re.MULTILINE)

        self.assertEqual(len(new_card_ids), 51)
        self.assertEqual(len(new_card_ids), len(set(new_card_ids)))
        self.assertEqual(len(new_example_ids), 77)
        self.assertEqual(len(new_quiz_ids), 40)
        self.assertEqual(len(new_term_ids), 12)
        self.assertIn('id: `unit3-phrase-${id}`', source)
        for existing_id in ('intro-definition', 'desc-nonhuman', 'dem-rules', 'conj-wa', 'app-definition', 'poss-nested'):
            self.assertIn(f'"{existing_id}"', source)
        self.assertNotRegex(expansion, r'"part-(?:6|7|8)"')
        self.assertNotIn('Number Phrases', expansion)
        self.assertIn('First Edition, Third Print (2024)', expansion)
        self.assertIn('p. 148', expansion)
        self.assertIn('p. 183', expansion)
        catalog = json.loads(read("data/rules/index.js").split("export default", 1)[1].strip().rstrip(";"))
        phrases = next(node for group in catalog["taxonomy"] for node in group.get("children", []) if node["id"] == "phrases")
        part_five = next(node for node in phrases["curriculumNodes"] if node["id"] == "part-5")
        self.assertEqual((part_five["cardCount"], part_five["quizCount"]), (34, 19))
        self.assertEqual(sum(node["cardCount"] for node in phrases["curriculumNodes"]), 238)
        part_one = next(node for node in phrases["curriculumNodes"] if node["id"] == "part-1")
        self.assertEqual((part_one["cardCount"], part_one["quizCount"]), (21, 9))
        part_two = next(node for node in phrases["curriculumNodes"] if node["id"] == "part-2")
        self.assertEqual((part_two["cardCount"], part_two["quizCount"]), (18, 7))
        self.assertEqual(sum(node["quizCount"] for node in phrases["curriculumNodes"]), 94)

    def test_unit_three_p141_142_plural_agreement_summary_is_scoped(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        table = re.search(r'\{\s*curriculumPartId: "part-1",\s*caption: "Study summary paraphrased from FSTU Arabic \(2024\), pp\. 141–142\.(?P<body>.*?)\n    \}', source, re.DOTALL)
        self.assertIsNotNone(table)
        body = table.group("body")
        self.assertIn('headers: ["Plural class", "Agreement described by the source", "Roles and notes"]', body)
        for expected in (
            "Human plurals",
            "DING: definiteness, iʿrāb, number, and gender.",
            "Non-human plurals",
            "Commonly singular feminine agreement.",
            "predicate, adjective, or verb",
            "a plural adjective may also appear sometimes (p. 141)",
            "Human broken plurals",
            "Singular masculine or singular feminine agreement.",
            "four p. 142 verb examples below",
        ):
            self.assertIn(expected, body)

    def test_unit_three_part_one_teaching_examples_match_pages_137_146(self) -> None:
        source = read("data/rules/lessons/phrases-2024-expansion.js")
        expected = {
            "u3-2024-ex-desc-word-order": (
                "عَبْدٌ مُؤْمِنٌ",
                "a believing servant",
                137,
                ('عَبْدٌ', 'مَنْعُوتٌ'),
                ('مُؤْمِنٌ', 'نَعْتٌ'),
            ),
            "u3-2024-ex-desc-proper-name-translation": (
                "عَائِشَةُ الصِّدِّيقَةُ",
                "Aisha رضي الله عنها, the most truthful",
                140,
                ('عَائِشَةُ', 'مَنْعُوتٌ'),
                ('الصِّدِّيقَةُ', 'نَعْتٌ'),
            ),
            "u3-2024-ex-desc-maful-mutlaq-naat": (
                "يَذْكُرُ الْمُسْلِمُونَ اللَّهَ ذِكْرًا كَثِيرًا",
                "Muslims remember Allah abundantly.",
                143,
                ('ذِكْرًا', 'مَفْعُولٌ مُطْلَقٌ'),
                ('كَثِيرًا', 'نَعْتٌ'),
            ),
            "u3-2024-ex-desc-omitted-maful-mutlaq": (
                "يَذْكُرُ الْمُسْلِمُونَ اللَّهَ كَثِيرًا",
                "Muslims remember Allah abundantly.",
                143,
                ('كَثِيرًا', 'مَفْعُولٌ مُطْلَقٌ'),
                (),
            ),
            "u3-2024-ex-desc-shayan": (
                "مَا يَظْلِمُ اللَّهُ النَّاسَ شَيْئًا",
                "Allah does not oppress people in the slightest.",
                144,
                ('شَيْئًا', 'مَفْعُولٌ مُطْلَقٌ'),
                (),
            ),
            "u3-2024-ex-desc-shukran-emphasis": (
                "شَكَرَ الرَّجُلُ شُكْرًا",
                "The man thanked (someone).",
                145,
                ('شُكْرًا', 'مَفْعُولٌ مُطْلَقٌ لِلتَّوْكِيدِ'),
                (),
            ),
            "u3-2024-ex-desc-shukran-kathiran": (
                "شَكَرَ الرَّجُلُ شُكْرًا كَثِيرًا",
                "The man thanked (someone) very much.",
                145,
                ('شُكْرًا', 'مَفْعُولٌ مُطْلَقٌ'),
                ('كَثِيرًا', 'نَعْتٌ لِلْمَفْعُولِ الْمُطْلَقِ'),
            ),
            "u3-2024-ex-desc-kathiran-omission": (
                "شَكَرَ الرَّجُلُ كَثِيرًا",
                "The man thanked (someone) very much.",
                145,
                ('كَثِيرًا', 'مَفْعُولٌ مُطْلَقٌ بَدَلٌ مِنْ مَحْذُوفٍ'),
                (),
            ),
            "u3-2024-ex-desc-truthful-boy-definite-phrase": (
                "الْوَلَدُ الصَّادِقُ",
                "The truthful boy.",
                146,
                ('الْوَلَدُ', 'مَنْعُوتٌ'),
                ('الصَّادِقُ', 'نَعْتٌ'),
            ),
            "u3-2024-ex-truthful-boy-indefinite-phrase": (
                "وَلَدٌ صَادِقٌ",
                "A truthful boy.",
                146,
                ('وَلَدٌ', 'مَنْعُوتٌ'),
                ('صَادِقٌ', 'نَعْتٌ'),
            ),
            "u3-2024-ex-truthful-boy-sentence": (
                "الْوَلَدُ صَادِقٌ",
                "The boy is truthful.",
                146,
                ('الْوَلَدُ', 'مُبْتَدَأٌ'),
                ('صَادِقٌ', 'خَبَرٌ'),
            ),
            "u3-2024-ex-truthful-boys-sentence": (
                "الْأَوْلَادُ صَادِقُونَ",
                "The boys are truthful.",
                146,
                ('الْأَوْلَادُ', 'مُبْتَدَأٌ'),
                ('صَادِقُونَ', 'خَبَرٌ'),
            ),
        }
        for example_id, (arabic, english, page, primary_role, secondary_role) in expected.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f'page: {page}', item.group(0))
            self.assertIn(f'{{ word: "{primary_role[0]}", role: "{primary_role[1]}"', item.group(0))
            if secondary_role:
                self.assertIn(f'{{ word: "{secondary_role[0]}", role: "{secondary_role[1]}"', item.group(0))

        question = re.search(r'\{ id: "u3-2024-q-desc-omitted-maful-mutlaq"[^\n]+', source)
        self.assertIsNotNone(question)
        self.assertIn("(p. 143)", question.group(0))
        self.assertIn('card("desc-phrase-vs-sentence"', source)
        comparison_quiz = re.search(r'\{ id: "u3-2024-q-desc-phrase-vs-sentence"[^\n]+', source)
        self.assertIsNotNone(comparison_quiz)
        self.assertIn("(p. 146)", comparison_quiz.group(0))
        self.assertIn('card("desc-order", "part-1"', source)
        order_question = re.search(r'\{ id: "u3-2024-q-desc-order"[^\n]+', source)
        self.assertIsNotNone(order_question)
        self.assertIn("(p. 137)", order_question.group(0))
        translation_card = re.search(r'card\("desc-proper-name-translation"[^\n]+', source)
        self.assertIsNotNone(translation_card)
        self.assertIn("When may the نَعْت be translated after the مَنْعُوت?", translation_card.group(0))
        self.assertIn("When the مَنْعُوت is a proper noun.", translation_card.group(0))
        translation_quiz = re.search(r'\{ id: "u3-2024-q-desc-proper-name-translation"[^\n]+', source)
        self.assertIsNotNone(translation_quiz)
        self.assertIn("(p. 140)", translation_quiz.group(0))
        for example_id, arabic, english in (
            ("u3-2024-ex-human-broken-plural", "جَاءَ الرِّجَالُ · جَاءَتِ الرِّجَالُ", "The men came. · The men came."),
            ("u3-2024-ex-human-broken-plural-women", "جَاءَ النِّسَاءُ · جَاءَتِ النِّسَاءُ", "The women came. · The women came."),
        ):
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn("page: 142", item.group(0))
            self.assertIn('role: "جَمْعٌ مُكَسَّرٌ', item.group(0))
        self.assertIn('"counts": { "examples": 116, "flashcards": 238, "quiz": 94 }', read("data/rules/index.js"))

    def test_non_rational_plural_p141_examples_are_source_cited_and_exact(self) -> None:
        source = read("data/rules/lessons/non-rational-plural-agreement.js")
        printed_term = "جَمْعُ غَيْرِ الْعُقَلَاءِ"
        self.assertIn(f'"arabicTitle": "{printed_term}"', source)
        self.assertIn(f'"arabic": "{printed_term}"', source)
        self.assertNotIn("جَمْعُ غَيْرِ الْعَاقِلِ", source)
        self.assertIn(printed_term, read("data/rules/index.js"))
        self.assertIn(printed_term, read("data/terminology.js"))
        for example_id, arabic, english, role_word, role in (
            (
                "non-rational-plural-agreement-ex-fstu-141-rivers",
                "الْأَنْهَارُ كَبِيرَةٌ",
                "The rivers are big.",
                "الْأَنْهَارُ",
                "مُبْتَدَأٌ",
            ),
            (
                "non-rational-plural-agreement-ex-fstu-141-days",
                "جَاءَتْ أَيَّامٌ مُبَارَكَةٌ",
                "Blessed days have come.",
                "جَاءَتْ",
                "فِعْلٌ مَاضٍ",
            ),
        ):
            record = re.search(r'\{\s*"id": "' + re.escape(example_id) + r'"(?P<body>.*?)\n    \}', source, re.DOTALL)
            self.assertIsNotNone(record, example_id)
            body = record.group("body")
            self.assertIn(f'"arabic": "{arabic}"', body)
            self.assertIn(f'"english": "{english}"', body)
            self.assertIn(f'"word": "{role_word}", "role": "{role}"', body)
            self.assertIn("FSTU Arabic, First Edition, Third Print (2024), Unit 3 Section 1 Part 1, p. 141. Printed teaching example and translation.", body)
        index = read("data/rules/index.js")
        catalog_record = re.search(r'"id": "non-rational-plural-agreement"(?P<body>.*?)\n    \},', index, re.DOTALL)
        self.assertIsNotNone(catalog_record)
        self.assertIn('"examples": 5', catalog_record.group("body"))

    def test_unit_three_part_two_teaching_examples_match_pages_148_151(self) -> None:
        source = read("data/rules/lessons/phrases-2024-expansion.js")
        expected = {
            "u3-2024-ex-dem-quran": ("هَذَا الْقُرْآنُ", "This Quran.", 148, ("هَذَا", "اِسْمُ الْإِشَارَةِ"), ("الْقُرْآنُ", "مُشَارٌ إِلَيْهِ")),
            "u3-2024-ex-dem-human-broken-feminine": ("تِلْكَ الرُّسُلُ", "Those messengers.", 148, ("تِلْكَ", "اِسْمُ الْإِشَارَةِ · مُفْرَدٌ مُؤَنَّثٌ"), ("الرُّسُلُ", "مُشَارٌ إِلَيْهِ · جَمْعٌ مُكَسَّرٌ لِلْعُقَلَاءِ")),
            "u3-2024-ex-dem-human-broken-plural": ("أُولَئِكَ الرُّسُلُ", "Those messengers.", 148, ("أُولَئِكَ", "اِسْمُ الْإِشَارَةِ · جَمْعٌ"), ("الرُّسُلُ", "مُشَارٌ إِلَيْهِ · جَمْعٌ مُكَسَّرٌ لِلْعُقَلَاءِ")),
            "u3-2024-ex-dem-verbal-sentence": ("يُصَلِّي ذَلِكَ الرَّجُلُ لَيْلًا", "That man prays at night.", 150, ("ذَلِكَ", "اِسْمُ الْإِشَارَةِ · part of فَاعِل"), ("لَيْلًا", "مَفْعُولٌ فِيهِ")),
            "u3-2024-ex-dem-boy-phrase": ("هَذَا الْوَلَدُ", "This boy.", 151, ("هَذَا", "اِسْمُ الْإِشَارَةِ"), ("الْوَلَدُ", "مُشَارٌ إِلَيْهِ")),
            "u3-2024-ex-dem-boy-sentence": ("هَذَا وَلَدٌ", "This is a boy.", 151, ("هَذَا", "مُبْتَدَأٌ"), ("وَلَدٌ", "خَبَرٌ")),
        }
        for example_id, (arabic, english, page, first_role, second_role) in expected.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f'page: {page}', item.group(0))
            self.assertIn(f'{{ word: "{first_role[0]}", role: "{first_role[1]}"', item.group(0))
            self.assertIn(f'{{ word: "{second_role[0]}", role: "{second_role[1]}"', item.group(0))
        question = re.search(r'\{ id: "u3-2024-q-dem-human-broken-options"[^\n]+', source)
        self.assertIsNotNone(question)
        self.assertIn("(p. 148)", question.group(0))
        self.assertIn('"counts": { "examples": 116, "flashcards": 238, "quiz": 94 }', read("data/rules/index.js"))

    def test_unit_three_part_three_teaching_examples_match_pages_153_161(self) -> None:
        source = read("data/rules/lessons/phrases-2024-expansion.js")
        expected = {
            "u3-2024-ex-conj-muhammad-ahmad": ("مُحَمَّدٌ وَأَحْمَدُ", "Muhammad and Ahmad.", 153, ("مُحَمَّدٌ", "مَعْطُوفٌ عَلَيْهِ"), ("أَحْمَدُ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-fa-sequence": ("فَاطِمَةُ فَزَيْنَبُ", "Fatima then Zainab.", 153, ("فَ", "حَرْفُ عَطْفٍ"), ("زَيْنَبُ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-thumma-sequence": ("الْعِلْمُ ثُمَّ الْعَمَلُ", "Knowledge then practice.", 153, ("ثُمَّ", "حَرْفُ عَطْفٍ"), ("الْعَمَلُ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-aw-believer": ("مُؤْمِنٌ أَوْ كَافِرٌ", "A believer or a disbeliever.", 153, ("أَوْ", "حَرْفُ عَطْفٍ"), ("كَافِرٌ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-aw-mosque": ("الْمَسْجِدُ أَوِ الْبَيْتُ", "The mosque or the house.", 153, ("أَوِ", "حَرْفُ عَطْفٍ"), ("الْبَيْتُ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-faail-phrase": ("سَافَرَ خَالِدٌ وَحَامِدٌ", "Khalid and Hamid travelled.", 155, ("خَالِدٌ", "فَاعِلٌ · مَعْطُوفٌ عَلَيْهِ"), ("حَامِدٌ", "مَعْطُوفٌ · within فَاعِل")),
            "u3-2024-ex-conj-imma-affirmed-negative": ("الْفِعْلُ إِمَّا مُثْبَتٌ وَإِمَّا مَنْفِيٌّ", "A verb is either affirmative or negative.", 156, ("إِمَّا", "حَرْفُ عَطْفٍ"), ("مَنْفِيٌّ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-imma-gender": ("الِاسْمُ إِمَّا مُذَكَّرٌ أَوْ مُؤَنَّثٌ", "A noun is either masculine or feminine.", 156, ("أَوْ", "حَرْفُ عَطْفٍ"), ("مُؤَنَّثٌ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-la-negative": ("جَاءَ زَيْدٌ لَا خَالِدٌ", "Zaid came, not Khalid.", 157, ("لَا", "حَرْفُ عَطْفٍ"), ("خَالِدٌ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-wala-nor": ("مَا جَاءَ زَيْدٌ وَلَا خَالِدٌ", "Neither Zaid nor Khalid came.", 158, ("وَلَا", "حَرْفُ عَطْفٍ"), ("خَالِدٌ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-la-wala-neither-nor": ("زَيْدٌ لَا فَقِيرٌ وَلَا غَنِيٌّ", "Zaid is neither poor nor rich.", 159, ("وَلَا", "حَرْفُ عَطْفٍ"), ("غَنِيٌّ", "مَعْطُوفٌ")),
            "u3-2024-ex-conj-bal-correction": ("مَا جَاءَ زَيْدٌ بَلْ خَالِدٌ", "Zaid did not come, rather Khalid (came).", 160, ("بَلْ", "حَرْفُ عَطْفٍ"), ("خَالِدٌ", "مَعْطُوفٌ · within فَاعِل")),
            "u3-2024-ex-conj-lakin-correction": ("مَا جَاءَ زَيْدٌ لَكِنْ خَالِدٌ", "Zaid did not come, rather Khalid (came).", 161, ("لَكِنْ", "حَرْفُ عَطْفٍ"), ("خَالِدٌ", "مَعْطُوفٌ · within فَاعِل")),
            "u3-2024-ex-conj-walakin-correction": ("مَا جَاءَ زَيْدٌ وَلَكِنْ خَالِدٌ", "Zaid did not come, rather Khalid (came).", 161, ("وَلَكِنْ", "حَرْفُ عَطْفٍ"), ("خَالِدٌ", "مَعْطُوفٌ · within فَاعِل")),
        }
        for example_id, (arabic, english, page, connector, conjunct) in expected.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f"page: {page}", item.group(0))
            self.assertIn(f'{{ word: "{connector[0]}", role: "{connector[1]}"', item.group(0))
            self.assertIn(f'{{ word: "{conjunct[0]}", role: "{conjunct[1]}"', item.group(0))
        kasra_note = re.search(r'\{ id: "u3-2024-ex-conj-aw-mosque"[^\n]+', source)
        self.assertIn("kasra aids pronunciation", kasra_note.group(0))
        question = re.search(r'\{ id: "u3-2024-q-conj-la-wala"[^\n]+', source)
        self.assertIsNotNone(question)
        self.assertIn("(p. 159)", question.group(0))
        lakin_question = re.search(r'\{ id: "u3-2024-q-conj-lakin"[^\n]+', source)
        self.assertIsNotNone(lakin_question)
        self.assertIn("(p. 161)", lakin_question.group(0))
        self.assertIn('"counts": { "examples": 116, "flashcards": 238, "quiz": 94 }', read("data/rules/index.js"))

    def test_unit_three_part_three_polarity_recap_matches_page_162(self) -> None:
        source = read("data/rules/lessons/unit-3-phrases-mastery.js")
        tables = source.split("referenceTables: [", 1)[1].split("}],\n  examples:", 1)[0]
        recap = tables.split('curriculumPartId: "part-3"', 1)[1].split("\n    },", 1)[0]
        self.assertIn("FSTU Arabic (2024), p. 162 recap", recap)
        expected_rows = (
            '["and", "جَاءَ زَيْدٌ وَخَالِدٌ", "Affirmative", "Affirmative"]',
            '["then", "جَاءَ زَيْدٌ فَخَالِدٌ", "Affirmative", "Affirmative"]',
            '["then", "جَاءَ زَيْدٌ ثُمَّ خَالِدٌ", "Affirmative", "Affirmative"]',
            '["either … or", "جَاءَ زَيْدٌ أَوْ خَالِدٌ", "Affirmative", "Affirmative"]',
            '["either … or", "جَاءَ إِمَّا زَيْدٌ وَإِمَّا خَالِدٌ", "Affirmative", "Affirmative"]',
            '["not", "جَاءَ زَيْدٌ لَا خَالِدٌ", "Affirmative", "Negative"]',
            '["neither … nor", "مَا جَاءَ زَيْدٌ وَلَا خَالِدٌ", "Negative", "Negative"]',
            '["neither … nor", "زَيْدٌ لَا قَائِمٌ وَلَا جَالِسٌ", "Negative", "Negative"]',
            '["rather, but", "مَا جَاءَ زَيْدٌ بَلْ خَالِدٌ", "Negative", "Affirmative"]',
            '["rather, but", "مَا جَاءَ زَيْدٌ لَكِنْ خَالِدٌ", "Negative", "Affirmative"]',
        )
        for row in expected_rows:
            self.assertIn(row, recap)
        self.assertEqual(sum(line.startswith("        [") for line in recap.splitlines()), 10)

    def test_unit_two_section_two_p121_exception_and_feminine_agreement_charts_match_source(self) -> None:
        source = read("data/rules/lessons/verbal-additional-rules.js")
        tables = source.split("referenceTables: [", 1)[1].split("],\n  examples", 1)[0]
        self.assertEqual(tables.count('curriculumPartId,'), 2)
        self.assertIn(
            'caption: "FSTU Arabic (2024), Unit 2 Section 2 Part 2, p. 121: distinguishing exclusion from emphasis with إِلَّا."',
            tables,
        )
        for row in (
            '{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Affirmative; group mentioned" }, { arabic: "حَرْفُ اسْتِثْنَاءٍ", english: "Exclusion" }, "Except · governing · following word accusative", { arabic: "جَاءَ الرِّجَالُ إِلَّا زَيْدًا", english: "The men came except Zaid." }',
            '{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Negative; group mentioned" }, { arabic: "حَرْفُ اسْتِثْنَاءٍ", english: "Exclusion" }, "Except · governing · following word accusative", { arabic: "مَا جَاءَ الرِّجَالُ إِلَّا زَيْدًا", english: "The men did not come except Zaid." }',
            '{ arabic: "مُسْتَثْنًى مِنْهُ", english: "Negative; group not mentioned" }, { arabic: "حَرْفُ حَصْرٍ", english: "Emphasis" }, "Only · non-governing · following word varies", { arabic: "مَا جَاءَ إِلَّا زَيْدٌ", english: "Only Zaid came." }',
            '["Correct", "مَا قَامَ إِلَّا فَاطِمَةُ", "The verb remains masculine when a feminine فَاعِل is the point of emphasis after إِلَّا."]',
            '["Incorrect", "مَا قَامَتْ إِلَّا فَاطِمَةُ", "The source marks this feminine verb form as incorrect in the stated pattern."]',
        ):
            self.assertIn(row, tables)
        self.assertIn('className: "slot-matrix"', tables)

        self.assertIn('"What happens to the verb when a feminine فَاعِل is delayed after إِلَّا in the source\'s example?"', source)
        self.assertIn('"verbal-additional-rules-q-10"', source)
        composite = read("data/rules/lessons/verbal-sentence-slots.js")
        self.assertIn("...additionalRules.referenceTables", composite)


    def test_unit_three_part_three_summary_table_and_terminology_match_page_173(self) -> None:
        lesson = read("data/rules/lessons/unit-3-phrases-mastery.js")
        tables = lesson.split("referenceTables: [", 1)[1].split("}],\n  examples:", 1)[0]
        summary = tables.split('caption: "FSTU Arabic (2024), p. 173 Part 3 summary chart."', 1)[1].split("\n    },", 1)[0]
        for row in (
            '["حَرْفُ عَطْف", "Conjunction: وَ، فَ، ثُمَّ، أَوْ، إِمَّا، لَا، وَلَا، بَلْ، لَكِنْ"]',
            '["مَعْطُوف عَلَيْهِ", "The word before the conjunction"]',
            '["مَعْطُوف", "The word after the conjunction; multiple مَعْطُوف agree in iʿrāb"]',
            '["مَفْعُول مَعَهُ", "Simultaneously with the subject; مَنْصُوب"]',
            '["Separated", "مَعْطُوف عَلَيْهِ and مَعْطُوف"]',
            '["Second forms", "خَبَرٌ ثَانٍ and نَعْتٌ ثَانٍ"]',
        ):
            self.assertIn(row, summary)
        conjunction_row = re.search(r'\["حَرْفُ عَطْف", "Conjunction: ([^"]+)"\]', summary)
        self.assertIsNotNone(conjunction_row)
        particles = [particle.strip() for particle in conjunction_row.group(1).split("،")]
        self.assertEqual(particles, ["وَ", "فَ", "ثُمَّ", "أَوْ", "إِمَّا", "لَا", "وَلَا", "بَلْ", "لَكِنْ"])
        terms = read("data/rules/lessons/phrases-2024-expansion.js")
        self.assertIn('["second-naat", "Conjunction Phrases", "Second adjective", "نَعْتٌ ثَانٍ"', terms)
        self.assertIn('sourcePagesFromTermNote = extra => extra.match(/FSTU Arabic, (pp?\\. [\\d, –—-]+)/)?.[1]', terms)
        self.assertIn("FSTU Arabic, pp. 169, 173.", terms)
        term_citation = re.search(r"FSTU Arabic, (pp?\. [\d, –—-]+)", "FSTU Arabic, pp. 169, 173.")
        self.assertIsNotNone(term_citation)
        self.assertEqual(term_citation.group(1), "pp. 169, 173")

    def test_unit_three_part_three_later_teaching_examples_match_pages_164_172(self) -> None:
        source = read("data/rules/lessons/phrases-2024-expansion.js")
        expected = {
            "u3-2024-ex-conj-multiple-printed": ("جَاءَ زَيْدٌ وَخَالِدٌ وَأَحْمَدُ", "Zaid, Khalid and Ahmad came.", 164),
            "u3-2024-ex-conj-separated-slot": ("نَصَرَ أَحْمَدُ فَاطِمَةَ لَا عُثْمَانَ", "Ahmad, not Uthman, helped Fatima.", 165),
            "u3-2024-ex-conj-intertwined": ("جَعَلَ اللَّهُ مُحَمَّدًا ﷺ نَبِيًّا وَالْإِسْلَامَ دِينًا", "Allah made Muhammad ﷺ a prophet and Islam a religion.", 166),
            "u3-2024-ex-conj-second-object-coordinated": ("عَلَّمَ الْمُعَلِّمُ زَيْدًا وَخَالِدًا", "The teacher taught Zaid and Khalid.", 167),
            "u3-2024-ex-conj-second-object": ("عَلَّمَ الْمُعَلِّمُ زَيْدًا الْقُرْآنَ", "The teacher taught Zaid the Quran.", 167),
            "u3-2024-ex-conj-second-khabar-inna": ("إِنَّ اللَّهَ لَعَلِيمٌ حَلِيمٌ", "Indeed, Allah is All-Knowing and Forbearing.", 168),
            "u3-2024-ex-conj-two-khabars": ("اللَّهُ غَفُورٌ رَحِيمٌ", "Allah is Forgiving and Merciful.", 168),
            "u3-2024-ex-conj-khabar-naat": ("اللَّهُ رَبٌّ رَحِيمٌ", "Allah is a merciful Lord.", 168),
            "u3-2024-ex-conj-second-naat": ("يَعْبُدُ النَّاسُ اللَّهَ الرَّحْمَنَ الرَّحِيمَ", "People worship Allah, the All-Merciful, the Compassionate.", 169),
            "u3-2024-ex-conj-maful-maahu": ("جَاءَ زَيْدٌ وَخَالِدًا", "Zaid came with Khalid.", 170),
            "u3-2024-ex-conj-maahu-vs-conjunct": ("جَاءَ زَيْدٌ وَخَالِدٌ", "Zaid and Khalid came.", 170),
            "u3-2024-ex-conj-between-sentences": ("جَاءَ زَيْدٌ وَذَهَبَ عَمْرٌو", "Zaid came and Amr went.", 171),
            "u3-2024-ex-conj-sentence-initial-wa": ("وَقَالَ مُوسَى…", "And Musa said…", 171),
            "u3-2024-ex-conj-shared-subject": ("جَاءَ مُحَمَّدٌ ثُمَّ ذَهَبَ", "Muhammad came and (he) left.", 172),
            "u3-2024-ex-conj-shared-time": ("الْيَوْمَ حَضَرَ مُحَمَّدٌ وَغَابَ أَحْمَدُ", "Today, Muhammad was present and Ahmad was absent.", 172),
            "u3-2024-ex-conj-consequence-fa": ("قَدْ جَاءَ رَمَضَانُ فَيَصُومُ الْمُسْلِمُونَ", "Ramadan has come so the Muslims are fasting.", 172),
        }
        self.assertEqual(len(expected), 16)
        for example_id, (arabic, english, page) in expected.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f"page: {page}", item.group(0))
        self.assertIn('id: "u3-2024-q-conj-separated"', source)
        self.assertIn('id: "u3-2024-q-conj-intertwined"', source)
        self.assertIn('id: "u3-2024-q-conj-second-object"', source)
        self.assertIn('id: "u3-2024-q-conj-khabar-naat"', source)
        self.assertIn('id: "u3-2024-q-conj-consequence-fa"', source)
        self.assertIn('"counts": { "examples": 116, "flashcards": 238, "quiz": 94 }', read("data/rules/index.js"))

    def test_unit_three_dhu_forms_table_and_practice_match_2024_page_184(self) -> None:
        lesson = read("data/rules/lessons/unit-3-phrases-mastery.js")
        tables = lesson.split("referenceTables: [", 1)[1].split("}],\n  examples:", 1)[0]
        self.assertIn('curriculumPartId: "part-5"', tables)
        self.assertIn("FSTU Arabic, 2024, p. 183", tables)
        self.assertIn("The regular ḍamma, fatḥa, and kasra are replaced for easier pronunciation.", tables)
        for row in (
            '["مَرْفُوعٌ · nominative", "وَاو", "أَبُو بَكْرٍ"]',
            '["مَنْصُوبٌ · accusative", "أَلِف", "أَبَا بَكْرٍ"]',
            '["مَجْرُورٌ · genitive", "يَاء", "أَبِي بَكْرٍ"]',
        ):
            self.assertIn(row, tables)
        self.assertIn("FSTU Arabic (2024), p. 184", tables)
        self.assertIn("The و in أُولُوا and أُولَات is written but not pronounced.", tables)
        self.assertIn("two forms of فَم", tables)
        for row in (
            '["مَرْفُوعٌ · nominative", "فَمُ خَالِدٍ", "فُو خَالِدٍ"]',
            '["مَنْصُوبٌ · accusative", "فَمَ خَالِدٍ", "فَا خَالِدٍ"]',
            '["مَجْرُورٌ · genitive", "فَمِ خَالِدٍ", "فِي خَالِدٍ"]',
        ):
            self.assertIn(row, tables)
        for row in (
            '["Masculine", "Singular", "ذُو", "ذَا", "ذِي"]',
            '["Masculine", "Dual", "ذَوَا", "ذَوَيْ", "ذَوَيْ"]',
            '["Masculine", "Plural · ذَوُو / ذَوِي", "ذَوُو", "ذَوِي", "ذَوِي"]',
            '["Masculine", "Plural · أُولُو / أُولِي", "أُولُو", "أُولِي", "أُولِي"]',
            '["Feminine", "Singular", "ذَاتٌ", "ذَاتًا", "ذَاتٍ"]',
            '["Feminine", "Dual", "ذَوَاتَا", "ذَوَاتَيْ", "ذَوَاتَيْ"]',
            '["Feminine", "Plural · ذَوَاتُ / ذَوَاتِ", "ذَوَاتُ", "ذَوَاتِ", "ذَوَاتِ"]',
            '["Feminine", "Plural · أُولَاتُ / أُولَاتِ", "أُولَاتُ", "أُولَاتِ", "أُولَاتِ"]',
        ):
            self.assertIn(row, tables)

        expansion = read("data/rules/lessons/phrases-2024-expansion.js")
        self.assertIn('card("poss-five-nouns", "part-5", "Part 5: Possessive Phrases", "When do الأَسْمَاءُ الْخَمْسَة use the special case markers, and what are they?", "When they are مُضَاف: regular short case vowels are replaced for easier pronunciation by وَاو in the nominative, أَلِف in the accusative, and يَاء in the genitive."', expansion)
        self.assertIn('The regular form keeps م and takes its short case vowel: فَمُ خَالِدٍ, فَمَ خَالِدٍ, فَمِ خَالِدٍ. The special five-noun form drops م and uses و, ا, or ي: فُو خَالِدٍ, فَا خَالِدٍ, فِي خَالِدٍ, respectively.', expansion)
        self.assertIn('card("poss-sentence-slot", "part-5"', expansion)
        self.assertIn('card("poss-dhu-agreement", "part-5", "Part 5: Possessive Phrases", "What are the masculine singular case forms of ذُو in the source table?", "Nominative ذُو, accusative ذَا, and genitive ذِي."', expansion)
        self.assertIn('card("poss-dhu-masculine-number-forms"', expansion)
        self.assertIn('card("poss-dhu-feminine-number-forms"', expansion)
        self.assertIn('card("poss-dhu-silent-waw"', expansion)
        self.assertIn('id: "u3-2024-ex-dhu-wealthy"', expansion)
        self.assertIn('arabic: "ذُو مَالٍ", english: "Wealthy."', expansion)
        self.assertIn('id: "u3-2024-ex-dhu-fruitful"', expansion)
        self.assertIn('arabic: "ذُو ثَمَرٍ", english: "Fruitful; full of fruit."', expansion)
        self.assertIn('id: "u3-2024-q-poss-dhu-silent-waw"', expansion)
        self.assertEqual(len(re.findall(r'card\("poss-dhu-(?:agreement|masculine-number-forms|feminine-number-forms|silent-waw)"', expansion)), 4)
        self.assertIn('"counts": { "examples": 116, "flashcards": 238, "quiz": 94 }', read("data/rules/index.js"))

    def test_unit_three_part_five_examples_and_rules_cover_the_reviewed_pages(self) -> None:
        source = read("data/rules/lessons/phrases-2024-expansion.js")
        expected_cards = (
            'card("poss-mithl-roles"', 'card("poss-mithl-naat"', 'card("poss-mithl-plural"',
            'card("poss-mithl-slot"', 'card("poss-mithl-mutlaq"', 'card("poss-ghayr-translation"',
            'card("poss-ghayr-naat"', 'card("poss-ghayr-slot"', 'card("poss-siwa-complement"',
            'card("poss-ghayr-exclusion"', 'card("poss-ghayr-emphasis"', 'card("poss-akthar"',
        )
        for card in expected_cards:
            self.assertIn(card, source)
        self.assertIn('card("poss-masdar-mutlaq-pattern", "part-5"', source)
        self.assertIn("The source notes this form of iḍāfa on p. 182.", read("data/rules/lessons/unit-3-phrases-mastery.js"))
        expected_examples = {
            "u3-2024-ex-idafa-slot": ("صَامَ الرَّجُلُ يَوْمَ الْجُمُعَةِ.", "The man fasted on Friday/the day of Friday.", 178),
            "u3-2024-ex-mafool-mutlaq-idafa": ("يَدْعُو الْعَبْدُ اللَّهَ دُعَاءَ الْمِسْكِينِ.", "The servant supplicates to Allah like a poor person.", 179),
            "u3-2024-ex-masdar-filaa": ("جَلَسَ الْوَلَدُ جِلْسَةَ قَارِئٍ.", "The boy sat like a reciter.", 179),
            "u3-2024-ex-nested-idafa": ("بَيْتُ أُمِّ صَدِيقِ حَامِدٍ.", "Hamid’s friend’s mother’s house.", 181),
            "u3-2024-ex-mithl-naat": ("زَيْدٌ رَجُلٌ مِثْلُ خَالِدٍ.", "Zaid is a man like Khalid.", 188),
            "u3-2024-ex-amthal-naat": ("بُيُوتٌ أَمْثَالُ الْجِبَالِ.", "Houses like mountains.", 188),
            "u3-2024-ex-mithl-direct-slot": ("رَأَى زَيْدٌ مِثْلَ طَائِرَةٍ.", "Zaid saw (something) like / resembling a plane.", 189),
            "u3-2024-ex-mithl-mutlaq": ("عَدَلَ عُمَرُ مِثْلَ أَبِي بَكْرٍ.", "Omar was fair like / as Abu Bakr.", 190),
            "u3-2024-ex-mithl-unequal-case": ("جَلَسَ رَجُلٌ مِثْلَ خَالِدٍ", "A man sat like Khalid.", 190),
            "u3-2024-ex-ghayr-adjective": ("غَيْرُ صَحِيحٍ", "Incorrect.", 191),
            "u3-2024-ex-ghayr-truthful": ("الرَّجُلُ غَيْرُ صَادِقٍ.", "The man is untruthful / not truthful.", 191),
            "u3-2024-ex-ghayr-other-than": ("إِلَهٌ غَيْرُ اللهِ", "A deity other than Allah.", 191),
            "u3-2024-ex-siwa-other-than": ("أَحَدٌ سِوَى اللهِ", "Anyone other than Allah.", 192),
            "u3-2024-ex-ghayr-direct-slot": ("هَذَا الْمَاءُ غَيْرُ كَثِيرٍ.", "This water is not a lot.", 193),
            "u3-2024-ex-ghayr-exclusion": ("جَاءَ الْأَوْلَادُ غَيْرَ زَيْدٍ.", "The children came except Zaid.", 194),
            "u3-2024-ex-ghayr-emphasis": ("مَا جَاءَ غَيْرُ زَيْدٍ.", "No one other than Zaid came. / Only Zaid came.", 194),
            "u3-2024-ex-akthar": ("لَا يَشْكُرُ أَكْثَرُ النَّاسِ.", "Most people are not grateful.", 195),
        }
        for example_id, (arabic, english, page) in expected_examples.items():
            item = re.search(r'\{ id: "' + re.escape(example_id) + r'"[^\n]+', source)
            self.assertIsNotNone(item, example_id)
            self.assertIn(f'arabic: "{arabic}"', item.group(0))
            self.assertIn(f'english: "{english}"', item.group(0))
            self.assertIn(f'page: {page}', item.group(0))
        self.assertIn('When no نَكِرَة precedes it, or when a preceding نَكِرَة does not agree with مِثْل in إِعْرَاب.', source)
        self.assertIn('a preceding نَكِرَة does not agree with مِثْل in إِعْرَاب', source)
        for quiz_id, page in (
            ("u3-2024-q-poss-nontabic", 176), ("u3-2024-q-poss-definiteness", 176),
            ("u3-2024-q-poss-translation", 177), ("u3-2024-q-poss-slot", 178),
            ("u3-2024-q-poss-masdar-pattern", 179),
            ("u3-2024-q-poss-nested", 181), ("u3-2024-q-poss-noon", 182),
        ):
            question = re.search(r'\{ id: "' + re.escape(quiz_id) + r'"[^\n]+', source)
            self.assertIsNotNone(question, quiz_id)
            self.assertIn(f"p. {page}", question.group(0))

        core = read("data/rules/lessons/unit-3-phrases-mastery.js")
        for card_id, page in (("poss-definition", 176), ("poss-translation", 177), ("poss-nested", 181), ("poss-noon", 182)):
            self.assertIn(f'"{card_id}": {page}', core)
        self.assertIn('card("poss-sentence-slot", "part-5"', source)
        sentence_slot_card = re.search(r'card\("poss-sentence-slot"[^\n]+', source)
        self.assertIsNotNone(sentence_slot_card)
        self.assertIn(", 178)", sentence_slot_card.group(0))
        self.assertIn('card("poss-mafool-mutlaq-recap", "part-5"', source)
        recap_card = re.search(r'card\("poss-mafool-mutlaq-recap"[^\n]+', source)
        self.assertIsNotNone(recap_card)
        self.assertIn(", 180)", recap_card.group(0))
        recap_quiz = re.search(r'\{ id: "u3-2024-q-poss-mutlaq-recap"[^\n]+', source)
        self.assertIsNotNone(recap_quiz)
        self.assertIn("p. 180", recap_quiz.group(0))
        tables = core.split("referenceTables: [", 1)[1].split("}],\n  examples:", 1)[0]
        recap_table = tables.split('caption: "The FSTU Arabic (2024) p. 180 recap', 1)[1].split("\n    },", 1)[0]
        self.assertEqual(sum(line.startswith("        [") for line in recap_table.splitlines()), 3)
        for row in (
            '["مَصْدَرٌ on its own", "Emphasis"]',
            '["مَصْدَرٌ with a نَعْتٌ", "Description of the verb"]',
            '["مَصْدَرٌ with a مُضَاف إِلَيْهِ", "Comparison"]',
        ):
            self.assertIn(row, recap_table)
        self.assertIn('"masdar-mafool-mutlaq", "Possessive Phrases", "Verbal noun", "مَصْدَرٌ"', source)
        self.assertIn('id === "mafool-mutlaq" ? "pp. 144, 179"', source)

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

    def test_unit_one_non_diptote_classes_match_checked_pages(self) -> None:
        source = read("data/rules/lessons/word-foundations.js")
        expected_source_points = (
            "Which five name classes does the source list as غَيْرُ مُنْصَرِف?",
            "Non-Arabic names; feminine names (including masculine names ending in ة); names on a verb pattern; names on فُعَل; and names ending in ان.",
            "نُوحٌ، شُعَيْبٌ، هُودٌ، صَالِحٌ، لُوطٌ، مُحَمَّدٌ.",
            "قَرَاطِيس، مَدَارِس، أَشْيَاء، عُلَمَاء، أَنْبِيَاء.",
            "أَفْعَل and فَعْلَان, with examples أَحْمَر and غَضْبَان.",
            "غَيْرُ مُنْصَرِف: ḍamma / fatḥa / fatḥa",
        )
        for source_point in expected_source_points:
            self.assertIn(source_point, source)

        mnemonic_card = (
            '"Which five fully vowelled names does the source\'s p. 28 mnemonic use, and what does each recall?"',
            "إِبْرَاهِيمُ (the Prophet's great-grandfather), آمِنَةُ (his mother), أَحْمَدُ (his name), عُمَرُ (the second Khalif), and عُثْمَانُ (the third Khalif).",
            "The source uses these names, in order, to recall its five listed non-diptote name classes.",
            '"Which sequence reproduces the five names in the source\'s p. 28 reminder?"',
            '"28"]',
        )
        for source_point in mnemonic_card:
            self.assertIn(source_point, source)
        self.assertIn("إِبْرَاهِيمُ، آمِنَةُ / حَمْزَةُ، أَحْمَدُ، عُمَرُ, and عُثْمَانُ", source)
        self.assertIn("نُوحٌ، شُعَيْبٌ، هُودٌ، صَالِحٌ، لُوطٌ، مُحَمَّدٌ.", source)

    def test_unit_one_page_29_name_table_is_complete_and_reuses_ids(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        table_section = lesson.split("referenceTables: [", 1)[1].split('className: "word-foundations-p30-irab-table"', 1)[0]
        row_arrays = re.findall(r"rows: \[(.*?)\n      \]", table_section, re.S)
        actual_rows = [
            row
            for rows in row_arrays
            for row in re.findall(r'\["([^\"]+)",\s*"([^\"]+)"\]', rows)
        ]
        actual_arabic = [arabic for arabic, _ in actual_rows]
        expected_arabic = {
            "بِلَالٌ", "سَعِيدٌ", "عَمَّارٌ", "جَعْفَرٌ", "شُعَيْبٌ", "عَمْرٌو", "خَالِدٌ", "عَامِرٌ", "لُوطٌ",
            "خَبَّابٌ", "عَبَّاسٌ", "مُصْعَبٌ", "زُبَيْرٌ", "عَزِيزٌ", "نُوحٌ",
            "إِبْلِيسُ", "آدَمُ", "زَمْزَمُ", "عُمَرُ", "هَارُونُ", "إِدْرِيسُ", "جِبْرِيلُ", "سُلَيْمَانُ",
            "عِمْرَانُ", "هَامَانُ", "أُسَامَةُ", "حُذَيْفَةُ", "فِرْعَوْنُ", "يَعْقُوبُ", "إِلْيَاسُ", "حَمْزَةُ",
            "طَلْحَةُ", "لُقْمَانُ", "يُوسُفُ", "أَيُّوبُ", "دَاوُودُ", "عُبَيْدَةُ", "مِيكَائِيلُ", "يُونُسُ",
            "أَسْمَاءُ", "خَدِيجَةُ", "سَوْدَةُ", "أُمَامَةُ", "خَوْلَةُ", "فَاطِمَةُ", "جُوَيْرِيَةُ", "رُقَيَّةُ",
            "مَارِيَةُ", "حَفْصَةُ", "زَيْنَبُ", "مَرْيَمُ", "حَمْنَةُ", "سُمَيَّةُ", "نُسَيْبَةُ",
        }
        self.assertEqual(len(actual_rows), 55)
        self.assertEqual(set(actual_arabic), expected_arabic)
        self.assertEqual(Counter(actual_arabic).most_common(1), [("سُلَيْمَانُ", 2)])

        mapped_section = vocabulary.split("const additionalUnit1Page29NameTableReferences = {", 1)[1].split("};", 1)[0]
        mapped_ids = set(re.findall(r'"([^\"]+)":\s*"(?:masculine|feminine) ', mapped_section))
        source_card_ids = set(re.findall(r'card\("([^\"]+)"', vocabulary))
        self.assertEqual(len(mapped_ids), 54)
        self.assertTrue(mapped_ids <= source_card_ids)
        self.assertEqual(len(re.findall(r'card\("u1n-p29-[^\"]+"', vocabulary)), 34)
        self.assertIn("The table gives no English gloss; the English name identification is course-provided.", vocabulary)
        for table_class in (
            "word-foundations-p29-masculine-munsarif-table",
            "word-foundations-p29-masculine-diptote-table",
            "word-foundations-p29-feminine-diptote-table",
        ):
            self.assertIn(table_class, lesson)
        self.assertIn('arabic: "مَرَرْتُ بِعُمَرَ."', lesson)
        self.assertIn("word-foundations-ex-21", lesson)
        self.assertEqual(len(re.findall(r'\["part-1", "(?:Which name appears|Why does the source chart write)', lesson)), 4)

    def test_unit_one_page_30_noun_irab_table_matches_printed_chart(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        table_section = lesson.split('className: "word-foundations-p30-irab-table"', 1)[1].split('className: "word-foundations-p31-noun-summary-table"', 1)[0]
        row_arrays = re.findall(r"rows: \[(.*?)\n      \]", table_section, re.S)
        actual_rows = [
            row
            for rows in row_arrays
            for row in re.findall(r'\["([^\"]+)",\s*"([^\"]+)",\s*"([^\"]+)",\s*"([^\"]+)"\]', rows)
        ]
        self.assertEqual(len(actual_rows), 7)
        self.assertEqual(
            actual_rows,
            [
                ("الْمُفْرَدُ", "ضَمَّةٌ · كِتَابٌ", "فَتْحَةٌ · كِتَابًا", "كَسْرَةٌ · كِتَابٍ"),
                ("الْجَمْعُ الْمُكَسَّرُ", "ضَمَّةٌ · كُتُبٌ", "فَتْحَةٌ · كُتُبًا", "كَسْرَةٌ · كُتُبٍ"),
                ("الْمُثَنَّى", "أَلِفٌ · مُسْلِمَانِ", "يَاءٌ · مُسْلِمَيْنِ", "يَاءٌ · مُسْلِمَيْنِ"),
                ("جَمْعُ الْمُذَكَّرِ السَّالِمُ", "وَاوٌ · مُسْلِمُونَ", "يَاءٌ · مُسْلِمِينَ", "يَاءٌ · مُسْلِمِينَ"),
                ("جَمْعُ الْمُؤَنَّثِ السَّالِمُ", "ضَمَّةٌ (ات) · مُسْلِمَاتٌ", "كَسْرَةٌ (ات) · مُسْلِمَاتٍ", "كَسْرَةٌ (ات) · مُسْلِمَاتٍ"),
                ("غَيْرُ مُنْصَرِفٍ", "ضَمَّةٌ · إِبْرَاهِيمُ، أَنْبِيَاءُ", "فَتْحَةٌ · إِبْرَاهِيمَ، أَنْبِيَاءَ", "فَتْحَةٌ · إِبْرَاهِيمَ، أَنْبِيَاءَ"),
                ("مَبْنِيٌّ", "Unchanged · هَذَا", "Unchanged · هَذَا", "Unchanged · هَذَا"),
            ],
        )
        self.assertIn("FSTU Arabic (2024), Unit 1 Part 1, p. 30", table_section)

    def test_unit_one_page_30_exercise_8_maps_all_forms_to_canonical_cards(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        mapped_section = vocabulary.split("const additionalUnit1Page30Exercise8References = {", 1)[1].split("};", 1)[0]
        actual_forms = {
            int(item): form
            for item, form in re.findall(r'\{ item: (\d+), form: "([^\"]+)" \}', mapped_section)
        }
        expected_forms = {
            1: "عَبْدٌ", 2: "الْعَبْدُ", 3: "عَبِيدٌ", 4: "الْعِبَادُ",
            5: "عِبَادًا", 6: "الْعِبَادِ", 7: "عَبْدَانِ", 8: "الْعَبْدَيْنِ",
            9: "مُسْلِمُونَ", 10: "الْمُسْلِمِينَ", 11: "مُؤْمِنَاتٌ", 12: "الْمُؤْمِنَاتِ",
            13: "إِبْرَاهِيمُ", 14: "إِسْمَاعِيلَ", 15: "أَنْبِيَاءُ", 16: "أَنْبِيَاءَ",
        }
        self.assertEqual(actual_forms, expected_forms)
        mapped_ids = set(re.findall(r'^\s*"([^\"]+)": \[', mapped_section, re.M))
        source_card_ids = set(re.findall(r'card\("([^\"]+)"', vocabulary))
        self.assertEqual(len(mapped_ids), 7)
        self.assertTrue(mapped_ids <= source_card_ids)
        self.assertIn("The exercise gives no English gloss; existing canonical vocabulary IDs are reused.", vocabulary)
        self.assertIn("This card retains its separately sourced p. 70 form الْعَبِيدُ and gloss; p. 30 has the non-definite form عَبِيدٌ.", vocabulary)

    def test_unit_one_page_31_noun_summary_matches_printed_categories_and_examples(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        table_section = lesson.split('className: "word-foundations-p31-noun-summary-table"', 1)[1].split("\n    }\n  ],\n  terminologyCards", 1)[0]
        row_arrays = re.findall(r"rows: \[(.*?)\n      \]", table_section, re.S)
        actual_rows = [
            row
            for rows in row_arrays
            for row in re.findall(r'\["([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"\]', rows)
        ]
        self.assertEqual(
            actual_rows,
            [
                ("Word class", "Word", "كَلِمَةٌ", "Noun · اِسْمٌ"),
                ("Characteristic 1 · Definiteness", "Definite", "مَعْرِفَةٌ", "“The”; Name, الـ"),
                ("Characteristic 1 · Definiteness", "Indefinite", "نَكِرَةٌ", "“A”; تَنْوِينٌ"),
                ("Characteristic 2 · Gender", "Masculine", "مُذَكَّرٌ", "رَجُلٌ"),
                ("Characteristic 2 · Gender", "Feminine", "مُؤَنَّثٌ", "Natural Gender · أُمٌّ; Grammatical Sign (ة) · جَنَّةٌ; Arabic Usage · أَرْضٌ"),
                ("Characteristic 3 · Number", "Singular", "مُفْرَدٌ", "مُسْلِمٌ، مُسْلِمَةٌ"),
                ("Characteristic 3 · Number", "Dual", "مُثَنَّى", "مُسْلِمَانِ، مُسْلِمَتَانِ"),
                ("Characteristic 3 · Number", "Plural · sound masculine", "جَمْعٌ سَالِمٌ · مُذَكَّرٌ", "مُسْلِمُونَ"),
                ("Characteristic 3 · Number", "Plural · sound feminine", "جَمْعٌ سَالِمٌ · مُؤَنَّثٌ", "مُسْلِمَاتٌ"),
                ("Characteristic 3 · Number", "Plural · broken", "جَمْعٌ مُكَسَّرٌ", "رِجَالٌ، نِسَاءٌ"),
                ("Characteristic 4 · Grammatical States", "Declinable nouns", "مُعْرَبٌ", "Singular; broken plural; dual; sound masculine/feminine plurals; غَيْرُ مُنْصَرِفٍ"),
                ("Characteristic 4 · Grammatical States", "Non-declinable nouns", "مَبْنِيٌّ", "Unchanged"),
            ],
        )
        self.assertIn("FSTU Arabic (2024), Unit 1 Part 1, p. 31", table_section)

    def test_unit_one_page_31_noun_examples_reuse_canonical_vocabulary_ids(self) -> None:
        vocabulary = read("data/fstu-arabic-vocabulary.js")
        mapped_section = vocabulary.split("const additionalUnit1Page31NounSummaryReferences = {", 1)[1].split("};", 1)[0]
        actual_forms = {
            card_id: re.findall(r'"([^"]+)"', forms)
            for card_id, forms in re.findall(r'"([^"]+)": \[([^\]]*)\]', mapped_section)
        }
        self.assertEqual(
            actual_forms,
            {
                "u1n-man": ["رَجُلٌ", "رِجَالٌ"],
                "u1n-mother": ["أُمٌّ"],
                "u1n-garden-heaven": ["جَنَّةٌ"],
                "u1n-earth": ["أَرْضٌ"],
                "u1n-woman": ["نِسَاءٌ"],
                "u1n-muslim": ["مُسْلِمٌ", "مُسْلِمَةٌ", "مُسْلِمَانِ", "مُسْلِمَتَانِ", "مُسْلِمُونَ", "مُسْلِمَاتٌ"],
            },
        )
        source_card_ids = set(re.findall(r'card\("([^"]+)"', vocabulary))
        self.assertTrue(set(actual_forms) <= source_card_ids)
        self.assertEqual(len(set(actual_forms)), 6)
        self.assertIn("noun summary, p. 31", vocabulary)

    def test_unit_one_pages_35_to_45_reference_tables_match_source(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        expected_tables = {
            "word-foundations-p35-verb-irab-table": (
                ["Verb", "مَرْفُوعٌ · Sign", "مَرْفُوعٌ · Example", "مَنْصُوبٌ · Sign", "مَنْصُوبٌ · Example", "مَجْزُومٌ · Sign", "مَجْزُومٌ · Example"],
                [
                    ("الْفِعْلُ الْمَاضِي", "*", "*", "*", "*", "*", "*"),
                    ("الْفِعْلُ الْمُضَارِعُ", "ضَمَّةٌ", "يَفْعَلُ", "فَتْحَةٌ", "يَفْعَلَ", "سُكُونٌ", "يَفْعَلْ"),
                    ("فِعْلُ الْأَمْرِ", "*", "*", "*", "*", "سُكُونٌ", "اِفْعَلْ"),
                ],
                "Unit 1 Part 2, p. 35",
            ),
            "word-foundations-p39-negative-summary-table": (
                ["Polarity", "Particle", "Following verb", "Time", "Printed example", "Source translation"],
                [
                    ("Affirmative · مُثْبَتٌ", "—", "—", "Past", "ذَهَبَ زَيْدٌ", "—"),
                    ("Negative · مَنْفِيٌّ", "لَمْ", "الْمُضَارِعُ (مَجْزُومٌ)", "Past", "لَمْ يَذْهَبْ زَيْدٌ", "Zaid did not go."),
                    ("Negative · مَنْفِيٌّ", "مَا", "الْمَاضِي", "Past", "مَا ذَهَبَ زَيْدٌ", "Zaid did not go."),
                    ("Negative · مَنْفِيٌّ", "مَا", "الْمُضَارِعُ", "Present", "مَا يَذْهَبُ زَيْدٌ", "Zaid is not going. / Zaid does not go."),
                    ("Negative · مَنْفِيٌّ", "لَا", "الْمُضَارِعُ", "Present / Future", "لَا يَذْهَبُ زَيْدٌ", "Zaid will not go."),
                    ("Negative · مَنْفِيٌّ", "لَنْ", "الْمُضَارِعُ (مَنْصُوبٌ)", "Future", "لَنْ يَذْهَبَ زَيْدٌ", "Zaid will not go."),
                ],
                "Unit 1 Part 2, p. 39",
            ),
            "word-foundations-p40-gender-forms-table": (
                ["Gender", "الْمَاضِي", "الْمُضَارِعُ"],
                [("مُذَكَّرٌ", "فَعَلَ", "يَفْعَلُ"), ("مُؤَنَّثٌ", "فَعَلَتْ", "تَفْعَلُ")],
                "Unit 1 Part 2, p. 40",
            ),
            "word-foundations-p42-passive-past-table": (
                ["Active الْمَاضِي", "Passive الْمَاضِي"],
                [("بَعَثَ", "بُعِثَ"), ("أَنْزَلَ", "أُنْزِلَ"), ("اِسْتَغْفَرَ", "اُسْتُغْفِرَ")],
                "Unit 1 Part 2, p. 42",
            ),
            "word-foundations-p43-passive-imperfect-table": (
                ["Active الْمُضَارِعُ", "Passive الْمُضَارِعُ"],
                [("يَبْعَثُ", "يُبْعَثُ"), ("يَنْزِلُ", "يُنْزَلُ"), ("يَسْتَغْفِرُ", "يُسْتَغْفَرُ")],
                "Unit 1 Part 2, p. 43",
            ),
            "word-foundations-p44-passive-translation-table": (
                ["Tense", "Active Voice", "Passive Voice"],
                [
                    ("Past · الْمَاضِي", "The thief stole the bike.", "The bike was stolen."),
                    ("Present Habitual · الْمُضَارِعُ", "The thief steals the bike.", "The bike is stolen."),
                    ("Present Continuous · الْمُضَارِعُ", "The thief is stealing the bike.", "The bike is being stolen."),
                    ("Future · الْمُضَارِعُ", "The thief will steal the bike.", "The bike will be stolen."),
                ],
                "Unit 1 Part 2, p. 44",
            ),
            "word-foundations-p45-verb-summary-table": (
                ["Characteristic", "Source grouping / particle", "Printed Arabic label(s)", "English use shown", "Printed Arabic example"],
                [
                    ("Word class", "Source heading", "كَلِمَةٌ", "Word", "—"),
                    ("Word class", "Source heading", "فِعْلٌ", "Verb", "—"),
                    ("Tense", "Past", "الْمَاضِي", "Past · Zaid went", "ذَهَبَ زَيْدٌ"),
                    ("Tense", "Present habitual", "الْمُضَارِعُ", "Present Habitual · Zaid goes", "يَذْهَبُ زَيْدٌ"),
                    ("Tense", "Present continuous", "الْمُضَارِعُ", "Present Continuous · Zaid is going", "يَذْهَبُ زَيْدٌ"),
                    ("Tense", "Future", "الْمُضَارِعُ", "Future · Zaid will go", "يَذْهَبُ زَيْدٌ"),
                    ("Tense", "Imperative", "الْأَمْرُ", "Imperative · Go", "اِذْهَبْ"),
                    ("Iʿrāb", "Past", "الْمَاضِي", "مَبْنِيٌّ", "—"),
                    ("Iʿrāb", "Present / imperative", "الْمُضَارِعُ / الْأَمْرُ · مُعْرَبٌ", "مَرْفُوعٌ / مَنْصُوبٌ / مَجْزُومٌ", "—"),
                    ("Affirmative / negative", "Affirmative", "مُثْبَتٌ", "Affirmative", "ذَهَبَ زَيْدٌ"),
                    ("Affirmative / negative", "Negative · لَمْ", "لَمْ · الْمُضَارِعُ (مَجْزُومٌ)", "Past", "لَمْ يَذْهَبْ زَيْدٌ"),
                    ("Affirmative / negative", "Negative · مَا", "مَا · الْمَاضِي", "Past", "مَا ذَهَبَ زَيْدٌ"),
                    ("Affirmative / negative", "Negative · مَا", "مَا · الْمُضَارِعُ", "Present", "مَا يَذْهَبُ زَيْدٌ"),
                    ("Affirmative / negative", "Negative · لَا", "لَا · الْمُضَارِعُ", "Present / Future", "لَا يَذْهَبُ زَيْدٌ"),
                    ("Affirmative / negative", "Negative · لَنْ", "لَنْ · الْمُضَارِعُ (مَنْصُوبٌ)", "Future", "لَنْ يَذْهَبَ زَيْدٌ"),
                    ("Gender", "Masculine", "مُذَكَّرٌ", "—", "الْمَاضِي: فَعَلَ · الْمُضَارِعُ: يَفْعَلُ"),
                    ("Gender", "Feminine", "مُؤَنَّثٌ", "—", "الْمَاضِي: فَعَلَتْ · الْمُضَارِعُ: تَفْعَلُ"),
                    ("Voice", "Active", "فِعْلٌ مَعْلُومٌ", "—", "الْمَاضِي: فَعَلَ · الْمُضَارِعُ: يَفْعَلُ"),
                    ("Voice", "Passive", "فِعْلٌ مَجْهُولٌ", "—", "الْمَاضِي: فُعِلَ · الْمُضَارِعُ: يُفْعَلُ"),
                ],
                "Unit 1 Part 2, p. 45",
            ),
        }
        for class_name, (headers, expected_rows, source) in expected_tables.items():
            start = lesson.index(f'className: "{class_name}"')
            end = lesson.find("\n    },", start)
            if end == -1:
                end = lesson.index("\n    }\n  ],\n  terminologyCards", start)
            table = lesson[start:end]
            self.assertIn(f"FSTU Arabic (2024), {source}", table, class_name)
            self.assertIn(f"headers: {headers!r}".replace("'", '"'), table, class_name)
            actual_rows = [
                tuple(re.findall(r'"([^"]*)"', row))
                for row in re.findall(r'\[([^\[\]]+)\]', table)
                if '"' in row
            ][-len(expected_rows):]
            self.assertEqual(actual_rows, expected_rows, class_name)

        summary = lesson.split('className: "word-foundations-p45-verb-summary-table"', 1)[1]
        self.assertIn("apparent source discrepancy", summary)
        self.assertIn("p. 35 treatment says فِعْلُ الْأَمْر occurs only in مَجْزُومٌ", summary)
        self.assertIn("What discrepancy should students notice between the detailed imperative iʿrāb on p. 35 and the verb summary on p. 45?", lesson)

    def test_unit_one_page_55_derived_noun_summary_table_matches_source(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        start = lesson.index('className: "word-foundations-p55-derived-noun-summary-table"')
        end = lesson.index("\n    }", start)
        table = lesson[start:end]
        self.assertIn("FSTU Arabic (2024), p. 55", table)
        self.assertIn(
            'headers: ["Source group", "Arabic term", "Form class", "Printed English label", "Printed Arabic form or example"]',
            table,
        )
        expected_rows = [
            ("Types of Nouns", "مَصْدَرٌ", "Infinitive", "to ask", "سُؤَالٌ"),
            ("Types of Nouns", "مَصْدَرٌ", "Gerund", "asking", ""),
            ("Types of Nouns", "مَصْدَرٌ", "Verbal Noun", "question", "سُؤَالٌ ج أَسْئِلَةٌ"),
            ("الْمُشْتَقَّاتُ", "اِسْمُ الْفَاعِلِ", "Three-Letter", "Nouns · Adjectives", "رَازِقٌ"),
            ("الْمُشْتَقَّاتُ", "اِسْمُ الْفَاعِلِ", "Four- Five-Letter", "Nouns · Adjectives", "مُنْذِرٌ"),
            ("الْمُشْتَقَّاتُ", "اِسْمُ الْمَفْعُولِ", "Three-Letter", "Nouns · Adjectives", "مَرْزُوقٌ"),
            ("الْمُشْتَقَّاتُ", "اِسْمُ الْمَفْعُولِ", "Four- Five-Letter", "Nouns · Adjectives", "مُنْذَرٌ"),
            ("الْمُشْتَقَّاتُ", "الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ", "—", "Nouns · Adjectives", "فَعِيلٌ، فَعُولٌ، فَعْلَانُ، فَعَّالٌ"),
            ("الْمُشْتَقَّاتُ", "اِسْمُ التَّفْضِيلِ", "—", "Comparative -er · Superlative -est", "أَفْعَلُ"),
        ]
        actual_rows = [
            tuple(re.findall(r'"([^"]*)"', row))
            for row in re.findall(r'\[([^\[\]]+)\]', table)
            if '"' in row and not row.lstrip().startswith('"Source group"')
        ]
        self.assertEqual(actual_rows, expected_rows)

    def test_unit_one_page_56_all_key_term_pairs_match_source(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        start = lesson.index('className: "word-foundations-p56-key-terms-table"')
        end = lesson.index("\n    }", start)
        table = lesson[start:end]
        self.assertIn("FSTU Arabic (2024), Unit 1 Summary, p. 56", table)
        expected_pairs = [
            ("word", "كَلِمَة ج كَلِمَات"),
            ("noun", "اِسْم ج أَسْمَاء"),
            ("verb", "فِعْل ج أَفْعَال"),
            ("particle", "حَرْف ج حُرُوف"),
            ("definite noun", "مَعْرِفَة ج مَعَارِف"),
            ("indefinite noun", "نَكِرَة ج نَكِرَات"),
            ("double harakah", "تَنْوِينٌ"),
            ("masculine", "مُذَكَّرٌ"),
            ("feminine", "مُؤَنَّثٌ"),
            ("round taa", "التَّاءُ الْمَرْبُوطَةُ"),
            ("open taa", "التَّاءُ الْمَفْتُوحَةُ"),
            ("singular", "مُفْرَدٌ"),
            ("dual", "مُثَنَّى"),
            ("plural", "جَمْعٌ"),
            ("regular plural", "جَمْعٌ سَالِمٌ"),
            ("irregular plural", "جَمْعٌ مُكَسَّرٌ"),
            ("state", "إِعْرَابٌ"),
            ("a state of a noun and verb", "مَرْفُوعٌ"),
            ("a state of a noun and verb", "مَنْصُوبٌ"),
            ("a state of a noun", "مَجْرُورٌ"),
            ("a state of a verb", "مَجْزُومٌ"),
            ("non-declinable", "مَبْنِيٌّ"),
            ("declinable", "مُعْرَبٌ"),
            ("noun without تَنْوِين", "غَيْرُ مُنْصَرِفٍ"),
            ("past tense", "مَاضٍ"),
            ("present or future", "مُضَارِعٌ"),
            ("imperative", "أَمْرٌ"),
            ("affirmative", "مُثْبَتٌ"),
            ("negative", "مَنْفِيٌّ"),
            ("negative particle", "حَرْفُ نَفْيٍ"),
            ("active voice", "فِعْلٌ مَعْلُومٌ"),
            ("passive voice", "فِعْلٌ مَجْهُولٌ"),
            ("governing particle", "عَامِلٌ"),
            ("non-governing particle", "غَيْرُ عَامِلٍ"),
        ]
        actual_pairs = [
            tuple(re.findall(r'"([^"]*)"', row))
            for row in re.findall(r'\[([^\[\]]+)\]', table)
            if '"' in row and not row.lstrip().startswith('"Printed English key term"')
        ]
        self.assertEqual(len(actual_pairs), 34)
        self.assertEqual(actual_pairs, expected_pairs)

    def test_unit_one_page_56_terms_resolve_to_existing_terminology_cards(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        topic_source = lesson.split("const terminologyTopics = [", 1)[1].split("\n];", 1)[0]
        lesson_terms = re.findall(
            r'\["([^\"]*)", "([^\"]*)", "([^\"]*)", "([^\"]*)", "([^\"]*)"\]',
            topic_source,
        )
        global_terminology = read("data/terminology.js")
        global_terms = re.findall(r'"arabic"\s*:\s*"([^"]+)"', global_terminology)
        normalized_terms = {
            re.sub(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]", "", form)
            for form in [*(entry[3] for entry in lesson_terms), *global_terms]
        }

        table = lesson.split('className: "word-foundations-p56-key-terms-table"', 1)[1].split("\n    }", 1)[0]
        pairs = [
            re.findall(r'"([^"]*)"', row)
            for row in re.findall(r'\[([^\[\]]+)\]', table)
            if '"' in row and not row.lstrip().startswith('"Printed English key term"')
        ]
        self.assertEqual(len(pairs), 34)
        for english, printed_arabic in pairs:
            core_form = re.split(r"\s+ج\s+", printed_arabic)[0]
            normalized_form = re.sub(r"[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]", "", core_form)
            self.assertTrue(
                any(term == normalized_form or term in normalized_form or normalized_form in term for term in normalized_terms),
                f"p. 56 term lacks an existing terminology record: {english} / {printed_arabic}",
            )

    def test_unit_one_page_36_weak_imperfect_examples_match_source(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        self.assertIn(
            "The weak middle letter is omitted: لَمْ يَقُومْ → لَمْ يَقُمْ.",
            lesson,
        )
        self.assertIn(
            "The final weak letter is omitted: لَمْ يُعْطِي → لَمْ يُعْطِ.",
            lesson,
        )
        self.assertIn("changes لَمْ يَقُومْ to لَمْ يَقُمْ", lesson)
        self.assertIn("changes لَمْ يُعْطِي to لَمْ يُعْطِ", lesson)

    def test_unit_one_page_41_active_and_passive_source_examples(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        examples = lesson.split("const examples = [", 1)[1].split("\n];\n\nconst quizTopics", 1)[0]
        expected = {
            "word-foundations-ex-32": (
                "عَرَفَ الرَّجُلُ الْوَلَدَ",
                "The man recognised the boy.",
                "Active verb",
            ),
            "word-foundations-ex-33": (
                "عُرِفَ الْوَلَدُ",
                "The boy was recognised.",
                "Passive verb",
            ),
        }
        for example_id, (arabic, english, role) in expected.items():
            match = re.search(
                r'\{\s*id: "' + re.escape(example_id) + r'".*?(?=\n  \{|\n\];|$)', examples, re.S
            )
            self.assertIsNotNone(match, example_id)
            record = match.group(0)
            self.assertIn(f'arabic: "{arabic}"', record)
            self.assertIn(f'english: "{english}"', record)
            self.assertIn('page: 41', record)
            self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 1 Part 2, p. 41."', record)
            self.assertIn(f'role: "{role}"', record)

    def test_unit_one_page_33_printed_tense_examples_are_source_mapped(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        examples = lesson.split("const examples = [", 1)[1].split("\n];\n\nconst quizTopics", 1)[0]
        expected = {
            "word-foundations-ex-5": ("ذَهَبَ زَيْدٌ", "Zaid went."),
            "word-foundations-ex-35": ("يَذْهَبُ زَيْدٌ", "Zaid goes. / Zaid is going. / Zaid will go."),
            "word-foundations-ex-36": ("اِذْهَبْ", "Go."),
        }
        for example_id, (arabic, english) in expected.items():
            match = re.search(
                r'\{\s*id: "' + re.escape(example_id) + r'".*?(?=\n  \{|\n\];|$)', examples, re.S
            )
            self.assertIsNotNone(match, example_id)
            record = match.group(0)
            self.assertIn(f'arabic: "{arabic}"', record)
            self.assertIn(f'english: "{english}"', record)
            self.assertIn("page: 33", record)
            self.assertIn('sourceReference: "FSTU Arabic (2024), Unit 1 Part 2, p. 33."', record)

    def test_unit_one_pages_38_to_39_negative_meanings_and_sources(self) -> None:
        lesson = read("data/rules/lessons/word-foundations.js")
        examples = lesson.split("const examples = [", 1)[1].split("\n];\n\nconst quizTopics", 1)[0]
        expected = {
            "word-foundations-ex-17": ("مَا ذَهَبَ زَيْدٌ", "Zaid did not go.", "p. 38"),
            "word-foundations-ex-18": ("لَمْ يَذْهَبْ زَيْدٌ", "Zaid did not go.", "p. 38"),
            "word-foundations-ex-19": (
                "لَا يَذْهَبُ زَيْدٌ",
                "Zaid does not go / Zaid is not going / Zaid will not go.",
                "pp. 38–39",
            ),
            "word-foundations-ex-20": (
                "مَا يَذْهَبُ زَيْدٌ",
                "Zaid is not going / Zaid does not go.",
                "p. 38",
            ),
            "word-foundations-ex-34": ("لَنْ يَذْهَبَ زَيْدٌ", "Zaid will not go.", "p. 38"),
        }
        for example_id, (arabic, english, source_page) in expected.items():
            match = re.search(
                r'\{\s*id: "' + re.escape(example_id) + r'".*?(?=\n  \{|\n\];|$)', examples, re.S
            )
            self.assertIsNotNone(match, example_id)
            record = match.group(0)
            self.assertIn(f'arabic: "{arabic}"', record)
            self.assertIn(f'english: "{english}"', record)
            self.assertIn(source_page, record)


if __name__ == "__main__":
    unittest.main()
