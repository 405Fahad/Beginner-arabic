#!/usr/bin/env python3
"""Summarize review readiness for the Reading Practice workbook drafts.

This audit reports field presence and explicit review states only. It cannot
prove that Arabic, harakat, page boundaries, or translations are correct.
"""

import json
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DRAFTS = ROOT / "review"
RECORD_KEYS = {
    "sourceTextCandidate",
    "fullyVowelledTextCandidate",
    "fullyVowelledCandidate",
    "translationCandidate",
    "sourceText",
    "fullyVowelledText",
    "sourcePrompt",
    "answerCandidate",
    "arabicAnswerCandidate",
}


def candidate_records(value):
    if isinstance(value, dict):
        if RECORD_KEYS.intersection(value):
            yield value
        for child in value.values():
            yield from candidate_records(child)
    elif isinstance(value, list):
        for child in value:
            yield from candidate_records(child)


def nonempty(records, key):
    return sum(bool(record.get(key)) for record in records)


def learning_text(record):
    return (
        record.get("fullyVowelledTextCandidate")
        or record.get("fullyVowelledCandidate")
        or record.get("fullyVowelledText")
    )


def translation_text(record):
    translation = record.get("translation")
    if translation in {"pending", "checked", "needs-review"}:
        translation = None
    return record.get("translationCandidate") or translation


def state_counts(records, field):
    states = Counter(record.get("review", {}).get(field, "missing") for record in records)
    return ", ".join(f"{state}={count}" for state, count in sorted(states.items()))


def main():
    files = sorted(DRAFTS.glob("reading-*.draft.json"))
    if not files:
        raise SystemExit("No Reading Practice draft files found.")

    records = []
    for path in files:
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as error:
            raise SystemExit(f"Invalid draft {path.name}: {error}") from error
        records.extend(candidate_records(data))

    print(f"Draft files: {len(files)}")
    print(f"Candidate records: {len(records)}")
    for key in sorted(RECORD_KEYS):
        print(f"Non-empty {key}: {nonempty(records, key)}")
    print(
        "Non-empty fully vowelled candidates (all field names): "
        f"{sum(bool(learning_text(r)) for r in records)}"
    )
    print(
        "Non-empty translation candidates/legacy translations: "
        f"{sum(bool(translation_text(r)) for r in records)}"
    )
    source_records = [r for r in records if r.get("sourceTextCandidate") or r.get("sourceText")]
    vowelized_sources = [
        r for r in source_records if learning_text(r)
    ]
    translated_sources = [r for r in source_records if translation_text(r)]
    release_candidates = [
        r for r in source_records
        if learning_text(r) and translation_text(r)
    ]
    print(f"Arabic source-text records: {len(source_records)}")
    print(
        "Checked page-image transcription (Arabic source text only): "
        f"{sum(r.get('review', {}).get('visualTranscription') == 'checked' for r in source_records)}"
    )
    print(
        "Checked exact printed harakat (Arabic source text only): "
        f"{sum(r.get('review', {}).get('printedHarakat') == 'checked' for r in source_records)}"
    )
    print(
        "Checked transcription missing any printed-harakat review state: "
        f"{sum(r.get('review', {}).get('visualTranscription') == 'checked' and 'printedHarakat' not in r.get('review', {}) for r in source_records)}"
    )
    print(
        "Checked transcription with printed-harakat review still pending: "
        f"{sum(r.get('review', {}).get('visualTranscription') == 'checked' and r.get('review', {}).get('printedHarakat') not in {'checked', 'not-applicable'} for r in source_records)}"
    )
    print(
        "Checked added vowelization (source records with a separate candidate): "
        f"{sum(r.get('review', {}).get('addedVowelization') == 'checked' for r in vowelized_sources)}"
    )
    print(
        "Checked translations (Arabic source records with a translation): "
        f"{sum(r.get('review', {}).get('translation') == 'checked' for r in translated_sources)}"
    )
    print(
        "Arabic source records passing all applicable four check states (not a release clearance): "
        f"{sum(all(r.get('review', {}).get(field) in {'checked', 'not-applicable'} for field in ('visualTranscription', 'printedHarakat', 'addedVowelization', 'translation')) for r in release_candidates)}"
    )
    for field in ("visualTranscription", "printedHarakat", "addedVowelization", "translation"):
        print(f"{field} states: {state_counts(source_records, field)}")

    missing_learning = [
        r for r in source_records
        if r.get("review", {}).get("addedVowelization") == "checked" and not learning_text(r)
    ]
    missing_translation = [
        r for r in source_records
        if r.get("review", {}).get("translation") == "checked" and not translation_text(r)
    ]
    unresolved_learning = [
        r for r in source_records
        if r.get("review", {}).get("addedVowelization")
        not in {"checked", "not-applicable"}
    ]
    unresolved_translation = [
        r for r in source_records
        if r.get("review", {}).get("translation")
        not in {"checked", "not-applicable"}
    ]
    print(f"Checked added-vowel records missing a separate learning candidate: {len(missing_learning)}")
    print(f"Checked translation records missing a translation candidate: {len(missing_translation)}")
    print(f"Added-vowel records awaiting review: {len(unresolved_learning)}")
    print(f"Translations awaiting review: {len(unresolved_translation)}")
    editorial_records = [r for r in source_records if r.get("learningTextRelationCandidate") == "editorial-correction"]
    editorial_incomplete = [
        r for r in editorial_records
        if r.get("review", {}).get("editorialCorrection") != "checked"
        or not r.get("learningTextNoteCandidate")
    ]
    print(f"Explicitly labeled editorial learning corrections: {len(editorial_records)}")
    print(f"Editorial learning corrections missing review or visible note: {len(editorial_incomplete)}")
    print("This is a structural audit, not a linguistic or visual accuracy certification.")


if __name__ == "__main__":
    main()
