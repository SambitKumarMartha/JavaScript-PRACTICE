// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object

// ==================================================
// 1. CREATING OBJECTS: Literal vs. Constructor vs. Object.create()
// ==================================================
// Under the hood, all object keys are stored as Strings (or Symbols).

// A. Object Literal (Most common, concise, non-singleton)
const user = {
  name: "sambit",
  age: 21,
  location: "kota",
  email: "sambitkumarmartha7@gmail.com",
  "full name": "Sambit Kumar martha", // Keys with spaces/hyphens must be wrapped in quotes
  skills: ["HTML", "CSS", "js", "cpp", "DataBases", "express", "tailwindCSS"],
};

// B. Constructor / Prototype Methods (note: `Object.create` is a method, so it must be called with `()`)
const user_2 = new Object(); // Creates an empty object via Object constructor
const protoUser = Object.create(user); // Creates a new object inheriting `user` as its prototype

// ==================================================
// 2. ACCESSING PROPERTIES: Dot (.) vs. Bracket ([]) Notation
// ==================================================

// --- Dot Notation (Cleanest for standard identifier keys) ---
// console.log(user.location); // "kota"
// console.log(user.email);    // "sambitkumarmartha7@gmail.com"
// console.log(user.full name); // SyntaxError: spaces are invalid in dot notation

// --- Bracket Notation (Required for quoted keys with spaces, Symbols, and dynamic keys) ---
// console.log(user[email]);        // ReferenceError: without quotes, JS looks for a variable named `email`
// console.log(user["email"]);      // "sambitkumarmartha7@gmail.com"
// console.log(user["full name"]);  // "Sambit Kumar martha"

// ==================================================
// 3. USING A SYMBOL AS AN OBJECT KEY (INTERVIEW CLASSIC)
// ==================================================

const mySym = Symbol("abc432");

const user_3 = {
  name: "whatever",
  skills: "aatanahin",
  location: "patanahin",
  // mySym: "abc432", // TRAP: Creates a regular string key `"mySym"`, NOT the Symbol!
  [mySym]: 1, // CORRECT: Square brackets tell JS to evaluate `mySym` as a Symbol key
};

// console.log(user_3.mySym);   // undefined (dot notation always looks for the string key `"mySym"`)
console.log(user_3[mySym]); // 1 (Bracket notation without quotes is the ONLY way to access a Symbol key)
console.log(user_3);
// -> { name: 'whatever', skills: 'aatanahin', location: 'patanahin', [Symbol(abc432)]: 1 }

// ==================================================
// 4. MUTATING & FREEZING OBJECTS: Object.freeze()
// ==================================================

// user_3.name = "unknown";
// console.log(user_3);

// Object.freeze(user_3);   // Locks the object (prevents adding, deleting, or editing top-level properties)
// user_3.name = "giveUp";  // Fails silently in sloppy mode; throws `TypeError` in `"use strict"` mode
// (Note: Keep `Object.freeze(user_3)` commented above if you plan to attach methods to `user_3` below!)

// ==================================================
// 5. OBJECT METHODS, FUNCTION REFERENCE vs. CALL, & `this`
// ==================================================

user_3.greeting = function () {
  console.log("Hi, this is Sambit");
  // No `return` statement here -> JS implicitly returns `undefined`
};

console.log(user_3.greeting);
// -> [Function (anonymous)]  (Prints the function reference without executing it)

console.log(user_3.greeting());
// -> Hi, this is Sambit
// -> undefined  (First `greeting()` logs the message; then `console.log()` prints its `undefined` return value)

// Using `this` to access properties of the same object + returning a value cleanly:
user_3.greetingTwo = function () {
  return `Hi, this is ${this.name}`; // `this` refers to the calling object (`user_3`)
};

console.log(user_3.greetingTwo());
// -> Hi, this is whatever (No extra `undefined` because the function explicitly returns a string)

// ==================================================
// 6. INTERVIEW FAQ & ANSWERS (OBJECTS — PART 1)
// ==================================================

// Q1: How do you add a `Symbol` as an object key, and why doesn't `Object.keys()` show it?
// A:  1. Wrap the Symbol variable in computed property brackets: `{ [mySym]: "value" }`, and read it
//        via `obj[mySym]`.
//     2. Symbol keys are hidden from `for...in`, `Object.keys()`, `Object.values()`, and `JSON.stringify()`
//        by design (so they can act as collision-free metadata keys).
//     3. To inspect Symbol keys on an object, use `Object.getOwnPropertySymbols(obj)` or `Reflect.ownKeys(obj)`.

// Q2: When MUST you use bracket notation (`obj[key]`) instead of dot notation (`obj.key`)?
// A:  1. Keys with spaces, hyphens, or leading numbers (`user["full name"]`, `headers["content-type"]`).
//     2. `Symbol` keys (`user_3[mySym]`).
//     3. Dynamic property names stored in a variable (`const field = "email"; user[field]`).

// Q3: Why does `console.log(user_3.greeting())` print `undefined` on a second line?
// A:  Any JavaScript function without an explicit `return` statement automatically returns `undefined`.
//     `user_3.greeting()` runs `console.log("Hi, this is Sambit")` inside itself and evaluates to `undefined`,
//     which the outer `console.log(...)` then prints.

// Q4: What is the difference between `Object.freeze()` and `Object.seal()`?
// A:  - `Object.freeze(obj)`: Completely locks the object — NO adding, NO deleting, and NO modifying values.
//     - `Object.seal(obj)`: Prevents adding or deleting keys, but STILL ALLOWS modifying existing property values.

// Q5: Is `Object.freeze()` deep or shallow?
// A:  Shallow! It only freezes top-level properties. If an object has a nested object or array
//     (e.g., `user.skills.push("Docker")`), the nested array can still be mutated unless you recursively
//     freeze nested objects (`deepFreeze`).

// Q6: Why should you avoid arrow functions (`() => {}`) for object methods that use `this`?
// A:  Arrow functions do NOT have their own `this` binding—they inherit `this` lexically from the outer
//     scope (which is `{}` in Node CommonJS or `window`/`undefined` in browsers/strict mode).
//     Always use regular function expressions or method shorthand (`greetingTwo() { return this.name; }`).

// Q7: What is the difference between `{}`, `new Object()`, and `Object.create(proto)`?
// A:  - `{}` and `new Object()` both create an object inheriting from `Object.prototype` (literal `{}` is faster
//       and cleaner).
//     - `Object.create(proto)` creates a new object whose `[[Prototype]]` is explicitly set to `proto`
//       (passing `Object.create(null)` creates a pure dictionary object with zero inherited methods like `toString`).

// Q8: How do you safely read a property that might not exist in an API response (e.g., `user.profile.bio`)?
// A:  Use Optional Chaining (`?.`) with Nullish Coalescing (`??`) to avoid `TypeError: Cannot read properties of undefined`:
//     const bio = user?.profile?.bio ?? "No bio added";
