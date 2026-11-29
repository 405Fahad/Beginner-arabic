const { cards: cardsData, categoryNames } = window.studyData;
const sarfEngineData = window.sarfEngineData;

const allCategories = [...new Set(cardsData.map(card => card.category))];
const categoryCardCounts = new Map(allCategories.map(category => [
    category,
    cardsData.filter(card => card.category === category).length
]));
let activeCategories = new Set(allCategories);
let draftCategories = new Set(allCategories);
        let activeDeck = [...cardsData];
        let currentIndex = 0;
        let isFlipped = false;
let arabicFront = false;
let masteredSet = new Set();
        let learningQueue = [...cardsData];
const progressFill = document.getElementById('study-progress-fill');
const progressLabel = document.getElementById('study-progress-label');
const storageKey = 'arabic-grammar-mastered-v1';

function cardKey(card) { return `${card.category}::${card.english}::${card.arabic}`; }
function readMastery() {
    try { return new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); }
    catch { return new Set(); }
}
function saveMastery() {
    try { localStorage.setItem(storageKey, JSON.stringify([...masteredSet])); }
    catch { /* Study still works when storage is unavailable. */ }
}

        const flashcard = document.getElementById('flashcard');
        const cardInner = document.getElementById('card-inner');
        const frontCategory = document.getElementById('front-category');
        const frontText = document.getElementById('front-text');
        const frontSubtext = document.getElementById('front-subtext');
        const backCategory = document.getElementById('back-category');
        const backArabic = document.getElementById('back-arabic');
        const backTranslit = document.getElementById('back-translit');
        const backExtra = document.getElementById('back-extra');
        const cardCounter = document.getElementById('card-counter');
        const masteredCountEl = document.getElementById('mastered-count');
        const learningCountEl = document.getElementById('learning-count');

        window.switchMode = function(mode) {
            ['flashcards', 'sarf', 'table'].forEach(m => {
                document.getElementById(`mode-${m}`).hidden = m !== mode;
                const btn = document.getElementById(`nav-${m}`);
                btn.className = m === mode ? "px-3 py-1.5 rounded-lg transition bg-white text-indigo-600 shadow-sm" : "px-3 py-1.5 rounded-lg transition text-slate-600";
                btn.setAttribute('aria-current', m === mode ? 'page' : 'false');
            });
            document.querySelector('.category-browser').hidden = mode === 'sarf';
        }

        function init() {
            ['flashcards', 'sarf', 'table'].forEach(mode => {
                document.getElementById(`nav-${mode}`).addEventListener('click', () => window.switchMode(mode));
            });
            window.switchMode('flashcards');
            renderCategoryList();
            updateCategoryPickerLabel();
            updateDeck();
            renderTable();
            populateSarfTypes();
            document.getElementById('sarf-type').addEventListener('change', populateSarfPatterns);
            document.getElementById('sarf-form').addEventListener('submit', generateSarfTable);

            const picker = document.getElementById('category-picker');
            const pickerToggle = document.getElementById('category-picker-toggle');
            const categoryList = document.getElementById('category-list');
            pickerToggle.addEventListener('click', toggleCategoryPicker);
            document.getElementById('category-picker-close').addEventListener('click', closeCategoryPicker);
            document.getElementById('category-search').addEventListener('input', renderCategoryList);
            document.getElementById('category-select-all').addEventListener('click', () => setDraftCategories(allCategories));
            document.getElementById('category-clear-all').addEventListener('click', () => setDraftCategories([]));
            document.getElementById('category-apply').addEventListener('click', applyCategorySelection);
            document.getElementById('arabic-front-toggle').addEventListener('change', (event) => {
                arabicFront = event.target.checked;
                event.target.setAttribute('aria-checked', String(arabicFront));
                isFlipped = false;
                cardInner.classList.remove('flipped');
                renderCard();
            });
            categoryList.addEventListener('change', (event) => {
                const checkbox = event.target.closest('input[data-category]');
                if (!checkbox) return;
                if (checkbox.checked) draftCategories.add(checkbox.dataset.category);
                else draftCategories.delete(checkbox.dataset.category);
                updateDraftCount();
                document.getElementById('category-validation').classList.add('hidden');
            });
            document.addEventListener('click', (event) => {
                if (!picker.classList.contains('hidden') && !event.target.closest('.category-browser')) closeCategoryPicker(false);
            });
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && !picker.classList.contains('hidden')) closeCategoryPicker();
            });

            flashcard.addEventListener('click', () => {
                isFlipped = !isFlipped;
                cardInner.classList.toggle('flipped', isFlipped);
            });

            document.getElementById('prev-btn').addEventListener('click', () => navigate(-1));
            document.getElementById('next-btn').addEventListener('click', () => navigate(1));
            document.getElementById('speaker-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeDeck.length) speak(activeDeck[currentIndex].arabic);
            });

            document.addEventListener('keydown', (e) => {
                if (e.target.closest('button, input, textarea, select, [contenteditable="true"]')) return;
                if (!document.getElementById('category-picker').classList.contains('hidden')) return;
                if (!document.getElementById('mode-flashcards').classList.contains('hidden')) {
                    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flashcard.click(); }
                    else if (e.key === "ArrowRight" || e.key === "d") { markCard(true); }
                    else if (e.key === "ArrowLeft" || e.key === "a") { markCard(false); }
                }
            });
        }

        function renderCategoryList() {
            const query = document.getElementById('category-search').value.trim().toLocaleLowerCase();
            const matches = allCategories.filter(category => category.toLocaleLowerCase().includes(query));
            const list = document.getElementById('category-list');
            list.replaceChildren();

            matches.forEach((category, index) => {
                const row = document.createElement('label');
                row.className = 'category-list-row';
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.dataset.category = category;
                checkbox.checked = draftCategories.has(category);
                checkbox.id = `category-option-${index}`;
                const name = document.createElement('span');
                name.className = 'category-list-name';
                name.textContent = category;
                const arabicName = document.createElement('span');
                arabicName.className = 'category-list-arabic font-arabic';
                arabicName.dir = 'rtl';
                arabicName.lang = 'ar';
                arabicName.textContent = categoryNames[category] || '';
                const copy = document.createElement('span');
                copy.className = 'category-list-copy';
                copy.append(name, arabicName);
                const count = document.createElement('span');
                count.className = 'category-list-count';
                count.textContent = `${categoryCardCounts.get(category)} cards`;
                row.append(checkbox, copy, count);
                list.append(row);
            });

            document.getElementById('category-count').textContent = query
                ? `${matches.length} of ${allCategories.length} categories`
                : `${allCategories.length} categories`;
            document.getElementById('category-empty').classList.toggle('hidden', matches.length > 0);
            updateDraftCount();
        }

        function updateDraftCount() {
            const cardCount = [...draftCategories].reduce((sum, category) => sum + (categoryCardCounts.get(category) || 0), 0);
            document.getElementById('category-draft-count').textContent =
                `${draftCategories.size} selected · ${cardCount} cards`;
        }

        function updateCategoryPickerLabel() {
            const cardCount = [...activeCategories].reduce((sum, category) => sum + (categoryCardCounts.get(category) || 0), 0);
            const categoryCount = activeCategories.size;
            const label = categoryCount === allCategories.length
                ? 'All categories'
                : `${categoryCount} ${categoryCount === 1 ? 'category' : 'categories'}`;
            document.getElementById('category-selection-label').textContent = `${label} · ${cardCount} cards`;
        }

        function setDraftCategories(categories) {
            draftCategories = new Set(categories);
            document.getElementById('category-validation').classList.add('hidden');
            renderCategoryList();
        }

        function toggleCategoryPicker() {
            const picker = document.getElementById('category-picker');
            if (picker.classList.contains('hidden')) {
                draftCategories = new Set(activeCategories);
                document.getElementById('category-search').value = '';
                document.getElementById('category-validation').classList.add('hidden');
                renderCategoryList();
                picker.classList.remove('hidden');
                document.getElementById('category-picker-toggle').setAttribute('aria-expanded', 'true');
                document.getElementById('category-search').focus();
            } else {
                closeCategoryPicker();
            }
        }

        function closeCategoryPicker(returnFocus = true) {
            document.getElementById('category-picker').classList.add('hidden');
            document.getElementById('category-picker-toggle').setAttribute('aria-expanded', 'false');
            if (returnFocus) document.getElementById('category-picker-toggle').focus();
        }

        function applyCategorySelection() {
            if (draftCategories.size === 0) {
                document.getElementById('category-validation').classList.remove('hidden');
                return;
            }
            activeCategories = new Set(draftCategories);
            updateCategoryPickerLabel();
            updateDeck();
            renderTable();
            closeCategoryPicker();
        }

        function getActiveCards() {
            return cardsData.filter(card => activeCategories.has(card.category));
        }

        function updateDeck() {
            const base = getActiveCards();
            masteredSet = readMastery();
            learningQueue = base.filter(c => !masteredSet.has(cardKey(c)));
            currentIndex = 0;
            isFlipped = false;
            cardInner.classList.remove('flipped');
            activeDeck = learningQueue;
            renderCard();
        }

        window.markCard = function(known) {
            if (!activeDeck.length) return;
            const currentCard = activeDeck[currentIndex];
            if (known) {
                masteredSet.add(cardKey(currentCard));
                saveMastery();
                learningQueue = learningQueue.filter(c => cardKey(c) !== cardKey(currentCard));
            } else {
                // Keep in rotation, push to back of queue
                learningQueue.push(learningQueue.splice(currentIndex, 1)[0]);
            }

            activeDeck = learningQueue;
            currentIndex = activeDeck.length ? currentIndex % activeDeck.length : 0;
            isFlipped = false;
            cardInner.classList.remove('flipped');
            renderCard();
        }

        function navigate(dir) {
            if (!activeDeck.length) return;
            if (isFlipped) {
                isFlipped = false;
                cardInner.classList.remove('flipped');
                setTimeout(() => {
                    currentIndex = (currentIndex + dir + activeDeck.length) % activeDeck.length;
                    renderCard();
                }, 150);
            } else {
                currentIndex = (currentIndex + dir + activeDeck.length) % activeDeck.length;
                renderCard();
            }
        }

        function renderCard() {
            const activeCards = getActiveCards();
            const total = activeCards.length;
            const masteredInSet = activeCards.filter(card => masteredSet.has(cardKey(card))).length;
            masteredCountEl.textContent = masteredInSet;
            learningCountEl.textContent = activeDeck.length;
            const percent = total ? Math.round((masteredInSet / total) * 100) : 0;
            progressFill.style.width = `${percent}%`;
            progressLabel.textContent = `${percent}% mastered`;
            if (activeDeck.length === 0) {
                frontText.textContent = arabicFront ? "أَحْسَنْتَ" : "All cards mastered in this set! 🎉";
                frontText.classList.toggle('font-arabic', arabicFront);
                frontText.dir = arabicFront ? 'rtl' : 'ltr';
                frontSubtext.textContent = "Click Reset to study again.";
                backArabic.textContent = "مَمْتَاز";
                backArabic.classList.remove('is-english');
                backArabic.classList.add('font-arabic');
                backArabic.dir = 'rtl';
                cardCounter.textContent = "Complete!";
                frontCategory.textContent = "Set complete";
                backCategory.textContent = "مُمْتَاز";
                backTranslit.textContent = "Excellent work";
                backExtra.classList.add('hidden');
                return;
            }
            const c = activeDeck[currentIndex];
            frontCategory.textContent = c.category;
            frontText.textContent = arabicFront ? c.arabic : c.english;
            frontText.classList.toggle('font-arabic', arabicFront);
            frontText.dir = arabicFront ? 'rtl' : 'ltr';
            frontSubtext.textContent = arabicFront ? (c.translit || '') : (c.subtext || '');
            backCategory.textContent = c.category;
            backArabic.textContent = arabicFront ? c.english : c.arabic;
            backArabic.classList.toggle('is-english', arabicFront);
            backArabic.classList.toggle('font-arabic', !arabicFront);
            backArabic.dir = arabicFront ? 'ltr' : 'rtl';
            backTranslit.textContent = arabicFront ? (c.subtext || '') : (c.translit || '');
            backExtra.textContent = c.extra || '';
            backExtra.classList.toggle('hidden', !c.extra);

            cardCounter.textContent = `Card ${currentIndex + 1} of ${activeDeck.length}`;
        }

        window.shuffleCards = function() {
            for (let i = activeDeck.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [activeDeck[i], activeDeck[j]] = [activeDeck[j], activeDeck[i]];
            }
            currentIndex = 0;
            isFlipped = false;
            cardInner.classList.remove('flipped');
            renderCard();
        }

        window.resetCards = function() {
            const activeCards = getActiveCards();
            activeCards.forEach(card => masteredSet.delete(cardKey(card)));
            saveMastery();
            updateDeck();
        }

        function speak(text) {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(text);
                u.lang = 'ar-SA';
                u.rate = 0.8;
                window.speechSynthesis.speak(u);
            }
        }

        function renderTable() {
            const cards = getActiveCards();
            const categories = allCategories.filter(category => activeCategories.has(category));
            document.getElementById("master-list-count").textContent = `${cards.length} cards in ${categories.length} categories`;
            document.getElementById("terms-list").innerHTML = categories.map(category => {
                const items = cards.filter(card => card.category === category);
                const arabicCategory = categoryNames[category] || "";
                return `
                    <section class="master-category">
                        <header class="master-category-header">
                            <div>
                                <h3>${category}</h3>
                                <p class="font-arabic" dir="rtl" lang="ar">${arabicCategory}</p>
                            </div>
                            <span>${items.length} cards</span>
                        </header>
                        <div class="master-category-rows">
                            ${items.map(card => `
                                <article class="master-term-row">
                                    <div class="master-term-meaning">
                                        <strong>${card.english}</strong>
                                        <span>${card.subtext || ""}</span>
                                    </div>
                                    <div class="master-term-arabic" dir="rtl">
                                        <strong class="font-arabic">${card.arabic}</strong>
                                        <span>${card.translit || ""}</span>
                                    </div>
                                </article>
                            `).join("")}
                        </div>
                    </section>
                `;
            }).join("");
        }

        function populateSarfTypes() {
            const select = document.getElementById('sarf-type');
            select.replaceChildren();
            Object.entries(sarfEngineData).forEach(([typeId, chapters]) => {
                const sample = Object.values(chapters).find(chapter => chapter && chapter.type);
                if (!sample) return;
                const option = document.createElement('option');
                option.value = typeId;
                option.textContent = `${sample.type.transliterated} · ${sample.type.arabic}`;
                select.append(option);
            });
            populateSarfPatterns();
        }

        function populateSarfPatterns() {
            const typeId = document.getElementById('sarf-type').value;
            const select = document.getElementById('sarf-pattern');
            const chapters = Object.entries(sarfEngineData[typeId] || {})
                .filter(([, chapter]) => chapter && chapter.exists && chapter.title && chapter['صرف كبير'])
                .sort(([, first], [, second]) => {
                    const formOrder = first.form.number - second.form.number;
                    return formOrder || first.form.english.localeCompare(second.form.english);
                });
            select.replaceChildren();
            chapters.forEach(([key, chapter]) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = `${chapter.form.roman} (${chapter.form.english}) · ${chapter.chapter.arabic} · ${chapter.title}`;
                select.append(option);
            });
        }

        function cleanRootLetter(value) {
            return value.normalize('NFC').trim().replace(/[\u064B-\u065F\u0670\u0640]/g, '');
        }

        function generateSarfTable(event) {
            event.preventDefault();
            const error = document.getElementById('sarf-error');
            document.getElementById('sarf-output').replaceChildren();
            const inputIds = ['root-fa', 'root-ayn', 'root-lam'];
            const letters = inputIds.map(id => cleanRootLetter(document.getElementById(id).value));
            const validLetters = letters.every(letter => Array.from(letter).length === 1 && /^\p{Script=Arabic}$/u.test(letter));
            if (!validLetters) {
                error.textContent = 'Enter one Arabic root letter in each field.';
                error.classList.remove('hidden');
                document.getElementById(inputIds[letters.findIndex(letter => Array.from(letter).length !== 1 || !/^\p{Script=Arabic}$/u.test(letter))]).focus();
                return;
            }

            const typeId = document.getElementById('sarf-type').value;
            const chapterKey = document.getElementById('sarf-pattern').value;
            const template = sarfEngineData[typeId]?.[chapterKey];
            if (!template) {
                error.textContent = 'That pattern is not available for this verb type.';
                error.classList.remove('hidden');
                return;
            }

            error.classList.add('hidden');
            const roots = { ف: letters[0], ع: letters[1], ل: letters[2] };
            renderSarfResult(replaceSarfRoots(template, roots));
        }

        // Mirrors @arabiyya/sarf's replaceRoots helper for its browser data bundle.
        function replaceSarfRoots(chapter, roots) {
            const replaceValues = value => {
                if (typeof value === 'string') return value.replace(/[فعل]/g, radical => roots[radical] || radical);
                if (Array.isArray(value)) return value.map(replaceValues);
                if (value && typeof value === 'object') {
                    return Object.fromEntries(Object.entries(value).map(([key, nested]) => [key, replaceValues(nested)]));
                }
                return value;
            };
            const replaced = replaceValues(chapter);
            replaced.id = chapter.id;
            replaced.type = chapter.type;
            replaced.form = chapter.form;
            replaced.chapter = chapter.chapter;
            replaced.root_letters = chapter.root_letters;
            return replaced;
        }

        function renderSarfResult(chapter) {
            const output = document.getElementById('sarf-output');
            output.replaceChildren();
            const heading = document.createElement('header');
            heading.className = 'sarf-result-heading';
            const headingCopy = document.createElement('div');
            const verb = document.createElement('h2');
            verb.className = 'font-arabic';
            verb.dir = 'rtl';
            verb.lang = 'ar';
            verb.textContent = chapter['صرف صغير'].معروف.ماضي;
            const pattern = document.createElement('p');
            pattern.textContent = `${chapter.type.transliterated} · Form ${chapter.form.english} · ${chapter.title}`;
            headingCopy.append(verb, pattern);
            const printButton = document.createElement('button');
            printButton.type = 'button';
            printButton.className = 'sarf-print-button';
            printButton.textContent = 'Print tables';
            printButton.addEventListener('click', () => window.print());
            heading.append(headingCopy, printButton);
            output.append(heading);

            const small = chapter['صرف صغير'];
            const large = chapter['صرف كبير'];
            const active = large.معروف;
            const passive = large.مجهول;
            const derived = chapter.مشتق || {};

            const smallHeaders = [
                'الماضي المعلوم', 'المضارع المعلوم', 'المصدر',
                'الماضي المجهول', 'المضارع المجهول', 'الأمر', 'النهي',
                'اسم الفاعل', 'اسم المفعول',
            ];
            const smallValues = [
                small.معروف?.ماضي || '', small.معروف?.مضارع || '', small.مصدر || '',
                small.مجهول?.ماضي || '', small.مجهول?.مضارع || '', small.أمر || '',
                small.نهي || '', small.معروف?.فاعل || '', small.مجهول?.مفعول || '',
            ];
            appendSarfTable(output, 'الصَّرْفُ الصَّغِيرُ', smallHeaders, [smallValues], { compact: true });

            const pronouns = [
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
                ['نَحْنُ', 'نَحْنُ'],
            ];
            const headers = [
                'الماضي المعلوم', 'المضارع المعلوم', 'الماضي المجهول', 'المضارع المجهول',
                'الأمر', 'النهي', 'اسم الفاعل', 'اسم المفعول',
            ];
            // In the RTL table, the final DOM column appears at the far left as the ḍamīr column.
            headers.push('الضمير');

            const rows = pronouns.map(([key, label], index) => {
                const row = [
                    active.ماضي[key], active.مضارع.مرفوع[key],
                    passive?.ماضي?.[key] || '', passive?.مضارع?.مرفوع?.[key] || '',
                ];
                const isSecondPerson = index >= 6 && index <= 11;
                row.push(isSecondPerson ? active.أمر[key] : '');
                row.push(isSecondPerson ? `لَا ${active.مضارع.مجزوم[key]}` : '');
                row.push(isSecondPerson ? getDerivedForm(derived.فاعل, index - 6) : '');
                row.push(isSecondPerson ? getDerivedForm(derived.مفعول, index - 6) : '');
                row.push(label);
                return row;
            });
            appendSarfTable(output, 'التَّصْرِيفُ الْكَبِيرُ', headers, rows, {
                groupBreaks: [3, 6, 9, 12],
                secondPersonRows: [6, 7, 8, 9, 10, 11],
                extraColumnIndexes: [4, 5, 6, 7],
            });
        }

        function getDerivedForm(derivedNoun, index) {
            if (!derivedNoun) return '';
            const forms = [
                derivedNoun.مُذَكَّر?.مُفْرَد,
                derivedNoun.مُذَكَّر?.مُثَنَّى,
                derivedNoun.مُذَكَّر?.جَمْع,
                derivedNoun.مُؤَنَّث?.مُفْرَد,
                derivedNoun.مُؤَنَّث?.مُثَنَّى,
                derivedNoun.مُؤَنَّث?.جَمْع,
            ];
            return forms[index] || '';
        }

        function appendSarfTable(parent, title, headers, rows, options = {}) {
            const section = document.createElement('section');
            section.className = 'sarf-result-section';
            const heading = document.createElement('h3');
            heading.textContent = title;
            heading.className = 'sarf-table-title';
            heading.dir = 'rtl';
            heading.lang = 'ar';
            const scroller = document.createElement('div');
            scroller.className = 'sarf-table-scroll';
            const table = document.createElement('table');
            table.className = options.compact ? 'sarf-table sarf-small-table' : 'sarf-table sarf-large-table';
            table.dir = 'rtl';
            const thead = document.createElement('thead');
            const headRow = document.createElement('tr');
            headers.forEach(label => {
                const cell = document.createElement('th');
                cell.scope = 'col';
                cell.textContent = label;
                headRow.append(cell);
            });
            thead.append(headRow);
            const tbody = document.createElement('tbody');
            rows.forEach((row, rowIndex) => {
                const tableRow = document.createElement('tr');
                if (options.groupBreaks?.includes(rowIndex)) tableRow.className = 'sarf-group-break';
                row.forEach((value, index) => {
                    const isRowHeader = !options.compact && index === row.length - 1;
                    const cell = document.createElement(isRowHeader ? 'th' : 'td');
                    if (isRowHeader) cell.scope = 'row';
                    if (!options.secondPersonRows?.includes(rowIndex) && options.extraColumnIndexes?.includes(index)) {
                        cell.className = 'sarf-step-empty';
                    }
                    cell.textContent = value || '';
                    tableRow.append(cell);
                });
                tbody.append(tableRow);
            });
            table.append(thead, tbody);
            scroller.append(table);
            section.append(heading, scroller);
            parent.append(section);
        }

        init();
