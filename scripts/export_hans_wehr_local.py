#!/usr/bin/env python3
"""Export a user-provided Hans Wehr SQLite database to a local JSON import file.

This script does not add dictionary data to the repository. By default, it
refuses to write anywhere inside the Arabic Study Center project directory.
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import sys
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
ALIASES = {
    "arabic": ("arabic", "arabic_word", "headword", "lemma", "word", "ar"),
    "translit": ("translit", "transliteration", "transliteration_en"),
    "content": ("content_en", "english", "en", "content", "definition", "meaning", "translation"),
    "number": ("number", "entry_number", "entrynumber", "id"),
    "root": ("root", "root_letters", "rootletters", "radicals"),
    "verb_forms": ("verb_forms", "verbforms", "forms"),
    "derived_words": ("derived_words", "derivedwords", "derivatives", "derived"),
    "source_reference": ("source_reference", "sourcereference", "page", "page_number"),
}


def canonical(value: str) -> str:
    return "".join(character.lower() for character in value if character.isalnum())


def inside_project(path: Path) -> bool:
    try:
        path.resolve().relative_to(PROJECT_ROOT)
        return True
    except ValueError:
        return False


def find_table(connection: sqlite3.Connection, requested: str | None) -> tuple[str, list[str]]:
    tables = [row[0] for row in connection.execute(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
    )]
    if requested:
        if requested not in tables:
            raise ValueError(f"Table {requested!r} is not present. Available tables: {', '.join(tables)}")
        candidates = [requested]
    else:
        candidates = tables

    matches: list[tuple[str, list[str]]] = []
    for table in candidates:
        columns = [row[1] for row in connection.execute(f"PRAGMA table_info({json.dumps(table)})")]
        mapped = {key: next((name for alias in aliases for name in columns
                             if canonical(name) == canonical(alias)), None)
                  for key, aliases in ALIASES.items()}
        if mapped["arabic"] and mapped["content"]:
            matches.append((table, columns))
    if not matches:
        raise ValueError("Could not find a table with Arabic headword and English entry columns. Use --table and check its schema.")
    if len(matches) > 1:
        names = ", ".join(table for table, _ in matches)
        raise ValueError(f"Multiple dictionary tables found ({names}). Specify one with --table.")
    return matches[0]


def quote_identifier(value: str) -> str:
    return '"' + value.replace('"', '""') + '"'


def export(source: Path, destination: Path, table: str | None, source_label: str, edition: str) -> int:
    source = source.expanduser().resolve()
    destination = destination.expanduser().resolve()
    if inside_project(destination):
        raise ValueError("For privacy and licensing safety, choose an output path outside the website repository.")
    if not source.is_file():
        raise ValueError(f"SQLite file not found: {source}")

    with sqlite3.connect(f"file:{source.as_posix()}?mode=ro", uri=True) as connection:
        table_name, columns = find_table(connection, table)
        by_canonical = {canonical(column): column for column in columns}
        mapped = {key: next((by_canonical[canonical(alias)] for alias in aliases
                             if canonical(alias) in by_canonical), None)
                  for key, aliases in ALIASES.items()}
        optional = ("translit", "number", "root", "verb_forms", "derived_words", "source_reference")
        selected = [mapped["arabic"], mapped["content"]]
        selected.extend(mapped[key] for key in optional if mapped[key])
        unique_columns = list(dict.fromkeys(selected))
        query = f"SELECT {', '.join(quote_identifier(column) for column in unique_columns)} FROM {quote_identifier(table_name)} ORDER BY rowid"
        column_index = {name: index for index, name in enumerate(unique_columns)}
        destination.parent.mkdir(parents=True, exist_ok=True)
        entry_count = 0
        with destination.open("w", encoding="utf-8", newline="\n") as output:
            metadata = {"source": source_label or source.name}
            if edition:
                metadata["edition"] = edition
            output.write('{"metadata":')
            json.dump(metadata, output, ensure_ascii=False, separators=(",", ":"))
            output.write(',"entries":[')
            try:
                cursor = connection.execute(query)
            except sqlite3.OperationalError:
                if not mapped["number"]:
                    raise
                query = f"SELECT {', '.join(quote_identifier(column) for column in unique_columns)} FROM {quote_identifier(table_name)} ORDER BY {quote_identifier(mapped['number'])}"
                cursor = connection.execute(query)
            while rows := cursor.fetchmany(800):
                for row in rows:
                    arabic = row[column_index[mapped["arabic"]]]
                    content = row[column_index[mapped["content"]]]
                    if not isinstance(arabic, str) or not arabic.strip() or not isinstance(content, str) or not content:
                        continue
                    record = {"arabic": arabic, "content": content}
                    for key in optional:
                        column = mapped[key]
                        if column and row[column_index[column]] is not None:
                            field = "translit" if key == "translit" else key
                            record[field] = row[column_index[column]]
                    if entry_count:
                        output.write(",")
                    json.dump(record, output, ensure_ascii=False, separators=(",", ":"))
                    entry_count += 1
            output.write("]}")
    return entry_count


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sqlite_file", type=Path, help="SQLite dictionary file you are authorized to use")
    parser.add_argument("output_json", type=Path, help="JSON import file path outside this project folder")
    parser.add_argument("--table", help="Dictionary table name when the database has more than one matching table")
    parser.add_argument("--source-label", default="", help="Source label to store with the local export")
    parser.add_argument("--edition", default="", help="Edition label supplied by you; never inferred by this script")
    args = parser.parse_args()
    try:
        count = export(args.sqlite_file, args.output_json, args.table, args.source_label, args.edition)
    except (OSError, sqlite3.Error, ValueError) as error:
        print(f"Export failed: {error}", file=sys.stderr)
        return 2
    print(f"Exported {count:,} entries to {args.output_json.expanduser().resolve()}")
    print("The JSON file is local. Do not add it to the public website repository unless redistribution rights are confirmed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
