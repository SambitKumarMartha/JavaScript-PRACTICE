// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions

// ==================================================
// 1. `this` INSIDE OBJECT METHODS (CURRENT CONTEXT)
// ==================================================

const user = {
  username: "Sambit Kumar Martha",
  price: 5999,

  // Preferred: `this` resolves dynamically to the object calling the method (left of the dot)
  thisWelcome: function () {
    console.log(`${this.username} welcome to website`);
  },

  // Fragile: hardcoded variable name breaks if `user` is reassigned to `null`, copied, or shared
  hardWelcome: function () {
    console.log(`${user.username} welcome to website`);
  },
};

user.thisWelcome(); // -> "Sambit Kumar Martha welcome to website"
user.username = "Susil";
user.thisWelcome(); // -> "Susil welcome to website"

// Proof of why `this` matters when copying an object:
const anotherUser = { ...user, username: "Aditya" };
anotherUser.thisWelcome(); // -> "Aditya welcome to website" (reads caller)
anotherUser.hardWelcome(); // -> "Susil welcome to website"  (BUG: still reads `user`)

// ==================================================
// 2. TOP-LEVEL `this`: NODE.JS vs. BROWSER
// ==================================================

console.log(this);
// - Node.js CommonJS (default `.js` without `"type": "module"`): `{}` (`module.exports`)
// - Node.js ES Module (`.mjs` or `"type": "module"`): `undefined`
// - Browser console / classic `<script>`: `window` (the global Window object)
// - Tip: `globalThis` reliably refers to the global object in both Node.js and browsers.

// ==================================================
// 3. `this` IN REGULAR FUNCTIONS vs. FUNCTION EXPRESSIONS
// ==================================================

function one() {
  let name = "Sambit";
  console.log(this.name);
  // -> `undefined` in non-strict mode (because `let name` is a local variable, NOT a property on `globalThis`)
  // -> Throws `TypeError` in `"use strict"` mode (because `this` is `undefined` in standalone calls)
}
one();

const chaiExpression = function () {
  let name = "masala chai";
  console.log(this.name); // -> `undefined` in non-strict mode (same rule as `one()`)
};
chaiExpression();

// ==================================================
// 4. ARROW FUNCTIONS (`() => {}`) & LEXICAL `this`
// ==================================================

const chai = () => {
  let type = "cutting chai";
  console.log(this); // Node CommonJS: `{}` | Browser: `window` | Node ESM: `undefined`
  console.log(this.type); // -> `undefined` (or `TypeError` in Node ESM)
  // Arrow functions do NOT have their own `this` — they inherit `this` lexically
  // from the surrounding scope where they were defined.
};
chai();

// ==================================================
// 5. EXPLICIT RETURN vs. IMPLICIT RETURN
// ==================================================

// --- A. Explicit Return (uses `{}` block body -> MUST write `return`) ---
const addTwo = (num1, num2) => {
  return num1 + num2;
};
console.log(addTwo(5, 2)); // -> 7

// --- B. Implicit Return (no `return` keyword needed for a single expression) ---
const sumTwo = (num1, num2) => num1 + num2;
const sumTwoParen = (num1, num2) => num1 + num2; // Parentheses are common for multi-line JSX in React
console.log(sumTwo(5, 2), sumTwoParen(5, 2)); // -> 7 7

// --- C. Curly Braces Trap (`{}` creates a block, NOT an implicit return) ---
const brokenSum = (num1, num2) => {
  num1 + num2;
};
console.log(brokenSum(5, 2)); // -> `undefined` (no `return` statement inside `{}`)

// --- D. Returning an Object Implicitly (WRAP `{ ... }` IN `()`) ---
const getUser = (num1, num2) => ({ name: "Saroj", total: num1 + num2 });
console.log(getUser(5, 2)); // -> { name: 'Saroj', total: 7 }

// Without `()`: `() => { name: "Saroj" }` treats `name:` as a JS label and returns `undefined`!

// ==================================================
// 6. INTERVIEW FAQ & ANSWERS (`this` & ARROW FUNCTIONS)
// ==================================================

// Q1: What are the key differences between a Regular Function and an Arrow Function?
// A:  1. `this` binding:
//        - Regular function: Dynamic `this`, determined by HOW it is called.
//        - Arrow function: Lexical `this`, inherited from where it is defined.
//     2. `arguments` object:
//        - Regular function: Has its own `arguments` object.
//        - Arrow function: No `arguments` object (use rest parameters `...args` instead).
//     3. Constructor (`new`):
//        - Regular function: Can be called with `new` and has a `.prototype` property.
//        - Arrow function: Cannot be used as a constructor (`TypeError: ... is not a constructor`).
//     4. Implicit return:
//        - Arrow functions allow single-expression implicit returns without writing `return`.
//     5. Hoisting:
//        - Function declarations are hoisted; arrow functions assigned to `const`/`let` sit in the TDZ.

// Q2: Why shouldn't you use an arrow function directly as an object method when reading `this`?
// A:  const dev = {
//       name: "Sambit",
//       greet: () => console.log(this.name), // Arrow inherits top-level `this`, NOT `dev`!
//     };
//     dev.greet(); // -> `undefined` (or `TypeError` in Node ESM)
//     Fix: Use a regular method or shorthand method (`greet() { console.log(this.name); }`).

// Q3: When IS an arrow function the right choice inside an object method or class?
// A:  Inside nested callbacks (like `setTimeout`, `forEach`, `.map()`, or event listeners), where a
//     regular callback would lose `this`, an arrow function preserves the outer method's `this`:
//     const team = {
//       lead: "Sambit",
//       members: ["Susil", "Aditya"],
//       list() {
//         this.members.forEach((m) => console.log(`${m} reports to ${this.lead}`));
//       },
//     };

// Q4: What does `console.log(this)` return at the top level in Node.js vs. a browser?
// A:  - Node.js CommonJS: `{}` (`module.exports`)
//     - Node.js ES Module: `undefined`
//     - Browser global scope: `window`

// Q5: Can `.call()`, `.apply()`, or `.bind()` change `this` inside an arrow function?
// A:  No. An arrow function's `this` is bound lexically at creation time and ignores `.call()`,
//     `.apply()`, and `.bind()` (they can still pass arguments, but cannot override `this`).

// Q6: Why does `const fn = () => { name: "Saroj" }` return `undefined` instead of `{ name: "Saroj" }`?
// A:  JavaScript parses `{` right after `=>` as the start of a function body block, treating `name:`
//     as a label statement with no `return`. Wrap the object literal in parentheses:
//     `const fn = () => ({ name: "Saroj" });`

// Q7: Why does `this.name` print `undefined` inside `function one() { let name = "Sambit"; console.log(this.name); }`?
// A:  Two reasons: (1) `let name` creates a local variable in `one()`'s lexical scope, not a property
//     on `this`, and (2) in a plain standalone call, `this` points to `globalThis` (non-strict mode)
//     or `undefined` (strict mode, which throws a `TypeError` on `this.name`).
