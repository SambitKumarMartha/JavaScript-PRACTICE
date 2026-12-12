// ==================== Number() CONVERSION NOTES ====================
// Number() is a unary function (capital N) that converts a value to a number.
// Note: Does not mutate the original variable; returns a new value.

// let age = '22'
// console.log(typeof age); //---> string
// let ageInNumber = Number(age); // Number() is a unary function (capital N) that returns a number
// console.log(typeof age, typeof ageInNumber); //---> string number
// console.log(ageInNumber);

// +---------------+--------------+-----------------+-----------------------------------------------------------------+
// | <Input>       | <Output>     | <typeof Output> | <Note>                                                          |
// +---------------+--------------+-----------------+-----------------------------------------------------------------+
// | "22"          | => 22        | "number"        | Valid numeric string converts to number                         |
// | "22abc"       | => NaN       | "number"        | Not a Number (typeof NaN is still "number")                     |
// | null          | => 0         | "number"        | typeof null is "object", converts to 0                          |
// | undefined     | => NaN       | "number"        | typeof undefined is "undefined", converts to NaN                |
// | true / false  | => 1 / 0     | "number"        | Booleans convert to 1 and 0                                     |
// | ""            | => 0         | "number"        | Empty string converts to 0                                      |
// | Symbol("123") | => TypeError | N/A (crashes)   | Cannot convert a Symbol value to a number (use num.description) |
// +---------------+--------------+-----------------+-----------------------------------------------------------------+



// ==================== String() CONVERSION NOTES ====================
// String() is a unary function (capital S) that converts any value to a string.
// Note: Does not mutate the original variable; returns a new string value.

// console.log(typeof v);
// let vInString = String(v)
// console.log(vInString);
// console.log(typeof vInString);
 
// +---------------+----------------------+-----------------+---------------------------------------------------------------------+
// | <Input>       | <Output>             | <typeof Output> | <Note>                                                              |
// +---------------+----------------------+-----------------+---------------------------------------------------------------------+
// | 22            | => "22"              | "string"        | Number converts directly to its text representation                 |
// | NaN           | => "NaN"             | "string"        | Converts to the literal string "NaN"                                |
// | null          | => "null"            | "string"        | Converts safely to "null" (unlike null.toString() which crashes)    |
// | undefined     | => "undefined"       | "string"        | Converts safely to "undefined" (unlike undefined.toString())        |
// | true / false  | => "true" / "false"  | "string"        | Booleans convert to literal text "true" or "false"                  |
// | Symbol("123") | => "Symbol(123)"     | "string"        | Works explicitly (implicit "" + sym throws a TypeError)             |
// | [1, 2, 3]     | => "1,2,3"           | "string"        | Joins array elements with commas and drops brackets                 |
// | { a: 1 }      | => "[object Object]" | "string"        | Loses object data (use JSON.stringify() to preserve object data)    |
// +---------------+----------------------+-----------------+---------------------------------------------------------------------+
 
// ==================== OPERATIONS IN JAVASCRIPT ====================

// // 1. UNARY NEGATION (-)
// // Flips the sign of a number without mutating the original variable.
// let value = 3;
// let negValue = -value;
// console.log(negValue); // -3


// // 2. ARITHMETIC OPERATORS
// // +-----------+---------------+-----------------+-----------------------------------------------+
// // | <Expr>    | <Output>      | <Operator>      | <Note>                                        |
// // +-----------+---------------+-----------------+-----------------------------------------------+
// // | 2 + 2     | => 4          | Addition        | Adds numbers (also concatenates strings)      |
// // | 2 - 2     | => 0          | Subtraction     | Subtracts right operand from left             |
// // | 2 * 2     | => 4          | Multiplication  | Multiplies two numbers                        |
// // | 2 ** 3    | => 8          | Exponentiation  | 2^3 (ES2016); replaces Math.pow(2, 3)         |
// // | 2 *** 3   | => SyntaxError| Invalid         | Unexpected token '*' (not a valid operator)   |
// // | 2 / 3     | => 0.6666...  | Division        | Always returns a floating-point number in JS  |
// // | 2 % 3     | => 2          | Modulo          | Returns remainder (used in even/odd & loops)  |
// // +-----------+---------------+-----------------+-----------------------------------------------+


// // 3. STRING CONCATENATION (+)
// // The '+' operator joins strings together when either operand is a string.
// let str1 = "hello";
// let str2 = " sambit";
// let str3 = str1 + str2;
// console.log(str3); // "hello sambit"
// // Production tip: Template literals (`${str1}${str2}`) are preferred over '+' in modern JS.


// // 4. PREFIX (++x) vs POSTFIX (x++) INCREMENT (Interview Favorite)
// // Both increase the variable by 1, but they differ in the VALUE THEY RETURN.

// // --- Standalone: Both end up as 6 ---
// let ctr = 5;
// ++ctr; // Pre-increment
// console.log(ctr); // 6

// ctr = 5;
// ctr++; // Post-increment
// console.log(ctr); // 6

// // --- Inside an expression (Where the difference shows) ---
// let x = 5;
// let pre = ++x;  // Increments FIRST (x becomes 6), THEN returns 6
// console.log({ x, pre });   // { x: 6, pre: 6 }

// let y = 5;
// let post = y++; // Returns old value FIRST (5), THEN increments (y becomes 6)
// console.log({ y, post });  // { y: 6, post: 5 }
// ==================== INTERVIEW Q&A: CONVERSION & OPERATIONS ====================

// Q1: What is the difference between Number(), parseInt(), and Unary Plus (+)?
// A:  - Number("22px")   -> NaN  (Strict: entire string must be a valid number)
//     - +"22px"          -> NaN  (Same behavior as Number(), just shorter syntax)
//     - parseInt("22px") -> 22   (Parses left-to-right and stops at first non-digit)
//     Note: Number("") is 0, whereas parseInt("") is NaN.

// Q2: Why does Number(null) return 0, while Number(undefined) returns NaN?
// A:  By ECMAScript spec:
//     - null represents an intentional empty value -> coerces to numeric 0.
//     - undefined represents an uninitialized/missing value -> cannot be a number -> NaN.

// Q3: What is the difference between String(val) and val.toString()?
// A:  - String(null) -> "null" | String(undefined) -> "undefined" (Safe for all types)
//     - null.toString() / undefined.toString() -> TypeError (crashes, because null & undefined have no methods).
//     Production Tip: Prefer String(val) or template literals when a value might be null/undefined.

// Q4: How is String() different from JSON.stringify() for objects and arrays?
// A:  - String({ a: 1 })         -> "[object Object]" (loses all data)
//     - JSON.stringify({ a: 1 }) -> '{"a":1}'         (preserves structure for APIs / localStorage)

// Q5: Why does Number(Symbol("123")) or ("" + Symbol("123")) throw a TypeError?
// A:  Symbols are unique property keys, not math/text values. JS intentionally blocks
//     numeric conversion and implicit string coercion to prevent accidental bugs.
//     Only explicit String(sym) or sym.description works.

// Q6: What is the difference between Prefix (++x) and Postfix (x++)?
// A:  - ++x (Prefix): Increments FIRST, then returns the NEW value.
//     - x++ (Postfix): Returns the OLD value FIRST, then increments.
//     (Note: Both work only on reassignable variables like `let`; `const x = 5; x++` throws TypeError.)

// Q7: Tricky Output Questions (Operator Precedence & Coercion)
// +----------------------+----------+----------------------------------------------------------+
// | <Expression>         | <Output> | <Reason (Left-to-Right Evaluation)>                      |
// +----------------------+----------+----------------------------------------------------------+
// | "1" + 2 + 2          | => "122" | Starts with string: ("1" + 2) -> "12", then "12" + 2     |
// | 1 + 2 + "2"          | => "32"  | Starts with numbers: (1 + 2) -> 3, then 3 + "2" -> "32"  |
// | +true                | => 1     | Unary '+' converts boolean true to 1                     |
// | +""                  | => 0     | Unary '+' converts empty string to 0                     |
// | let a = 5; a++ + ++a | => 12    | a++ returns 5 (a becomes 6) + ++a becomes 7 -> 5 + 7     |
// | 0.1 + 0.2 === 0.3    | => false | IEEE 754 floating-point precision (0.1 + 0.2 = 0.3000..4)|
// | 2 ** 3 ** 2          | => 512   | '**' is RIGHT-associative: 2 ** (3 ** 2) -> 2 ** 9       |
// +----------------------+----------+----------------------------------------------------------+