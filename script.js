let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = null;
let expression = "";

// Math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) return "Error 😅";
    return a / b;
}

function operate(op, a, b) {
    a = Number(a);
    b = Number(b);

    if (op === "+") return add(a, b);
    if (op === "−") return subtract(a, b);
    if (op === "×") return multiply(a, b);
    if (op === "÷") return divide(a, b);
}

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

        // Numbers
        if (!isNaN(value)) {
            expression += value;
            display.textContent = expression;

            if (operator === null) {
                firstNumber += value;
            } else {
                secondNumber += value;
            }
        }

        // Clear
        else if (value === "C") {
            expression = "";
            firstNumber = "";
            secondNumber = "";
            operator = null;
            display.textContent = "0";
        }

        // Equals
        else if (value === "=") {
            if (!firstNumber || !secondNumber || !operator) return;

            let result = operate(operator, firstNumber, secondNumber);

            display.textContent = result;

            // Reset for next calculation
            expression = result.toString();
            firstNumber = result;
            secondNumber = "";
            operator = null;
        }

        // Operators
        else {
            if (!firstNumber) return;

            if (secondNumber) {
                let result = operate(operator, firstNumber, secondNumber);

                expression = result + value;
                display.textContent = expression;

                firstNumber = result;
                secondNumber = "";
            } else {
                expression += value;
                display.textContent = expression;
            }

            operator = value;
        }
    });
});