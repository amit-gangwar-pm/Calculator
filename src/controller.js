/**
 * CalculatorController — bridges the ScientificCalculator engine with the UI.
 *
 * Manages the expression string, display updates, keyboard input,
 * and delegates evaluation to the engine.
 */

class CalculatorController {
  constructor() {
    this.calc = new ScientificCalculator();
    this.expression = '';
    this.lastResult = null;
    this.resetOnNext = false;

    this.expressionEl = document.getElementById('expression');
    this.resultEl = document.getElementById('result');
    this.memoryIndicatorEl = document.getElementById('memoryIndicator');
    this.degBtn = document.getElementById('degBtn');
    this.radBtn = document.getElementById('radBtn');

    this._bindKeyboard();
  }

  // ── Display helpers ───────────────────────────────────────────

  _updateDisplay() {
    this.expressionEl.textContent = this._prettify(this.expression);
    // Live preview: try to evaluate current expression
    if (this.expression) {
      try {
        const val = this.calc.evaluate(this.expression);
        this.resultEl.textContent = this.calc.formatResult(val);
      } catch {
        // Expression is incomplete — keep last shown result
      }
    } else {
      this.resultEl.textContent = '0';
    }
  }

  /** Make the raw expression friendlier for display. */
  _prettify(expr) {
    return expr
      .replace(/\*/g, '×')
      .replace(/\//g, '÷')
      .replace(/pi/g, 'π');
  }

  _prepareInput() {
    if (this.resetOnNext) {
      this.expression = '';
      this.resetOnNext = false;
    }
  }

  // ── Digit & decimal ───────────────────────────────────────────

  inputDigit(d) {
    this._prepareInput();
    this.expression += d;
    this._updateDisplay();
  }

  inputDecimal() {
    this._prepareInput();
    // Prevent double decimals in the current number token
    const parts = this.expression.split(/[\+\-\*\/\(\)\^]/);
    const last = parts[parts.length - 1];
    if (last.includes('.')) return;
    this.expression += '.';
    this._updateDisplay();
  }

  // ── Operators ─────────────────────────────────────────────────

  inputOperator(op) {
    if (this.resetOnNext && this.lastResult !== null) {
      this.expression = String(this.lastResult);
      this.resetOnNext = false;
    }
    // Replace trailing operator
    if (/[+\-*/^]$/.test(this.expression) || /mod$/.test(this.expression)) {
      this.expression = this.expression.replace(/([+\-*/^]|mod)$/, '');
    }
    this.expression += op === 'mod' ? 'mod' : op;
    this._updateDisplay();
  }

  // ── Functions ─────────────────────────────────────────────────

  inputFunction(name) {
    this._prepareInput();
    this.expression += name + '(';
    this._updateDisplay();
  }

  // ── Constants ─────────────────────────────────────────────────

  inputConstant(name) {
    this._prepareInput();
    this.expression += name;
    this._updateDisplay();
  }

  // ── Parentheses ───────────────────────────────────────────────

  inputParenthesis(p) {
    this._prepareInput();
    this.expression += p;
    this._updateDisplay();
  }

  // ── Toggle sign ───────────────────────────────────────────────

  toggleSign() {
    if (!this.expression) return;
    // Wrap expression in negate
    if (this.resetOnNext && this.lastResult !== null) {
      this.expression = String(-this.lastResult);
      this.resetOnNext = false;
    } else {
      this.expression = '(-1)*(' + this.expression + ')';
    }
    this._updateDisplay();
  }

  // ── Clear / backspace ─────────────────────────────────────────

  clear() {
    this.expression = '';
    this.lastResult = null;
    this.resetOnNext = false;
    this.expressionEl.textContent = '';
    this.resultEl.textContent = '0';
  }

  backspace() {
    if (this.resetOnNext) {
      this.clear();
      return;
    }
    // Remove trailing multi-char tokens (like "mod", function names + "(")
    const funcMatch = this.expression.match(/(sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log2|log|ln|sqrt|cbrt|abs|exp|square|cube|factorial|reciprocal|percent|mod)\($/);
    if (funcMatch) {
      this.expression = this.expression.slice(0, -(funcMatch[1].length + 1));
    } else if (this.expression.endsWith('mod')) {
      this.expression = this.expression.slice(0, -3);
    } else {
      this.expression = this.expression.slice(0, -1);
    }
    this._updateDisplay();
  }

  // ── Evaluate ──────────────────────────────────────────────────

  evaluate() {
    if (!this.expression) return;
    try {
      // Auto-close unclosed parentheses
      const open = (this.expression.match(/\(/g) || []).length;
      const close = (this.expression.match(/\)/g) || []).length;
      this.expression += ')'.repeat(Math.max(0, open - close));

      const result = this.calc.evaluate(this.expression);
      this.expressionEl.textContent = this._prettify(this.expression) + ' =';
      this.resultEl.textContent = this.calc.formatResult(result);
      this.lastResult = result;
      this.resetOnNext = true;
    } catch (err) {
      this.resultEl.textContent = err.message || 'Error';
      this.resetOnNext = true;
    }
  }

  // ── Angle mode ────────────────────────────────────────────────

  setAngleMode(mode) {
    this.calc.angleMode = mode;
    this.degBtn.classList.toggle('active', mode === 'deg');
    this.radBtn.classList.toggle('active', mode === 'rad');
    this._updateDisplay();
  }

  // ── Memory ────────────────────────────────────────────────────

  memoryClear() {
    this.calc.memoryClear();
    this.memoryIndicatorEl.textContent = '';
  }

  memoryRecall() {
    this._prepareInput();
    this.expression += String(this.calc.memoryRecall());
    this._updateDisplay();
  }

  memoryAdd() {
    try {
      const open = (this.expression.match(/\(/g) || []).length;
      const close = (this.expression.match(/\)/g) || []).length;
      const expr = this.expression + ')'.repeat(Math.max(0, open - close));
      const val = this.calc.evaluate(expr);
      this.calc.memoryAdd(val);
      this.memoryIndicatorEl.textContent = 'M';
    } catch {
      // silently ignore if expression is invalid
    }
  }

  // ── Keyboard support ──────────────────────────────────────────

  _bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      const key = e.key;

      if (/^[0-9]$/.test(key)) {
        this.inputDigit(key);
      } else if (key === '.') {
        this.inputDecimal();
      } else if (key === '+') {
        this.inputOperator('+');
      } else if (key === '-') {
        this.inputOperator('-');
      } else if (key === '*') {
        this.inputOperator('*');
      } else if (key === '/') {
        e.preventDefault();
        this.inputOperator('/');
      } else if (key === '%') {
        this.inputFunction('percent');
      } else if (key === '^') {
        this.inputOperator('^');
      } else if (key === '(') {
        this.inputParenthesis('(');
      } else if (key === ')') {
        this.inputParenthesis(')');
      } else if (key === 'Enter' || key === '=') {
        this.evaluate();
      } else if (key === 'Backspace') {
        this.backspace();
      } else if (key === 'Escape') {
        this.clear();
      }
    });
  }
}

// Instantiate global controller when DOM is ready.
let controller;
document.addEventListener('DOMContentLoaded', () => {
  controller = new CalculatorController();
});
