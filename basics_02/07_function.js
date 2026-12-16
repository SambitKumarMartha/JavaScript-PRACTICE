// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters

// ==================================================
// 1. UNKNOWN NUMBER OF ARGUMENTS & REST OPERATOR (`...`)
// ==================================================

// --- A. Without Rest Parameter (Extra arguments are ignored) ---
function calculateCartPrice(num1) {
  return num1;
}

console.log(calculateCartPrice(3, 4, 67));
// -> 3 (JavaScript does NOT throw an error; `4` and `67` are simply ignored)

// --- B. With Rest Parameter (`...num`) ---
// Same `...` syntax as Spread, but used in FUNCTION PARAMETERS to PACK loose arguments into an Array:
function restCalCartPrice(...num) {
  return num;
}

console.log(restCalCartPrice(3, 4, 67));
// -> [ 3, 4, 67 ] (Returns a genuine Array so you can use .reduce(), .map(), .filter(), etc.)

// Practical MERN example — summing dynamic cart prices:
function getTotalCartPrice(...prices) {
  return prices.reduce((total, price) => total + price, 0);
}
console.log(getTotalCartPrice(299, 499, 150)); // -> 948

// --- C. Combining Positional Parameters with Rest (`val1, val2, ...val`) ---
function collectValues(val1, val2, ...val) {
  return `val1: ${val1} | val2: ${val2} | rest: [${val}]`;
}

console.log(collectValues(12, 43, 53, 63, 190));
// -> val1: 12 | val2: 43 | rest: [53,63,190]
// (`val1` catches 12, `val2` catches 43, and `...val` captures all remaining arguments as an Array)

// RULES FOR REST PARAMETERS:
// 1. Must ALWAYS be the LAST parameter: `function test(...val, last)` -> SyntaxError!
// 2. Only ONE rest parameter is allowed per function.
// 3. If no extra arguments are passed, `...val` becomes an empty array `[]` (never `undefined`).

// ==================================================
// 2. PASSING OBJECTS TO FUNCTIONS
// ==================================================

const user = {
  name: "Subrat Kuttriya",
  age: 21,
  education: "B.Tech",
};

function handleObject(anyObject) {
  // Always ensure the passed object has the expected keys (or use optional chaining `?.` to avoid crashes)
  console.log(
    `Username: ${anyObject?.name} | Qualification: ${anyObject?.education}`,
  );
}

// Way 1: Pass an existing object variable
handleObject(user);
// -> Username: Subrat Kuttriya | Qualification: B.Tech

// Way 2: Pass an inline object literal directly as an argument
handleObject({
  name: "Daaagi Bantai",
  education: "Dopeher tak",
});
// -> Username: Daaagi Bantai | Qualification: Dopeher tak

// Industry Pattern: Destructuring + default fallback in parameters (prevents TypeError if called with no args)
function handleObjectSafe({
  name = "Guest",
  education = "Not Specified",
} = {}) {
  console.log(`Username: ${name} | Qualification: ${education}`);
}
handleObjectSafe(); // -> Username: Guest | Qualification: Not Specified

// ==================================================
// 3. PASSING ARRAYS TO FUNCTIONS
// ==================================================

const arr = new Array(2, 3, 4, 5, 6, 7, 10); // Valid for 2+ items (remember: `new Array(5)` creates 5 empty slots)
console.log(Array.isArray(arr)); // -> true

function handleArray(anyArr) {
  if (!Array.isArray(anyArr)) {
    console.log("Please pass a valid array");
    return;
  }
  console.table(anyArr); // Prints index + value in a clean tabular format
}

// Way 1: Pass an existing array variable
handleArray(arr);

// Way 2: Pass an inline array directly as an argument
handleArray([100, 200, 300, 400]);

// ==================================================
// 4. INTERVIEW FAQ & ANSWERS (REST, OBJECTS & ARRAYS IN FUNCTIONS)
// ==================================================

// Q1: What is the difference between the Rest operator (`...`) and the Spread operator (`...`)?
// A:  Both use three dots (`...`), but they do opposite jobs based on where they appear:
//     - **Rest (`...`):** PACKS multiple individual values into a single Array (used in function
//       parameters `function fn(...args)` and on the left side of destructuring `const [a, ...rest] = arr`).
//     - **Spread (`...`):** UNPACKS an iterable/object into individual elements or key-value pairs
//       (used in function calls `Math.max(...nums)` and array/object literals `[...a, ...b]`, `{ ...obj }`).

// Q2: Why must the Rest parameter be placed last in a function signature?
// A:  Because `...rest` collects "all remaining arguments." JavaScript would not know where `...rest`
//     stops and the next named parameter begins, so placing anything after it throws a `SyntaxError`.

// Q3: What is the difference between ES6 Rest Parameters (`...args`) and the legacy `arguments` object?
// A:  1. **Real Array vs. Array-like:** `...args` is a true `Array` (supports `.map()`, `.filter()`,
//        `.reduce()` directly), whereas `arguments` is an Array-like object that lacks array methods.
//     2. **Arrow functions:** Arrow functions do NOT have their own `arguments` object, so `...args`
//        is mandatory for variable arguments in arrow functions.
//     3. **Scope of capture:** `...args` only collects unmatched trailing arguments; `arguments`
//        contains every argument passed to the function.

// Q4: When you pass an object or array to a function, is it passed by value or by reference?
// A:  JavaScript passes the **reference by value** (a copy of the Heap memory address). Because both
//     the outer variable and the function parameter point to the SAME object/array in Heap memory,
//     mutating properties/elements inside the function (`anyObject.name = "New"`) mutates the original
//     outside too. Clone first (`{ ...obj }` or `[...arr]`) if you want to avoid side effects.

// Q5: What happens if you call `handleObject()` without passing any argument?
// A:  `anyObject` becomes `undefined`, and accessing `anyObject.name` throws:
//     `TypeError: Cannot read properties of undefined (reading 'name')`.
//     Fix it using optional chaining (`anyObject?.name`) or default object parameters (`{ name } = {}`).
