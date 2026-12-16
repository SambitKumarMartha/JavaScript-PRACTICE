// ==================================================
// 1. MERGING ARRAYS: push() vs. concat() vs. Spread (...)
// ==================================================

const pandavas = ["Yudhishthira", "Bhima", "Arjuna", "Nakula", "Sahadeva"];
const kauravas = [
  "Duryodhana",
  "Dushasana",
  "Duhsaha",
  "Jalasandha",
  "Sama",
  "Saha",
];

// --- A. push() -> Mutates original array & creates a NESTED array (Trap!) ---
// kauravas.push(pandavas);
// console.log(kauravas);
// -> ['Duryodhana', 'Dushasana', 'Duhsaha', 'Jalasandha', 'Sama', 'Saha', ['Yudhishthira', 'Bhima', 'Arjuna', 'Nakula', 'Sahadeva']]
// Note: `pandavas` is pushed as a single nested element at index 6, NOT merged flatly.
// console.log(kauravas[6][2]); // "Arjuna" (accessing inner array element)

// --- B. concat() -> Non-mutating! Returns a NEW flat combined array ---
const kurus = pandavas.concat(kauravas);
// console.table(kurus);

// --- C. Spread Operator (...) -> Modern ES6+ standard (Non-mutating, shallow copy) ---
// Preferred in React/MERN because you can merge multiple arrays and individual items cleanly:
const allWarriors = [...kauravas, ...pandavas, ...kurus];
// console.table(allWarriors);

// ==================================================
// 2. FLATTENING NESTED ARRAYS: flat()
// ==================================================

const arr = [1, 3, 4, 5, [6, 7, 8], 9, 10, [11, 12, 13, [14, 15]]];

// flat(depth) -> Non-mutating! Flattens nested sub-arrays up to the given depth (default = 1).
// Use `Infinity` when nesting depth is unknown.
const usable_arr = arr.flat(2); // or arr.flat(Infinity)
console.log("Flattened:", usable_arr);
// -> [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

// ==================================================
// 3. STATIC ARRAY METHODS: isArray(), from(), of()
// ==================================================

// --- A. Array.isArray(value) -> Reliable type check (since `typeof [] === "object"`) ---
//this is the reliable way to check for array or object as typeof operator return object for both array and object
console.log(Array.isArray("sambit")); // false
console.log(Array.isArray(pandavas)); // true
console.log(Array.isArray({name:"sambit",age:21}));//false  


// --- B. Array.from(iterableOrArrayLike, mapFn?) -> Converts iterables / array-likes into a real Array ---
console.log(Array.from("sambit"));
// -> ['s', 'a', 'm', 'b', 'i', 't']

// INTERVIEW CLASSIC: Plain objects are NOT iterable and have no `.length` property -> returns []
console.log(Array.from({ name: "sambit" }));
// -> []
// Fix for plain objects: Object.keys(obj), Object.values(obj), or Object.entries(obj)

// --- C. Array.of(...items) -> Creates a new Array from any set of arguments ---
const a = 23;
const b = 22;
const c = 27;
console.log(Array.of(a, b, c));
// -> [23, 22, 27]

// ==================================================
// 4. INTERVIEW FAQ & ANSWERS (MERGING, FLATTENING & STATIC METHODS)
// ==================================================

// Q1: What is the difference between `push()`, `concat()`, and `[...arr1, ...arr2]` when combining arrays?
// A:  1. `arr1.push(arr2)` mutates `arr1` in-place and inserts `arr2` as a single nested array element.
//        (To merge flatly with `push`, you must spread the argument: `arr1.push(...arr2)`.)
//     2. `arr1.concat(arr2)` does NOT mutate either array; it returns a new shallow-copied combined array.
//     3. `[...arr1, ...arr2]` also returns a new shallow-copied array, is more readable when merging 2+ arrays
//        or inserting single values in between, and works on any iterable (e.g., `[...new Set(arr)]`).

// Q2: Why does `Array.from({ name: "sambit" })` return an empty array `[]`, and how do you convert an object?
// A:  `Array.from()` only works on:
//     - Iterables (Strings, Sets, Maps, DOM NodeLists, Generators), OR
//     - Array-like objects (objects with numeric index keys AND a `length` property, e.g., `{ 0: "a", length: 1 }`).
//     Because `{ name: "sambit" }` has neither, `Array.from()` sees `length` as `undefined` (0) and returns `[]`.
//     To convert a plain object into an array, use:
//     - `Object.keys(obj)`    -> ["name"]
//     - `Object.values(obj)`  -> ["sambit"]
//     - `Object.entries(obj)` -> [["name", "sambit"]]

// Q3: Why does `Array.of()` exist when we already have `new Array()`?
// A:  `new Array()` has a notorious single-number trap:
//     - `new Array(5)`  -> `[ <5 empty items> ]` (creates an empty sparse array of length 5!)
//     - `Array.of(5)`   -> `[5]` (always treats arguments as actual elements, even a single number)

// Q4: How do you generate a range array like `[1, 2, 3, 4, 5]` cleanly in React/JS without a `for` loop?
// A:  Use `Array.from()` with its optional second parameter (a built-in mapping function):
//     const pages = Array.from({ length: 5 }, (_, index) => index + 1);
//     // -> [1, 2, 3, 4, 5] (Great for rendering pagination buttons or skeleton loaders in React!)

// Q5: What is the default depth of `.flat()`, and what extra cleanup does it perform?
// A:  1. Default depth is `1` (`arr.flat()` === `arr.flat(1)`). Pass `Infinity` to flatten any arbitrary nesting.
//     2. Bonus side-effect: `.flat()` automatically removes empty holes from sparse arrays:
//        `[1, , 3, , 5].flat()` -> `[1, 3, 5]`.

// Q6: What is `.flatMap()`, and when should you use it over `.map().flat()`?
// A:  `arr.flatMap(fn)` runs `.map(fn)` and flattens the result by depth `1` in a single pass—making it
//     faster and cleaner than chaining `.map(...).flat(1)`:
//     const sentences = ["hello world", "js arrays"];
//     sentences.flatMap((s) => s.split(" ")); // -> ["hello", "world", "js", "arrays"]

// Q7: Do `[...pandavas, ...kauravas]` and `pandavas.concat(kauravas)` create a deep copy?
// A:  No—both create a SHALLOW copy. Primitive strings/numbers are copied by value, but if the arrays
//     contain nested objects, both the original and merged arrays still reference the same objects in Heap.
