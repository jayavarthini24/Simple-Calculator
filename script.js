const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentInput = "";
let previousInput = "";
let operator = "";

buttons.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;

  const value = e.target.textContent;

  // Clear all
  if (value === "C") {
    currentInput = "";
    previousInput = "";
    operator = "";
    display.value = "";
    return;
  }

  // Equals
  if (value === "=") {
    if (currentInput && previousInput && operator) {
      currentInput = calculate(
        Number(previousInput),
        operator,
        Number(currentInput)
      );
      display.value = currentInput;
      previousInput = "";
      operator = "";
    }
    return;
  }

  // Operators
  if (["+", "-", "*", "/"].includes(value)) {
    if (currentInput === "") return;
    operator = value;
    previousInput = currentInput;
    currentInput = "";
    display.value = previousInput + " " + operator;
    return;
  }

  // Decimal check
  if (value === "." && currentInput.includes(".")) return;

  // Numbers
  currentInput += value;
  display.value += value;
});

function calculate(a, op, b) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "Error";
    default: return "";
  }
}
