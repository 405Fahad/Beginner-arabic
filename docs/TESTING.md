# Running quality checks

## Full local suite

From the repository root, run:

```sh
python3 -m unittest discover -s tests -v
```

The suite uses only Python's standard library. When Chrome is installed, it starts a temporary local server and disposable Chrome profile, then checks all public routes at seven viewport widths and runs progress-storage, route, and learning-data regressions. It does not read or clear the normal browser profile. If Chrome is missing or local socket creation is restricted, the browser tests are skipped; the static integrity tests still run.

If Chrome is installed in a nonstandard location, set `CHROME_BIN`:

```sh
CHROME_BIN=/path/to/chrome python3 -m unittest discover -s tests -v
```

## Scope of the browser checks

The automated browser suite checks route activation and horizontal overflow for Landing, Home, Vocabulary, Terminology, Rules, Reading, Sarf, Resources, and Feedback at 320, 375, 390, 768, 1024, 1440, and 2560 CSS pixels. It captures page exceptions and unhandled rejections during route changes.

It also validates isolated progress-store behaviors: concurrent changes, corrupt-data preservation and recovery, failed recovery-copy protection, future schema protection, repeated backup merges, backup version validation, key-order-independent comparisons, unsafe keys, and page-view deduplication. It loads the public learning modules to validate stable unique IDs, prompts, answer sides, and quiz answer mappings.

The suite does not submit the Google Form or send analytics. It never uses personal names, email addresses, study history, or the user's normal browser storage.

## Manual checks before a release

Use a disposable browser profile and check the current UI in available target browsers:

1. Follow the keyboard skip link and navigate every top-level route; use browser back and forward.
2. Open and close mobile Explore, the command palette, the category pickers, and the Reading contents panel.
3. Flip a card by click and keyboard; advance, mark known/review, and verify the counters update.
4. Open a Reading exercise, navigate numbered items, switch reading mode, reveal a translation, and verify the saved position returns after refresh.
5. Generate both Sarf tables using supported roots and patterns.
6. Toggle theme and font controls, then refresh to confirm preferences persist.
7. Check the feedback form's third-party submission flow in its own service. The site cannot confirm delivery from a cross-origin Google Form.

For the tested browser matrix and known limits, see [QA_REPORT.md](QA_REPORT.md).
