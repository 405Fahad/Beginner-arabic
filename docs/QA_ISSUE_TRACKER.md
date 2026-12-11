# QA issue tracker

This tracker records reproducible reliability defects found during the December 2026 quality pass. It is limited to issues verified by browser reproduction or direct code-path inspection.

| ID | Severity | Finding | Root cause | Resolution |
| --- | --- | --- | --- | --- |
| QA-01 | High | Two tabs could overwrite each other's newly reviewed cards. | Each store wrote its stale in-memory snapshot without reconciling the latest localStorage value. | Added three-way change merging and cross-tab storage synchronization. Covered by the isolated browser regression suite. |
| QA-02 | High | A later progress write could replace malformed saved data without retaining a recovery copy. | Parse failure fell back to defaults while leaving the current key writable. | Preserve the original raw value under a recovery key before allowing new writes; block writes when preservation fails. |
| QA-03 | High | An older site version could normalize a newer progress schema and overwrite fields it did not understand. | Schema versions greater than the current version were not treated as read-only. | Detect future schemas and protect their stored bytes from writes; show a home-page notice. |
| QA-04 | Medium | Importing the same backup repeatedly could increase quiz attempts and duplicate activity history. | Merge added counters and appended history entries on every import. | Make merge idempotent for those records using maximum counters and deduplicated history. |
| QA-05 | Medium | Reopening Feedback on the already active route could emit another `feedback_page_opened` event. | The router called its page-view callback after every navigation request, including same-route requests. | Fire route analytics only when the committed route changes. |
| QA-06 | Medium | Imported object keys such as `__proto__` or `constructor` could enter progress maps. | Map normalization accepted arbitrary property names from imported JSON. | Reject unsafe object keys in persisted and imported maps. |
| QA-07 | Medium | Backups with unsupported `formatVersion` values could be accepted. | Validation checked that the version was positive but did not require a supported version. | Accept only the current backup format version. |
| QA-08 | Medium | Backup import UI could say it succeeded even when browser storage rejected the write. | Store operations and backup application did not return their persistence result to the UI. | Propagate save results and show an error that tells the student to keep the backup file. |
| QA-09 | Low | A valid progress object with reordered JSON properties could be reported as repaired data. | Equality detection compared serialized property order rather than the object structure. | Compare arrays and objects recursively without relying on property order. |

No critical or high-priority defect remains reproducible in the automated scope described in [the QA report](QA_REPORT.md). Educational accuracy and unavailable browser/device coverage remain manual verification items.
