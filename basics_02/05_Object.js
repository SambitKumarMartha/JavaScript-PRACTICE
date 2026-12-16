// MDN Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment

// ==================================================
// 1. BASIC OBJECT DESTRUCTURING
// ==================================================

const user = {
  name: "Sambit Kumar Martha",
  location: "Ostapalli",
  education: "B.Tech",
  hobbies: "breathing",
};

// Traditional way (repetitive when extracting multiple properties):
// const name = user.name;
// const location = user.location;

// ES6 Object Destructuring (variable name MUST match the object's key):
const { name, education } = user;
console.log(name, "|", education);
// -> Sambit Kumar Martha | B.Tech

// ==================================================
// 2. RENAMING VARIABLES (ALIASES)
// ==================================================
// Syntax: `const { originalKey: newVariableName } = obj`

const { name: N } = user;
console.log(N); // -> "Sambit Kumar Martha"

// TRAP: Renaming creates ONLY `N`, NOT `name`!
// Accessing `name` (if not declared separately above) throws `ReferenceError: name is not defined`.

// Destructuring + renaming multiple properties at once:
const { name: fullName, location: place } = user;
console.log(`${fullName} and ${place}`);
// -> Sambit Kumar Martha and Ostapalli

// ==================================================
// 3. DEFAULT VALUES (FALLBACKS FOR MISSING KEYS)
// ==================================================
// Prevents `undefined` when a property does not exist on the object:

const { role = "Full-Stack Developer", location: city = "Kota" } = user;
console.log(role); // -> "Full-Stack Developer" (`role` was missing, so default was used)
console.log(city); // -> "Ostapalli" (`location` exists, so its value wins over `"Kota"`)

// Note: Default values ONLY trigger when the property is `undefined` (NOT `null`, `0`, or `""`).

// ==================================================
// 4. NESTED OBJECT DESTRUCTURING
// ==================================================

const devProfile = {
  id: 101,
  personal: {
    firstName: "Sambit",
    address: {
      currentCity: "Kota",
      homeTown: "Balugaon",
    },
  },
};

const {
  personal: {
    firstName,
    address: { currentCity },
  },
} = devProfile;

console.log(firstName, "lives in", currentCity);
// -> Sambit lives in Kota
// Note: `personal` and `address` are navigation paths here—only `firstName` and `currentCity` become variables.

// ==================================================
// 5. REST OPERATOR (`...rest`) IN OBJECT DESTRUCTURING
// ==================================================
// Extracts specific properties and collects all remaining keys into a new object:

const { hobbies, ...coreDetails } = user;
console.log(hobbies); // -> "breathing"
console.log(coreDetails); // -> { name: 'Sambit Kumar Martha', location: 'Ostapalli', education: 'B.Tech' }

// ==================================================
// 6. FUNCTION PARAMETER DESTRUCTURING (REACT PROPS PATTERN)
// ==================================================
// Used everywhere in React components (`function Card({ title, location })`) and Express controllers:

function printSummary({ name: userName, education, country = "India" }) {
  return `${userName} (${education}) - ${country}`;
}

console.log(printSummary(user));
// -> Sambit Kumar Martha (B.Tech) - India

// ==================================================
// 7. INTERVIEW FAQ & ANSWERS (OBJECT DESTRUCTURING)
// ==================================================

// Q1: When you write `const { name: N } = user`, can you still access `name`?
// A:  No. In `const { key: alias } = obj`, the left side (`key`) identifies which property to read from `obj`,
//     and the right side (`alias`) is the ONLY variable declared in scope. Accessing `key` throws a `ReferenceError`.

// Q2: When does a destructuring default value (`const { a = 10 } = obj`) take effect?
// A:  ONLY when `obj.a === undefined` (or the key is missing). If `obj.a` is `null`, `false`, `0`, or `""`,
//     JavaScript keeps that falsy value and does NOT use the default.

// Q3: How do you safely destructure an object that might be `null` or `undefined` (e.g., an API response)?
// A:  Fallback to an empty object `{}` on the right-hand side to avoid `TypeError: Cannot destructure property`:
//     const { name } = apiResponse || {};

// Q4: What is the difference between Array Destructuring and Object Destructuring?
// A:  - Array destructuring (`const [first, second] = arr`) matches by **index position** (variable names are arbitrary).
//     - Object destructuring (`const { name, age } = obj`) matches by **exact property key** (order does not matter).

// Q5: How can you destructure a dynamic property name stored in a variable?
// A:  Use computed property brackets with an alias:
//     const key = "location";
//     const { [key]: dynamicValue } = user; // dynamicValue -> "Ostapalli"
