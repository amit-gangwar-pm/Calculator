/**
 * ScientificCalculator — core math engine.
 *
 * Supports:
 *  - Basic arithmetic: +, -, *, /, mod
 *  - Powers & roots: ^, square, cube, sqrt, cbrt
 *  - Trigonometric: sin, cos, tan (and inverses asin, acos, atan)
 *  - Hyperbolic: sinh, cosh, tanh
 *  - Logarithmic: log (base-10), ln (natural), log2 (base-2)
 *  - Exponential: exp (e^x)
 *  - Other: factorial, abs, reciprocal, percent
 *  - Constants: pi, e
 *  - Parenthesised expressions
 *  - Angle modes: degrees / radians
 *  - Memory: MC, MR, M+
 */

class ScientificCalculator {
  constructor() {
    this.angleMode = 'deg'; // 'deg' or 'rad'
    this.memory = 0;
  }

  // ── Angle helpers ──────────────────────────────────────────────

  /** Convert the current angle-mode value to radians for Math functions. */
  toRadians(value) {
    return this.angleMode === 'deg' ? (value * Math.PI) / 180 : value;
  }

  /** Convert radians back to the current angle mode. */
  fromRadians(value) {
    return this.angleMode === 'deg' ? (value * 180) / Math.PI : value;
  }

  // ── Basic arithmetic ──────────────────────────────────────────

  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }

  modulo(a, b) {
    if (b === 0) throw new Error('Division by zero');
    return a % b;
  }

  // ── Powers & roots ────────────────────────────────────────────

  power(base, exponent) {
    return Math.pow(base, exponent);
  }

  square(x) {
    return x * x;
  }

  cube(x) {
    return x * x * x;
  }

  sqrt(x) {
    if (x < 0) throw new Error('Invalid input');
    return Math.sqrt(x);
  }

  cbrt(x) {
    return Math.cbrt(x);
  }

  // ── Trigonometric ─────────────────────────────────────────────

  sin(x) {
    return Math.sin(this.toRadians(x));
  }

  cos(x) {
    return Math.cos(this.toRadians(x));
  }

  tan(x) {
    const rad = this.toRadians(x);
    const cosVal = Math.cos(rad);
    if (Math.abs(cosVal) < 1e-15) throw new Error('Undefined');
    return Math.tan(rad);
  }

  asin(x) {
    if (x < -1 || x > 1) throw new Error('Invalid input');
    return this.fromRadians(Math.asin(x));
  }

  acos(x) {
    if (x < -1 || x > 1) throw new Error('Invalid input');
    return this.fromRadians(Math.acos(x));
  }

  atan(x) {
    return this.fromRadians(Math.atan(x));
  }

  // ── Hyperbolic ────────────────────────────────────────────────

  sinh(x) {
    return Math.sinh(x);
  }

  cosh(x) {
    return Math.cosh(x);
  }

  tanh(x) {
    return Math.tanh(x);
  }

  // ── Logarithmic & exponential ─────────────────────────────────

  log(x) {
    if (x <= 0) throw new Error('Invalid input');
    return Math.log10(x);
  }

  ln(x) {
    if (x <= 0) throw new Error('Invalid input');
    return Math.log(x);
  }

  log2(x) {
    if (x <= 0) throw new Error('Invalid input');
    return Math.log2(x);
  }

  exp(x) {
    return Math.exp(x);
  }

  // ── Other functions ───────────────────────────────────────────

  factorial(n) {
    if (n < 0 || !Number.isInteger(n)) throw new Error('Invalid input');
    if (n > 170) return Infinity;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  abs(x) {
    return Math.abs(x);
  }

  reciprocal(x) {
    if (x === 0) throw new Error('Division by zero');
    return 1 / x;
  }

  percent(x) {
    return x / 100;
  }

  negate(x) {
    return -x;
  }

  // ── Constants ─────────────────────────────────────────────────

  getConstant(name) {
    const constants = {
      pi: Math.PI,
      e: Math.E,
    };
    if (!(name in constants)) throw new Error('Unknown constant');
    return constants[name];
  }

  // ── Memory ────────────────────────────────────────────────────

  memoryClear() {
    this.memory = 0;
  }

  memoryRecall() {
    return this.memory;
  }

  memoryAdd(value) {
    this.memory += value;
  }

  // ── Expression evaluator ──────────────────────────────────────

  /**
   * Tokenise and evaluate a complete expression string.
   *
   * Supported tokens:
   *   Numbers, operators (+, -, *, /, ^, mod), parentheses,
   *   function calls like sin(...), constants pi / e.
   *
   * Uses a recursive-descent parser for correct operator precedence:
   *   1. + -          (lowest)
   *   2. * / mod
   *   3. ^            (right-associative, highest binary)
   *   4. unary - / + , functions, parentheses, numbers (highest)
   */
  evaluate(expr) {
    const tokens = this._tokenize(expr);
    const ctx = { tokens, pos: 0 };
    const result = this._parseAddSub(ctx);
    if (ctx.pos < ctx.tokens.length) {
      throw new Error('Unexpected token');
    }
    return result;
  }

  // ── Tokenizer ─────────────────────────────────────────────────

  _tokenize(expr) {
    const tokens = [];
    let i = 0;
    const s = expr.replace(/\s+/g, '');

    while (i < s.length) {
      // Numbers (including decimals)
      if (/[0-9.]/.test(s[i])) {
        let num = '';
        while (i < s.length && /[0-9.]/.test(s[i])) {
          num += s[i++];
        }
        tokens.push({ type: 'number', value: parseFloat(num) });
        continue;
      }

      // Operators and parentheses
      if ('+-*/^()!'.includes(s[i])) {
        tokens.push({ type: 'op', value: s[i] });
        i++;
        continue;
      }

      // Words (function names, constants, mod)
      if (/[a-zA-Zπ]/.test(s[i])) {
        let word = '';
        while (i < s.length && /[a-zA-Zπ]/.test(s[i])) {
          word += s[i++];
        }
        // Allow trailing digits only for known tokens that contain them (log2)
        if (word === 'log' && i < s.length && s[i] === '2') {
          word += s[i++];
        }
        // Map display symbols
        if (word === 'π') word = 'pi';

        const functions = [
          'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
          'sinh', 'cosh', 'tanh',
          'log', 'ln', 'log2', 'sqrt', 'cbrt',
          'abs', 'exp', 'square', 'cube',
          'factorial', 'reciprocal', 'percent',
        ];
        const constants = ['pi', 'e'];

        if (word === 'mod') {
          tokens.push({ type: 'op', value: 'mod' });
        } else if (functions.includes(word)) {
          tokens.push({ type: 'func', value: word });
        } else if (constants.includes(word)) {
          tokens.push({ type: 'number', value: this.getConstant(word) });
        } else {
          throw new Error('Unknown token: ' + word);
        }
        continue;
      }

      throw new Error('Invalid character: ' + s[i]);
    }
    return tokens;
  }

  // ── Recursive-descent parser ──────────────────────────────────

  _peek(ctx) {
    return ctx.pos < ctx.tokens.length ? ctx.tokens[ctx.pos] : null;
  }

  _consume(ctx) {
    return ctx.tokens[ctx.pos++];
  }

  /** Addition / subtraction (lowest precedence). */
  _parseAddSub(ctx) {
    let left = this._parseMulDiv(ctx);
    while (true) {
      const t = this._peek(ctx);
      if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
        this._consume(ctx);
        const right = this._parseMulDiv(ctx);
        left = t.value === '+' ? this.add(left, right) : this.subtract(left, right);
      } else {
        break;
      }
    }
    return left;
  }

  /** Multiplication / division / modulo. */
  _parseMulDiv(ctx) {
    let left = this._parsePower(ctx);
    while (true) {
      const t = this._peek(ctx);
      if (t && t.type === 'op' && (t.value === '*' || t.value === '/' || t.value === 'mod')) {
        this._consume(ctx);
        const right = this._parsePower(ctx);
        if (t.value === '*') left = this.multiply(left, right);
        else if (t.value === '/') left = this.divide(left, right);
        else left = this.modulo(left, right);
      } else {
        break;
      }
    }
    return left;
  }

  /** Exponentiation (right-associative). */
  _parsePower(ctx) {
    const base = this._parseUnary(ctx);
    const t = this._peek(ctx);
    if (t && t.type === 'op' && t.value === '^') {
      this._consume(ctx);
      const exp = this._parsePower(ctx); // right-associative recursion
      return this.power(base, exp);
    }
    return this._parsePostfix(ctx, base);
  }

  /** Postfix operators like ! (factorial). */
  _parsePostfix(ctx, value) {
    while (true) {
      const t = this._peek(ctx);
      if (t && t.type === 'op' && t.value === '!') {
        this._consume(ctx);
        value = this.factorial(value);
      } else {
        break;
      }
    }
    return value;
  }

  /** Unary +/- and atoms. */
  _parseUnary(ctx) {
    const t = this._peek(ctx);
    if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
      this._consume(ctx);
      const val = this._parseUnary(ctx);
      return t.value === '-' ? -val : val;
    }
    return this._parseAtom(ctx);
  }

  /** Numbers, parenthesised expressions, function calls. */
  _parseAtom(ctx) {
    const t = this._peek(ctx);
    if (!t) throw new Error('Unexpected end of expression');

    // Function call: name(...)
    if (t.type === 'func') {
      this._consume(ctx);
      const next = this._peek(ctx);
      if (next && next.type === 'op' && next.value === '(') {
        this._consume(ctx); // consume '('
        const arg = this._parseAddSub(ctx);
        const close = this._consume(ctx);
        if (!close || close.value !== ')') throw new Error('Missing closing parenthesis');
        return this._applyFunction(t.value, arg);
      }
      throw new Error('Expected ( after function ' + t.value);
    }

    // Parenthesised expression
    if (t.type === 'op' && t.value === '(') {
      this._consume(ctx);
      const val = this._parseAddSub(ctx);
      const close = this._consume(ctx);
      if (!close || close.value !== ')') throw new Error('Missing closing parenthesis');
      return val;
    }

    // Number
    if (t.type === 'number') {
      this._consume(ctx);
      return t.value;
    }

    throw new Error('Unexpected token: ' + JSON.stringify(t));
  }

  /** Dispatch a single-argument function call. */
  _applyFunction(name, arg) {
    switch (name) {
      case 'sin':        return this.sin(arg);
      case 'cos':        return this.cos(arg);
      case 'tan':        return this.tan(arg);
      case 'asin':       return this.asin(arg);
      case 'acos':       return this.acos(arg);
      case 'atan':       return this.atan(arg);
      case 'sinh':       return this.sinh(arg);
      case 'cosh':       return this.cosh(arg);
      case 'tanh':       return this.tanh(arg);
      case 'log':        return this.log(arg);
      case 'ln':         return this.ln(arg);
      case 'log2':       return this.log2(arg);
      case 'sqrt':       return this.sqrt(arg);
      case 'cbrt':       return this.cbrt(arg);
      case 'abs':        return this.abs(arg);
      case 'exp':        return this.exp(arg);
      case 'square':     return this.square(arg);
      case 'cube':       return this.cube(arg);
      case 'factorial':  return this.factorial(arg);
      case 'reciprocal': return this.reciprocal(arg);
      case 'percent':    return this.percent(arg);
      default:           throw new Error('Unknown function: ' + name);
    }
  }

  // ── Formatting ────────────────────────────────────────────────

  /** Format a number for display, removing trailing float noise. */
  formatResult(value) {
    if (!isFinite(value)) return String(value);
    // Use toPrecision to remove float artefacts, then strip trailing zeros.
    const str = parseFloat(value.toPrecision(12)).toString();
    return str;
  }
}

// Export for Node / tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScientificCalculator;
}
