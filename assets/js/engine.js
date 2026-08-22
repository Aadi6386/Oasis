/**
 * Ledger Engine — expression tokenizer, parser (shunting-yard) and evaluator.
 * Pure functions, no DOM access, so it can be unit-tested in isolation.
 */

const FUNCTIONS = Object.freeze({
    sin: (x, mode) => Math.sin(toRadians(x, mode)),
    cos: (x, mode) => Math.cos(toRadians(x, mode)),
    tan: (x, mode) => Math.tan(toRadians(x, mode)),
    asin: (x, mode) => fromRadians(Math.asin(x), mode),
    acos: (x, mode) => fromRadians(Math.acos(x), mode),
    atan: (x, mode) => fromRadians(Math.atan(x), mode),
    sqrt: x => (x < 0 ? NaN : Math.sqrt(x)),
    cbrt: x => Math.cbrt(x),
    ln: x => (x > 0 ? Math.log(x) : NaN),
    log: x => (x > 0 ? Math.log10(x) : NaN),
    abs: x => Math.abs(x),
});

const CONSTANTS = Object.freeze({ pi: Math.PI, e: Math.E });

const OPERATORS = Object.freeze({
    "+": { precedence: 1, assoc: "L", apply: (a, b) => a + b },
    "-": { precedence: 1, assoc: "L", apply: (a, b) => a - b },
    "*": { precedence: 2, assoc: "L", apply: (a, b) => a * b },
    "/": { precedence: 2, assoc: "L", apply: (a, b) => (b === 0 ? NaN : a / b) },
    "^": { precedence: 4, assoc: "R", apply: (a, b) => a ** b },
    "u-": { precedence: 3, assoc: "R", apply: a => -a, unary: true },
});

function toRadians(value, mode) { return mode === "deg" ? (value * Math.PI) / 180 : value; }
function fromRadians(value, mode) { return mode === "deg" ? (value * 180) / Math.PI : value; }

class EngineError extends Error {}

/**
 * Turn a raw expression string into a flat token list.
 * Token shapes: {type:'number', value}, {type:'op', value}, {type:'func', value},
 * {type:'const', value}, {type:'lparen'}, {type:'rparen'}, {type:'percent'}
 */
export function tokenize(input) {
    const source = input.replace(/\s+/g, "");
    const tokens = [];
    let i = 0;

    const prevSignificant = () => tokens[tokens.length - 1];
    const isValueEnd = token =>
        token && (token.type === "number" || token.type === "rparen" || token.type === "const" || token.type === "percent");

    while (i < source.length) {
        const ch = source[i];

        if (/\d|\./.test(ch)) {
            let j = i + 1;
            while (j < source.length && /[\d.]/.test(source[j])) j++;
            const raw = source.slice(i, j);
            if ((raw.match(/\./g) || []).length > 1) throw new EngineError("Malformed number");
            if (!Number.isFinite(Number(raw))) throw new EngineError("Malformed number");
            if (isValueEnd(prevSignificant())) tokens.push({ type: "op", value: "*" });
            tokens.push({ type: "number", value: Number(raw) });
            i = j;
            continue;
        }

        if (ch === "(") {
            if (isValueEnd(prevSignificant())) tokens.push({ type: "op", value: "*" });
            tokens.push({ type: "lparen" });
            i++;
            continue;
        }

        if (ch === ")") {
            tokens.push({ type: "rparen" });
            i++;
            continue;
        }

        if (ch === "%") {
            tokens.push({ type: "percent" });
            i++;
            continue;
        }

        if ("+-*/^".includes(ch)) {
            const isUnary = ch === "-" && !isValueEnd(prevSignificant());
            tokens.push({ type: "op", value: isUnary ? "u-" : ch });
            i++;
            continue;
        }

        const alpha = source.slice(i).match(/^[a-z]+/i);
        if (alpha) {
            const word = alpha[0].toLowerCase();
            const matchLen = alpha[0].length;

            const funcName = Object.keys(FUNCTIONS).find(name => word.startsWith(name));
            if (funcName && word === funcName) {
                if (isValueEnd(prevSignificant())) tokens.push({ type: "op", value: "*" });
                tokens.push({ type: "func", value: funcName });
                i += funcName.length;
                continue;
            }

            const constName = Object.keys(CONSTANTS).find(name => word.startsWith(name));
            if (constName) {
                if (isValueEnd(prevSignificant())) tokens.push({ type: "op", value: "*" });
                tokens.push({ type: "const", value: constName });
                i += constName.length;
                continue;
            }

            throw new EngineError(`Unknown symbol "${source.slice(i, i + matchLen)}"`);
        }

        throw new EngineError(`Unexpected character "${ch}"`);
    }

    return tokens;
}

/** Shunting-yard: infix tokens -> postfix (RPN) tokens. */
export function toPostfix(tokens) {
    const output = [];
    const opStack = [];

    for (const token of tokens) {
        if (token.type === "number" || token.type === "const") {
            output.push(token);
        } else if (token.type === "percent") {
            output.push({ type: "op", value: "%post" });
        } else if (token.type === "func") {
            opStack.push(token);
        } else if (token.type === "op") {
            const current = OPERATORS[token.value];
            while (opStack.length) {
                const top = opStack[opStack.length - 1];
                if (top.type !== "op") break;
                const topDef = OPERATORS[top.value];
                // A unary minus starts the right-hand operand of an operator.
                // In particular, do not pop '^' for `2^-2`; its postfix form is
                // `2 2 u- ^`, not `2 ^ 2 u-`.
                const shouldPop = !current.unary && (topDef.precedence > current.precedence
                    || (topDef.precedence === current.precedence && current.assoc === "L"));
                if (!shouldPop) break;
                output.push(opStack.pop());
            }
            opStack.push(token);
        } else if (token.type === "lparen") {
            opStack.push(token);
        } else if (token.type === "rparen") {
            while (opStack.length && opStack[opStack.length - 1].type !== "lparen") {
                output.push(opStack.pop());
            }
            if (!opStack.length) throw new EngineError("Mismatched parentheses");
            opStack.pop();
            if (opStack.length && opStack[opStack.length - 1].type === "func") {
                output.push(opStack.pop());
            }
        }
    }

    while (opStack.length) {
        const top = opStack.pop();
        if (top.type === "lparen") throw new EngineError("Mismatched parentheses");
        output.push(top);
    }

    return output;
}

/** Evaluate a postfix token list to a single number. */
export function evaluatePostfix(postfix, angleMode = "deg") {
    const stack = [];

    for (const token of postfix) {
        if (token.type === "number") {
            stack.push(token.value);
        } else if (token.type === "const") {
            stack.push(CONSTANTS[token.value]);
        } else if (token.type === "func") {
            if (!stack.length) throw new EngineError("Missing argument");
            stack.push(FUNCTIONS[token.value](stack.pop(), angleMode));
        } else if (token.type === "op") {
            if (token.value === "%post") {
                if (!stack.length) throw new EngineError("Missing operand");
                stack.push(stack.pop() / 100);
                continue;
            }
            const def = OPERATORS[token.value];
            if (def.unary) {
                if (!stack.length) throw new EngineError("Missing operand");
                stack.push(def.apply(stack.pop()));
            } else {
                if (stack.length < 2) throw new EngineError("Missing operand");
                const b = stack.pop();
                const a = stack.pop();
                stack.push(def.apply(a, b));
            }
        }
    }

    if (stack.length !== 1) throw new EngineError("Malformed expression");
    const [result] = stack;
    if (!Number.isFinite(result)) throw new EngineError("Undefined result");
    return result;
}

/** Convenience: raw string -> number. Throws EngineError on any problem. */
export function evaluate(expression, angleMode = "deg") {
    if (!expression || !expression.trim()) throw new EngineError("Empty expression");
    const tokens = tokenize(expression);
    if (!tokens.length) throw new EngineError("Empty expression");
    const postfix = toPostfix(tokens);
    return evaluatePostfix(postfix, angleMode);
}

export { EngineError };
