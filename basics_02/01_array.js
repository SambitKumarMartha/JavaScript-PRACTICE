// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

// ==================================================
// 1. ARRAY DECLARATION & CORE CHARACTERISTICS
// ==================================================
// Arrays in JS are resizable, zero-indexed, non-primitive (Heap-stored) objects
// that can hold mixed data types and create SHALLOW copies when copied.

// const myArr = [3, 1, 3, 44, a, b, bfhd, djfndn, "dsjfn"]; // ReferenceError: unquoted text is treated as variable names

const myArr_mix = [3, 1, 3, 44, "a", "b", "bfhd", " djfndn", "dsjfn"]; // Valid mixed-type array
const myArr_num = [1, 2, 4, 8, 5, 6, 7, 8];
const myArr_string = ["sambit", "kumar", "martha"];
const myArr_wrap = new Array(1, 2, 3, 5, 654); // Array constructor (watch out for single-number trap: `new Array(5)`)

// console.table(myArr_mix);

// ==================================================
// 2. MUTATING METHODS (Modify Original Array In-Place)
// ==================================================

// --- End of Array: O(1) Fast ---
// myArr_num.push(6);
// myArr_num.push(9);    // Adds element(s) to the END; returns the new array length
// myArr_num.pop();      // Removes and returns the LAST element

// --- Start of Array: O(n) Slow ---
// myArr_num.unshift(3); // Inserts element at index 0 -> shifts every other element right (avoid on large arrays)
// myArr_num.shift();    // Removes and returns element at index 0 -> shifts remaining elements left

// ==================================================
// 3. SEARCH & CONVERSION METHODS (Non-Mutating)
// ==================================================

// console.log(myArr_num.includes(8));       // true  (returns boolean; handles NaN properly)
// console.log(myArr_num.indexOf(8));        // 3     (first matching index from left using ===, or -1 if missing)
// console.log(myArr_num.lastIndexOf(88));   // -1    (last matching index from right using ===, or -1 if missing)
// console.log(myArr_num.findLastIndex((n) => n > 5)); // 7 (last index matching callback condition, or -1)

// const joinedStr = myArr_num.join();       // "1,2,4,8,5,6,7,8" (combines elements into a comma-separated string)
// const customJoin = myArr_num.join("-");   // "1-2-4-8-5-6-7-8" (custom separator)
// console.log(typeof joinedStr);            // "string"

// ==================================================
// 4. slice() vs. splice() — INTERVIEW FAVORITE
// ==================================================

console.log("untouched:", myArr_num);
// -> [1, 2, 4, 8, 5, 6, 7, 8]

// slice(start, end) -> Non-mutating! Extracts from `start` up to `end - 1` (end index is EXCLUDED)
console.log("slice(1, 4):", myArr_num.slice(1, 4));
// -> [2, 4, 8]
console.log("after slice:", myArr_num);
// -> [1, 2, 4, 8, 5, 6, 7, 8] (original array stays intact)

// splice(start, deleteCount, ...items) -> MUTATES original array!
// Note: 2nd argument is `deleteCount` (how many items to remove), NOT an end index!
console.log("splice(1, 4):", myArr_num.splice(1, 4));
// -> [2, 4, 8, 5] (starts at index 1 and cuts out 4 elements)
console.log("after splice:", myArr_num);
// -> [1, 6, 7, 8] (cut elements are permanently removed from original array)


// ==================================================
// 5. INTERVIEW FAQ & ANSWERS (ARRAYS)
// ==================================================

// Q1: What are the key differences between `slice()` and `splice()`?
// A:  1. Mutation: `slice()` does NOT modify the original array; `splice()` mutates it in-place.
//     2. Arguments: `slice(start, end)` takes an exclusive end index; `splice(start, deleteCount, ...newItems)`
//        takes the number of elements to delete (and can optionally insert new items at `start`).
//     3. Return value: Both return a new array containing the extracted/removed elements.
//     *(ES2023 Tip: `toSpliced()` is the modern non-mutating version of `splice()`—great for React state!)*

// Q2: What is the `new Array(5)` constructor gotcha?
// A:  Passing multiple arguments `new Array(1, 2, 3)` creates `[1, 2, 3]`.
//     Passing a SINGLE positive integer `new Array(5)` creates a sparse array with 5 empty slots (`[ <5 empty items> ]`),
//     NOT `[5]`. Always prefer array literal syntax `[]` or `Array.of(5)`.

// Q3: Why are `unshift()` and `shift()` slower than `push()` and `pop()`?
// A:  `push()` and `pop()` operate at the tail end in O(1) constant time.
//     `unshift()` and `shift()` add/remove at index `0`, forcing JavaScript to re-index every subsequent
//     element in memory—an O(n) linear operation.

// Q4: What does `typeof []` return, and how do you reliably check if a value is an array?
// A:  `typeof []` returns `"object"` because arrays are specialized objects under the hood.
//     Always check with `Array.isArray(value)` (returns `true` for arrays, `false` for plain objects/null).

// Q5: What does "arrays create shallow copies" mean in JavaScript?
// A:  Built-in copy methods (`slice()`, `[...arr]`, `Array.from()`) copy primitive elements by value,
//     but nested objects/arrays inside them still share the SAME Heap memory reference:
//     const a = [{ city: "Balugaon" }];
//     const b = [...a];
//     b[0].city = "Kota"; // Also mutates `a[0].city`! (Use `structuredClone(a)` for a deep copy.)

// Q6: What is the difference between `includes()` and `indexOf()`?
// A:  1. Return type: `includes()` returns a boolean (`true`/`false`); `indexOf()` returns an index (`0+`) or `-1`.
//     2. `NaN` handling: `[NaN].includes(NaN)` returns `true` (uses SameValueZero), whereas
//        `[NaN].indexOf(NaN)` returns `-1` (because `NaN === NaN` is `false`).

// Q7: Can you push or splice elements inside an array declared with `const`?
// A:  Yes. `const` only prevents reassigning the variable reference (`myArr_num = []` throws `TypeError`).
//     Mutating the contents inside Heap memory (`myArr_num.push(10)`, `myArr_num.pop()`) is completely allowed.

// Q8: What happens if you set `myArr_num.length = 0` or `myArr_num.length = 2`?
// A:  Unlike most languages, JavaScript's `array.length` is writable:
//     - Setting `arr.length = 0` empties the array in-place while keeping the same reference.
//     - Setting `arr.length = 2` truncates the array to its first 2 elements.
