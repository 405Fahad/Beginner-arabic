import { samples } from "./samples.js";
import { workbookItems } from "./catalog.js";

const $ = selector => document.querySelector(selector);
const sampleById = new Map(samples.map(item => [item.id, item]));
const itemById = new Map(workbookItems.map(item => [item.id, item]));
const sourcePdf = "../assets/FSTU-Nahw-Tarkib-Workbook-2026.pdf";
const progressKey = "arabic-study-center:tarkib-workbook:review-v1";
function readSavedProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(progressKey) || "{}");
    return {
      lastItemId: itemById.has(value.lastItemId) ? value.lastItemId : "fstu-nahw-tarkib-2026-q057",
      bookmarks: Array.isArray(value.bookmarks) ? value.bookmarks.filter(id => itemById.has(id)) : [],
      completedItems: Array.isArray(value.completedItems) ? value.completedItems.filter(id => itemById.has(id)) : []
    };
  } catch {
    return { lastItemId: "fstu-nahw-tarkib-2026-q057", bookmarks: [], completedItems: [] };
  }
}
const savedProgress = readSavedProgress();
const state = {
  questionId: savedProgress.lastItemId,
  mode: "full",
  guidedDepth: 0,
  maxDepth: 0,
  zoom: 1,
  fontScale: 1,
  learningText: false,
  selectedTokens: new Set(),
  selectedRole: "",
  roleFilter: "all",
  roleQuery: "",
  practiceGroups: [],
  activeGroupId: null,
  bookmarks: new Set(savedProgress.bookmarks),
  completedItems: new Set(savedProgress.completedItems),
  groupSequence: 0
};

const steps = [
  "Sentence classification",
  "Main grammatical components",
  "Phrase-level relationships",
  "Internal analysis",
  "Word-level roles and iʿrāb"
];
const currentQuestion = () => sampleById.get(state.questionId) || null;
const currentItem = () => itemById.get(state.questionId) || workbookItems[0];
const arabicMarkPattern = /[\u064B-\u065F\u0670\u06D6-\u06ED]/u;
const roleGlosses = {
  "فاعل": "Doer of the action",
  "حال": "Circumstance or state",
  "ظرف زمان + إضافة": "Time expression + possessive phrase",
  "جملة فعلية في محل نصب حال": "Verbal clause functioning as ḥāl",
  "مفعول به": "Object of the verb",
  "مبتدأ": "Subject of a nominal sentence",
  "خبر": "Predicate of a nominal sentence"
};
const commonRoleOptions = [
  ["جملة اسمية", "Nominal sentence", "sentence"], ["جملة فعلية", "Verbal sentence", "sentence"],
  ["جملة شرطية", "Conditional clause", "sentence"], ["جواب الشرط", "Conditional response", "sentence"],
  ["صلة الموصول", "Relative clause", "sentence"], ["مبتدأ", "Subject of a nominal sentence", "sentence"],
  ["خبر", "Predicate of a nominal sentence", "sentence"], ["فاعل", "Doer / grammatical subject", "word"],
  ["نائب فاعل", "Deputy subject in a passive clause", "word"], ["مفعول به", "Direct object", "word"],
  ["اسم كان", "Noun of kāna", "word"], ["خبر كان", "Predicate of kāna", "word"],
  ["اسم إن", "Noun governed by inna", "word"], ["خبر إن", "Predicate of inna", "word"],
  ["نعت", "Adjective", "word"], ["حال", "Circumstantial accusative", "word"],
  ["ظرف", "Adverbial expression", "word"], ["مضاف", "First term of iḍāfah", "word"],
  ["مضاف إليه", "Second term of iḍāfah", "word"], ["اسم مجرور", "Genitive noun", "word"],
  ["معطوف", "Coordinated element", "word"], ["مستثنى", "Excepted noun", "word"],
  ["فعل ماضٍ", "Past verb", "form"], ["فعل مضارع", "Imperfect verb", "form"],
  ["فعل أمر", "Imperative verb", "form"], ["مصدر", "Verbal noun", "form"],
  ["اسم فاعل", "Active participle", "form"], ["اسم مفعول", "Passive participle", "form"],
  ["ضمير متصل", "Attached pronoun", "particle"], ["ضمير مستتر", "Implied pronoun", "particle"],
  ["حرف جر", "Preposition", "particle"], ["حرف عطف", "Conjunction", "particle"],
  ["حرف نفي", "Negation particle", "particle"], ["حرف شرط", "Conditional particle", "particle"],
  ["أداة استثناء", "Exception particle", "particle"], ["حرف نداء", "Vocative particle", "particle"]
].map(([key, en, group]) => ({ key, en, group }));

function collectWorkbookRoles() {
  const roles = new Map(commonRoleOptions.map(role => [`${role.group}:${role.key}`, role]));
  const visit = node => {
    if (!node) return;
    const key = String(node.labelAr || "").trim();
    const english = String(node.labelEn || "").trim();
    if (key && english && !/unassigned source token/i.test(english)) {
      const group = node.kind === "particle" || node.kind === "morpheme"
        ? "particle"
        : /فعل|مصدر|اسم فاعل|اسم مفعول/u.test(key) ? "form" : "word";
      const id = `${group}:${key}`;
      if (!roles.has(id)) roles.set(id, { key, en: english, group });
    }
    (node.children || []).forEach(visit);
  };
  samples.forEach(sample => visit(sample.tree));
  return [...roles.values()];
}

const workbookRoleOptions = collectWorkbookRoles();

function practiceTokensFor(question) {
  if (question?.practiceTokens?.length) return question.practiceTokens;
  const source = question?.learningText || question?.sourceText || "";
  return source.replace(/[﴿﴾ﷺ﷽«»“”(),،؛:!?؟.٠-٩0-9]/gu, " ").split(/\s+/u).filter(Boolean);
}

function appendArabic(target, text, colorMarks = false) {
  const value = String(text || "");
  target.lang = "ar";
  target.dir = "rtl";
  target.setAttribute("aria-label", value);
  target.replaceChildren();

  if (!colorMarks) {
    target.textContent = value;
    return;
  }

  const clusters = [];
  for (const character of Array.from(value)) {
    if (arabicMarkPattern.test(character) && clusters.length) {
      clusters[clusters.length - 1].marks += character;
    } else {
      clusters.push({ base: character, marks: "" });
    }
  }

  clusters.forEach(cluster => {
    if (!cluster.marks) {
      const span = document.createElement("span");
      span.className = "arabic-base";
      span.textContent = cluster.base;
      span.setAttribute("aria-hidden", "true");
      target.append(span);
      return;
    }
    const group = document.createElement("span");
    group.className = "arabic-cluster";
    group.setAttribute("aria-hidden", "true");
    const base = document.createElement("span");
    base.className = "arabic-base";
    base.textContent = cluster.base;
    const marks = document.createElement("span");
    marks.className = "arabic-marks";
    marks.textContent = cluster.marks;
    group.append(base, marks);
    target.append(group);
  });
}

function setText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value || "";
}

function sourcePageHref(page) {
  return `${sourcePdf}#page=${page}&zoom=page-fit`;
}

function saveProgress() {
  try {
    localStorage.setItem(progressKey, JSON.stringify({
      version: 1,
      lastItemId: state.questionId,
      bookmarks: [...state.bookmarks],
      completedItems: [...state.completedItems]
    }));
  } catch {
    // The workbook remains usable when browser storage is unavailable.
  }
}

function renderProgress() {
  const completed = state.completedItems.size;
  const total = workbookItems.length;
  setText("#practice-progress-label", `${completed} / ${total}`);
  const bar = $(".workbook-progress .progress-track");
  bar.setAttribute("aria-valuenow", String(completed));
  bar.querySelector("span").style.width = `${(completed / total) * 100}%`;
}

function renderCompletionControl(itemId) {
  const complete = state.completedItems.has(itemId);
  const button = $("#complete-item");
  button.setAttribute("aria-pressed", String(complete));
  button.querySelector("span").textContent = complete ? "✓" : "○";
  button.querySelectorAll("span")[1].textContent = complete ? "Practiced" : "Mark practiced";
}

function renderItemNavigator() {
  const root = $("#workbook-item-navigation");
  const groups = new Map();
  workbookItems.forEach(item => {
    if (!groups.has(item.location)) groups.set(item.location, []);
    groups.get(item.location).push(item);
  });
  root.replaceChildren();
  for (const [location, items] of groups) {
    const section = document.createElement("details");
    section.className = "workbook-index-group";
    section.open = items.some(item => item.id === state.questionId);
    const summary = document.createElement("summary");
    const title = document.createElement("span");
    title.textContent = location;
    const count = document.createElement("small");
    count.textContent = String(items.length);
    summary.append(title, count);
    const list = document.createElement("div");
    list.className = "workbook-index-items";
    items.forEach(item => {
      const sample = sampleById.get(item.id);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sample-link";
      button.dataset.question = item.id;
      button.dataset.search = `${item.label} ${item.location} ${item.number || ""}`.toLocaleLowerCase();
      const number = document.createElement("span");
      number.className = "sample-number";
      number.textContent = item.number ? String(item.number).padStart(2, "0") : "•";
      const copy = document.createElement("span");
      const label = document.createElement("strong");
      label.textContent = item.label;
      const meta = document.createElement("small");
      meta.textContent = sample ? `Draft analysis · p. ${item.printedPage}` : `Source page ${item.printedPage} · analysis pending`;
      copy.append(label, meta);
      button.append(number, copy);
      list.append(button);
    });
    section.append(summary, list);
    root.append(section);
  }
  syncItemNavigator();
}

function syncItemNavigator() {
  document.querySelectorAll(".sample-link").forEach(button => {
    const active = button.dataset.question === state.questionId;
    button.classList.toggle("is-current", active);
    button.classList.toggle("is-complete", state.completedItems.has(button.dataset.question));
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  const current = currentItem();
  const group = [...document.querySelectorAll(".workbook-index-group")]
    .find(section => section.querySelector(`[data-question="${CSS.escape(current.id)}"]`));
  if (group) group.open = true;
}

function maximumDepth(node) {
  if (!node?.children?.length) return Number(node?.depth || 0);
  return Math.max(Number(node.depth || 0), ...node.children.map(maximumDepth));
}

function renderNode(node) {
  const branch = document.createElement("div");
  branch.className = "tree-branch";
  branch.dataset.id = node.id;
  branch.dataset.kind = node.kind || "word";
  branch.dataset.depth = String(node.depth || 0);

  const card = document.createElement("article");
  card.className = "node-card";
  if (node.reviewRequired || /review required|needs review|teacher review/i.test((node.irab || "") + " " + (node.function || ""))) {
    branch.classList.add("review-draft");
    card.setAttribute("aria-label", "Proposed analysis; teacher review required");
  }

  const kind = document.createElement("span");
  kind.className = "node-kind";
  kind.textContent = node.kind === "sentence" ? "SENTENCE / CLAUSE"
    : node.kind === "phrase" ? "GRAMMATICAL GROUP"
      : node.kind === "particle" ? "PARTICLE"
        : node.kind === "morpheme" ? "ATTACHED MORPHEME"
          : node.kind === "implicit" ? "IMPLIED ELEMENT" : "WORD";
  card.append(kind);

  const surface = document.createElement("div");
  surface.className = "node-arabic";
  appendArabic(surface, node.surface, true);
  card.append(surface);

  const roleAr = document.createElement("div");
  roleAr.className = "node-role-ar";
  appendArabic(roleAr, node.labelAr || "", true);
  card.append(roleAr);

  if (node.labelEn) {
    const roleEn = document.createElement("div");
    roleEn.className = "node-role-en";
    roleEn.textContent = node.labelEn;
    card.append(roleEn);
  }
  if (node.function) {
    const roleFunction = document.createElement("div");
    roleFunction.className = "node-function";
    roleFunction.textContent = node.function;
    card.append(roleFunction);
  }
  if (node.irab) {
    const irab = document.createElement("div");
    irab.className = "node-irab";
    irab.dir = "auto";
    irab.textContent = node.irab;
    card.append(irab);
  }

  const children = document.createElement("div");
  children.className = "node-children";
  children.setAttribute("role", "group");
  children.setAttribute("aria-label", "Internal analysis");
  (node.children || []).forEach(child => children.append(renderNode(child)));

  if (node.children?.length) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "node-toggle";
    toggle.textContent = "Collapse branch";
    toggle.setAttribute("aria-expanded", "true");
    toggle.addEventListener("click", () => {
      const collapsed = branch.classList.toggle("is-collapsed");
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.textContent = collapsed ? "Expand branch" : "Collapse branch";
      requestAnimationFrame(drawConnectors);
    });
    card.append(toggle);
  }
  branch.append(card);
  if (node.children?.length) branch.append(children);
  return branch;
}

function drawConnectors() {
  const stage = $("#diagram-stage");
  const tree = $("#diagram-tree");
  const svg = $("#diagram-connectors");
  if (!stage || !tree || !svg || $("#diagram-viewport").hidden) return;

  const zoom = state.zoom || 1;
  const width = Math.max(1, stage.scrollWidth);
  const height = Math.max(1, stage.scrollHeight);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  svg.replaceChildren();
  const stageRect = stage.getBoundingClientRect();

  tree.querySelectorAll(".tree-branch").forEach(parent => {
    if (parent.classList.contains("guided-hidden") || parent.classList.contains("is-collapsed")) return;
    const parentCard = parent.querySelector(":scope > .node-card");
    const childWrap = parent.querySelector(":scope > .node-children");
    if (!parentCard || !childWrap || getComputedStyle(childWrap).display === "none") return;
    const directChildren = Array.from(childWrap.children).filter(child =>
      !child.classList.contains("guided-hidden") && !child.hidden
    );
    if (!directChildren.length) return;

    const p = parentCard.getBoundingClientRect();
    const startX = (p.left - stageRect.left + p.width / 2) / zoom;
    const startY = (p.bottom - stageRect.top) / zoom;
    const childPoints = directChildren.map(child => {
      const card = child.querySelector(":scope > .node-card");
      if (!card) return null;
      const rect = card.getBoundingClientRect();
      return {
        x: (rect.left - stageRect.left + rect.width / 2) / zoom,
        y: (rect.top - stageRect.top) / zoom
      };
    }).filter(Boolean);
    if (!childPoints.length) return;
    const branchY = startY + Math.max(12, Math.min(...childPoints.map(point => point.y)) - startY) / 2;
    childPoints.forEach(point => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M " + startX + " " + startY + " L " + startX + " " + branchY + " L " + point.x + " " + branchY + " L " + point.x + " " + point.y);
      if (parent.dataset.kind === "sentence") path.classList.add("sentence-connector");
      svg.append(path);
    });
  });
}

function applyGuidedDepth() {
  const guided = state.mode === "guided";
  $("#diagram-tree").querySelectorAll(".tree-branch").forEach(branch => {
    const depth = Number(branch.dataset.depth || 0);
    branch.classList.toggle("guided-hidden", guided && depth > state.guidedDepth);
  });
  if (guided) {
    const labelIndex = Math.min(state.guidedDepth, steps.length - 1);
    setText("#guided-step-label", steps[labelIndex]);
    $("#guided-next").disabled = state.guidedDepth >= state.maxDepth;
    $("#guided-next").textContent = state.guidedDepth >= state.maxDepth ? "All levels revealed" : "Reveal next level →";
  }
  requestAnimationFrame(drawConnectors);
}

function renderDiagram(question) {
  const tree = $("#diagram-tree");
  tree.replaceChildren(renderNode(question.tree));
  state.maxDepth = maximumDepth(question.tree);
  applyGuidedDepth();
}

function renderQuestion(question) {
  state.questionId = question.id;
  state.learningText = false;
  state.selectedTokens.clear();
  state.selectedRole = "";
  state.roleFilter = "all";
  state.roleQuery = "";
  state.practiceGroups = [];
  state.activeGroupId = null;
  state.guidedDepth = state.mode === "guided" ? 0 : state.maxDepth;

  syncItemNavigator();
  $(".mode-switcher").hidden = false;
  $(".analysis-section").hidden = false;
  $("#analysis-pending").hidden = true;
  $("#question-source").hidden = false;
  $("#source-page-preview").hidden = true;
  $("#source-page-toggle").hidden = false;
  $("#source-page-toggle").setAttribute("aria-expanded", "false");
  $("#source-page-toggle").textContent = "Show original page";
  $("#translation-toggle").hidden = false;
  $("#text-variant").hidden = !question.learningText || question.learningText === question.sourceText;
  $(".source-tools").hidden = false;

  setText("#breadcrumb-location", question.location);
  setText("#breadcrumb-question", question.number ? `Question ${question.number}` : currentItem().label);
  setText("#question-location", question.location.toUpperCase());
  setText("#question-title", question.title);
  setText("#question-number-label", currentItem().kind === "appendix-selection"
    ? String(currentItem().number)
    : question.number ? String(question.number) : "—");
  setText("#question-complexity", question.complexity.toUpperCase());
  setText("#source-page", "Printed page " + question.page);
  setText("#source-state", question.sourceState);
  setText("#translation-text", question.translation);
  setText("#learning-state", question.learningState);
  setText("#source-print-note", "Digitized source text · compare the PDF for exact printed marks");
  $("#source-open-link").href = sourcePageHref(question.page);

  const source = $("#question-source");
  appendArabic(source, question.sourceText, false);
  source.style.fontSize = "";
  state.fontScale = 1;
  $("#text-variant").setAttribute("aria-pressed", "false");
  $("#text-variant").textContent = "Show learning vowelization";
  $("#learning-state").hidden = true;
  $("#translation-panel").hidden = true;
  $("#translation-toggle").setAttribute("aria-expanded", "false");
  $("#translation-toggle").textContent = "Reveal translation";
  $("#explanation-panel").open = false;
  const notes = $("#question-notes");
  notes.replaceChildren();
  question.notes.forEach(note => {
    const li = document.createElement("li");
    li.textContent = note;
    notes.append(li);
  });

  const bookmarked = state.bookmarks.has(question.id);
  $("#bookmark-button").setAttribute("aria-pressed", String(bookmarked));
  $("#bookmark-button").querySelector("span").textContent = bookmarked ? "★" : "☆";
  $("#bookmark-button").querySelectorAll("span")[1].textContent = bookmarked ? "Bookmarked" : "Bookmark";
  renderCompletionControl(question.id);
  saveProgress();

  renderDiagram(question);
  renderPractice(question);
  updateMode();
  requestAnimationFrame(drawConnectors);
}

function renderSourceItem(item) {
  state.questionId = item.id;
  state.learningText = false;
  state.selectedTokens.clear();
  state.practiceGroups = [];
  state.activeGroupId = null;
  syncItemNavigator();

  $(".mode-switcher").hidden = true;
  $(".analysis-section").hidden = true;
  $("#analysis-pending").hidden = false;
  $("#practice-panel").hidden = true;
  $("#question-source").hidden = true;
  $("#source-page-preview").hidden = false;
  $("#source-page-toggle").hidden = true;
  $("#translation-toggle").hidden = true;
  $("#translation-panel").hidden = true;
  $("#text-variant").hidden = true;
  $(".source-tools").hidden = true;
  $("#learning-state").hidden = true;
  $("#source-print-note").textContent = "Original printed page · model answer not yet prepared";

  const pageHref = sourcePageHref(item.pdfPage);
  $("#source-pdf-frame").src = pageHref;
  $("#source-open-link").href = pageHref;
  setText("#breadcrumb-location", item.location);
  setText("#breadcrumb-question", item.label);
  setText("#question-location", item.location.toUpperCase());
  setText("#question-title", item.label);
  setText("#question-number-label", item.number ? String(item.number) : "—");
  setText("#question-complexity", "SOURCE");
  setText("#source-page", `Printed page ${item.printedPage}`);
  setText("#source-state", item.reviewState);
  setText("#source-heading", "Open the exact source page");
  setText("#analysis-pending-title", `${item.label} · analysis in review`);
  setText("#analysis-pending-copy", `The source scan for printed page ${item.printedPage} is shown above. Its transcription, translation, full vowelization, and grammatical breakdown have not passed review.`);

  const bookmarked = state.bookmarks.has(item.id);
  $("#bookmark-button").setAttribute("aria-pressed", String(bookmarked));
  $("#bookmark-button").querySelector("span").textContent = bookmarked ? "★" : "☆";
  $("#bookmark-button").querySelectorAll("span")[1].textContent = bookmarked ? "Bookmarked" : "Bookmark";
  renderCompletionControl(item.id);
  renderProgress();
  syncItemNavigator();
  saveProgress();
  requestAnimationFrame(drawConnectors);
}

function updateMode() {
  if (!currentQuestion()) return;
  document.querySelectorAll("[data-mode]").forEach(button => {
    button.setAttribute("aria-selected", String(button.dataset.mode === state.mode));
  });
  $("#guided-controls").hidden = state.mode !== "guided";
  $("#practice-panel").hidden = state.mode !== "practice";
  $("#diagram-viewport").hidden = state.mode === "practice";
  $(".diagram-legend").hidden = state.mode === "practice";
  $(".analysis-heading").hidden = state.mode === "practice";
  $("#explanation-panel").hidden = state.mode === "practice";
  $("#reveal-analysis").hidden = state.mode !== "practice";

  if (state.mode === "guided") {
    state.guidedDepth = Math.min(state.guidedDepth, state.maxDepth);
  } else if (state.mode === "full") {
    state.guidedDepth = state.maxDepth;
  }
  applyGuidedDepth();
}

function normalizeArabic(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/gu, "")
    .replace(/[،؛:,.!?؟«»“”"]/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

function filterRoleOptions() {
  const query = normalizeArabic(state.roleQuery).toLocaleLowerCase();
  let visibleCount = 0;
  document.querySelectorAll(".role-option").forEach(option => {
    const matchesGroup = state.roleFilter === "all" || option.dataset.group === state.roleFilter;
    const matchesQuery = !query || option.dataset.search.includes(query);
    option.hidden = !(matchesGroup && matchesQuery);
    if (!option.hidden) visibleCount += 1;
  });
  $("#role-empty").hidden = visibleCount > 0;
}

function renderPractice(question) {
  const bank = $("#practice-word-bank");
  bank.replaceChildren();
  const tokens = practiceTokensFor(question);
  const item = currentItem();
  setText(".practice-count", item.kind === "appendix-selection"
    ? `${item.label} · printed p. ${item.printedPage}`
    : `${item.label} · ${item.location}`);
  if (!tokens.length) {
    const note = document.createElement("p");
    note.className = "practice-message";
    note.textContent = "This item has no extracted practice text yet. Use the source page while its word-level practice is prepared.";
    bank.append(note);
  } else {
    tokens.forEach((token, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "word-choice";
      button.dataset.index = String(index);
      button.setAttribute("aria-pressed", "false");
      appendArabic(button, token, false);
      button.addEventListener("click", () => toggleToken(index, button));
      bank.append(button);
    });
  }

  const roleOptions = $("#practice-role-options");
  roleOptions.replaceChildren();
  workbookRoleOptions.forEach(item => {
    const role = typeof item === "string" ? { key: item, en: roleGlosses[item] || "Grammatical role", group: "word" } : item;
    const label = document.createElement("label");
    label.className = "role-option";
    label.dataset.group = role.group || "word";
    label.dataset.search = normalizeArabic(role.key + " " + role.en).toLocaleLowerCase();
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "practice-role";
    input.value = role.key;
    input.checked = state.selectedRole === role.key;
    input.addEventListener("change", () => { state.selectedRole = role.key; });
    const content = document.createElement("span");
    content.className = "role-option-copy";
    const arabic = document.createElement("span");
    arabic.className = "role-option-ar";
    appendArabic(arabic, role.key, false);
    const english = document.createElement("small");
    english.textContent = role.en || roleGlosses[role.key] || "Grammatical role";
    content.append(arabic, english);
    label.append(input, content);
    roleOptions.append(label);
  });
  const roleSearch = $("#role-search");
  if (roleSearch) roleSearch.value = state.roleQuery;
  document.querySelectorAll("[data-role-filter]").forEach(button => {
    const active = button.dataset.roleFilter === state.roleFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filterRoleOptions();
  setText("#practice-message", tokens.length
    ? "Select adjacent source words, then assign a role from the textbook terminology list. Compare with the proposed analysis; only Question 57 has an automated checker."
    : "Word-level practice is not ready for this source-only item.");
  $("#practice-message").className = "practice-message";
  setText("#selection-count", "No words selected");
  renderPracticeGroups(question);
}

function toggleToken(index, button) {
  if (state.selectedTokens.has(index)) state.selectedTokens.delete(index);
  else state.selectedTokens.add(index);
  button.setAttribute("aria-pressed", String(state.selectedTokens.has(index)));
  setText("#selection-count", state.selectedTokens.size
    ? state.selectedTokens.size + " word" + (state.selectedTokens.size === 1 ? "" : "s") + " selected"
    : "No words selected");
  setPracticeMessage("Choose adjacent words, then group them. The visible order follows the source sentence.");
}

function setPracticeMessage(message, kind = "") {
  const el = $("#practice-message");
  el.textContent = message;
  el.className = "practice-message" + (kind ? " is-" + kind : "");
}

function makeGroup(indices) {
  const question = currentQuestion();
  const tokens = practiceTokensFor(question);
  if (!tokens.length || !indices.length) return null;
  const sorted = Array.from(new Set(indices)).sort((a, b) => a - b);
  const contiguous = sorted.every((value, index) => index === 0 || value === sorted[index - 1] + 1);
  if (!contiguous) {
    setPracticeMessage("Keep words together in the sentence's original order; non-adjacent words cannot form one phrase.", "error");
    return null;
  }
  const surface = sorted.map(index => tokens[index]).join(" ");
  const existing = state.practiceGroups.find(item => normalizeArabic(item.surface) === normalizeArabic(surface));
  if (existing) {
    state.activeGroupId = existing.id;
    return existing;
  }
  state.groupSequence += 1;
  const group = { id: "practice-group-" + state.groupSequence, indices: sorted, surface, role: "", result: null };
  state.practiceGroups.push(group);
  state.activeGroupId = group.id;
  state.selectedTokens.clear();
  $("#practice-word-bank").querySelectorAll(".word-choice").forEach(button => button.setAttribute("aria-pressed", "false"));
  setText("#selection-count", "No words selected");
  renderPracticeGroups(question);
  setPracticeMessage("Group created. Assign its grammatical role.");
  return group;
}

function renderPracticeGroups(question) {
  const container = $("#practice-groups");
  container.replaceChildren();
  state.practiceGroups.forEach(group => {
    const card = document.createElement("div");
    card.className = "student-group" + (group.result === true ? " is-right" : group.result === false ? " is-wrong" : "");
    card.dataset.groupId = group.id;
    card.setAttribute("role", "listitem");
    const selectGroup = () => {
      state.activeGroupId = group.id;
      renderPracticeGroups(question);
      setPracticeMessage("Selected group. Choose a role and assign it.");
    };
    const top = document.createElement("div");
    top.className = "student-group-top";
    const arabic = document.createElement("button");
    arabic.type = "button";
    arabic.className = "student-group-select student-group-arabic";
    arabic.setAttribute("aria-pressed", String(state.activeGroupId === group.id));
    arabic.setAttribute("aria-label", "Select grouped words " + group.surface);
    arabic.addEventListener("click", selectGroup);
    appendArabic(arabic, group.surface, false);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      state.practiceGroups = state.practiceGroups.filter(item => item.id !== group.id);
      if (state.activeGroupId === group.id) state.activeGroupId = null;
      renderPracticeGroups(question);
    });
    top.append(arabic, remove);
    card.append(top);
    const role = document.createElement("small");
    role.textContent = group.role || (state.activeGroupId === group.id ? "Selected · role not assigned" : "Role not assigned");
    card.append(role);
    if (group.result !== null) {
      const status = document.createElement("small");
      status.textContent = group.result ? "Matches this draft answer" : "Does not match this draft answer";
      card.append(status);
    }
    container.append(card);
  });
}

$("#group-words").addEventListener("click", () => makeGroup(Array.from(state.selectedTokens)));

$("#assign-role").addEventListener("click", () => {
  let group = state.practiceGroups.find(item => item.id === state.activeGroupId);
  if (!group && state.selectedTokens.size) group = makeGroup(Array.from(state.selectedTokens));
  const role = state.selectedRole;
  if (!group) return setPracticeMessage("Select or create a word group first.", "error");
  if (!role) return setPracticeMessage("Choose a grammatical role before assigning it.", "error");
  group.role = role;
  group.result = null;
  renderPracticeGroups(currentQuestion());
  setPracticeMessage("Role assigned to the selected group. Check it when you are ready.");
});

$("#role-search").addEventListener("input", event => {
  state.roleQuery = event.target.value;
  filterRoleOptions();
});

document.querySelectorAll("[data-role-filter]").forEach(button => {
  button.addEventListener("click", () => {
    state.roleFilter = button.dataset.roleFilter;
    document.querySelectorAll("[data-role-filter]").forEach(filter => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    filterRoleOptions();
  });
});

$("#check-practice").addEventListener("click", () => {
  const question = currentQuestion();
  if (!question.expectedGroups) return setPracticeMessage("There is no reviewed answer key for this item, so it cannot be scored automatically. Compare your role choices with the proposed diagram and check uncertain parses with your instructor.");
  if (!state.practiceGroups.length) return setPracticeMessage("Create at least one word group first.", "error");
  let correct = 0;
  state.practiceGroups.forEach(group => {
    const expected = question.expectedGroups[normalizeArabic(group.surface)];
    group.result = Boolean(expected && group.role === expected);
    if (group.result) correct += 1;
  });
  renderPracticeGroups(question);
  const total = state.practiceGroups.length;
  setPracticeMessage(correct + " of " + total + " created group" + (total === 1 ? "" : "s") + " match the prototype answer. Linguistic answer key is still awaiting teacher review.", correct === total ? "success" : "error");
});

$("#practice-hint").addEventListener("click", () => {
  const question = currentQuestion();
  if (question.number !== 57) return setPracticeMessage("Switch to Question 57 to try the guided role hints.");
  const hints = [
    "First find the noun that performs the action of sitting.",
    "The two time expressions each contain an idāfah relationship.",
    "Part 3 is حَالٌ: inspect ذاكرين and the clause ينتظرون الإمام."
  ];
  const nextHint = Math.min((Number($("#practice-panel").dataset.hint || "0")), hints.length - 1);
  $("#practice-panel").dataset.hint = String(nextHint + 1);
  setPracticeMessage("Hint " + (nextHint + 1) + ": " + hints[nextHint]);
});

$("#practice-reveal").addEventListener("click", () => {
  state.mode = "full";
  state.guidedDepth = state.maxDepth;
  updateMode();
  setPracticeMessage("Model analysis revealed. Proposed roles remain marked for teacher review.");
  $("#analysis-title").scrollIntoView({ block: "start", behavior: "smooth" });
});

document.querySelectorAll("[data-mode]").forEach(button => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    state.guidedDepth = state.mode === "guided" ? 0 : state.maxDepth;
    $("#practice-panel").dataset.hint = "0";
    updateMode();
  });
});

$("#workbook-item-navigation").addEventListener("click", event => {
  const button = event.target.closest("[data-question]");
  if (!button) return;
  const item = itemById.get(button.dataset.question);
  if (!item) return;
  const sample = sampleById.get(item.id);
  if (sample) renderQuestion(sample);
  else renderSourceItem(item);
});

$("#workbook-search").addEventListener("input", event => {
  const query = normalizeArabic(event.target.value).toLocaleLowerCase();
  document.querySelectorAll(".workbook-index-group").forEach(group => {
    let hasMatch = false;
    group.querySelectorAll(".sample-link").forEach(button => {
      const matches = !query || normalizeArabic(button.dataset.search).toLocaleLowerCase().includes(query);
      button.hidden = !matches;
      hasMatch ||= matches;
    });
    group.hidden = !hasMatch;
    if (query && hasMatch) group.open = true;
  });
});

$("#guided-next").addEventListener("click", () => {
  if (state.guidedDepth < state.maxDepth) {
    state.guidedDepth += 1;
    applyGuidedDepth();
  }
});

$("#reveal-analysis").addEventListener("click", () => {
  state.mode = "full";
  state.guidedDepth = state.maxDepth;
  updateMode();
});

$("#translation-toggle").addEventListener("click", () => {
  const panel = $("#translation-panel");
  const open = panel.hidden;
  panel.hidden = !open;
  $("#translation-toggle").setAttribute("aria-expanded", String(open));
  $("#translation-toggle").textContent = open ? "Hide translation" : "Reveal translation";
});

$("#source-page-toggle").addEventListener("click", () => {
  const preview = $("#source-page-preview");
  const open = preview.hidden;
  preview.hidden = !open;
  $("#source-page-toggle").setAttribute("aria-expanded", String(open));
  $("#source-page-toggle").textContent = open ? "Hide original page" : "Show original page";
  if (open) $("#source-pdf-frame").src = sourcePageHref(currentItem().pdfPage);
});

$("#text-variant").addEventListener("click", () => {
  const question = currentQuestion();
  state.learningText = !state.learningText;
  appendArabic($("#question-source"), state.learningText ? question.learningText : question.sourceText, state.learningText);
  $("#text-variant").setAttribute("aria-pressed", String(state.learningText));
  $("#text-variant").textContent = state.learningText ? "Show printed form" : "Show learning vowelization";
  $("#learning-state").hidden = !state.learningText;
  $("#source-print-note").textContent = state.learningText
    ? "Proposed learning form · instructor review required"
    : "Digitized source text · compare the PDF for exact printed marks";
});

$("#font-smaller").addEventListener("click", () => {
  state.fontScale = Math.max(.82, Math.round((state.fontScale - .08) * 100) / 100);
  $("#question-source").style.fontSize = "calc(var(--arabic-size) * " + state.fontScale + ")";
});
$("#font-larger").addEventListener("click", () => {
  state.fontScale = Math.min(1.35, Math.round((state.fontScale + .08) * 100) / 100);
  $("#question-source").style.fontSize = "calc(var(--arabic-size) * " + state.fontScale + ")";
});

$("#bookmark-button").addEventListener("click", () => {
  const item = currentItem();
  if (state.bookmarks.has(item.id)) state.bookmarks.delete(item.id);
  else state.bookmarks.add(item.id);
  const saved = state.bookmarks.has(item.id);
  $("#bookmark-button").setAttribute("aria-pressed", String(saved));
  $("#bookmark-button").querySelector("span").textContent = saved ? "★" : "☆";
  $("#bookmark-button").querySelectorAll("span")[1].textContent = saved ? "Bookmarked" : "Bookmark";
  saveProgress();
});

$("#complete-item").addEventListener("click", () => {
  const item = currentItem();
  if (state.completedItems.has(item.id)) state.completedItems.delete(item.id);
  else state.completedItems.add(item.id);
  renderCompletionControl(item.id);
  renderProgress();
  syncItemNavigator();
  saveProgress();
});

$("#focus-button").addEventListener("click", () => {
  const enabled = document.body.classList.toggle("focus-mode");
  $("#focus-button").setAttribute("aria-pressed", String(enabled));
  $("#focus-button").querySelectorAll("span")[1].textContent = enabled ? "Exit focus" : "Focus";
  requestAnimationFrame(drawConnectors);
});

$("#zoom-out").addEventListener("click", () => changeZoom(-0.1));
$("#zoom-in").addEventListener("click", () => changeZoom(0.1));
function changeZoom(amount) {
  state.zoom = Math.max(.65, Math.min(1.35, Math.round((state.zoom + amount) * 100) / 100));
  $("#diagram-stage").style.zoom = String(state.zoom);
  setText("#zoom-label", Math.round(state.zoom * 100) + "%");
  requestAnimationFrame(drawConnectors);
}

$("#theme-toggle").addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  $("#theme-toggle").textContent = nextTheme === "dark" ? "Light appearance" : "Dark appearance";
});

function moveQuestion(delta) {
  const index = workbookItems.findIndex(item => item.id === state.questionId);
  const next = workbookItems[index + delta];
  if (!next) return;
  const sample = sampleById.get(next.id);
  if (sample) renderQuestion(sample);
  else renderSourceItem(next);
}
$("#previous-question").addEventListener("click", () => moveQuestion(-1));
$("#next-question").addEventListener("click", () => moveQuestion(1));

document.addEventListener("keydown", event => {
  const target = event.target;
  const isEditing = target.matches("input, textarea, select, [contenteditable='true']");
  if (isEditing) return;
  if (event.key === "ArrowLeft") moveQuestion(1);
  if (event.key === "ArrowRight") moveQuestion(-1);
  if (event.key === "Escape" && document.body.classList.contains("focus-mode")) {
    document.body.classList.remove("focus-mode");
    $("#focus-button").setAttribute("aria-pressed", "false");
    $("#focus-button").querySelectorAll("span")[1].textContent = "Focus";
  }
});

let connectorFrame = 0;
function queueConnectorDraw() {
  cancelAnimationFrame(connectorFrame);
  connectorFrame = requestAnimationFrame(drawConnectors);
}
if ("ResizeObserver" in window) {
  const observer = new ResizeObserver(queueConnectorDraw);
  observer.observe($("#diagram-viewport"));
  observer.observe($("#diagram-tree"));
} else {
  window.addEventListener("resize", queueConnectorDraw);
}

renderItemNavigator();
if (currentQuestion()) renderQuestion(currentQuestion());
else renderSourceItem(currentItem());
renderProgress();
window.__prototypeReady = true;
