const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { addition, subtraction, multiplication, division, modulo, power, squareRoot } = require('../calculator');

describe('adição', () => {
  test.each([
    [2, 3, 5],
    [-2, 3, 1],
    [-2, -3, -5],
    [0, 7, 7],
    [1.5, 2.25, 3.75],
  ])('%s + %s = %s', (a, b, expected) => {
    expect(addition(a, b)).toBe(expected);
  });
});

describe('subtração', () => {
  test.each([
    [10, 4, 6],
    [2, 5, -3],
    [-2, -3, 1],
    [7, 0, 7],
    [3.75, 1.5, 2.25],
  ])('%s - %s = %s', (a, b, expected) => {
    expect(subtraction(a, b)).toBe(expected);
  });
});

describe('multiplicação', () => {
  test.each([
    [45, 2, 90],
    [-3, 2, -6],
    [-3, -2, 6],
    [7, 0, 0],
    [2.5, 4, 10],
  ])('%s * %s = %s', (a, b, expected) => {
    expect(multiplication(a, b)).toBe(expected);
  });
});

describe('divisão', () => {
  test.each([
    [20, 5, 4],
    [-6, 2, -3],
    [-6, -2, 3],
    [0, 7, 0],
    [7, 2, 3.5],
  ])('%s / %s = %s', (a, b, expected) => {
    expect(division(a, b)).toBe(expected);
  });

  test.each([0, -0])('rejeita divisão por %s', (divisor) => {
    expect(() => division(1, divisor)).toThrow('Divisão por zero não é permitida.');
  });
});

describe('módulo', () => {
  test.each([
    [10, 3, 1],
    [-10, 3, -1],
    [10, -3, 1],
    [4.5, 2, 0.5],
  ])('%s %% %s = %s', (a, b, expected) => {
    expect(modulo(a, b)).toBe(expected);
  });

  test.each([0, -0])('rejeita módulo por %s', (divisor) => {
    expect(() => modulo(1, divisor)).toThrow('Módulo por zero não é permitido.');
  });
});

describe('potência', () => {
  test.each([
    [2, 3, 8],
    [2, -2, 0.25],
    [-2, 3, -8],
    [9, 0.5, 3],
  ])('%s elevado a %s = %s', (base, exponent, expected) => {
    expect(power(base, exponent)).toBe(expected);
  });
});

describe('raiz quadrada', () => {
  test.each([[9, 3], [0, 0], [2.25, 1.5]])('raiz de %s = %s', (n, expected) => {
    expect(squareRoot(n)).toBe(expected);
  });

  test('rejeita número negativo', () => {
    expect(() => squareRoot(-1)).toThrow('Raiz quadrada de número negativo não é permitida.');
  });
});

describe('CLI', () => {
  const calculator = path.join(__dirname, '..', 'calculator.js');
  const run = (...args) => spawnSync(process.execPath, [calculator, ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['modulo', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['sqrt', '9'], '3'],
  ])('executa %j', (args, expected) => {
    const result = run(...args);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
    expect(result.stderr).toBe('');
  });

  test.each([
    [['divide', '1', '0'], /Divisão por zero/],
    [['divide', '1', '-0'], /Divisão por zero/],
    [['modulo', '1', '0'], /Módulo por zero/],
    [['modulo', '1', '-0'], /Módulo por zero/],
    [['sqrt', '-1'], /Raiz quadrada de número negativo/],
    [['sqrt', 'abc'], /números válidos/],
    [['power', '2', '1024'], /intervalo numérico/],
    [['power', '-1', '0.5'], /intervalo numérico/],
    [['modulo', '10'], /Uso:/],
    [['sqrt'], /Uso:/],
    [['sqrt', '9', '2'], /Uso:/],
    [['add', 'abc', '2'], /números válidos/],
    [['add', '', '2'], /números válidos/],
    [['add', 'Infinity', '2'], /números válidos/],
    [['add', '1e308', '1e308'], /intervalo numérico/],
    [['invalid', '1', '2'], /Uso:/],
    [['__proto__', '1', '2'], /Uso:/],
    [['add', '1'], /Uso:/],
    [['add', '1', '2', '3'], /Uso:/],
  ])('rejeita %j', (args, message) => {
    const result = run(...args);
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(message);
    expect(result.stdout).toBe('');
  });
});
