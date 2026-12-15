// Operações suportadas: adição, subtração, multiplicação e divisão.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new RangeError('Divisão por zero não é permitida.');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };

if (require.main === module) {
  const operations = { add, subtract, multiply, divide };
  const [operation, first, second, ...extra] = process.argv.slice(2);

  if (!Object.hasOwn(operations, operation) || first === undefined || second === undefined || extra.length > 0) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número> <número>');
    process.exitCode = 1;
  } else if (first.trim() === '' || second.trim() === '' || !Number.isFinite(Number(first)) || !Number.isFinite(Number(second))) {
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
