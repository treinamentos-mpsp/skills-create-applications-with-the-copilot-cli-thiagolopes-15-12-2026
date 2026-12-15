// Operações suportadas: adição, subtração, multiplicação, divisão, módulo, potência e raiz quadrada.
function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new RangeError('Divisão por zero não é permitida.');
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new RangeError('Módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new RangeError('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };

if (require.main === module) {
  const operations = { add: addition, subtract: subtraction, multiply: multiplication, divide: division, modulo, power, sqrt: squareRoot };
  const [operation, first, second, ...extra] = process.argv.slice(2);

  if (!Object.hasOwn(operations, operation) || first === undefined || (operation === 'sqrt' ? second !== undefined : second === undefined) || extra.length > 0) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <número> <número> ou sqrt <número>');
    process.exitCode = 1;
  } else if ([first, ...(operation === 'sqrt' ? [] : [second])].some((value) => value.trim() === '' || !Number.isFinite(Number(value)))) {
    console.error('Os operandos devem ser números válidos.');
    process.exitCode = 1;
  } else {
    try {
      const result = operations[operation](Number(first), Number(second));
      if (!Number.isFinite(result)) {
        console.error('O resultado está fora do intervalo numérico suportado.');
        process.exitCode = 1;
      } else {
        console.log(result);
      }
    } catch (error) {
      if (!(error instanceof RangeError)) {
        throw error;
      }
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
