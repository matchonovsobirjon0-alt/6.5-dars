function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

function displayResult(operation, result) {
  console.log(`${operation}: ${result}`);
}

module.exports = { add, subtract, displayResult };
