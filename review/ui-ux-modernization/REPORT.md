# UI/UX Modernization Audit

**Audit date:** December 7, 2026
**Scope:** Visual design, navigation, responsive layout, motion, accessibility, and frontend performance. Learning content, curriculum, Sarf conjugation behavior, and student progress data were preserved.

## Audit summary

The original interface already had functional routes and a useful light visual language. The main problems were a navigation rail whose starting label could be clipped while later destinations disappeared into an undiscoverable overflow area, inconsistent small-text contrast and sizing, no theme control, and several page surfaces that did not share the same colors or interaction states. Arabic type also varied between cards, tables, and reading content. The Feedback heading broke into three narrow columns on mobile. Large Sarf tables had no bounded scrolling area.

## Changes made

| Area | Changes |
| --- | --- |
| Shared system | Added surface, text, accent, semantic status, shadow, radius, and motion tokens. Strengthened muted-text contrast. |
| Navigation | Aligned the rail to its starting edge, added a desktop overflow indicator and touch scrolling on small screens, added an active-page marker, and added a persistent Light/Dark control. |
| Home | Increased heading hierarchy and refined study cards, actions, and progress/backup surfaces without inventing student data. |
| Arabic type | Standardized Arabic interface, lesson, card, input, and table text on Noto Naskh Arabic while retaining the reading page’s text-first layout. |
| Flashcards | Kept the existing gold-on-purple answer backs, stabilized the answer area, refined controls and focus states, and exposed live card and mastery values to assistive technology. |
| Rules and quizzes | Refined lesson panels, tables, answer selection, feedback states, and disclosure motion. Existing curriculum disclosure groups still start collapsed. |
| Reading | Refined the reader and contents tree, kept the reader free of flashcard UI, improved Arabic line spacing and controls, and added a reader-level heading. The original PDF remains available for comparison. |
| Sarf | Added bounded two-axis table scrolling, sticky table headers and row headings, improved Arabic table typography, and print rules. The generator logic was not changed. |
| Resources and feedback | Improved resource text sizes, interaction states, and responsive layouts. Fixed the Feedback heading to stack cleanly on mobile. |
| Motion and access | Added restrained page/disclosure/quiz transitions, reduced-motion behavior, a keyboard skip link, visible focus, labeled controls, and progressbar/counter announcements. |

The selected theme follows the operating-system preference until the learner selects a theme. Its value is stored under `arabic-study-center:theme:v1`; progress keys and records are untouched. An inline head script applies the saved/system value before the initial page paint. No runtime dependency or backend was added.

## Visual review

The `before` folder contains the original desktop captures and one accurately emulated 390px Vocabulary capture. The original command-line mobile captures were excluded because Chrome rendered them at a wider minimum viewport. `after` contains desktop Light and Dark views for all eight routes, 390px Light views for all eight routes, selected Dark mobile views, and expanded Reading, Demonstrative Phrase, and generated Sarf states. Screenshots use an isolated test profile; the displayed zero counts and Resume destination are test-profile state, not a learner account.

| Before | After |
| --- | --- |
| [Vocabulary desktop before](screenshots/before/vocabulary-desktop.png) | [Vocabulary desktop, Light](screenshots/after/vocabulary-light-desktop.jpg) · [Dark](screenshots/after/vocabulary-dark-desktop.jpg) |
| [Rules desktop before](screenshots/before/rules-desktop.png) | [Rules tree, Light](screenshots/after/rules-light-desktop.jpg) · [Demonstrative mini-lesson](screenshots/after/rules-demonstrative-lesson-light-desktop.jpg) |
| [Reading desktop before](screenshots/before/reading-desktop.png) | [Reading overview, Light](screenshots/after/reading-light-desktop.jpg) · [Reader workspace](screenshots/after/reading-workspace-light-desktop.jpg) |
| [Sarf desktop before](screenshots/before/sarf-desktop.png) | [Generated Sarf tables](screenshots/after/sarf-generated-light-desktop.jpg) · [Dark form](screenshots/after/sarf-dark-desktop.jpg) |
| [Feedback desktop before](screenshots/before/feedback-desktop.png) | [Feedback mobile](screenshots/after/feedback-light-mobile.jpg) · [Dark desktop](screenshots/after/feedback-dark-desktop.jpg) |

See the [`after` screenshot folder](screenshots/after/) for all route and theme captures, and [`validation.json`](validation.json) for the per-route viewport matrix.

## Validation

- Chrome Headless 158, fresh page-shell load, local HTTP server.
- Checked Home, Vocabulary, Terminology, Rules, Reading Practice, Sarf Tables, Resources, and Feedback at 320, 375, 390, 430, 768, 1024, 1440, and 1920 CSS pixels: **64 route/viewport cases, no page-level horizontal overflow**.
- Captured Light and Dark desktop screenshots for all eight routes. Also captured Light mobile screenshots for every route and Dark mobile screenshots for Vocabulary, Reading, and Feedback.
- Flashcard flips; the Demonstrative Phrases lesson opens; Rules and Reading contents groups start collapsed; the Reading workspace opens; Sarf generation renders two tables; theme choice survives a full reload; the skip link becomes visible on keyboard focus; and `prefers-reduced-motion` reduces the section animation to `0.01ms`.
- A route-level DOM smoke check found one visible H1 per route, named visible buttons and links, labeled form controls, and no images missing `alt` attributes. This is a focused smoke check, not a complete WCAG audit.
- Main color tokens meet WCAG AA contrast for normal text in the sampled pairings: light muted text 5.20:1 on the canvas, white on the primary action 5.31:1, and dark muted text 8.16:1 on the dark canvas. The third-party Google Form controls its own colors and is outside the page stylesheet.
- Warm-cache localhost timing in this Chrome run: DOMContentLoaded 30ms, load 32ms, first contentful paint 32ms, and 0 recorded long tasks. This is a local snapshot, not a production or before/after benchmark.
- No runtime errors were recorded during the route/viewport run.

The existing Python static suite ran 8 tests: 7 passed. The remaining pre-existing test, `test_reading_review_ledger_matches_current_book`, expects 96 review-ledger entries but currently finds 100. That workbook review fixture is outside this UI sprint and was left unchanged.

## Limits

The Google Form is a cross-origin iframe. The website cannot style its contents; it remains in Google’s light appearance in Dark mode. During this browser review, the embedded form displayed a sign-in prompt and required email/name fields, so anonymous access and field requirements still need to be configured in Google Forms. Safari/iPhone Safari was not automated in this environment; the responsive pass used Chrome device emulation.

Nothing in this sprint was committed, pushed, or deployed.
