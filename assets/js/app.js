import { evaluate, EngineError } from "./engine.js";
import { CATEGORIES, convert } from "./converter.js";

const dom = Object.freeze({
    display: document.querySelector("#display"),
    expressionDisplay: document.querySelector("#expression-display"),
    calculatorCard: document.querySelector("#view-calculator"),
    historyContainer: document.querySelector("#history-content"),
    clearHistoryButton: document.querySelector("#clear-history"),
    exportHistoryButton: document.querySelector("#export-history"),
    undoButton: document.querySelector("#undo-btn"),
    historyToggle: document.querySelector("#history-toggle"),
    historyPanel: document.querySelector("#history-panel"),
    closeHistoryButton: document.querySelector("#close-history"),
    memoryStatus: document.querySelector("#memory-status"),
    themeButton: document.querySelector("#theme-toggle"),
    angleModeStatus: document.querySelector("#angle-mode-status"),
    scientificToggle: document.querySelector("#scientific-toggle"),
    scientificPanel: document.querySelector(".scientific-panel"),
    screenReaderStatus: document.querySelector("#screen-reader-status"),
    shortcutsToggle: document.querySelector("#shortcuts-toggle"),
    shortcutsModal: document.querySelector("#shortcuts-modal"),
    closeShortcuts: document.querySelector("#close-shortcuts"),
    tabCalculator: document.querySelector("#tab-calculator"),
    tabConverter: document.querySelector("#tab-converter"),
    viewCalculator: document.querySelector("#view-calculator"),
    viewConverter: document.querySelector("#view-converter"),
    converterCategory: document.querySelector("#converter-category"),
    converterFromValue: document.querySelector("#converter-from-value"),
    converterFromUnit: document.querySelector("#converter-from-unit"),
    converterToValue: document.querySelector("#converter-to-value"),
    converterToUnit: document.querySelector("#converter-to-unit"),
    converterSwap: document.querySelector("#converter-swap"),
});

const STORAGE_KEYS = Object.freeze({
    history: "ledger.history",
    memory: "ledger.memory",
    theme: "ledger.theme",
    angleMode: "ledger.angleMode",
    expression: "ledger.expression",
    converterCategory: "ledger.converterCategory",
});
const MAX_HISTORY_ITEMS = 30;
const MAX_UNDO_STEPS = 20;

const state = {
    expression: "",
    lastResult: null,
    angleMode: "deg",
    memoryValue: 0,
    calculationHistory: [],
    undoStack: [],
    awaitingFreshInput: false,
};

// Tokens that continue chaining from a just-computed result (e.g. "79" then "+" keeps "79+").
// Anything else (a digit, a bracket, a function, a constant) starts a brand-new expression.
const CONTINUATION_TOKENS = new Set(["+", "-", "*", "/", "^", "%", ")"]);

function readStorage(key, fallback) {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Storage is optional; the calculator continues to work in memory.
    }
}

function removeStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        // Storage is optional.
    }
}

function formatNumber(value) {
    if (!Number.isFinite(value)) return null;
    const rounded = Number(value.toPrecision(12));
    return rounded.toLocaleString("en-US", { maximumFractionDigits: 10, useGrouping: true });
}

function setTextContent(element, value) {
    if (element && element.textContent !== value) element.textContent = value;
}

/* ---------- Display ---------- */

function livePreview() {
    if (!state.expression.trim()) return null;
    try {
        const value = evaluate(state.expression, state.angleMode);
        return formatNumber(value);
    } catch {
        return null;
    }
}

function updateDisplay() {
    setTextContent(dom.expressionDisplay, state.expression || "0");
    const preview = livePreview();
    const shown = preview ?? (state.lastResult !== null ? formatNumber(state.lastResult) : "0");
    setTextContent(dom.display, shown ?? "0");
    setTextContent(dom.screenReaderStatus, `Result ${shown ?? "0"}`);
}

function updateMemoryStatus() {
    setTextContent(dom.memoryStatus, `M ${formatNumber(state.memoryValue) ?? "0"}`);
}

function updateAngleModeStatus() {
    const label = state.angleMode === "deg" ? "DEG" : "RAD";
    setTextContent(dom.angleModeStatus, label);
    dom.angleModeStatus?.setAttribute("aria-label", `Toggle angle mode, currently ${state.angleMode === "deg" ? "degrees" : "radians"}`);
}

function showError(message) {
    if (!dom.display) return;
    dom.display.textContent = message || "Error";
    dom.display.classList.add("error");
    window.setTimeout(() => {
        dom.display?.classList.remove("error");
        updateDisplay();
    }, 1400);
}

/* ---------- Expression editing ---------- */

function pushUndo() {
    state.undoStack.push(state.expression);
    if (state.undoStack.length > MAX_UNDO_STEPS) state.undoStack.shift();
}

function consumeFreshInputFlag(isContinuation) {
    if (!state.awaitingFreshInput) return;
    state.awaitingFreshInput = false;
    if (!isContinuation) state.expression = "";
}

function appendToken(token) {
    pushUndo();
    consumeFreshInputFlag(CONTINUATION_TOKENS.has(token));
    state.expression += token;
    updateDisplay();
}

function appendFunction(name) {
    pushUndo();
    consumeFreshInputFlag(false);
    state.expression += `${name}(`;
    updateDisplay();
}

function clearAll() {
    pushUndo();
    state.awaitingFreshInput = false;
    state.expression = "";
    updateDisplay();
}

function deleteLastChar() {
    if (state.awaitingFreshInput) return clearAll();
    pushUndo();
    state.expression = state.expression.slice(0, -1);
    updateDisplay();
}

function undo() {
    if (!state.undoStack.length) return;
    state.expression = state.undoStack.pop();
    updateDisplay();
}

function toggleSign() {
    const match = state.expression.match(/(-?\d+\.?\d*)$/);
    if (!match) return;
    pushUndo();
    const [number] = match;
    const start = state.expression.length - number.length;
    const flipped = number.startsWith("-") ? number.slice(1) : `-${number}`;
    state.expression = state.expression.slice(0, start) + flipped;
    state.awaitingFreshInput = false;
    updateDisplay();
}

function computeResult() {
    if (!state.expression.trim()) return;
    try {
        const result = evaluate(state.expression, state.angleMode);
        const formatted = formatNumber(result);
        if (formatted === null) throw new EngineError("Undefined result");
        saveCalculation(state.expression, formatted);
        state.lastResult = result;
        state.expression = String(result);
        state.undoStack = [];
        state.awaitingFreshInput = true;
        updateDisplay();
    } catch (error) {
        showError("Error");
        setTextContent(dom.screenReaderStatus, error instanceof EngineError ? error.message : "Calculation error");
    }
}

/* ---------- History (the tape) ---------- */

function parseHistory() {
    try {
        const saved = JSON.parse(readStorage(STORAGE_KEYS.history, "[]"));
        if (!Array.isArray(saved)) return [];
        return saved
            .filter(item => typeof item?.expression === "string" && typeof item?.result === "string")
            .slice(0, MAX_HISTORY_ITEMS)
            .map(item => ({ expression: item.expression.slice(0, 200), result: item.result, time: item.time || "" }));
    } catch {
        return [];
    }
}

function saveCalculation(expression, result) {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    state.calculationHistory.unshift({ expression, result, time });
    state.calculationHistory = state.calculationHistory.slice(0, MAX_HISTORY_ITEMS);
    writeStorage(STORAGE_KEYS.history, JSON.stringify(state.calculationHistory));
    renderHistory();
}

function createEmptyHistory() {
    const empty = document.createElement("div");
    const icon = document.createElement("span");
    const title = document.createElement("p");
    const message = document.createElement("small");
    empty.className = "empty-history";
    icon.textContent = "✎";
    icon.setAttribute("aria-hidden", "true");
    title.textContent = "Nothing printed yet";
    message.textContent = "Every calculation you run appears here";
    empty.append(icon, title, message);
    return empty;
}

function renderHistory() {
    if (!dom.historyContainer) return;
    if (!state.calculationHistory.length) {
        dom.historyContainer.replaceChildren(createEmptyHistory());
        return;
    }

    const entries = document.createDocumentFragment();
    state.calculationHistory.forEach(({ expression, result, time }) => {
        const entry = document.createElement("button");
        const stamp = document.createElement("span");
        const expressionElement = document.createElement("p");
        const resultElement = document.createElement("strong");
        entry.type = "button";
        entry.className = "history-item";
        entry.dataset.result = result;
        entry.title = `Reuse result ${result}`;
        stamp.className = "history-stamp";
        stamp.textContent = time || "printed";
        expressionElement.textContent = expression;
        resultElement.textContent = `= ${result}`;
        entry.append(stamp, expressionElement, resultElement);
        entries.append(entry);
    });
    dom.historyContainer.replaceChildren(entries);
}

function selectHistoryItem(event) {
    const entry = event.target.closest(".history-item");
    if (!entry || !dom.historyContainer?.contains(entry)) return;
    pushUndo();
    state.awaitingFreshInput = false;
    // History results are formatted for display, so remove grouping separators
    // before returning one to the expression engine.
    state.expression = (entry.dataset.result ?? "").replace(/,/g, "");
    updateDisplay();
}

function exportHistory() {
    if (!state.calculationHistory.length) return;
    const lines = state.calculationHistory
        .slice()
        .reverse()
        .map(({ time, expression, result }) => `[${time}] ${expression} = ${result}`);
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ledger-calculator-history.txt";
    link.click();
    URL.revokeObjectURL(url);
}

/* ---------- Memory ---------- */

function currentValueForMemory() {
    if (state.expression.trim()) {
        try {
            return evaluate(state.expression, state.angleMode);
        } catch {
            // Fall back to the most recently computed result below.
        }
    }
    return state.lastResult;
}

function adjustMemory(sign) {
    const value = currentValueForMemory();
    if (Number.isFinite(value)) state.memoryValue += sign * value;
    if (!Number.isFinite(state.memoryValue)) state.memoryValue = 0;
    writeStorage(STORAGE_KEYS.memory, String(state.memoryValue));
    updateMemoryStatus();
}

function recallMemory() {
    pushUndo();
    consumeFreshInputFlag(false);
    state.expression += formatNumber(state.memoryValue)?.replace(/,/g, "") ?? "0";
    updateDisplay();
}

function clearMemory() {
    state.memoryValue = 0;
    writeStorage(STORAGE_KEYS.memory, "0");
    updateMemoryStatus();
}

/* ---------- Buttons ---------- */

const ACTION_HANDLERS = Object.freeze({
    calculate: computeResult,
    clear: clearAll,
    delete: deleteLastChar,
    sign: toggleSign,
    "memory-add": () => adjustMemory(1),
    "memory-minus": () => adjustMemory(-1),
    "memory-recall": recallMemory,
    "memory-clear": clearMemory,
});

function handleCalculatorButtonClick(event) {
    const button = event.target.closest(".calc-btn, .science-btn, .quick-btn");
    if (!button || !dom.calculatorCard?.contains(button)) return;

    const { action, token, func } = button.dataset;
    if (func) return appendFunction(func);
    if (token) return appendToken(token);
    ACTION_HANDLERS[action]?.();
}

/* ---------- Theme / angle mode / scientific panel ---------- */

function applyTheme(theme) {
    document.body.classList.toggle("paper-theme", theme === "paper");
    if (dom.themeButton) {
        dom.themeButton.textContent = theme === "paper" ? "Paper" : "Ink";
        dom.themeButton.title = `Switch to ${theme === "paper" ? "Ink" : "Paper"} theme`;
        dom.themeButton.setAttribute("aria-label", `Switch to ${theme === "paper" ? "Ink" : "Paper"} theme`);
    }
}

function toggleTheme() {
    const next = document.body.classList.contains("paper-theme") ? "ink" : "paper";
    applyTheme(next);
    writeStorage(STORAGE_KEYS.theme, next);
}

function toggleAngleMode() {
    state.angleMode = state.angleMode === "deg" ? "rad" : "deg";
    writeStorage(STORAGE_KEYS.angleMode, state.angleMode);
    updateAngleModeStatus();
    updateDisplay();
}

function toggleScientificPanel() {
    const isCollapsed = dom.scientificPanel?.classList.toggle("is-collapsed") ?? false;
    if (dom.scientificToggle) {
        dom.scientificToggle.textContent = isCollapsed ? "Show" : "Hide";
        dom.scientificToggle.title = `${isCollapsed ? "Show" : "Hide"} scientific tools`;
        dom.scientificToggle.setAttribute("aria-expanded", String(!isCollapsed));
    }
}

function setHistoryPanel(isOpen) {
    dom.historyPanel?.classList.toggle("active", isOpen);
    dom.historyPanel?.setAttribute("aria-hidden", String(!isOpen));
    dom.historyToggle?.setAttribute("aria-expanded", String(isOpen));
}

function setShortcutsModal(isOpen) {
    if (!dom.shortcutsModal) return;
    dom.shortcutsModal.hidden = !isOpen;
}

/* ---------- Views ---------- */

function setView(view) {
    const isCalculator = view === "calculator";
    dom.viewCalculator.hidden = !isCalculator;
    dom.viewConverter.hidden = isCalculator;
    dom.tabCalculator.classList.toggle("active", isCalculator);
    dom.tabConverter.classList.toggle("active", !isCalculator);
    dom.tabCalculator.setAttribute("aria-selected", String(isCalculator));
    dom.tabConverter.setAttribute("aria-selected", String(!isCalculator));
}

/* ---------- Converter ---------- */

function populateConverterCategories() {
    dom.converterCategory.replaceChildren(
        ...Object.entries(CATEGORIES).map(([key, category]) => {
            const option = document.createElement("option");
            option.value = key;
            option.textContent = category.label;
            return option;
        })
    );
}

function populateUnitSelect(select, categoryKey, preferredValue) {
    const category = CATEGORIES[categoryKey];
    const entries = Object.entries(category.units);
    select.replaceChildren(
        ...entries.map(([key, unit]) => {
            const option = document.createElement("option");
            option.value = key;
            option.textContent = unit.label;
            return option;
        })
    );
    const hasPreferred = entries.some(([key]) => key === preferredValue);
    select.value = hasPreferred ? preferredValue : entries[0][0];
}

function runConversion() {
    const categoryKey = dom.converterCategory.value;
    const fromUnit = dom.converterFromUnit.value;
    const toUnit = dom.converterToUnit.value;
    const rawValue = Number(dom.converterFromValue.value);

    if (!Number.isFinite(rawValue)) {
        dom.converterToValue.textContent = "—";
        return;
    }

    try {
        const result = convert(categoryKey, fromUnit, toUnit, rawValue);
        dom.converterToValue.textContent = formatNumber(result) ?? "—";
    } catch {
        dom.converterToValue.textContent = "—";
    }
}

function onCategoryChange() {
    const categoryKey = dom.converterCategory.value;
    populateUnitSelect(dom.converterFromUnit, categoryKey);
    const units = Object.keys(CATEGORIES[categoryKey].units);
    populateUnitSelect(dom.converterToUnit, categoryKey, units[1] ?? units[0]);
    writeStorage(STORAGE_KEYS.converterCategory, categoryKey);
    runConversion();
}

function swapConverterUnits() {
    const from = dom.converterFromUnit.value;
    const to = dom.converterToUnit.value;
    dom.converterFromUnit.value = to;
    dom.converterToUnit.value = from;
    runConversion();
}

function initialiseConverter() {
    populateConverterCategories();
    const savedCategory = readStorage(STORAGE_KEYS.converterCategory, "length");
    dom.converterCategory.value = Object.hasOwn(CATEGORIES, savedCategory) ? savedCategory : "length";
    onCategoryChange();

    dom.converterCategory.addEventListener("change", onCategoryChange);
    dom.converterFromUnit.addEventListener("change", runConversion);
    dom.converterToUnit.addEventListener("change", runConversion);
    dom.converterFromValue.addEventListener("input", runConversion);
    dom.converterSwap.addEventListener("click", swapConverterUnits);
}

/* ---------- Copy ---------- */

async function copyDisplayValue() {
    const value = dom.display?.textContent;
    if (!value || !dom.display) return;

    try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(value.replace(/,/g, ""));
    } catch {
        // Clipboard access is optional; the visual acknowledgement still fires.
    }

    dom.display.classList.add("copied");
    window.setTimeout(() => dom.display?.classList.remove("copied"), 800);
}

/* ---------- Keyboard ---------- */

const KEY_TOKENS = new Set(["+", "-", "*", "/", "^", "(", ")", "%", "."]);

function handleKeyboardShortcut(event) {
    const target = event.target;
    const isEditableField = target instanceof HTMLTextAreaElement
        || (target instanceof HTMLInputElement)
        || target.isContentEditable;

    if (event.key === "Escape") {
        if (!dom.shortcutsModal.hidden) return setShortcutsModal(false);
        if (dom.historyPanel?.classList.contains("active")) return setHistoryPanel(false);
        if (!isEditableField) return clearAll();
        return;
    }

    if (isEditableField || event.ctrlKey || event.metaKey || event.altKey) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z" && !isEditableField) {
            event.preventDefault();
            undo();
        }
        return;
    }

    if (event.key === "?") {
        event.preventDefault();
        setShortcutsModal(true);
        return;
    }

    if (/^\d$/.test(event.key) || KEY_TOKENS.has(event.key)) {
        event.preventDefault();
        appendToken(event.key);
        return;
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        computeResult();
        return;
    }

    if (event.key === "Backspace") {
        event.preventDefault();
        deleteLastChar();
    }
}

/* ---------- PWA ---------- */

function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch(() => {
            // Offline support is a progressive enhancement; ignore failures.
        });
    });
}

/* ---------- Boot ---------- */

function restorePersistedState() {
    state.calculationHistory = parseHistory();

    const savedMemory = Number(readStorage(STORAGE_KEYS.memory, "0"));
    state.memoryValue = Number.isFinite(savedMemory) ? savedMemory : 0;

    state.angleMode = readStorage(STORAGE_KEYS.angleMode, "deg") === "rad" ? "rad" : "deg";

    const savedExpression = readStorage(STORAGE_KEYS.expression, "");
    if (savedExpression) state.expression = savedExpression;

    applyTheme(readStorage(STORAGE_KEYS.theme, "ink") === "paper" ? "paper" : "ink");
}

function initialiseCalculator() {
    restorePersistedState();

    dom.calculatorCard?.addEventListener("click", handleCalculatorButtonClick);
    dom.historyContainer?.addEventListener("click", selectHistoryItem);
    dom.clearHistoryButton?.addEventListener("click", () => {
        state.calculationHistory = [];
        removeStorage(STORAGE_KEYS.history);
        renderHistory();
    });
    dom.exportHistoryButton?.addEventListener("click", exportHistory);
    dom.undoButton?.addEventListener("click", undo);
    dom.themeButton?.addEventListener("click", toggleTheme);
    dom.scientificToggle?.addEventListener("click", toggleScientificPanel);
    dom.historyToggle?.addEventListener("click", () => setHistoryPanel(!dom.historyPanel?.classList.contains("active")));
    dom.closeHistoryButton?.addEventListener("click", () => setHistoryPanel(false));
    dom.angleModeStatus?.addEventListener("click", toggleAngleMode);
    dom.angleModeStatus?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleAngleMode();
        }
    });
    dom.shortcutsToggle?.addEventListener("click", () => setShortcutsModal(true));
    dom.closeShortcuts?.addEventListener("click", () => setShortcutsModal(false));
    dom.shortcutsModal?.addEventListener("click", event => {
        if (event.target === dom.shortcutsModal) setShortcutsModal(false);
    });
    dom.tabCalculator?.addEventListener("click", () => setView("calculator"));
    dom.tabConverter?.addEventListener("click", () => setView("converter"));
    document.addEventListener("keydown", handleKeyboardShortcut);
    dom.display?.addEventListener("dblclick", copyDisplayValue);
    window.addEventListener("beforeunload", () => writeStorage(STORAGE_KEYS.expression, state.expression));

    initialiseConverter();
    renderHistory();
    updateMemoryStatus();
    updateAngleModeStatus();
    updateDisplay();
    registerServiceWorker();
}

initialiseCalculator();
