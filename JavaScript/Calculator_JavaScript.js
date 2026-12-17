// CALCULATOR JAVASCRIPT

// Store the current state of the calculator.
const Calculator = {
Display_Value: "0",
First_Operand: null,
Wait_Second_Operand: false,
operator: null
};

// Perform the four basic calculations.
const Perform_Calculation = {
"/": (first, second) => first / second,
"*": (first, second) => first * second,
"+": (first, second) => first + second,
"-": (first, second) => first - second,
"=": (first, second) => second
};

// Add a number to the calculator display.
function Input_Digit(digit) {

const { Display_Value, Wait_Second_Operand } = Calculator;

// Start a new number after selecting an operator.
if (Wait_Second_Operand) {
Calculator.Display_Value = digit;
Calculator.Wait_Second_Operand = false;
} else {
// Replace the starting zero or add another digit.
Calculator.Display_Value =
Display_Value === "0"
? digit
: Display_Value + digit;
}
}

// Add a decimal point to the displayed number.
function Input_Decimal(dot) {

// Begin a decimal number after an operator.
if (Calculator.Wait_Second_Operand) {
Calculator.Display_Value = "0";
Calculator.Wait_Second_Operand = false;
}

// Do not allow more than one decimal point.
if (!Calculator.Display_Value.includes(dot)) {
Calculator.Display_Value += dot;
}
}

// Calculate and remember the selected operator.
function Handle_Operator(Next_Operator) {

const {
First_Operand,
Display_Value,
operator
} = Calculator;

// Convert displayed text into a number.
const Value_of_Input = parseFloat(Display_Value);

// Do not calculate invalid input.
if (!Number.isFinite(Value_of_Input)) {
return;
}

// Allow an operator to be changed before entering
// the second number.
if (operator && Calculator.Wait_Second_Operand) {

if (Next_Operator === "=") {
return;
}

Calculator.operator = Next_Operator;
return;
}

// Remember the first number.
if (First_Operand === null) {

Calculator.First_Operand = Value_of_Input;

} else if (operator) {

// Perform the selected calculation.
const result = Perform_Calculation[operator](
First_Operand,
Value_of_Input
);

// Prevent division by zero.
if (!Number.isFinite(result)) {
Calculator.Display_Value = "Error";
Calculator.First_Operand = null;
Calculator.operator = null;
Calculator.Wait_Second_Operand = true;
return;
}

// Round to avoid long decimal results.
const roundedResult = Number(result.toPrecision(12));

Calculator.Display_Value = String(roundedResult);
Calculator.First_Operand = roundedResult;
}

// Prepare the calculator for the next entry.
Calculator.Wait_Second_Operand = true;

if (Next_Operator === "=") {
Calculator.operator = null;
Calculator.First_Operand = null;
} else {
Calculator.operator = Next_Operator;
}
}

// Reset the calculator when AC is clicked.
function Calculator_Reset() {
Calculator.Display_Value = "0";
Calculator.First_Operand = null;
Calculator.Wait_Second_Operand = false;
Calculator.operator = null;
}

// Update the calculator screen.
function Update_Display() {

const display = document.querySelector(
".calculator-screen"
);

display.value = Calculator.Display_Value;
}

// Display the initial value.
Update_Display();

// Find the calculator button container.
const keys = document.querySelector(".calculator-keys");

// Listen for button clicks.
keys.addEventListener("click", (event) => {

// Identify the clicked element.
const { target } = event;

// Ignore clicks that are not on buttons.
if (!target.matches("button")) {
return;
}

// Handle the AC button.
if (target.classList.contains("all-clear")) {
Calculator_Reset();
Update_Display();
return;
}

// Handle operators and the equals button.
if (
target.classList.contains("operator") ||
target.classList.contains("equal-sign")
) {
Handle_Operator(target.value);
Update_Display();
return;
}

// Handle the decimal point.
if (target.classList.contains("decimal")) {
Input_Decimal(target.value);
Update_Display();
return;
}

// Handle number buttons from 0 to 9.
Input_Digit(target.value);
Update_Display();
});