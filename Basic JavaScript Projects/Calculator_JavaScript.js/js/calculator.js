// ===============================================================
// CALCULATOR OBJECT
// ===============================================================
// This object keeps track of everything the calculator needs to
// remember between button presses.
const Calculator = {
    Display_Value: "0",       // what is shown on the screen
    First_Operand: null,      // the first number in a calculation
    Wait_Second_Operand: false, // true right after an operator is pressed
    operator: null            // the operator that was chosen (+, -, *, /, %)
};

// ===============================================================
// ENTERING DIGITS
// ===============================================================
// Adds a digit (0-9) to the screen.
function Input_Digit(digit) {
    const { Display_Value, Wait_Second_Operand } = Calculator;

    if (Wait_Second_Operand === true) {
        // An operator was just pressed, so start a fresh number
        Calculator.Display_Value = digit;
        Calculator.Wait_Second_Operand = false;
    } else {
        // Replace the starting "0", otherwise add the digit to the end
        Calculator.Display_Value = Display_Value === "0" ? digit : Display_Value + digit;
    }
}

// ===============================================================
// ENTERING A DECIMAL POINT
// ===============================================================
function Input_Decimal(dot) {
    // If an operator was just pressed, start the new number as "0."
    if (Calculator.Wait_Second_Operand === true) {
        Calculator.Display_Value = "0.";
        Calculator.Wait_Second_Operand = false;
        return;
    }
    // Only allow one decimal point in a number
    if (!Calculator.Display_Value.includes(dot)) {
        Calculator.Display_Value += dot;
    }
}

// ===============================================================
// HANDLING OPERATORS (+ - * / % =)
// ===============================================================
function Handle_Operator(Next_Operator) {
    const { First_Operand, Display_Value, operator } = Calculator;
    // Turn the text on the screen into a number
    const Value_of_Input = parseFloat(Display_Value);

    // If the user presses two operators in a row, just switch to the new one
    if (operator && Calculator.Wait_Second_Operand) {
        Calculator.operator = Next_Operator;
        return;
    }

    if (First_Operand === null) {
        // This is the first number, so store it
        Calculator.First_Operand = Value_of_Input;
    } else if (operator) {
        // We already have a first number and an operator: do the math
        const result = Perform_Calculation[operator](First_Operand, Value_of_Input);

        // Dividing by zero gives Infinity, so show an error instead
        if (!isFinite(result)) {
            Calculator_Reset();
            Calculator.Display_Value = "Error";
            return;
        }

        // Round to 9 decimal places to avoid results like 0.30000000000000004
        const rounded = parseFloat(result.toFixed(9));
        Calculator.Display_Value = String(rounded);
        Calculator.First_Operand = rounded;
    }

    Calculator.Wait_Second_Operand = true;
    Calculator.operator = Next_Operator;
}

// ===============================================================
// THE MATH
// ===============================================================
// An object where each operator is linked to a small function.
const Perform_Calculation = {
    "/": (First_Operand, Second_Operand) => First_Operand / Second_Operand,
    "*": (First_Operand, Second_Operand) => First_Operand * Second_Operand,
    "+": (First_Operand, Second_Operand) => First_Operand + Second_Operand,
    "-": (First_Operand, Second_Operand) => First_Operand - Second_Operand,
    "%": (First_Operand, Second_Operand) => First_Operand % Second_Operand,
    // "=" just keeps the second number (used when = is pressed)
    "=": (First_Operand, Second_Operand) => Second_Operand
};

// ===============================================================
// CLEAR AND BACKSPACE
// ===============================================================
// AC: put the calculator back to how it started
function Calculator_Reset() {
    Calculator.Display_Value = "0";
    Calculator.First_Operand = null;
    Calculator.Wait_Second_Operand = false;
    Calculator.operator = null;
}

// Backspace: remove the last character typed
function Backspace() {
    if (Calculator.Wait_Second_Operand) {
        return; // nothing typed yet for the second number
    }
    const value = Calculator.Display_Value;
    Calculator.Display_Value = value.length > 1 ? value.slice(0, -1) : "0";
}

// ===============================================================
// UPDATING THE SCREEN
// ===============================================================
function Update_Display() {
    const display = document.querySelector(".calculator-screen");
    display.value = Calculator.Display_Value;
}

Update_Display();

// ===============================================================
// HANDLING BUTTON CLICKS
// ===============================================================
// Decides what to do with any key, whether it came from a click
// or from the keyboard.
function Handle_Key(value) {
    // After an error, any key starts fresh
    if (Calculator.Display_Value === "Error") {
        Calculator_Reset();
    }

    if (["+", "-", "*", "/", "%", "="].includes(value)) {
        Handle_Operator(value);
    } else if (value === ".") {
        Input_Decimal(value);
    } else if (value === "all-clear") {
        Calculator_Reset();
    } else if (value === "backspace") {
        Backspace();
    } else if (/^[0-9]$/.test(value)) {
        Input_Digit(value);
    } else {
        return; // ignore anything else
    }
    Update_Display();
}

// One click listener on the whole keypad catches every button.
const keys = document.querySelector(".calculator-keys");
keys.addEventListener("click", (event) => {
    const { target } = event;
    // Ignore clicks on the gaps between buttons
    if (!target.matches("button")) {
        return;
    }
    Handle_Key(target.value);
});

// ===============================================================
// KEYBOARD SUPPORT (extra)
// ===============================================================
// Lets you type numbers and operators instead of clicking.
document.addEventListener("keydown", (event) => {
    let key = event.key;
    if (key === "Enter") key = "=";
    if (key === "Escape") key = "all-clear";
    if (key === "Backspace") key = "backspace";
    Handle_Key(key);
});