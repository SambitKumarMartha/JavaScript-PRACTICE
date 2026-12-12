// ==================== 05_Nums_Maths.js ====================

// ==================== 1. PRIMITIVE VS. WRAPPER OBJECT ====================
const score = 400;                  // Primitive number (stored directly in Stack)
const balance = new Number(400);    // Number Wrapper Object (stored in Heap, inherits from Number.prototype)

const plainObj = {                  // Classical plain object (inherits directly from Object.prototype)
  firstName: "Sambit",
  lastName: "Kumar"
};

console.log(score);                 // 400
console.log(balance);               // [Number: 400] -> Node indicates it is a Number object
console.log(plainObj);              // { firstName: 'Sambit', lastName: 'Kumar' }

// Prototype difference on .toString():
// Number.prototype overrides .toString() to return the numeric string.
// Object.prototype.toString() has no override, so it returns "[object Object]".
console.log(balance.toString());    // "400" (primitive string)
console.log(plainObj.toString());   // "[object Object]"


// ==================== 2. CORE NUMBER METHODS ====================
// Note: Formatting methods (.toFixed, .toPrecision, .toLocaleString) ALWAYS return a STRING.

const price = 123.8966;
const bigNumber = 4000000000;

// 1. .toString(radix) -> Converts number to string (optional base: 2 for binary, 16 for hex)
console.log(score.toString());      // "400"
console.log((10).toString(2));      // "1010" (binary)

// 2. .toFixed(n) -> Keeps `n` digits AFTER the decimal point (rounds & pads with zeros)
// Used in: E-commerce prices, currency, ratings.
console.log(price.toFixed(2));      // "123.90"
console.log((400).toFixed(2));      // "400.00"

// 3. .toPrecision(n) -> Keeps `n` TOTAL significant digits (switches to e+ if n < integer digits)
// Used in: Crypto/forex prices, scientific metrics, fixing floating-point noise.
console.log(price.toPrecision(4));  // "123.9"
console.log((1123.89).toPrecision(3)); // "1.12e+3"

// 4. .toLocaleString(locale) -> Formats number with regional commas/currency
console.log(bigNumber.toLocaleString());        // "4,000,000,000" (US standard)
console.log(bigNumber.toLocaleString("en-IN")); // "4,00,00,00,000" (Indian standard)

// 5. .valueOf() -> Extracts the raw primitive value from a wrapper object
console.log(balance.valueOf());     // 400 (typeof -> "number")


// ==================== 3. MATH OBJECT METHODS ====================
// `Math` is a built-in static object (you never write `new Math()`).

console.log(Math.abs(-123));        // 123  -> Converts negative to positive (absolute value)
console.log(Math.round(3.6));       // 4    -> Standard rounding (.5 and above rounds up)
console.log(Math.ceil(2.1));        // 3    -> Always rounds UP to next integer
console.log(Math.floor(2.9));       // 2    -> Always rounds DOWN to lower integer
console.log(Math.trunc(2.9));       // 2    -> Cuts off decimal completely (ignores sign)

console.log(Math.min(4, -8, 5, 21)); // -8  -> Lowest value
console.log(Math.max(4, -8, 63, 0)); // 63  -> Highest value


// ==================== 4. MATH.RANDOM() & RANGE FORMULA ====================
// Rule: Math.random() ALWAYS returns a decimal from 0 (inclusive) to 0.999999... (never 1).

console.log(Math.random());                         // 0.0 to 0.999...
console.log((Math.random() * 10) + 1);              // 1.0 to 10.999... (shifts range up to avoid 0)
console.log(Math.floor((Math.random() * 10) + 1));  // Whole integer from 1 to 10

// Generic formula for random integer between `min` and `max` (BOTH INCLUSIVE):
const min = 10;
const max = 20;

// Step 1: (max - min + 1) -> Total count of numbers in range (20 - 10 + 1 = 11)
// Step 2: Math.floor(...)   -> Integer from 0 to 10
// Step 3: + min             -> Shifts range from [0..10] to [10..20]
const randomInRange = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomInRange);


// ==================== INTERVIEW QUESTIONS & ANSWERS ====================

// Q1: What is the difference between `let a = 400` and `let b = new Number(400)`?
// A:  - `a` is a primitive (`typeof a === "number"`) stored in the Stack.
//     - `b` is a wrapper object (`typeof b === "object"`) stored in the Heap.
//     - `a === b` is FALSE (different types); `new Number(400) === new Number(400)` is FALSE (different Heap refs).

// Q2: Why does `balance.toString()` return `"400"` while `plainObj.toString()` returns `"[object Object]"`?
// A:  Both are objects, but `balance` inherits from `Number.prototype`, which overrides `.toString()`
//     to return the numeric string. `plainObj` inherits directly from `Object.prototype`, whose
//     default `.toString()` always outputs `"[object Type]"`.

// Q3: What is the difference between `.toFixed(n)` and `.toPrecision(n)`?
// A:  - `.toFixed(n)` counts `n` digits AFTER the decimal point (`(123.456).toFixed(2)` -> `"123.46"`).
//     - `.toPrecision(n)` counts `n` TOTAL significant digits (`(123.456).toPrecision(2)` -> `"1.2e+2"`).
//     - Both return a STRING, not a number.

// Q4: Why does `123.toFixed(2)` throw a SyntaxError, while `(123).toFixed(2)` works?
// A:  The JS parser reads the dot after an integer literal (`123.`) as a decimal point, not property access.
//     Wrapping in parentheses `(123).toFixed(2)` or using double dots `123..toFixed(2)` fixes it.

// Q5: What do `Math.floor(-2.1)`, `Math.ceil(-2.1)`, and `Math.trunc(-2.1)` return? (Classic Trap)
// A:  - `Math.floor(-2.1)` -> `-3` (moves left on number line to lower integer)
//     - `Math.ceil(-2.1)`  -> `-2` (moves right on number line to higher integer)
//     - `Math.trunc(-2.1)` -> `-2` (simply chops off `.1`)

// Q6: Why does `Math.max([4, 8, 21])` return `NaN`? How do you fix it?
// A:  `Math.max()` expects comma-separated arguments, not an array.
//     Use the spread operator: `Math.max(...[4, 8, 21])` -> `21`.

// Q7: Why does `0.1 + 0.2 === 0.3` return `false` in JavaScript, and how do you fix it?
// A:  JS uses IEEE 754 binary floating-point math, so `0.1 + 0.2` equals `0.30000000000000004`.
//     Fix: `Number((0.1 + 0.2).toFixed(2))` or `Number((0.1 + 0.2).toPrecision(12))` -> `0.3`.

// Q8: In `Math.floor(Math.random() * (max - min + 1)) + min`, why do we add `+ 1`?
// A:  Because `Math.random()` never reaches `1`. Without `+ 1`, `(max - min)` only generates numbers
//     from `min` up to `max - 1` (`max` itself would never be included).