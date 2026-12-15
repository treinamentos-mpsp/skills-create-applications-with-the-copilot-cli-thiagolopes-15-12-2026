// Operações suportadas: adição, subtração, multiplicação e divisão.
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

module.exports = { addition, subtraction, multiplication, division };

if (require.main === module) {
  const operations = { add: addition, subtract: subtraction, multiply: multiplication, divide: division };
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
