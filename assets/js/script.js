/* Smart Calculator v2.0.0 */

const dom = Object.freeze({
    display: document.querySelector("#display"),
    previousDisplay: document.querySelector("#previous-display"),
    calculatorCard: document.querySelector(".calculator-card"),
    historyContainer: document.querySelector("#history-content"),
    clearHistoryButton: document.querySelector("#clear-history"),
    historyToggle: document.querySelector("#history-toggle"),
    historyPanel: document.querySelector("#history-panel"),
    closeHistoryButton: document.querySelector("#close-history"),
    memoryStatus: document.querySelector("#memory-status"),
    themeButton: document.querySelector("#theme-toggle"),
    scientificToggle: document.querySelector("#scientific-toggle"),
    scientificPanel: document.querySelector(".scientific-panel"),
    screenReaderStatus: document.querySelector("#screen-reader-status"),
});

const STORAGE_KEYS = Object.freeze({
    history: "calculatorHistory",
    memory: "calculatorMemory",
    theme: "calculatorTheme",
    lastValue: "calculatorLastValue"
});
const MAX_HISTORY_ITEMS = 20;
const NUMBER_KEY_PATTERN = /^\d$/;
const OPERATOR_SYMBOLS = Object.freeze({ "+": "+", "-": "−", "*": "×", "/": "÷" });
const CALCULATION_OPERATIONS = Object.freeze({
    "+": (left, right) => left + right,
    "-": (left, right) => left - right,
    "*": (left, right) => left * right,
    "/": (left, right) => right === 0 ? null : left / right
});
const SCIENTIFIC_OPERATIONS = Object.freeze({
    sin: value => Math.sin(value * Math.PI / 180),
    cos: value => Math.cos(value * Math.PI / 180),
    tan: value => Math.tan(value * Math.PI / 180),
    sqrt: value => value < 0 ? NaN : Math.sqrt(value),
    power: value => value ** 2,
    log: value => value > 0 ? Math.log10(value) : NaN
});
const KEYBOARD_ACTIONS = Object.freeze({
    Enter: pressEquals,
    "=": pressEquals,
    Escape: clearCalculator,
    Backspace: deleteNumber,
    "%": applyPercentage
});

const state = {
    currentInput: "",
    previousInput: "",
    operator: null,
    shouldResetDisplay: false,
    lastOperator: null,
    lastOperand: null,
    calculationHistory: [],
    memoryValue: 0
};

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
        // Storage is optional; the calculator continues to work in memory.
    }
}

function formatNumber(value) {
    if (!Number.isFinite(value)) return null;
    return Number(value.toPrecision(12)).toString();
}

function parseHistory() {
    try {
        const savedHistory = JSON.parse(readStorage(STORAGE_KEYS.history, "[]"));
        if (!Array.isArray(savedHistory)) return [];

        return savedHistory.reduce((history, item) => {
            const result = formatNumber(Number(item?.result));
            if (typeof item?.expression !== "string" || result === null) return history;
            history.push({ expression: item.expression.slice(0, 200), result });
            return history;
        }, []).slice(0, MAX_HISTORY_ITEMS);
    } catch {
        return [];
    }
}

function setTextContent(element, value) {
    if (element && element.textContent !== value) element.textContent = value;
}

function updateDisplay() {
    const visibleValue = state.currentInput || "0";
    if (dom.display && dom.display.value !== visibleValue) dom.display.value = visibleValue; setTextContent(dom.screenReaderStatus, `Result ${visibleValue}`);

    const previousValue = state.previousInput && state.operator
        ? `${state.previousInput} ${OPERATOR_SYMBOLS[state.operator]}`
        : state.previousInput;
    setTextContent(dom.previousDisplay, previousValue);
}

function updateMemoryStatus() {
    setTextContent(dom.memoryStatus, `M: ${formatNumber(state.memoryValue) ?? "0"}`);
}

function resetCalculationState() {
    state.currentInput = "";
    state.previousInput = "";
    state.operator = null;
    state.lastOperator = null;
    state.lastOperand = null;
    state.shouldResetDisplay = false;
}

function showError() {
    resetCalculationState();
    state.shouldResetDisplay = true;
    if (!dom.display) return;

    dom.display.value = "Error";
    dom.display.classList.add("error");
    window.setTimeout(() => {
        dom.display?.classList.remove("error");
        updateDisplay();
    }, 1500);
}

function inputNumber(value) {
    if (state.shouldResetDisplay) {
        state.currentInput = "";
        state.shouldResetDisplay = false;
    }

    if (value === ".") {
        if (state.currentInput.includes(".")) return;
        state.currentInput = state.currentInput || "0";
        state.currentInput += ".";
    } else if (state.currentInput === "0") {
        state.currentInput = value === "0" ? "0" : value;
    } else if (state.currentInput === "-0") {
        state.currentInput = value === "0" ? "-0" : `-${value}`;
    } else {
        state.currentInput += value;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (!state.currentInput && !state.previousInput) return;

    if (!state.currentInput) {
        state.operator = selectedOperator;
        updateDisplay();
        return;
    }

    if (state.operator && state.previousInput && !state.shouldResetDisplay) calculate();
    state.previousInput = state.currentInput;
    state.currentInput = "";
    state.operator = selectedOperator;
    state.shouldResetDisplay = false;
    updateDisplay();
}

function saveCalculation(expression, result) {
    state.calculationHistory.unshift({ expression, result });
    state.calculationHistory = state.calculationHistory.slice(0, MAX_HISTORY_ITEMS);
    writeStorage(STORAGE_KEYS.history, JSON.stringify(state.calculationHistory));
    renderHistory();
}

function calculate() {
    const previous = Number(state.previousInput);
    const current = Number(state.currentInput);
    const operation = CALCULATION_OPERATIONS[state.operator];
    if (!operation) return false;
    if (!Number.isFinite(previous) || !Number.isFinite(current)) {
        showError();
        return false;
    }

    const result = operation(previous, current);
    const formattedResult = result === null ? null : formatNumber(result);
    if (formattedResult === null) {
        showError();
        return false;
    }

    saveCalculation(`${previous} ${OPERATOR_SYMBOLS[state.operator]} ${current}`, formattedResult);
    state.lastOperator = state.operator;
    state.lastOperand = current;
    state.currentInput = formattedResult;
    state.previousInput = "";
    state.operator = null;
    state.shouldResetDisplay = true;
    updateDisplay();
    return true;
}

function pressEquals() {
    if (state.previousInput && state.currentInput && state.operator) return calculate();
    if (!state.lastOperator || state.lastOperand === null || !state.currentInput) return false;

    state.previousInput = state.currentInput;
    state.currentInput = String(state.lastOperand);
    state.operator = state.lastOperator;
    return calculate();
}

function clearCalculator() {
    resetCalculationState();
    updateDisplay();
}

function deleteNumber() {
    if (state.shouldResetDisplay) return clearCalculator();
    state.currentInput = state.currentInput.slice(0, -1);
    updateDisplay();
}

function toggleSign() {
    if (!state.currentInput) return;
    state.currentInput = state.currentInput.startsWith("-")
        ? state.currentInput.slice(1)
        : `-${state.currentInput}`;
    state.shouldResetDisplay = false;
    updateDisplay();
}

function applyUnaryOperation(operation) {

    if (!state.currentInput) return;

    const input = Number(state.currentInput);

    const formattedResult =
        Number.isFinite(input)
            ? formatNumber(operation(input))
            : null;

    if (formattedResult === null)
        return showError();

    state.currentInput = formattedResult;

    // Keep pending operations alive.
    // Example:
    // 2 + 3 √ + 4 =
    // should become
    // 2 + √3 + 4

    state.shouldResetDisplay = false;

    updateDisplay();
}
function applyScientificOperation(name) {
    const operation = SCIENTIFIC_OPERATIONS[name];
    if (operation) applyUnaryOperation(operation);
}

function applyPercentage() {
    applyUnaryOperation(value => value / 100);
}

function adjustMemory(amount) {
    const currentValue = Number(state.currentInput);
    if (state.currentInput && Number.isFinite(currentValue)) state.memoryValue += amount * currentValue;
    if (!Number.isFinite(state.memoryValue)) state.memoryValue = 0;
    writeStorage(STORAGE_KEYS.memory, String(state.memoryValue));
    updateMemoryStatus();
}

function recallMemory() {
    state.currentInput = formatNumber(state.memoryValue) ?? "0";
    state.shouldResetDisplay = true;
    updateDisplay();
}

function clearMemory() {
    state.memoryValue = 0;
    writeStorage(STORAGE_KEYS.memory, "0");
    updateMemoryStatus();
}

const ACTION_HANDLERS = Object.freeze({
    calculate: pressEquals,
    clear: clearCalculator,
    delete: deleteNumber,
    percentage: applyPercentage,
    sign: toggleSign,
    "memory-add": () => adjustMemory(1),
    "memory-minus": () => adjustMemory(-1),
    "memory-recall": recallMemory,
    "memory-clear": clearMemory
});

function handleCalculatorButtonClick(event) {
    const button = event.target.closest(".calc-btn, .science-btn, .quick-btn");
    if (!button || !dom.calculatorCard?.contains(button)) return;

    const { action, value } = button.dataset;
    if (value && (NUMBER_KEY_PATTERN.test(value) || value === ".")) return inputNumber(value);
    if (Object.hasOwn(OPERATOR_SYMBOLS, value)) return chooseOperator(value);
    if (button.classList.contains("science-btn")) return applyScientificOperation(value);
    ACTION_HANDLERS[action]?.();
}

function createEmptyHistory() {
    const empty = document.createElement("div");
    const icon = document.createElement("span");
    const title = document.createElement("p");
    const message = document.createElement("small");
    empty.className = "empty-history";
    icon.textContent = "📜";
    icon.setAttribute("aria-hidden", "true");
    title.textContent = "No calculations yet";
    message.textContent = "Your calculation history will appear here";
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
    state.calculationHistory.forEach(({ expression, result }) => {
        const entry = document.createElement("button");
        const expressionElement = document.createElement("p");
        const resultElement = document.createElement("strong");
        entry.type = "button";
        entry.className = "history-item";
        entry.dataset.result = result;
        entry.title = `Reuse result ${result}`;
        expressionElement.textContent = expression;
        resultElement.textContent = `= ${result}`;
        entry.append(expressionElement, resultElement);
        entries.append(entry);
    });
    dom.historyContainer.replaceChildren(entries);
}

function selectHistoryItem(event) {
    const entry = event.target.closest(".history-item");
    if (!entry || !dom.historyContainer?.contains(entry)) return;
    state.currentInput = entry.dataset.result ?? "";
    state.previousInput = "";
    state.operator = null;
    state.shouldResetDisplay = true;
    updateDisplay();
}

function toggleTheme() {
    const isLightTheme = document.body.classList.toggle("light-theme");
    if (dom.themeButton) {
        dom.themeButton.textContent = isLightTheme ? "☀️" : "🌙";
        dom.themeButton.setAttribute("aria-label", `Switch to ${isLightTheme ? "dark" : "light"} theme`);
    }
    writeStorage(STORAGE_KEYS.theme, isLightTheme ? "light" : "dark");
}

function setHistoryPanel(isOpen) {
    dom.historyPanel?.classList.toggle("active", isOpen);
    dom.historyPanel?.setAttribute("aria-hidden", String(!isOpen));
    dom.historyToggle?.setAttribute("aria-expanded", String(isOpen));
}

function toggleScientificPanel() {
    const isCollapsed = dom.scientificPanel?.classList.toggle("is-collapsed") ?? false;
    if (dom.scientificToggle) {
        dom.scientificToggle.textContent = isCollapsed ? "Show" : "Hide";
        dom.scientificToggle.title = `${isCollapsed ? "Show" : "Hide"} scientific tools`;
        dom.scientificToggle.setAttribute("aria-expanded", String(!isCollapsed));
    }
}

async function copyDisplayValue() {
    const value = dom.display?.value;
    if (!value || !dom.display) return;

    try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(value);
    } catch {
        try {
            dom.display.select();
            document.execCommand?.("copy");
            dom.display.setSelectionRange(0, 0);
        } catch {
            // Copying is optional; retain the visual acknowledgement for the interaction.
        }
    }

    dom.display.classList.add("copied");
    window.setTimeout(() => dom.display?.classList.remove("copied"), 800);
}

function handleKeyboardShortcut(event) {
    const target = event.target;
    const isEditableField = target instanceof HTMLTextAreaElement
        || (target instanceof HTMLInputElement && !target.readOnly)
        || target.isContentEditable;
    if (event.ctrlKey || event.metaKey || event.altKey || isEditableField) return;

    const { key } = event;
    if (NUMBER_KEY_PATTERN.test(key) || key === ".") {
        event.preventDefault();
        inputNumber(key);
    } else if (Object.hasOwn(OPERATOR_SYMBOLS, key)) {
        event.preventDefault();
        chooseOperator(key);
    } else if (KEYBOARD_ACTIONS[key]) {
        event.preventDefault();
        KEYBOARD_ACTIONS[key]();
    }
}

function restorePersistedState() {
    state.calculationHistory = parseHistory();
    const savedMemory = Number(readStorage(STORAGE_KEYS.memory, "0"));
    state.memoryValue = Number.isFinite(savedMemory) ? savedMemory : 0;

    const savedValue = readStorage(STORAGE_KEYS.lastValue, "");
    if (savedValue && formatNumber(Number(savedValue)) !== null) state.currentInput = savedValue;

    if (readStorage(STORAGE_KEYS.theme, "dark") === "light") toggleTheme();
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
    dom.themeButton?.addEventListener("click", toggleTheme);
    dom.scientificToggle?.addEventListener("click", toggleScientificPanel);
    dom.historyToggle?.addEventListener("click", () => setHistoryPanel(!dom.historyPanel?.classList.contains("active")));
    dom.closeHistoryButton?.addEventListener("click", () => setHistoryPanel(false));
    document.addEventListener("keydown", handleKeyboardShortcut);
    dom.display?.addEventListener("dblclick", copyDisplayValue);
    window.addEventListener("beforeunload", () => writeStorage(STORAGE_KEYS.lastValue, state.currentInput));
    renderHistory();
    updateMemoryStatus();
    updateDisplay();
}

initialiseCalculator();
