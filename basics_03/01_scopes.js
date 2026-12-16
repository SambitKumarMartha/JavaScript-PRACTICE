// MDN Reference: https://developer.mozilla.org/en-US/docs/Glossary/Scope
// MDN Reference: https://developer.mozilla.org/en-US/docs/Glossary/Hoisting

// ==================================================
// 1. BLOCK SCOPE vs. FUNCTION/GLOBAL SCOPE (`let`, `const`, `var`)
// ==================================================

let a = 4938;
const b = 2255450;
var c = 30556545;

if (true) {
  let a = 10; // Block-scoped: exists ONLY inside `{ ... }` (shadows outer `a`)
  const b = 20; // Block-scoped: exists ONLY inside `{ ... }` (shadows outer `b`)
  var c = 30; // Function/Global-scoped: ignores `{ ... }` block and OVERWRITES outer `c`

  console.log(`inner a: ${a}`); // -> inner a: 10
  console.log(`inner b: ${b}`); // -> inner b: 20
  console.log(`inner c: ${c}`); // -> inner c: 30
}

console.log(`outer a: ${a}`); // -> outer a: 4938 (unaffected)
console.log(`outer b: ${b}`); // -> outer b: 2255450 (unaffected)
console.log(`outer c: ${c}`); // -> outer c: 30 (polluted/overwritten by inner `var c`)

// ==================================================
// 2. NODE.JS vs. BROWSER GLOBAL SCOPE
// ==================================================
// Top-level scope in Node.js (VS Code terminal) behaves differently from a Browser console:
// - Browser Console: Top-level `var c = 30` attaches directly to the global `window` object (`window.c === 30`).
//   Top-level `let` and `const` stay in a separate Script scope (`window.a === undefined`).
// - Node.js (CommonJS): Every `.js` file is wrapped inside a hidden module function:
//   `(function (exports, require, module, __filename, __dirname) { ... })`
//   So top-level `var` is scoped to that file/module, NOT attached to `globalThis` (`globalThis.c === undefined`).

// ==================================================
// 3. NESTED FUNCTION SCOPE & LEXICAL SCOPING (SCOPE CHAIN)
// ==================================================

function one() {
  const user = "Sambit Kumar Martha"; // Enclosing (parent) lexical scope for `two()`

  function two() {
    const location = "Kota"; // Inner (child) scope
    console.log(user); // -> "Sambit Kumar Martha"
    // Works because inner functions can look outward/upward through the Scope Chain.
  }

  // console.log(location);
  // -> ReferenceError: location is not defined
  // Outer/parent scopes CANNOT look inward to access variables declared inside a child function.

  two(); // Must invoke `two()` inside `one()`, otherwise `two` is only defined and never runs
}

one(); // -> "Sambit Kumar Martha"

// ==================================================
// 4. HOISTING: FUNCTION DECLARATION vs. FUNCTION EXPRESSION
// ==================================================

// --- A. Function Declaration (Fully Hoisted) ---
// Both the function name AND its body are loaded into memory before code execution starts:
console.log(A(5)); // -> 5 (Works even when called BEFORE its declaration!)

function A(any) {
  return any;
}

// --- B. Function Expression with `const` / `let` (Not Callable Before Initialization) ---
// `Res` is hoisted into the Temporal Dead Zone (TDZ) and remains uninitialized until execution reaches it:

// console.log(Res(10));
// -> ReferenceError: Cannot access 'Res' before initialization

const Res = function (val) {
  return 5 + val;
};

console.log(Res(10)); // -> 15 (Works after initialization)

// Note: If declared with `var Res = function(val) {...}`, calling `Res(10)` above throws a DIFFERENT error:
// `TypeError: Res is not a function` (because `var` is hoisted with a default value of `undefined`).

// ==================================================
// 5. INTERVIEW FAQ & ANSWERS (SCOPE & HOISTING)
// ==================================================

// Q1: Why did `var c = 30` inside the `if` block overwrite the outer `c`, while `let a = 10` did not?
// A:  `let` and `const` are **block-scoped** (`{ ... }`), so variables inside an `if` or `for` block
//     stay isolated to that block. `var` is **function-scoped** (or global if outside a function)—it
//     completely ignores `{ ... }` blocks and modifies the same `c` in the enclosing scope.

// Q2: What is Variable Shadowing, and what is Illegal Shadowing?
// A:  - **Valid Shadowing:** Declaring an inner variable with the same name as an outer variable using
//       `let`/`const` inside a block (`let a = 4938` outside, `let a = 10` inside).
//     - **Illegal Shadowing:** Trying to shadow an outer `let`/`const` variable using `var` in the
//       same or inner block (`let a = 1; { var a = 2; }`) throws a `SyntaxError` because `var` tries
//       to escape the block and collide with `let a`.

// Q3: How does global scope differ between Node.js and a web browser?
// A:  In browsers, top-level `var` variables become properties on `window` (`window.c`). In Node.js,
//     CommonJS wraps each file in a module function, keeping top-level `var` private to that file
//     rather than attaching it to `globalThis`.

// Q4: What is Lexical Scoping, and how does it relate to Closures?
// A:  **Lexical scoping** means a function's variable access is determined by where it is physically
//     written in the source code—an inner function (`two`) can access variables from its outer
//     enclosing function (`one`), but not vice versa. When `two` remembers and accesses `user` even
//     after `one` finishes executing, that mechanism is called a **Closure**.

// Q5: What is the difference in hoisting behavior between a Function Declaration and a Function Expression?
// A:  - **Function Declaration** (`function A() {}`): Hoisted completely (name + implementation), so
//       it can be called anywhere in its scope, even lines above its definition.
//     - **Function Expression** (`const Res = function() {}`): Follows variable hoisting rules—with
//       `const`/`let`, calling it early throws a `ReferenceError` (TDZ); with `var`, it throws a
//       `TypeError` (`undefined is not a function`).

// Q6: What is the Temporal Dead Zone (TDZ)?
// A:  The TDZ is the phase between entering a scope (when `let` and `const` bindings are registered
//     in memory) and the actual line where the variable is initialized. Accessing the variable inside
//     this zone throws `ReferenceError: Cannot access '<var>' before initialization`.
