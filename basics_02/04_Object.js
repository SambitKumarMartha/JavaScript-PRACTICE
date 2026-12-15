// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object

// ==================================================
// 1. OBJECT CONSTRUCTOR (`new Object()`) vs. SINGLETON
// ==================================================
// Note: Tutorials often call `new Object()` "singleton syntax" and `{}` "literal syntax",
// though under the hood both create regular non-singleton instances (`new Object() === new Object()` is false).
// A true Singleton pattern enforces a SINGLE shared instance across the entire app (e.g., DB connection).

const O = new Object();
O.name = "Sambit";
O.skills = "mernstack";
O.education = "B.Tech";
O.location = "Ostapalli";

// console.log(O);
// -> { name: 'Sambit', skills: 'mernstack', education: 'B.Tech', location: 'Ostapalli' }

// ==================================================
// 2. NESTED OBJECTS & SAFE ACCESS
// ==================================================

const user = {
  name: {
    fullname: {
      userfullname: "Sambit Kumar Martha",
    },
  },
  skills: {
    mernstack: ["html", "css", "js", "react", "tailwindcss", "etc"],
  },
  education: "B.Tech",
  location: "kota",
};

// Accessing nested properties:
// console.log(user.name.fullname.userfullname); // "Sambit Kumar Martha"
// console.log(user.skills.mernstack[3]);        // "react"

// Optional Chaining (`?.`) prevents crashes when intermediate nested objects might be missing:
// console.log(user?.profile?.github);           // undefined (instead of throwing TypeError)

// ==================================================
// 3. OBJECT INSPECTION METHODS (keys, values, entries, hasOwn)
// ==================================================

// 1. Object.keys(obj) -> Array of top-level own enumerable STRING keys
console.log(Object.keys(user));
// -> [ 'name', 'skills', 'education', 'location' ]

// 2. Object.values(obj) -> Array of top-level property values
console.log(Object.values(user));
// -> [ { fullname: { userfullname: 'Sambit Kumar Martha' } }, { mernstack: [...] }, 'B.Tech', 'kota' ]

// 3. Object.entries(obj) -> Array of [key, value] pairs (great for looping or converting to Map)
console.log(Object.entries(user));
// -> [ ['name', {...}], ['skills', {...}], ['education', 'B.Tech'], ['location', 'kota'] ]

// Note on typeof:
console.log(typeof Object.keys(user)); // "object" (arrays are objects in JS)
console.log(Array.isArray(Object.keys(user))); // true

// 4. Checking if a property exists directly on the object (ignores inherited prototype keys):
console.log(user.hasOwnProperty("education")); // true
console.log(Object.hasOwn(user, "education")); // true (Modern ES2022 standard — safer than hasOwnProperty)

// ==================================================
// 4. MERGING OBJECTS: Shorthand Trap vs. Object.assign() vs. Spread (...)
// ==================================================

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };

// --- A. TRAP: `{ obj1, obj2 }` does NOT merge keys ---
// Uses ES6 property shorthand, creating a nested object with keys named "obj1" and "obj2":
// const nestedTrap = { obj1, obj2 };
// -> { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }

// --- B. Object.assign(target, ...sources) ---
// Rule: Always mutates and returns the FIRST (`target`) argument!

// 1) Passing `obj1` first -> MUTATES `obj1` in-place and returns the exact same reference:
// const mutatedObj = Object.assign(obj1, obj2);
// console.log(obj1 === mutatedObj); // true (both point to the same mutated object in Heap)

// 2) Passing `{}` first -> Creates a BRAND-NEW object without touching `obj1` or `obj2`:
const assignedNewObj = Object.assign({}, obj1, obj2);
console.log("Object.assign({}, ...):", assignedNewObj);
// -> { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }
console.log(obj1 === assignedNewObj); // false (separate objects in Heap)

// --- C. Spread Operator `{ ...obj1, ...obj2 }` (Modern Industry Standard) ---
// Always returns a brand-new shallow-copied object with zero risk of mutating `obj1`:
const mergedObj = { ...obj1, ...obj2 };
console.log("Spread merge:", mergedObj);
// -> { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }
console.log(obj1 === mergedObj); // false (new Heap reference; `obj1` stays untouched)

// ==================================================
// 5. INTERVIEW FAQ & ANSWERS (OBJECTS — PART 2)
// ==================================================

// Q1: What is the difference between `Object.assign(obj1, obj2)` and `Object.assign({}, obj1, obj2)`?
// A:  `Object.assign(target, ...sources)` always mutates and returns `target` (the 1st argument).
//     - `Object.assign(obj1, obj2)` mutates `obj1` directly and returns `obj1` (`obj1 === result` is `true`).
//     - `Object.assign({}, obj1, obj2)` copies properties into a brand-new `{}` object, leaving `obj1`
//       and `obj2` untouched (`obj1 === result` is `false`).

// Q2: Why is `{ ...obj1, ...obj2 }` preferred over `Object.assign()` in React and MERN apps?
// A:  1. Zero accidental mutation: Spread always returns a new object, whereas forgetting `{}` in
//        `Object.assign()` silently mutates React state or shared objects.
//     2. Null-safe: `{ ...obj1, ...null, ...undefined }` works safely without throwing errors.
//     3. Cleaner syntax when overriding specific keys: `{ ...user, location: "Kota" }`.

// Q3: What happens if two merged objects share the same key, e.g., `{ ...{ a: 1, b: 2 }, ...{ b: 99 } }`?
// A:  Properties are applied left-to-right, so later keys overwrite earlier ones.
//     Result: `{ a: 1, b: 99 }`.

// Q4: Do `{ ...obj }` and `Object.assign({}, obj)` create a deep copy or a shallow copy?
// A:  SHALLOW copy! Top-level primitives (`education`, `location`) are copied by value, but nested
//     objects/arrays (`user.name.fullname`, `user.skills.mernstack`) still share the SAME Heap reference.
//     Mutating `copy.skills.mernstack.push("Node")` also mutates `user.skills.mernstack`.
//     Use `structuredClone(user)` when you need a true deep copy.

// Q5: What does `Object.entries(obj)` return, and how do you convert an entries array back into an object?
// A:  `Object.entries(obj)` returns an array of `[key, value]` tuples: `[["a", 1], ["b", 2]]`.
//     Use `Object.fromEntries(entries)` to convert `[key, value]` pairs (or a `Map` / `URLSearchParams`)
//     back into a plain object—super useful for filtering/transforming object properties:
//     const filtered = Object.fromEntries(Object.entries(scores).filter(([k, v]) => v > 50));

// Q6: Why is `Object.hasOwn(obj, "key")` (ES2022) preferred over `obj.hasOwnProperty("key")`?
// A:  1. Objects created with `Object.create(null)` do NOT inherit from `Object.prototype`, so calling
//        `obj.hasOwnProperty(...)` throws `TypeError: obj.hasOwnProperty is not a function`.
//     2. If an untrusted API payload defines its own key named `"hasOwnProperty"`, calling it fails.
//     `Object.hasOwn(obj, key)` is a static method on `Object` and avoids both pitfalls.

// Q7: What is the difference between `"education" in user` and `Object.hasOwn(user, "education")`?
// A:  - `"key" in obj` returns `true` for BOTH own properties AND inherited prototype properties
//       (e.g., `"toString" in user` is `true`).
//     - `Object.hasOwn(obj, "key")` checks ONLY the object's own properties (`Object.hasOwn(user, "toString")` is `false`).

// Q8: Does `Object.keys(user)` return nested keys or `Symbol` keys?
// A:  Neither. It only returns depth-1 own enumerable STRING keys.
//     - For nested keys, call `Object.keys(user.skills)`.
//     - For `Symbol` keys, call `Object.getOwnPropertySymbols(user)`.

// Q9: What is a true Singleton object in JavaScript, and where is it used in MERN/Node.js?
// A:  A Singleton ensures only ONE instance of an object/service is ever created and reused across the
//     entire application (`instanceA === instanceB` is `true`).
//     In Node.js/Next.js backends, it is used for database clients (e.g., caching a single `PrismaClient`
//     or MongoDB connection pool), Redis clients, and shared app configurations.
