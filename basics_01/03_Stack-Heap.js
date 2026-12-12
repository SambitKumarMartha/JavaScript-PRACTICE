// ==================== COMPARISON OPERATORS ====================
// All comparison operators return a boolean (true or false).

// 1. STANDARD COMPARISONS (Same Data Type)
// console.log(2 == 1);  // false
// console.log(2 != 1);  // true
// console.log(2 > 1);   // true
// console.log(2 < 1);   // false
// console.log(2 >= 1);  // true
// console.log(2 <= 1);  // false


// 2. COMPARING DIFFERENT DATA TYPES (Implicit Coercion Quirks)
// RULE: Relational operators (>, <, >=, <=) convert operands to numbers.
//       Equality check (==) works differently: null and undefined only equal each other.

// +-------------------+----------+------------------------------------------------------------------+
// | <Expression>      | <Output> | <Why? (Interview Note)>                                          |
// +-------------------+----------+------------------------------------------------------------------+
// | "2" > 1           | => true  | Implicit coercion: "2" converts to number 2, then 2 > 1          |
// | null > 0          | => false | Relational check converts null to 0 (0 > 0 is false)             |
// | null == 0         | => false | == does NOT convert null to 0 (null only equals null/undefined)  |
// | null >= 0         | => true  | Relational check converts null to 0 (0 >= 0 is true)             |
// | undefined == 0    | => false | == only returns true for undefined == undefined / null           |
// | undefined > 0     | => false | Relational check converts undefined to NaN (any NaN check=false) |
// | undefined < 0     | => false | Relational check converts undefined to NaN (any NaN check=false) |
// | null == undefined | => true  | Special JS rule: loosely equal ONLY to each other                |
// +-------------------+----------+------------------------------------------------------------------+
// Production Tip: Avoid comparing different types (especially null/undefined with > or >=).


// 3. LOOSE EQUALITY (==) vs STRICT EQUALITY (===)
console.log("2" == 2);  // true  -> Checks VALUE only (performs implicit type coercion)
console.log("2" === 2); // false -> Checks VALUE AND DATA TYPE (no type coercion)

// Production Best Practice:
// Always default to === and !== to prevent silent type-coercion bugs.
// ==================== INTERVIEW Q&A: COMPARISONS & COERCION ====================

// Q1: What is the difference between == and ===?
// A:  == (Loose Equality) compares values after performing implicit type coercion.
//     === (Strict Equality) compares both value AND data type without coercion.
//     Always use === in production to avoid silent bugs.

// Q2: Why is (null >= 0) true, while (null == 0) and (null > 0) are false?
// A:  Relational operators (>, <, >=, <=) and equality (==) follow different rules:
//     - Relational checks convert null to 0 -> (0 > 0 is false, 0 >= 0 is true).
//     - Loose equality (==) does NOT convert null to 0 -> null only equals null or undefined.

// Q3: What is the output of (null == undefined) vs (null === undefined)?
// A:  null == undefined  -> true  (special JS rule: loosely equal only to each other)
//     null === undefined -> false (different data types: "object" vs "undefined")

// Q4: Why does (NaN === NaN) return false? How do you check for NaN?
// A:  By IEEE 754 standard, NaN is never equal to anything—not even itself.
//     Use Number.isNaN(val) (preferred over global isNaN(), which coerces strings).

// Q5: Why does ([] == []) or ({} == {}) return false?
// A:  Objects and arrays are reference types stored in the heap.
//     == and === compare their MEMORY REFERENCES (addresses), not their contents.
//     Two separate [] or {} literals point to different memory locations.

// Q6: What is the difference between Object.is() and ===?
// A:  Object.is(a, b) behaves like ===, except for two edge cases:
//     - Object.is(NaN, NaN) -> true  (whereas NaN === NaN is false)
//     - Object.is(+0, -0)   -> false (whereas +0 === -0 is true)

// Q7: Tricky Output Questions (Implicit Coercion)
// +-------------------+----------+----------------------------------------------------+
// | <Expression>      | <Output> | <Reason>                                           |
// +-------------------+----------+----------------------------------------------------+
// | "5" + 1           | => "51"  | '+' with a string triggers string concatenation    |
// | "5" - 1           | => 4     | '-' always coerces operands to numbers             |
// | true + true       | => 2     | Booleans coerce to 1 + 1                           |
// | "" == 0           | => true  | Empty string coerces to 0                          |
// | false == "0"      | => true  | Both coerce to 0                                   |
// | 1 < 2 < 3         | => true  | (1 < 2) is true -> true < 3 -> 1 < 3 -> true       |
// | 3 > 2 > 1         | => false | (3 > 2) is true -> true > 1 -> 1 > 1 -> false      |
// +-------------------+----------+----------------------------------------------------+