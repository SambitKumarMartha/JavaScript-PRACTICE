// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions

// ==================================================
// 1. FUNCTION DECLARATION: REFERENCE vs. EXECUTION
// ==================================================

function sayMyName() {
  console.log("Martha");
}

// sayMyName;   // -> Function REFERENCE only (does NOT run the code; used for callbacks)
sayMyName(); // -> "Martha" (`()` executes / invokes the function)

// ==================================================
// 2. PARAMETERS vs. ARGUMENTS & `console.log` vs. `return`
// ==================================================

// `a` and `b` are PARAMETERS (placeholders in the function definition)
function sum(a, b) {
  console.log(a + b); // Only prints to console; does NOT send a value back to the caller
}

// `3` and `7` are ARGUMENTS (actual values passed when calling the function)
const res = sum(3, 7); // Prints: 10
console.log(res); // -> undefined (functions without `return` implicitly return `undefined`)

// Correct way when you need to reuse or store the result:
function addNumbers(a, b) {
  return a + b; // Sends the value back AND immediately exits the function
  // console.log("Unreachable"); // Any code after `return` never executes
}

const total = addNumbers(3, 7);
console.log(total); // -> 10

// ==================================================
// 3. MISSING ARGUMENTS (`undefined`) & INPUT VALIDATION
// ==================================================

function loginUserMessage(username) {
  return `${username} is logged in`;
}

loginUserMessage("sambit"); // Returns "sambit is logged in" (not printed unless logged/stored)
console.log(loginUserMessage("sambit")); // -> "sambit is logged in"
console.log(loginUserMessage()); // -> "undefined is logged in" (missing arguments default to `undefined`)

// --- Validation using a Guard Clause (Clean Industry Pattern) ---
// Note: Checking `if (!username)` is better than `if (username != undefined)` because `!username`
// catches `undefined`, `null`, AND empty strings `""` (all falsy values).
function safeLoginMessage(username) {
  if (!username) {
    return "Please enter a valid username";
  }
  return `${username} is logged in`;
}

console.log(safeLoginMessage()); // -> "Please enter a valid username"
console.log(safeLoginMessage("")); // -> "Please enter a valid username"
console.log(safeLoginMessage("Sambit")); // -> "Sambit is logged in"

// ==================================================
// 4. ES6 DEFAULT PARAMETERS
// ==================================================

function defaultLoginMessage(username = "you") {
  // Note: If `username` has a default like `"you"`, `if (!username)` will never run when omitted,
  // because `username` automatically receives `"you"` instead of `undefined`.
  return `${username} is logged in`;
}

console.log(defaultLoginMessage()); // -> "you is logged in" (default used)
console.log(defaultLoginMessage(undefined)); // -> "you is logged in" (explicit `undefined` triggers default)
console.log(defaultLoginMessage("Sambit")); // -> "Sambit is logged in" (argument overrides default)

// TRAP: Default values ONLY trigger on `undefined` — NOT `null` or `""`:
console.log(defaultLoginMessage(null)); // -> "null is logged in"
console.log(defaultLoginMessage("")); // -> " is logged in"

// ==================================================
// 5. INTERVIEW FAQ & ANSWERS (FUNCTIONS — PART 1)
// ==================================================

// Q1: What is the difference between Parameters and Arguments?
// A:  - **Parameters** are the named variables listed in the function definition: `function sum(a, b)`.
//     - **Arguments** are the real values passed into the function when invoking it: `sum(3, 7)`.

// Q2: Why does `const res = sum(3, 7)` store `undefined` if `sum` only calls `console.log(a + b)`?
// A:  `console.log()` is just a side effect that prints to the terminal; it does not output a value
//     from the function. Every JS function without an explicit `return` statement implicitly returns `undefined`.

// Q3: What is the difference between passing `sayMyName` vs. `sayMyName()`?
// A:  - `sayMyName` passes the **function reference** (the function object itself in Heap memory)—used in
//       event listeners and callbacks like `button.addEventListener("click", sayMyName)` or `arr.forEach(fn)`.
//     - `sayMyName()` **immediately executes** the function and passes its return value instead.

// Q4: When does an ES6 default parameter (`username = "you"`) take effect?
// A:  ONLY when the argument is omitted or explicitly `undefined`. If `null`, `false`, `0`, or `""` is
//     passed, JavaScript keeps that value and does NOT fall back to the default.

// Q5: What happens if you pass MORE arguments than a function has parameters, e.g. `sum(3, 7, 99)`?
// A:  JavaScript does NOT throw an error. Extra arguments are simply ignored by named parameters,
//     though they can still be captured using Rest Parameters (`function sum(...nums)`) or `arguments`.

// Q6: What is a Guard Clause, and why is it preferred over nested `if / else` blocks?
// A:  A Guard Clause checks invalid/edge conditions at the very top of a function and returns early
//     (`if (!username) return "Invalid";`). It avoids deep `if/else` nesting and keeps the happy path flat.
