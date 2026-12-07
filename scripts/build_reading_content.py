#!/usr/bin/env python3
"""Build the browser's Reading Practice data from reviewed workbook drafts.

Only page-image-checked source records with complete printed-mark,
vowelization, and translation states are emitted. Unresolved source records
become text-free placeholders so the original PDF can remain the reference.
"""

import json
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / "review"
OUTPUT = ROOT / "data" / "readingContent.js"
COMPLETE_STATES = {"checked", "not-applicable"}


def first_text(record, *keys):
    for key in keys:
        value = record.get(key)
        if isinstance(value, str) and value.strip():
            return value
    return None


def reviewed(record, field):
    return record.get("review", {}).get(field)


def source_text(record):
    return first_text(record, "printedTextCandidate", "sourceTextCandidate", "sourceText")


def learning_text(record):
    return first_text(record, "fullyVowelledTextCandidate", "fullyVowelledCandidate", "fullyVowelledText")


def translation_text(record):
    return first_text(record, "translationCandidate", "translation", "sourceMeaningCandidate")


def page_number(record, fallback=None):
    page = record.get("sourcePdfPage", fallback)
    return page if isinstance(page, int) else fallback


def item_number(record, order=None):
    number = record.get("printedNumber", record.get("number"))
    return number if isinstance(number, int) else order


def verified_source_record(record, order=None, fallback_page=None):
    printed = source_text(record)
    full = learning_text(record)
    translation = translation_text(record)
    learning_relation = record.get("learningTextRelationCandidate")
    learning_note = first_text(record, "learningTextNoteCandidate")
    editorial_review_complete = (
        learning_relation in (None, "editorial-correction")
        and (
            learning_relation != "editorial-correction"
            or (
                reviewed(record, "editorialCorrection") == "checked"
                and bool(learning_note)
            )
        )
    )
    checks = (
        reviewed(record, "visualTranscription") == "checked"
        and reviewed(record, "printedHarakat") in COMPLETE_STATES
        and reviewed(record, "addedVowelization") in COMPLETE_STATES
        and reviewed(record, "translation") == "checked"
        and editorial_review_complete
        and bool(printed and full and translation)
    )
    number = item_number(record, order)
    if not checks:
        added_state = reviewed(record, "addedVowelization")
        translation_state = reviewed(record, "translation")
        if reviewed(record, "visualTranscription") == "checked" and reviewed(record, "printedHarakat") in COMPLETE_STATES:
            if added_state not in COMPLETE_STATES and translation_state != "checked":
                message = "The printed wording and marks have been checked, but the learning vowelization and English translation are withheld pending instructor review."
            elif added_state not in COMPLETE_STATES:
                message = "The printed wording and marks have been checked, but the added learning vowelization is withheld pending instructor review."
            elif translation_state != "checked":
                message = "The printed wording and vowelization have been checked, but the English translation is withheld pending instructor review."
            else:
                message = "This line is withheld until its remaining review is complete."
        else:
            message = "This line is withheld until its page-image review is complete."
        return {
            "type": "withheld",
            "printedNumber": number,
            "sourcePdfPage": page_number(record, fallback_page),
            "message": message,
        }, False

    attribution = first_text(record, "printedAttributionCandidate", "sourceAttributionCandidate")
    if attribution:
        bare = attribution.strip().strip("[]() ")
        bare = bare.removeprefix("رواه ").strip()
        if bare and bare in printed:
            attribution = None

    result = {
        "type": "arabic",
        "printedNumber": number,
        "sourcePdfPage": page_number(record, fallback_page),
        "printedText": printed,
        "fullyVowelledText": full,
        "translation": translation,
        "sameAsPrinted": printed == full,
    }
    if learning_relation == "editorial-correction":
        result["learningTextRelation"] = learning_relation
        result["learningTextLabel"] = first_text(record, "learningTextLabelCandidate") or "Editorially corrected learning Arabic"
        result["learningTextNote"] = learning_note
    for key, field in (
        ("kind", "kind"),
        ("attributionAsPrinted", None),
        ("tablePosition", "tablePositionCandidate"),
    ):
        if key == "attributionAsPrinted":
            value = attribution
        else:
            value = record.get(field)
        if value:
            result[key] = value
    return result, True


def prompt_record(record, order=None, fallback_page=None):
    prompt = first_text(record, "sourcePrompt", "englishPrompt", "prompt")
    if not prompt:
        return None, False
    number = item_number(record, order)
    if reviewed(record, "visualTranscription") != "checked":
        return {
            "type": "withheld",
            "printedNumber": number,
            "sourcePdfPage": page_number(record, fallback_page),
            "message": "This prompt is withheld until its page transcription is checked.",
        }, False
    result = {
        "type": "prompt",
        "printedNumber": number,
        "sourcePdfPage": page_number(record, fallback_page),
        "prompt": prompt,
    }
    answer = first_text(record, "arabicAnswerCandidate", "answerCandidate")
    if answer and reviewed(record, "addedVowelization") == "checked":
        result["suggestedArabicResponse"] = answer
    return result, True


def exercise_objects(data):
    values = data.get("exercises")
    if isinstance(values, list):
        return [value for value in values if isinstance(value, dict)]
    exercise = data.get("exercise")
    return [exercise] if isinstance(exercise, dict) else []


def build_exercises():
    result = {}
    source_total = 0
    included_total = 0
    withheld_total = 0
    prompt_total = 0
    prompt_included_total = 0
    prompt_withheld_total = 0
    for path in sorted(REVIEW.glob("reading-exercises-*.draft.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        source_meta = data.get("source", {})
        source_pages = source_meta.get("pdfPages", [])
        metadata_page = source_meta.get("pdfPage") or (source_pages[0] if source_pages else None)
        for exercise in exercise_objects(data):
            number = exercise.get("number")
            if not isinstance(number, int):
                continue
            key = str(number)
            if key in result:
                raise SystemExit(f"Duplicate exercise {number} in {path.name}.")
            records = []
            items = exercise.get("items", [])
            for index, item in enumerate(items, 1):
                if not isinstance(item, dict):
                    continue
                fallback_page = item.get("sourcePdfPage") or exercise.get("sourcePdfPage") or metadata_page
                if number == 14 and index > 5 and len(source_pages) > 1 and not item.get("sourcePdfPage"):
                    fallback_page = source_pages[-1]
                if source_text(item):
                    source_total += 1
                    rendered, included = verified_source_record(item, index, fallback_page)
                    records.append(rendered)
                    included_total += int(included)
                    withheld_total += int(not included)
                elif first_text(item, "sourcePrompt", "englishPrompt", "prompt"):
                    prompt_total += 1
                    rendered, included = prompt_record(item, index, fallback_page)
                    if rendered:
                        records.append(rendered)
                        prompt_included_total += int(included)
                        prompt_withheld_total += int(not included)
            # Exercise 27's printed sentence belongs to the exercise object,
            # while its one child record describes the blank table structure.
            if source_text(exercise):
                source_total += 1
                rendered, included = verified_source_record(
                    exercise,
                    1,
                    exercise.get("sourcePdfPage") or metadata_page,
                )
                records.insert(0, rendered)
                included_total += int(included)
                withheld_total += int(not included)

            unassigned_groups = []
            for block_index, block in enumerate(exercise.get("unassignedSourceBlocks", []), 1):
                block_records = []
                for index, item in enumerate(block.get("items", []), 1):
                    if not isinstance(item, dict) or not source_text(item):
                        continue
                    source_total += 1
                    rendered, included = verified_source_record(
                        item,
                        item_number(item, index),
                        block.get("sourcePdfPage"),
                    )
                    block_records.append(rendered)
                    included_total += int(included)
                    withheld_total += int(not included)
                unassigned_groups.append({
                    "title": block.get("titleCandidate") or "Unassigned printed block",
                    "printedNumbers": block.get("printedNumbersVisible", []),
                    "records": block_records,
                    "note": "This block is shown separately because its parent exercise is not identified in the workbook layout.",
                })

            entry = {
                "number": number,
                "direction": exercise.get("direction"),
                "records": records,
                "unassignedGroups": unassigned_groups,
            }
            if exercise.get("tableStructureCandidate"):
                entry["tableStructure"] = exercise["tableStructureCandidate"]
            if number == 86:
                entry["emptyNote"] = "The workbook prompt has no Arabic item beneath it."
            result[key] = entry
    return result, source_total, included_total, withheld_total, prompt_total, prompt_included_total, prompt_withheld_total


def group_title(node, fallback):
    if node.get("title"):
        return node["title"]
    title = first_text(node, "titleCandidate", "titleObservation")
    part_number = node.get("partNumber")
    if isinstance(part_number, int):
        return f"Part {part_number}" + (f": {title}" if title and not title.startswith("The page prints") else "")
    return title or fallback


def scan_group_records(nodes, title, fallback_page, totals):
    records = []
    for index, node in enumerate(nodes, 1):
        if not isinstance(node, dict):
            continue
        if source_text(node):
            totals[0] += 1
            rendered, included = verified_source_record(node, index, fallback_page)
            records.append(rendered)
            totals[1] += int(included)
            totals[2] += int(not included)
        else:
            nested = node.get("entries") or node.get("items") or []
            if nested:
                nested_title = group_title(node, title)
                records.extend(scan_group_records(nested, nested_title, fallback_page, totals))
    return records


def scan_page(path, totals):
    data = json.loads(path.read_text(encoding="utf-8"))
    page = data.get("source", {}).get("pdfPage")
    page_title = f"PDF page {page} examples"
    groups = []
    if isinstance(data.get("sections"), list):
        for section in data["sections"]:
            title = group_title(section, page_title)
            groups.append({"title": title, "records": scan_group_records(section.get("entries", []), title, page, totals)})
    elif isinstance(data.get("parts"), list):
        for part in data["parts"]:
            title = group_title(part, page_title)
            groups.append({"title": title, "groupKey": f"part-{part.get('partNumber')}" if part.get("partNumber") else None,
                           "records": scan_group_records(part.get("entries", []), title, page, totals)})
    elif isinstance(data.get("part"), dict):
        part = data["part"]
        title = group_title(part, page_title)
        entries = data.get("entries", part.get("entries", []))
        groups.append({"title": title, "groupKey": f"part-{part.get('partNumber')}" if part.get("partNumber") else None,
                       "records": scan_group_records(entries, title, page, totals)})
    elif isinstance(data.get("entries"), list):
        if page == 28:
            title = "Continuation on PDF page 28 — curriculum grouping unresolved"
        elif page == 30:
            title = "Unassigned printed example on PDF page 30"
        else:
            title = data.get("unit") or page_title
        groups.append({"title": title, "records": scan_group_records(data["entries"], title, page, totals)})
    return {"pdfPage": page, "groups": groups}


def build_pages():
    totals = [0, 0, 0]
    pages = {}
    for page in (28, 29, 30, 32, 33, 34, 35, 36, 37, 38, 39):
        path = REVIEW / f"reading-scan-page-{page:03d}.draft.json"
        pages[page] = scan_page(path, totals)

    by_key = {
        "front-matter-cover": {
            "pdfPage": 1,
            "note": "This is the workbook cover rather than an Arabic study exercise.",
            "groups": [],
        },
        "front-matter-publication": {
            "pdfPage": 2,
            "note": "This page contains publication information rather than Arabic study exercises.",
            "groups": [],
        },
        "page28-unassigned": pages[28],
        "u4-page29": pages[29],
        "page30-unassigned": pages[30],
        "u5-page32": pages[32],
    }
    for page in (33,):
        for group in pages[page]["groups"]:
            if group.get("groupKey"):
                suffix = group["groupKey"].replace("part-", "")
                by_key[f"u6-part-{suffix}"] = {"pdfPage": page, "groups": [group]}
    part6_groups = []
    for page in (34, 35, 36):
        part6_groups.extend(pages[page]["groups"])
    for group in pages[37]["groups"]:
        if group.get("groupKey") == "part-6":
            part6_groups.append(group)
        elif group.get("groupKey") == "part-7":
            by_key["u6-part-7"] = {"pdfPage": 37, "groups": [group]}
    by_key["u6-part-6"] = {"pdfPages": [34, 35, 36, 37], "groups": part6_groups}
    by_key["u7-reading"] = {"pdfPages": [38, 39], "groups": pages[38]["groups"] + pages[39]["groups"]}

    vocab_totals = [0, 0, 0]
    vocabulary_groups_by_file = {}
    for filename in ("reading-vocabulary-pages-006-007.draft.json", "reading-vocabulary-pages-014-015.draft.json"):
        data = json.loads((REVIEW / filename).read_text(encoding="utf-8"))
        grouped = defaultdict(list)
        for index, entry in enumerate(data.get("entries", []), 1):
            vocab_totals[0] += 1
            rendered, included = verified_source_record(entry, index, page_number(entry))
            if included:
                grouped[entry.get("sectionCandidate", "Vocabulary")].append(rendered)
                vocab_totals[1] += 1
            else:
                vocab_totals[2] += 1
        vocabulary_groups_by_file[filename] = grouped
    vocabulary = {}
    section_keys = {
        "Vocabulary: Nouns": "u2-vocab-nouns",
        "Vocabulary: Hadith": "u2-vocab-hadith",
        "Vocabulary: Verbs": "u2-vocab-verbs",
        "Vocabulary: Adverbs": "u2-vocab-adverbs",
    }
    for filename, grouped in vocabulary_groups_by_file.items():
        for title, records in grouped.items():
            key = section_keys.get(title)
            if key:
                vocabulary[key] = {"title": title, "records": records}
    return by_key, vocabulary, totals, vocab_totals


def write_module(exercises, pages, vocabulary):
    content = (
        "// Generated by scripts/build_reading_content.py from page-image-reviewed drafts.\n"
        "// Keep unresolved records in review/; do not hand-edit this file.\n"
        f"export const READING_EXERCISE_CONTENT = {json.dumps(exercises, ensure_ascii=False, indent=2)};\n\n"
        f"export const READING_CONTENT_BY_KEY = {json.dumps(pages, ensure_ascii=False, indent=2)};\n\n"
        f"export const READING_VOCABULARY_CONTENT = {json.dumps(vocabulary, ensure_ascii=False, indent=2)};\n"
    )
    OUTPUT.write_text(content, encoding="utf-8")


def main():
    exercises, exercise_total, exercise_included, exercise_withheld, prompt_total, prompt_included, prompt_withheld = build_exercises()
    pages, vocabulary, scan_totals, vocab_totals = build_pages()
    write_module(exercises, pages, vocabulary)
    print(f"Exercises mapped: {len(exercises)}")
    print(f"Arabic exercise records: {exercise_total} candidates; included {exercise_included}, withheld {exercise_withheld}")
    print(f"English-only prompts: {prompt_total} candidates; included {prompt_included}, withheld {prompt_withheld}")
    print(f"Scan-page records: {scan_totals[0]} candidates; included {scan_totals[1]}, withheld {scan_totals[2]}")
    print(f"Vocabulary records: {vocab_totals[0]} candidates; included {vocab_totals[1]}, withheld {vocab_totals[2]}")
    print(f"Generated {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
