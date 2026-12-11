# Arabic Study Center QA report

**Run date:** December 11, 2026

**Scope:** current static application, learning datasets, client-side routing, progress storage, backup validation, and the public reading and study routes. The Hans Wehr dictionary remains outside the public navigation and no dictionary dataset is included.

## Findings

Nine reliability defects were found: three high, five medium, and one low. All nine have been corrected; reproducers for the storage and routing cases are in the isolated Chrome test suite. There were no reproducible critical defects in the tested scope.

The main data-loss risks were stale writes across tabs, silent replacement of malformed progress, and downgrading future progress schemas. Repairs now preserve recoverable raw data, protect newer schemas, and reconcile concurrent per-card, preference, quiz, reading, and history changes. Backup merging is idempotent for repeated imports, unsupported backup versions are rejected, and the UI now reports persistence failures instead of claiming success.

The router now suppresses repeated page-view callbacks when the committed route has not changed. Progress comparison ignores JSON key ordering. Imported progress maps reject unsafe property names.

## Automated validation

The complete command `python3 -m unittest discover -s tests -v` ran successfully: **16 tests passed**. The suite includes:

- Nine public routes at 320, 375, 390, 768, 1024, 1440, and 2560 CSS pixels in isolated headless Chrome. No route activation failures, horizontal overflow, or captured JavaScript errors occurred.
- Multi-store progress merging, corrupt-data recovery, failed recovery-copy protection, future-schema protection, backup idempotence/version validation, property-order handling, unsafe imported keys, and duplicate-route event suppression.
- Validation of 287 vocabulary cards, 74 terminology cards, 247 rule flashcards, and 76 quiz questions across four registered rule lessons. IDs, prompts, answer sides, and answer mappings were valid.
- Existing reading sequence, PDF mapping, curriculum quiz mapping, Sarf dataset, lesson modules, vocabulary manifest, favicon, and dictionary-hidden checks.
- `git diff --check` completed cleanly.

An earlier interaction pass exercised the mobile Explore menu, command palette keyboard shortcut and search-result navigation, terminology category picker, keyboard flashcard flip, Reading Practice contents disclosure, and Sarf generation. The skip link appeared on keyboard focus as intended. The embedded Google Form is third-party content; its submission outcome is not observable to this static app.

## Browser and environment coverage

Chrome 158 was automated with a disposable profile and a local server. This avoids accessing or clearing the user's normal browser storage. Chrome route and viewport checks covered the width range from 320 through 2560 pixels.

Safari is installed but was not automated because Safari WebDriver was not enabled for this environment. Firefox and Edge are not installed; iOS Safari and Android Chrome devices were unavailable. Cross-browser and real-device behavior therefore remains unverified. The browser suite skips with a clear message if Chrome or local socket permissions are unavailable.

## Security, privacy, and performance review

- Analytics remains disabled on localhost and requires stored consent on hosted routes. Event parameters are allow-listed; search text and form contents are not sent.
- The public dictionary route and navigation entry remain absent, and no Hans Wehr dataset is bundled.
- The application has no root package manifest or third-party runtime dependency. Local outbound links use HTTPS; external new-window links use `noopener`/`noreferrer`; YouTube embeds use the privacy-enhanced host.
- This static build has no server-side processing or database. The third-party Google Form controls its own page styling and reports its own delivery outcome.
- Existing local performance samples were single-run local measurements, not Lighthouse or field data; no performance gain is claimed.

## Remaining limitations

- The browser suite validates structural answer mappings and data completeness, not the linguistic correctness of Arabic explanations or the underlying textbook transcription. A qualified teacher must verify those materials.
- Browser behavior on Safari, Firefox, Edge, iOS, and Android needs a follow-up run on those environments.
- Browser privacy modes, quota exhaustion, fully offline startup, download interruption, and slow-network behavior are not fully automated. Storage-write failure and corrupt-copy failure are simulated in the storage regression tests.
- Performance and visual regression snapshots are not part of CI.

Run instructions are in [TESTING.md](TESTING.md). The automated suite does not clear any existing student progress.
