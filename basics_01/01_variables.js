const accountId = 13344;
let accountEmail = "sambit@1234gmail.com";
var accountPassword = "sambit123";
accountCity = "balugaon";

// ***************____connnnnnnnnnnnst____***********************
//Only way to declare  constant variable that need not be changed later
//Default choice for declaring variables. Block-scoped and cannot be reassigned.
// console.log(accountId);
// accountId = 2    // ------------------>   const variable can't be reassigned
// console.log(accountId);

// ***************____leeeeeeeeeeeeeeeeeeeeet____***********************
// Best way to declare a variable that needs to be reassigned. Block-scoped.
console.log(accountEmail);
accountEmail = "bicky@123";

//***************____vaaaaaaaaaaaaaaaaaaaaaaaar____***********************
// Avoid using in modern JS. Function-scoped (ignores block scope) and prone to hoisting bugs.
console.log(accountPassword);
accountPassword = "bicky123";

//**************______illlllllllllllllllllleeee_______********************
// Never declare variables without a keyword. Leaks into the global scope
// and throws a ReferenceError in Strict Mode ("use strict" / ES Modules).
//Never declar a variable like this wheather i really works but this make code less readable and incompatible
console.log(accountCity);
accountCity = "bengaluru";

console.table([accountId, accountEmail, accountPassword, accountCity]); //tabular logging for printing multiple variables

// ==================================================
// INTERVIEW FAQ & ANSWERS (VARIABLES & SCOPE)
// ==================================================

// Q1: What are the core differences between `var`, `let`, and `const`?
// A:  1. Scope: `var` is function-scoped (ignores `{}` blocks like `if`/`for`); `let` and `const` are block-scoped.
//     2. Hoisting: `var` is hoisted and initialized with `undefined`; `let` and `const` are hoisted into the
//        Temporal Dead Zone (TDZ) and throw a `ReferenceError` if accessed before declaration.
//     3. Re-declaration: `var` allows re-declaring the same name in the same scope; `let` and `const` throw `SyntaxError`.
//     4. Reassignment: `var` and `let` can be reassigned; `const` throws `TypeError` on reassignment.
//     5. Global Object: Top-level `var` attaches to `window` in browsers (`window.accountPassword`), while `let`/`const` do not.

// Q2: Are `let` and `const` hoisted in JavaScript? What is the Temporal Dead Zone (TDZ)?
// A:  Yes, `let` and `const` ARE hoisted during the memory creation phase, but unlike `var`, they remain
//     uninitialized. The TDZ is the region from the start of the block until the line where the variable
//     is declared. Accessing the variable inside the TDZ throws: `ReferenceError: Cannot access 'x' before initialization`.

// Q3: Can you modify an object or array declared with `const`? (Reassignment vs. Mutation)
// A:  Yes. `const` locks the variable's binding/reference, NOT the value inside Heap memory:
//     - Mutation (Allowed):    `const user = { city: "Balugaon" }; user.city = "Kota";`
//     - Reassignment (Error):  `user = { city: "Bengaluru" };` -> `TypeError: Assignment to constant variable.`
//     (Use `Object.freeze(user)` if you want to block shallow property mutations too.)

// Q4: Why does `const x;` throw an error while `let x;` is valid?
// A:  Because `const` cannot be reassigned later, JavaScript requires an initial value at declaration time
//     (`SyntaxError: Missing initializer in const declaration`). `let x;` automatically initializes to `undefined`.

// Q5: Classic Interview Output Question — `var` vs. `let` inside a `for` loop with `setTimeout`:
//     for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); } // Prints: 3, 3, 3
//     for (let j = 0; j < 3; j++) { setTimeout(() => console.log(j), 100); } // Prints: 0, 1, 2
// A:  `var` shares ONE single function-scoped `i` across all iterations, which reaches `3` before the callbacks run.
//     `let` creates a brand-new block-scoped `j` binding for each iteration, preserving `0`, `1`, and `2`.

// Q6: Why does `var` leak out of `if` blocks, and why is that dangerous?
// A:  Because `var` ignores `{}` block boundaries:
//     if (true) { var token = "abc"; }
//     console.log(token); // "abc" (leaks outside the `if` block and can silently overwrite an outer `token` variable).

// Q7: What happens when you assign a variable without any keyword (`accountCity = "balugaon"`)?
// A:  - In non-strict ("sloppy") mode: JS silently creates an accidental global variable (`globalThis.accountCity`),
//       which can collide with variables in other scripts/libraries.
//     - In Strict Mode (`"use strict";` or ES Modules `import`/`export`): It throws `ReferenceError: accountCity is not defined`.

// Q8: Which keyword should you use in modern MERN / React codebases?
// A:  Use `const` by default for ~90% of variables (including arrays, objects, functions, and React hooks).
//     Use `let` only when you know the binding must change (e.g., loop counters, accumulators, retry flags). Never use `var`.

// Q9: Pro Tip on `console.table()` — Array vs. Object:
// A:  Passing an array `console.table([accountId, accountEmail])` shows numeric row indexes (`0`, `1`).
//     Passing an object `console.table({ accountId, accountEmail, accountPassword, accountCity })` displays
//     the actual variable names in the `(index)` column, making debugging much easier.
