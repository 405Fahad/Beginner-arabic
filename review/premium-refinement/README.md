# Premium UX review captures

The **before** images come from the untouched repository baseline, commit `ffce4cc`. The **after** images document the local premium UX pass. The captures were taken before the final favicon refresh, so browser-tab icon colors are not shown; the page logo artwork itself is the same ivory, champagne-gold, and obsidian mark.

## Study desk before

- [Desktop, 1440 × 1100](before-study-desk-desktop.png)
- [Phone, 390 × 844](before-study-desk-mobile.png)

## Current experience

- [Public landing, desktop](landing-desktop.png)
- [Public landing, phone](landing-mobile.png)
- [Study desk, desktop](study-desk-desktop.png)
- [Study desk, phone](study-desk-mobile.png)
- [Compact landing, 320px phone](landing-small-phone.png)
- [Analytics consent, desktop](analytics-consent-desktop.png)
- [Grammar quiz](grammar-quiz-desktop.png)
- [Reading lesson](reading-open-desktop.png)
- [Generated Sarf tables](sarf-generated-desktop.png)
- [Short browser walkthrough](study-walkthrough.mov)

The folder also contains mobile and desktop captures for Rules, Vocabulary, Terminology, Reading Practice, Sarf, Resources, and Feedback, plus per-route viewport measurements in `qa-summary.json`.

## Checks performed

- Walked through landing → study desk → grammar lesson → quiz, Vocabulary cards/list, Reading Practice open/back, and Sarf table generation.
- Checked the command palette, mobile Explore drawer and Escape key, skip link, theme persistence, public preview card flip, and progress-storage preservation in an isolated browser profile.
- Rendered at 1440px, 390px, and 320px CSS widths. The tested pages had no document-width overflow; the 320px header control overlap found during review was corrected.
- Simulated a first-visit analytics-consent prompt at a local test hostname. It stayed in document flow, did not take focus, and loaded no Google script before a choice. Rejecting hid the prompt.
- The reading flow was additionally checked at desktop and narrow mobile widths: the short opening exercise fits on one page, the 30 entries in Exercise 95 remain in order, and Exercise 90 Question 20's segmented Arabic and translation reassemble exactly.
- `python3 -m unittest discover -s tests -v` passes all 10 checks, and `git diff --check` passes.
