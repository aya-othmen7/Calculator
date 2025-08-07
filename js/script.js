const expression = document.getElementById("expression");
const result = document.getElementById("result");
const buttonContainer = document.getElementById("buttonContainer");

const buttons = [
  { text: "C", class: "clear" },
  { text: "+/-", class: "" },
  { text: "%", class: "" },
  { text: "÷", class: "operator" },
  { text: "7", class: "" },
  { text: "8", class: "" },
  { text: "9", class: "" },
  { text: "×", class: "operator" },
  { text: "4", class: "" },
  { text: "5", class: "" },
  { text: "6", class: "" },
  { text: "-", class: "operator" },
  { text: "1", class: "" },
  { text: "2", class: "" },
  { text: "3", class: "" },
  { text: "+", class: "operator" },
  { text: "⌫", class: "" },
  { text: "0", class: "" },
  { text: ".", class: "" },
  { text: "=", class: "equals" },
];

// Dynamically create buttons
buttons.forEach((btn) => {
  const button = document.createElement("button");
  button.textContent = btn.text;
  button.className = btn.class;
  button.addEventListener("click", () => handleButtonClick(btn.text));
  buttonContainer.appendChild(button);
});

function handleButtonClick(value) {
  switch (value) {
    case "C":
      clearDisplay();
      break;
    case "⌫":
      backspace();
      break;
    case "=":
      calculate();
      break;
    default:
      appendToDisplay(value);
  }
}

function appendToDisplay(value) {
  if (expression.textContent === "0" && value !== ".") {
    expression.textContent = value;
  } else {
    expression.textContent += value;
  }
}

function clearDisplay() {
  expression.textContent = "0";
  result.textContent = "0";
}

function backspace() {
  expression.textContent = expression.textContent.slice(0, -1) || "0";
}

function calculate() {
  try {
    let expr = expression.textContent.replace("×", "*").replace("÷", "/");
    result.textContent = eval(expr);
  } catch (error) {
    result.textContent = "Error";
    setTimeout(clearDisplay, 1000);
  }
}
