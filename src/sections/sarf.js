import { byId, el } from '../utils/dom.js';
import { cleanRootLetter } from '../utils/text.js';

const ARABIC_SINGLE_LETTER_RE = /^\p{Script=Arabic}$/u;

const PRONOUN_ROWS = [
    ['هُوَ', 'هُوَ'],
    ['هُمَا_مُذَكَّر', 'هُمَا مُذَكَّر'],
    ['هُمْ', 'هُمْ'],
    ['هِيَ', 'هِيَ'],
    ['هُمَا_مُؤَنَّث', 'هُمَا مُؤَنَّث'],
    ['هُنَّ', 'هُنَّ'],
    ['أَنْتَ', 'أَنْتَ'],
    ['أَنْتُمَا', 'أَنْتُمَا مُذَكَّر'],
    ['أَنْتُمْ', 'أَنْتُمْ'],
    ['أَنْتِ', 'أَنْتِ'],
    ['أَنْتُمَا', 'أَنْتُمَا مُؤَنَّث'],
    ['أَنْتُنَّ', 'أَنْتُنَّ'],
    ['أَنَا', 'أَنَا'],
    ['نَحْنُ', 'نَحْنُ']
];

function replaceSarfRoots(chapter, roots) {
    const replaceValues = value => {
        if (typeof value === 'string') {
            return value.replace(/[فعل]/g, radical => roots[radical] || radical);
        }
        if (Array.isArray(value)) return value.map(replaceValues);
        if (value && typeof value === 'object') {
            return Object.fromEntries(
                Object.entries(value).map(([key, nested]) => [key, replaceValues(nested)])
            );
        }
        return value;
    };
    const replaced = replaceValues(chapter);
    Object.assign(replaced, {
        id: chapter.id,
        type: chapter.type,
        form: chapter.form,
        chapter: chapter.chapter,
        root_letters: chapter.root_letters
    });
    return replaced;
}

function getDerivedForm(derivedNoun, index) {
    if (!derivedNoun) return '';
    const forms = [
        derivedNoun.مُذَكَّر?.مُفْرَد,
        derivedNoun.مُذَكَّر?.مُثَنَّى,
        derivedNoun.مُذَكَّر?.جَمْع,
        derivedNoun.مُؤَنَّث?.مُفْرَد,
        derivedNoun.مُؤَنَّث?.مُثَنَّى,
        derivedNoun.مُؤَنَّث?.جَمْع
    ];
    return forms[index] || '';
}

function appendSarfTable(parent, title, headers, rows, options = {}) {
    const headRow = el('tr', {},
        ...headers.map(label => el('th', { text: label, attrs: { scope: 'col' } }))
    );

    const tbodyRows = rows.map((row, rowIndex) => {
        const tr = el('tr', {
            className: options.groupBreaks?.includes(rowIndex) ? 'sarf-group-break' : ''
        });
        row.forEach((value, index) => {
            const isRowHeader = !options.compact && index === row.length - 1;
            const isEmptyStep = !options.secondPersonRows?.includes(rowIndex) && options.extraColumnIndexes?.includes(index);
            tr.append(el(isRowHeader ? 'th' : 'td', {
                className: isEmptyStep ? 'sarf-step-empty' : '',
                text: value || '',
                attrs: { scope: isRowHeader ? 'row' : undefined }
            }));
        });
        return tr;
    });

    const table = el('table', {
        className: options.compact ? 'sarf-table sarf-small-table' : 'sarf-table sarf-large-table',
        attrs: { dir: 'rtl' }
    },
        el('thead', {}, headRow),
        el('tbody', {}, ...tbodyRows)
    );

    parent.append(
        el('section', { className: 'sarf-result-section' },
            el('h3', {
                className: 'sarf-table-title font-arabic',
                text: title,
                attrs: { dir: 'rtl', lang: 'ar' }
            }),
            el('div', { className: 'sarf-table-scroll' }, table)
        )
    );
}

export function initSarfSection({ contentRegistry, analytics }) {
    let sarfEngineData = null;
    let loadingPromise = null;
    let initialized = false;

    const typeSelect = byId('sarf-type');
    const patternSelect = byId('sarf-pattern');
    const errorEl = byId('sarf-error');
    const outputEl = byId('sarf-output');

    function populateSarfPatterns() {
        if (!sarfEngineData) return;
        const typeId = typeSelect.value;
        const chapters = Object.entries(sarfEngineData[typeId] || {})
            .filter(([, chapter]) => chapter && chapter.exists && chapter.title && chapter['صرف كبير'])
            .sort(([, first], [, second]) => (first.form.number - second.form.number) || first.form.english.localeCompare(second.form.english));

        const fragment = document.createDocumentFragment();
        chapters.forEach(([key, chapter]) => {
            fragment.append(el('option', {
                text: `${chapter.form.roman} (${chapter.form.english}) · ${chapter.chapter.arabic} · ${chapter.title}`,
                attrs: { value: key }
            }));
        });
        patternSelect.replaceChildren(fragment);
    }

    function populateSarfTypes() {
        if (!sarfEngineData) return;
        const fragment = document.createDocumentFragment();
        Object.entries(sarfEngineData).forEach(([typeId, chapters]) => {
            const sample = Object.values(chapters).find(chapter => chapter && chapter.type);
            if (!sample) return;
            fragment.append(el('option', {
                text: `${sample.type.transliterated} · ${sample.type.arabic}`,
                attrs: { value: typeId }
            }));
        });
        typeSelect.replaceChildren(fragment);
        populateSarfPatterns();
    }

    function renderSarfResult(chapter, target = outputEl, tableType = 'both') {
        const fragment = document.createDocumentFragment();
        const printButton = el('button', {
            className: 'sarf-print-button',
            text: 'Print tables',
            attrs: { type: 'button' }
        });
        printButton.addEventListener('click', () => window.print());

        fragment.append(
            el('header', { className: 'sarf-result-heading' },
                el('div', {},
                    el('h2', {
                        className: 'font-arabic',
                        text: chapter['صرف صغير'].معروف.ماضي,
                        attrs: { dir: 'rtl', lang: 'ar' }
                    }),
                    el('p', {
                        text: `${chapter.type.transliterated} · Form ${chapter.form.english} · ${chapter.title}`
                    })
                ),
                printButton
            )
        );

        const small = chapter['صرف صغير'];
        const large = chapter['صرف كبير'];
        const active = large.معروف;
        const passive = large.مجهول;
        const derived = chapter.مشتق || {};

        const smallHeaders = [
            'الماضي المعلوم', 'المضارع المعلوم', 'المصدر', 'الماضي المجهول',
            'المضارع المجهول', 'الأمر', 'النهي', 'اسم الفاعل', 'اسم المفعول'
        ];
        const smallValues = [
            small.معروف?.ماضي || '', small.معروف?.مضارع || '', small.مصدر || '',
            small.مجهول?.ماضي || '', small.مجهول?.مضارع || '', small.أمر || '',
            small.نهي || '', small.معروف?.فاعل || '', small.مجهول?.مفعول || ''
        ];
        if (tableType !== 'kabir') {
            appendSarfTable(fragment, 'الصَّرْفُ الصَّغِيرُ', smallHeaders, [smallValues], { compact: true });
        }

        const largeHeaders = [
            'الماضي المعلوم', 'المضارع المعلوم', 'الماضي المجهول', 'المضارع المجهول',
            'الأمر', 'النهي', 'اسم الفاعل', 'اسم المفعول', 'الضمير'
        ];
        const rows = PRONOUN_ROWS.map(([key, label], index) => {
            const secondPerson = index >= 6 && index <= 11;
            return [
                active.ماضي[key],
                active.مضارع.مرفوع[key],
                passive?.ماضي?.[key] || '',
                passive?.مضارع?.مرفوع?.[key] || '',
                secondPerson ? active.أمر[key] : '',
                secondPerson ? `لَا ${active.مضارع.مجزوم[key]}` : '',
                secondPerson ? getDerivedForm(derived.فاعل, index - 6) : '',
                secondPerson ? getDerivedForm(derived.مفعول, index - 6) : '',
                label
            ];
        });

        if (tableType !== 'saghir') {
            appendSarfTable(fragment, 'التَّصْرِيفُ الْكَبِيرُ', largeHeaders, rows, {
                groupBreaks: [3, 6, 9, 12],
                secondPersonRows: [6, 7, 8, 9, 10, 11],
                extraColumnIndexes: [4, 5, 6, 7]
            });
        }

        target.replaceChildren(fragment);
    }

    async function generateSarfTable(event) {
        event.preventDefault();
        await ensureLoaded();
        outputEl.replaceChildren();
        const inputIds = ['root-fa', 'root-ayn', 'root-lam'];
        const letters = inputIds.map(id => cleanRootLetter(byId(id).value));
        const invalidIndex = letters.findIndex(
            letter => Array.from(letter).length !== 1 || !ARABIC_SINGLE_LETTER_RE.test(letter)
        );
        if (invalidIndex !== -1) {
            errorEl.textContent = 'Enter one Arabic root letter in each field.';
            errorEl.hidden = false;
            byId(inputIds[invalidIndex]).focus();
            return;
        }

        const template = sarfEngineData?.[typeSelect.value]?.[patternSelect.value];
        if (!template) {
            errorEl.textContent = 'That pattern is not available for this verb type.';
            errorEl.hidden = false;
            return;
        }
        errorEl.hidden = true;
        renderSarfResult(replaceSarfRoots(template, { ف: letters[0], ع: letters[1], ل: letters[2] }));
        const eventParams = {
            module: 'sarf',
            verb_type: typeSelect.value,
            form_id: patternSelect.value
        };
        analytics?.track('sarf_saghir_generated', { ...eventParams, table_type: 'saghir' });
        analytics?.track('sarf_kabir_generated', { ...eventParams, table_type: 'kabir' });
    }

    function bindControls() {
        if (initialized) return;
        initialized = true;
        typeSelect.addEventListener('change', populateSarfPatterns);
        byId('sarf-form').addEventListener('submit', generateSarfTable);
    }

    async function ensureLoaded() {
        bindControls();
        if (sarfEngineData) return sarfEngineData;
        if (!loadingPromise) {
            typeSelect.disabled = true;
            patternSelect.disabled = true;
            loadingPromise = contentRegistry.loadSarfEngine().then(loaded => {
                sarfEngineData = loaded;
                populateSarfTypes();
                typeSelect.disabled = false;
                patternSelect.disabled = false;
                return loaded;
            }).catch(err => {
                loadingPromise = null;
                typeSelect.disabled = false;
                patternSelect.disabled = false;
                errorEl.textContent = 'Unable to load Sarf morphology data.';
                errorEl.hidden = false;
                throw err;
            });
        }
        return loadingPromise;
    }

    return {
        async onEnter() {
            await ensureLoaded();
        },
        async patterns() {
            const data = await ensureLoaded();
            return Object.entries(data).flatMap(([typeId, chapters]) => Object.entries(chapters)
                .filter(([, chapter]) => chapter && chapter.exists && chapter.title && chapter['صرف كبير'])
                .map(([formId, chapter]) => ({
                    typeId,
                    type: chapter.type,
                    formId,
                    form: chapter.form,
                    chapter: chapter.chapter,
                    title: chapter.title
                })))
                .sort((first, second) => first.type.transliterated.localeCompare(second.type.transliterated)
                    || first.form.number - second.form.number);
        },
        async renderForRoot({ rootLetters, typeId, formId, tableType = 'both', target }) {
            const data = await ensureLoaded();
            const letters = Array.isArray(rootLetters) ? rootLetters.map(cleanRootLetter) : [];
            if (letters.length !== 3 || letters.some(letter => Array.from(letter).length !== 1 || !ARABIC_SINGLE_LETTER_RE.test(letter))) {
                return { ok: false, error: 'Enter one Arabic root letter in each field.' };
            }
            const template = data?.[typeId]?.[formId];
            if (!template) return { ok: false, error: 'That verb type and form are not available in this generator.' };
            const chapter = replaceSarfRoots(template, { ف: letters[0], ع: letters[1], ل: letters[2] });
            renderSarfResult(chapter, target, tableType);
            const event = tableType === 'saghir' ? 'sarf_saghir_generated' : 'sarf_kabir_generated';
            analytics?.track(event, { module: 'dictionary', verb_type: typeId, form_id: formId, table_type: tableType });
            return { ok: true };
        }
    };
}
