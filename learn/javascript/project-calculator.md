# Project: Calculator

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/project-calculator

Build a functional **calculator** with a real display, operator chaining, and edge case handling! 🧮

**Features:**
- Number buttons (0-9) and decimal point
- Operators (+, -, ×, ÷)
- Equals button for calculation
- Clear (C) and backspace
- Display that shows current input and operation
- Handle division by zero
- Keyboard support!

**What you'll practice:**
- Complex state management (current, previous, operator)
- Switch statements
- Event handling (click + keyboard)
- String to number conversion
- Edge case handling
- CSS Grid for button layout

## Example

```js
// Calculator logic
const calculator = {
  displayValue: "0",
  firstOperand: null,
  waitingForSecond: false,
  operator: null,

  inputDigit(digit) {
    if (this.waitingForSecond) {
      this.displayValue = digit;
      this.waitingForSecond = false;
    } else {
      this.displayValue = this.displayValue === "0" ? digit : this.displayValue + digit;
    }
  },

  inputDecimal() {
    if (this.waitingForSecond) {
      this.displayValue = "0.";
      this.waitingForSecond = false;
      return;
    }
    if (!this.displayValue.includes(".")) {
      this.displayValue += ".";
    }
  },

  handleOperator(nextOp) {
    const value = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecond) {
      this.operator = nextOp;
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = value;
    } else if (this.operator) {
      const result = this.calculate(this.firstOperand, value, this.operator);
      this.displayValue = `${parseFloat(result.toFixed(7))}`;
      this.firstOperand = result;
    }

    this.waitingForSecond = true;
    this.operator = nextOp;
  },

  calculate(first, second, op) {
    switch (op) {
      case "+": return first + second;
      case "-": return first - second;
      case "*": return first * second;
      case "/": return second !== 0 ? first / second : NaN;
      default: return second;
    }
  },

  reset() {
    this.displayValue = "0";
    this.firstOperand = null;
    this.waitingForSecond = false;
    this.operator = null;
  }
};

// Usage
calculator.inputDigit("5");
calculator.handleOperator("*");
calculator.inputDigit("3");
calculator.handleOperator("+");
console.log("5 × 3 =", calculator.displayValue); // 15

calculator.inputDigit("7");
calculator.handleOperator("=");
console.log("+ 7 =", calculator.displayValue); // 22

calculator.reset();
console.log("Reset:", calculator.displayValue); // 0

console.log("Calculator ready! 🧮");
```

Output:

```
5 × 3 = 15
+ 7 = 22
Reset: 0
Calculator ready! 🧮
```
