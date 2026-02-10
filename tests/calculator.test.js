const ScientificCalculator = require('../src/calculator');

describe('ScientificCalculator', () => {
  let calc;

  beforeEach(() => {
    calc = new ScientificCalculator();
  });

  // ── Basic Arithmetic ──────────────────────────────────────────

  describe('Basic Arithmetic', () => {
    test('addition', () => {
      expect(calc.add(2, 3)).toBe(5);
      expect(calc.add(-1, 1)).toBe(0);
      expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    test('subtraction', () => {
      expect(calc.subtract(5, 3)).toBe(2);
      expect(calc.subtract(0, 5)).toBe(-5);
    });

    test('multiplication', () => {
      expect(calc.multiply(3, 4)).toBe(12);
      expect(calc.multiply(-2, 3)).toBe(-6);
      expect(calc.multiply(0, 100)).toBe(0);
    });

    test('division', () => {
      expect(calc.divide(10, 2)).toBe(5);
      expect(calc.divide(7, 3)).toBeCloseTo(2.3333333);
    });

    test('division by zero throws', () => {
      expect(() => calc.divide(5, 0)).toThrow('Division by zero');
    });

    test('modulo', () => {
      expect(calc.modulo(10, 3)).toBe(1);
      expect(calc.modulo(7, 2)).toBe(1);
    });

    test('modulo by zero throws', () => {
      expect(() => calc.modulo(5, 0)).toThrow('Division by zero');
    });
  });

  // ── Powers & Roots ────────────────────────────────────────────

  describe('Powers & Roots', () => {
    test('power', () => {
      expect(calc.power(2, 10)).toBe(1024);
      expect(calc.power(5, 0)).toBe(1);
      expect(calc.power(2, -1)).toBe(0.5);
    });

    test('square', () => {
      expect(calc.square(5)).toBe(25);
      expect(calc.square(-3)).toBe(9);
    });

    test('cube', () => {
      expect(calc.cube(3)).toBe(27);
      expect(calc.cube(-2)).toBe(-8);
    });

    test('sqrt', () => {
      expect(calc.sqrt(9)).toBe(3);
      expect(calc.sqrt(2)).toBeCloseTo(1.41421356);
      expect(calc.sqrt(0)).toBe(0);
    });

    test('sqrt of negative throws', () => {
      expect(() => calc.sqrt(-1)).toThrow('Invalid input');
    });

    test('cbrt', () => {
      expect(calc.cbrt(27)).toBe(3);
      expect(calc.cbrt(-8)).toBe(-2);
    });
  });

  // ── Trigonometric (Degrees mode) ──────────────────────────────

  describe('Trigonometric (Degrees)', () => {
    beforeEach(() => {
      calc.angleMode = 'deg';
    });

    test('sin', () => {
      expect(calc.sin(0)).toBeCloseTo(0);
      expect(calc.sin(30)).toBeCloseTo(0.5);
      expect(calc.sin(90)).toBeCloseTo(1);
    });

    test('cos', () => {
      expect(calc.cos(0)).toBeCloseTo(1);
      expect(calc.cos(60)).toBeCloseTo(0.5);
      expect(calc.cos(90)).toBeCloseTo(0);
    });

    test('tan', () => {
      expect(calc.tan(0)).toBeCloseTo(0);
      expect(calc.tan(45)).toBeCloseTo(1);
    });

    test('tan of 90 degrees throws', () => {
      expect(() => calc.tan(90)).toThrow('Undefined');
    });

    test('asin', () => {
      expect(calc.asin(0.5)).toBeCloseTo(30);
      expect(calc.asin(1)).toBeCloseTo(90);
    });

    test('asin out of range throws', () => {
      expect(() => calc.asin(2)).toThrow('Invalid input');
    });

    test('acos', () => {
      expect(calc.acos(0.5)).toBeCloseTo(60);
      expect(calc.acos(1)).toBeCloseTo(0);
    });

    test('acos out of range throws', () => {
      expect(() => calc.acos(-2)).toThrow('Invalid input');
    });

    test('atan', () => {
      expect(calc.atan(1)).toBeCloseTo(45);
      expect(calc.atan(0)).toBeCloseTo(0);
    });
  });

  // ── Trigonometric (Radians mode) ──────────────────────────────

  describe('Trigonometric (Radians)', () => {
    beforeEach(() => {
      calc.angleMode = 'rad';
    });

    test('sin in radians', () => {
      expect(calc.sin(0)).toBeCloseTo(0);
      expect(calc.sin(Math.PI / 2)).toBeCloseTo(1);
    });

    test('cos in radians', () => {
      expect(calc.cos(0)).toBeCloseTo(1);
      expect(calc.cos(Math.PI)).toBeCloseTo(-1);
    });

    test('atan in radians', () => {
      expect(calc.atan(1)).toBeCloseTo(Math.PI / 4);
    });
  });

  // ── Hyperbolic ────────────────────────────────────────────────

  describe('Hyperbolic', () => {
    test('sinh', () => {
      expect(calc.sinh(0)).toBe(0);
      expect(calc.sinh(1)).toBeCloseTo(1.1752);
    });

    test('cosh', () => {
      expect(calc.cosh(0)).toBe(1);
      expect(calc.cosh(1)).toBeCloseTo(1.5431);
    });

    test('tanh', () => {
      expect(calc.tanh(0)).toBe(0);
      expect(calc.tanh(1)).toBeCloseTo(0.7616);
    });
  });

  // ── Logarithmic & Exponential ─────────────────────────────────

  describe('Logarithmic & Exponential', () => {
    test('log (base 10)', () => {
      expect(calc.log(1)).toBe(0);
      expect(calc.log(10)).toBe(1);
      expect(calc.log(100)).toBe(2);
    });

    test('log of non-positive throws', () => {
      expect(() => calc.log(0)).toThrow('Invalid input');
      expect(() => calc.log(-5)).toThrow('Invalid input');
    });

    test('ln (natural log)', () => {
      expect(calc.ln(1)).toBe(0);
      expect(calc.ln(Math.E)).toBeCloseTo(1);
    });

    test('ln of non-positive throws', () => {
      expect(() => calc.ln(0)).toThrow('Invalid input');
    });

    test('log2', () => {
      expect(calc.log2(1)).toBe(0);
      expect(calc.log2(8)).toBe(3);
      expect(calc.log2(1024)).toBe(10);
    });

    test('log2 of non-positive throws', () => {
      expect(() => calc.log2(0)).toThrow('Invalid input');
    });

    test('exp (e^x)', () => {
      expect(calc.exp(0)).toBe(1);
      expect(calc.exp(1)).toBeCloseTo(Math.E);
    });
  });

  // ── Other Functions ───────────────────────────────────────────

  describe('Other Functions', () => {
    test('factorial', () => {
      expect(calc.factorial(0)).toBe(1);
      expect(calc.factorial(1)).toBe(1);
      expect(calc.factorial(5)).toBe(120);
      expect(calc.factorial(10)).toBe(3628800);
    });

    test('factorial of negative throws', () => {
      expect(() => calc.factorial(-1)).toThrow('Invalid input');
    });

    test('factorial of non-integer throws', () => {
      expect(() => calc.factorial(2.5)).toThrow('Invalid input');
    });

    test('factorial of large number returns Infinity', () => {
      expect(calc.factorial(171)).toBe(Infinity);
    });

    test('abs', () => {
      expect(calc.abs(-5)).toBe(5);
      expect(calc.abs(5)).toBe(5);
      expect(calc.abs(0)).toBe(0);
    });

    test('reciprocal', () => {
      expect(calc.reciprocal(2)).toBe(0.5);
      expect(calc.reciprocal(4)).toBe(0.25);
    });

    test('reciprocal of zero throws', () => {
      expect(() => calc.reciprocal(0)).toThrow('Division by zero');
    });

    test('percent', () => {
      expect(calc.percent(50)).toBe(0.5);
      expect(calc.percent(100)).toBe(1);
    });

    test('negate', () => {
      expect(calc.negate(5)).toBe(-5);
      expect(calc.negate(-3)).toBe(3);
    });
  });

  // ── Constants ─────────────────────────────────────────────────

  describe('Constants', () => {
    test('pi', () => {
      expect(calc.getConstant('pi')).toBe(Math.PI);
    });

    test('e', () => {
      expect(calc.getConstant('e')).toBe(Math.E);
    });

    test('unknown constant throws', () => {
      expect(() => calc.getConstant('foo')).toThrow('Unknown constant');
    });
  });

  // ── Memory ────────────────────────────────────────────────────

  describe('Memory', () => {
    test('memory starts at 0', () => {
      expect(calc.memoryRecall()).toBe(0);
    });

    test('memoryAdd accumulates values', () => {
      calc.memoryAdd(10);
      expect(calc.memoryRecall()).toBe(10);
      calc.memoryAdd(5);
      expect(calc.memoryRecall()).toBe(15);
    });

    test('memoryClear resets to 0', () => {
      calc.memoryAdd(42);
      calc.memoryClear();
      expect(calc.memoryRecall()).toBe(0);
    });
  });

  // ── Expression Evaluator ──────────────────────────────────────

  describe('Expression Evaluator', () => {
    test('simple addition', () => {
      expect(calc.evaluate('2+3')).toBe(5);
    });

    test('operator precedence', () => {
      expect(calc.evaluate('2+3*4')).toBe(14);
    });

    test('parentheses', () => {
      expect(calc.evaluate('(2+3)*4')).toBe(20);
    });

    test('nested parentheses', () => {
      expect(calc.evaluate('((2+3)*4)+1')).toBe(21);
    });

    test('exponentiation', () => {
      expect(calc.evaluate('2^10')).toBe(1024);
    });

    test('right-associative exponentiation', () => {
      expect(calc.evaluate('2^3^2')).toBe(512); // 2^(3^2) = 2^9
    });

    test('unary minus', () => {
      expect(calc.evaluate('-5+3')).toBe(-2);
    });

    test('function calls', () => {
      expect(calc.evaluate('sqrt(16)')).toBe(4);
    });

    test('nested functions', () => {
      expect(calc.evaluate('sqrt(abs(-16))')).toBe(4);
    });

    test('constants in expressions', () => {
      expect(calc.evaluate('2*pi')).toBeCloseTo(2 * Math.PI);
    });

    test('modulo in expression', () => {
      expect(calc.evaluate('10mod3')).toBe(1);
    });

    test('complex expression', () => {
      expect(calc.evaluate('2+3*4-10/2')).toBe(9); // 2 + 12 - 5
    });

    test('factorial in expression', () => {
      expect(calc.evaluate('5!')).toBe(120);
    });

    test('division in expression', () => {
      expect(calc.evaluate('10/2')).toBe(5);
    });

    test('log function', () => {
      expect(calc.evaluate('log(100)')).toBe(2);
    });

    test('ln function', () => {
      expect(calc.evaluate('ln(e)')).toBeCloseTo(1);
    });

    test('invalid expression throws', () => {
      expect(() => calc.evaluate('2+')).toThrow();
    });

    test('division by zero in expression throws', () => {
      expect(() => calc.evaluate('5/0')).toThrow('Division by zero');
    });
  });

  // ── Format Result ─────────────────────────────────────────────

  describe('formatResult', () => {
    test('formats integers cleanly', () => {
      expect(calc.formatResult(42)).toBe('42');
    });

    test('formats decimals', () => {
      expect(calc.formatResult(3.14159)).toBe('3.14159');
    });

    test('removes floating point noise', () => {
      expect(calc.formatResult(0.1 + 0.2)).toBe('0.3');
    });

    test('handles Infinity', () => {
      expect(calc.formatResult(Infinity)).toBe('Infinity');
    });

    test('handles NaN', () => {
      expect(calc.formatResult(NaN)).toBe('NaN');
    });
  });
});
