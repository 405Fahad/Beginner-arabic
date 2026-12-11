from __future__ import annotations

import importlib.util
import json
import sqlite3
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("hans_wehr_export", ROOT / "scripts/export_hans_wehr_local.py")
assert SPEC and SPEC.loader
exporter = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(exporter)


class LocalHansWehrExportTests(unittest.TestCase):
    def test_sqlite_export_keeps_entry_text_and_source_order(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            temp = Path(temporary)
            database = temp / "dictionary.sqlite"
            output = temp / "hans-wehr.json"
            connection = sqlite3.connect(database)
            connection.execute("CREATE TABLE entries (id INTEGER, arabic TEXT, translit TEXT, content_en TEXT, root TEXT)")
            rows = [
                (9, "كَتَبَ", "kataba", "I. (a) to write; exact; punctuation.\nSecond line.", "كتب"),
                (2, "كِتَابٌ", "kitāb", "book; original wording.", "كتب"),
            ]
            connection.executemany("INSERT INTO entries VALUES (?, ?, ?, ?, ?)", rows)
            connection.commit()
            connection.close()

            count = exporter.export(database, output, None, "Synthetic source", "Test printing")
            payload = json.loads(output.read_text(encoding="utf-8"))

            self.assertEqual(count, 2)
            self.assertEqual(payload["metadata"], {"source": "Synthetic source", "edition": "Test printing"})
            self.assertEqual(payload["entries"][0]["arabic"], "كَتَبَ")
            self.assertEqual(payload["entries"][0]["content"], rows[0][3])
            self.assertEqual(payload["entries"][0]["root"], "كتب")
            self.assertEqual(payload["entries"][1]["arabic"], "كِتَابٌ")

    def test_converter_refuses_to_write_dataset_into_public_project(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            database = Path(temporary) / "dictionary.sqlite"
            connection = sqlite3.connect(database)
            connection.execute("CREATE TABLE entries (arabic TEXT, content TEXT)")
            connection.commit()
            connection.close()
            public_output = ROOT / "dictionary-test-output.json"
            with self.assertRaisesRegex(ValueError, "outside the website repository"):
                exporter.export(database, public_output, None, "", "")
            self.assertFalse(public_output.exists())

    def test_dictionary_feature_is_hidden_and_no_dataset_is_bundled(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        main = (ROOT / "src/main.js").read_text(encoding="utf-8")
        router = (ROOT / "src/router.js").read_text(encoding="utf-8")
        controller = (ROOT / "src/sections/dictionary.js").read_text(encoding="utf-8")
        store = (ROOT / "src/dictionary/store.js").read_text(encoding="utf-8")
        analytics = (ROOT / "src/utils/analytics.js").read_text(encoding="utf-8")
        self.assertNotIn("mode-dictionary", html)
        self.assertNotIn('href="#dictionary"', html)
        self.assertNotIn('data-open-view="dictionary"', html)
        self.assertNotIn("initDictionarySection", main)
        self.assertNotIn("'dictionary'", router)
        self.assertNotIn("dictionary: 'Hans Wehr Dictionary'", analytics)
        self.assertTrue(controller.startswith("import "))
        self.assertIn("indexedDB.open", store)
        self.assertIn("safeView === 'rules'", analytics)
        self.assertNotIn("originalText:", html)


if __name__ == "__main__":
    unittest.main()
