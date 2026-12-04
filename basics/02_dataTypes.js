"use strict"; // Enforces stricter parsing & error handling (automatic in ES Modules & classes, NOT in plain scripts)

// alert("hello"); // Works only in the browser (Window API), not in Node.js

// ==================================================
// 1. PRIMITIVE DATA TYPES (7) — Immutable, Stored by Value
// ==================================================
const age = 22;                 // number    => safe integer range up to 2^53 - 1 (Number.MAX_SAFE_INTEGER)
const bigNum = 9007199254740991n; // bigint  => for integers larger than 2^53 - 1
const name = "Sambit";          // string    => text inside "", '', or ``
const isLoggedIn = true;        // boolean   => true / false
const emptyValue = null;        // null      => intentional absence of value (standalone value, not 0 or "")
let notAssigned;                // undefined => variable declared, but no value assigned yet
const id = Symbol("123");       // symbol    => guaranteed unique identifier (often used as object keys)

// ==================================================
// 2. NON-PRIMITIVE / REFERENCE TYPE — Mutable, Stored by Reference
// ==================================================
const user = {                  // object    => stores data in key-value pairs (arrays & functions are also objects)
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
  number: typeof 2.33,          // "number" (JS has no separate float/int type)
  bigint: typeof bigNum,        // "bigint"
  string: typeof name,          // "string"
  boolean: typeof isLoggedIn,   // "boolean"
  nullQuirk: typeof null,       // "object"  <-- Famous JS bug/quirk! (Interview favorite)
  undefined: typeof notAssigned,// "undefined"
  symbol: typeof id,            // "symbol"
  object: typeof user,          // "object"
});