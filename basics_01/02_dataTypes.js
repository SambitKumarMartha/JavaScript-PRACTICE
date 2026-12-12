"use strict"; // Enforces stricter parsing & error handling (automatic in ES Modules & classes, NOT in plain scripts)

// alert("hello"); // Works only in the browser (Window API), not in Node.js

// ==================================================
// 1. PRIMITIVE DATA TYPES (7) — Immutable, Stored by Value
// ==================================================
const age = 22; // number    => safe integer range up to 2^53 - 1 (Number.MAX_SAFE_INTEGER)
const bigNum = 9007199254740991n; // bigint  => for integers larger than 2^53 - 1
const name = "Sambit"; // string    => text inside "", '', or ``
const isLoggedIn = true; // boolean   => true / false
const emptyValue = null; // null      => intentional absence of value (standalone value, not 0 or "")
let notAssigned; // undefined => variable declared, but no value assigned yet
const id = Symbol("123"); // symbol    => guaranteed unique identifier (often used as object keys)

// ==================================================
// 2. NON-PRIMITIVE / REFERENCE TYPE — Mutable, Stored by Reference
// ==================================================
const user = {
  // object    => stores data in key-value pairs (arrays & functions are also objects)
  name: "Sambit",
  role: "Developer",
};

// ==================================================
// 3. CHECKING TYPES WITH `typeof` OPERATOR
// ==================================================
/*Note: `typeof` is an operator (not a function), so parentheses are optional.
  Definition: A unary operator (not a function) that takes a single operand and always
  returns a lowercase string representing its data type.   */
console.table({
  number: typeof 2.33, // "number" (JS has no separate float/int type)
  bigint: typeof bigNum, // "bigint"
  string: typeof name, // "string"
  boolean: typeof isLoggedIn, // "boolean"
  nullQuirk: typeof null, // "object"  <-- Famous JS bug/quirk! (Interview favorite)
  undefined: typeof notAssigned, // "undefined"
  symbol: typeof id, // "symbol"
  object: typeof user, // "object"
});

// ==================================================
// 4. INTERVIEW FAQ & ANSWERS
// ==================================================

// Q1: Why does `typeof null` return `"object"`, and how do you safely check for `null`?
// A:  It is a legacy bug from JavaScript's first implementation (1995), where `null` was represented
//     as a NULL pointer (`0x00`) whose type tag (`000`) matched objects. It was kept so existing web
//     code wouldn't break. Always check `null` using strict equality: `value === null`.

// Q2: What is the difference between `null` and `undefined`?
// A:  - `undefined`: A variable was declared (or a function parameter/property wasn't passed), so JS
//       automatically gave it an empty placeholder.
//     - `null`: Deliberately assigned by a developer to represent "intentionally empty / no value."
//     - Comparison trap: `null == undefined` is `true`, while `null === undefined` is `false`.

// Q3: What do `typeof []`, `typeof function() {}`, and `typeof NaN` return?
// A:  - `typeof []`            -> `"object"`   (Use `Array.isArray(arr)` to check for arrays)
//     - `typeof function() {}` -> `"function"` (Functions are callable objects, but get their own string)
//     - `typeof NaN`           -> `"number"`   ("Not-a-Number" is a numeric value for invalid math like `0 / 0`;
//                                              check it with `Number.isNaN(val)`)

// Q4: What does `typeof typeof 22` return and why?
// A:  `"string"`. `typeof` evaluates right-to-left and always returns a lowercase string:
//     `typeof 22` -> `"number"`, and `typeof "number"` -> `"string"`.

// Q5: What is the output of `Symbol("123") === Symbol("123")`?
// A:  `false`. Every `Symbol()` call creates a brand-new unique primitive—the `"123"` string is only
//     a description for debugging. (Use `Symbol.for("123")` if you intentionally want a shared symbol.)

// Q6: Can you add a `BigInt` and a `Number` directly (e.g., `10n + 5`)?
// A:  No—mixing them throws a `TypeError`. You must convert explicitly: `10n + BigInt(5)` or `Number(10n) + 5`.
//     Also note: `10n == 10` is `true`, whereas `10n === 10` is `false`.

// Q7: Why are primitives called "immutable" if `let x = 10; x = 20;` works?
// A:  Reassignment points `x` to a new `20` value—the original `10` itself cannot be modified in place.
//     For example, `let str = "Sambit"; str[0] = "A";` leaves `str` as `"Sambit"` (and throws a `TypeError`
//     in `"use strict"` mode).

// Q8: Does `typeof undeclaredVariable` throw a `ReferenceError`?
// A:  No—even in `"use strict"` mode, `typeof` safely returns `"undefined"` for undeclared variables
//     (though accessing a `let`/`const` variable before its declaration line still throws a `ReferenceError`
//     due to the Temporal Dead Zone).

// Q9: What key bugs does `"use strict";` catch in real-world code?
// A:  1. Prevents accidental global variables when forgetting `let`/`const` (`x = 10` throws `ReferenceError`).
//     2. Throws `TypeError` instead of failing silently when mutating read-only/primitive properties.
//     3. Disallows duplicate function parameter names (`function fn(a, a) {}` throws `SyntaxError`).
//     4. Keeps `this` as `undefined` inside standalone functions instead of leaking the global `window` object.
