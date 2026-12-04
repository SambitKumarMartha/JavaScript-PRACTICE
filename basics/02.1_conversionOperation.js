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

console.log(typeof v);
let vInString = String(v)
console.log(vInString);
console.log(typeof vInString);
 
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
 
 