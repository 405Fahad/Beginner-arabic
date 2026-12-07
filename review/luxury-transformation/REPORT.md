# Arabic Study Center — UX Transformation Review

**Reviewed:** December 7, 2026
**Deployment:** Not published or deployed

## Design direction

The interface now uses the requested ivory, black, and gold palette. Light mode uses a warm ivory canvas, white learning surfaces, charcoal text, and restrained antique-gold accents. Dark mode uses near-black and charcoal surfaces with soft gold accents. The new logo and Cormorant Garamond display headings establish the brand; Arabic learning text keeps its Naskh treatment. Flashcard answer backs retain the requested dark-and-gold look.

## What changed

- **Landing and orientation:** Reworked the home page around a clear first action, optional three-step orientation, four learning paths, recently studied material, local progress, and backup controls.
- **Navigation and search:** Kept the most-used destinations in the primary navigation and changed More into an **Explore** directory listing all eight sections: Home, Rules, Vocabulary, Terminology, Reading Practice, Sarf Tables, Resources, and Feedback. Each tile explains what is inside, and the active section stays highlighted. The menu adapts to desktop and phones. Added a keyboard-openable search palette for vocabulary, terminology, grammar lessons, and workbook items. Breadcrumbs, hash routes, and browser back/forward preserve the student’s place.
- **Returning students:** Resume links use saved local progress and reopen the last lesson tab or card where available. Existing local progress remains in browser storage; no server or account was added.
- **Page-specific layouts:** Vocabulary and Terminology retain fast card/list workflows; Rules uses a collapsed curriculum tree and distinct lesson, flashcard, and quiz panels; Reading Practice presents the workbook in sequence beside its source PDF; Sarf gives generated tables a readable, scrollable layout; Resources groups drills and recordings by unit; Feedback keeps its own contextual page.
- **Interaction details:** Added visible keyboard focus, reduced-motion support, touch-friendly controls, contextual navigation, loading/empty messaging, and mobile bottom navigation. The small-screen header no longer causes the fixed navigation to jump to the top.
- **Visual consistency:** Replaced the leftover purple Rules group fill and resource accents with the gold/neutral tokens. The one cross-origin Google Form keeps its own Google-controlled colors.

## Before and after

| Before | After |
| --- | --- |
| [Home before](before/home-light-desktop.jpg) | [Home after](after/home-light-desktop-final.jpg) |
| [Rules before](before/rules-light-desktop.jpg) | [Rules after](after/rules-light-final.jpg) |

Additional captures: [Explore menu on desktop](after/explore-menu-desktop-final.jpg) and [dark mode](after/explore-menu-dark-final.jpg), [Explore menu at 390px](after/explore-menu-mobile-390-final.png) and [320px](after/explore-menu-mobile-320-final.png), [Home in dark mode](after/home-dark-desktop-final.jpg), [Vocabulary](after/vocabulary-light-desktop-final.jpg), [Terminology](after/terminology-light-desktop-final.jpg), [Reading Practice](after/reading-overview-light-desktop.jpg), [Sarf tables](after/sarf-generated-light-desktop.jpg), [Resources](after/resources-light-final.jpg) and [Resources in dark mode](after/resources-dark-final.jpg), [Feedback](after/feedback-light-final.jpg) and [Feedback in dark mode](after/feedback-dark-final.jpg), [iPhone home viewport](after/home-mobile-light-final.png), and [iPhone Feedback viewport](after/feedback-mobile-light-final.png).

## Rendered journeys checked

| Student journey | Result |
| --- | --- |
| New student | Home explains the study paths; the optional orientation opens and closes; “Explore grammar lessons” reaches the Rules curriculum. |
| Returning student | Home resumes the last Rules activity; the chosen Quiz tab and card position survive reload. |
| Exam preparation | Lesson quiz accepts answers, reports the score, and records quiz progress. The repository has lesson quizzes rather than a separate examination route. |
| Quick dictionary lookup | Search for an English or Arabic term, open the matching Vocabulary result, and switch to the master list. |
| Sarf practice | Generate a table for ن ص ر; the ṣaghīr and kabīr tables render with all supported patterns. |
| iPhone study | Tested 320px and 390px layouts. At both widths, the body and document stay within the viewport, the bottom navigation stays fixed, and Explore opens above it. |
| Find any section | Open Explore and select each of its eight destinations. Every section changes route, closes the menu, and marks the current destination. At 320px and 390px, all eight entries fit without horizontal overflow; Escape closes the menu and returns focus to Explore. |
| Direct grammar lookup | Arabic command search ranks the demonstrative-phrase lesson; opening it shows the selected lesson’s own title and content. Direct hash routes and browser back return to that lesson. |
| Reading practice | Open a workbook exercise, reveal its Arabic and translation content, and retain access to the source PDF. |

## Validation

- Exercised all eight routes at 320, 375, 390, 430, 768, 1024, 1440, and 1920 CSS pixels: 64 route/viewport combinations with no page-level horizontal overflow. Final palette/copy changes were followed by new desktop captures and 390px mobile checks.
- Checked the orientation dialog, `/` search shortcut, Arabic and English search, card flip/navigation, quiz completion, route back/forward, theme switching, focus visibility, collapsed curriculum groups, and reduced-motion behavior.
- No JavaScript runtime exceptions appeared in the rendered flows. Key buttons and form controls have accessible names; the resource search is explicitly labeled.
- `git diff --check` passes.
- The Python static suite ran 8 checks: 7 passed. One existing check still fails because `review/reading-practice-review.json` contains 100 entries while `test_reading_review_ledger_matches_current_book` expects 96. The ledger and test were left unchanged during this UX work.

## Remaining items

1. **Google Form privacy and required fields:** The embedded form currently has required Name and Email questions and shows two Email prompts. The page now says so instead of promising anonymous submissions. To enable anonymous feedback, make Name and Email optional in Google Forms and remove the duplicate email question or built-in collection field. Google controls the iframe styling and its violet submit controls cannot be changed by this site’s CSS. The form loaded in the browser, but I did not submit a test response.
2. **iOS Safari:** Responsive behavior was checked with Chrome device emulation; a hands-on Safari pass remains useful before publication.
3. **Dedicated exams:** Exam preparation currently uses the quizzes attached to grammar lessons. There is no separate exam-preparation route in the repository.

No commit, push, deployment, or publication was performed.
