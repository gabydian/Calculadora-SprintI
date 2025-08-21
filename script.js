const display = document.getElementById("display");

function appendValue(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
  display.scrollLeft = display.scrollWidth;
}

function insert(value) {
  appendValue(value);
}

function clearAll() {
  display.value = "0";
}

function clearOne() {
  if (display.value.length > 1) {
    display.value = display.value.slice(0, -1);
  } else {
    display.value = "0";
  }
}

function calculate() {
  try {
    const expr = display.value.replace(/×/g, "*").replace(/÷/g, "/");
    const allowedChars = /^[\d\s\+\-\*\/\.()]+$/;
    if (allowedChars.test(expr)) {
      const result = eval(expr);
      if (isNaN(result) || !isFinite(result)) {
        throw new Error("Resultado inválido");
      }
      display.value = result;
    } else {
      throw new Error("Expressão inválida");
    }
  } catch (x) {
    display.value = "Erro: " + x.message;
  }
}

// ativação do teclado
document.addEventListener("keydown", function(event) {
  const key = event.key;

  if (!isNaN(key)) {
    insert(key);
  }
  if (key === "+" || key === "-" || key === "*" || key === "/" || key === "%") {
    insert(key);
  }
  if (key === "." || key === ",") {
    insert(".");
  }
  if (key === "(") {
    insert("(")
  }
  if (key === ")") {
    insert(")");
  }
  if (key === "Enter" || key === "=") {
    calculate();
  }
  if (key === "Backspace") {
    clearOne();
  }
  if (key === "Escape") {
    clearAll();
  }
});