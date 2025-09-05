let current = '';
let previous = '';
let operator = null;

function updateDisplay() {
  document.getElementById('display').textContent = current || '0';
}

function appendNumber(num) {
  if (num === '.' && current.includes('.')) return;
  current += num;
  updateDisplay();
}

function clearDisplay() {
  current = '';
  previous = '';
  operator = null;
  updateDisplay();
}

function toggleSign() {
  if (current) {
    current = String(parseFloat(current) * -1);
    updateDisplay();
  }
}

function percent() {
  if (current) {
    current = String(parseFloat(current) / 100);
    updateDisplay();
  }
}

function operate(op) {
  if (current === '') return;
  if (previous !== '') calculate();
  operator = op;
  previous = current;
  current = '';
}

function calculate() {
  if (operator === null || current === '') return;
  let result;
  const a = parseFloat(previous);
  const b = parseFloat(current);

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b !== 0 ? a / b : 'Error'; break;
  }

  current = String(result);
  operator = null;
  previous = '';
  updateDisplay();
}