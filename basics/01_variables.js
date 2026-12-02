const accountId = 13344;
let accountEmail = "sambit@1234gmail.com";
var accountPassword = "sambit123";
accountCity = "balugaon";

// ***************____connnnnnnnnnnnst____***********************
//Only way to declare  constant variable that need not be changed later 
//Default choice for declaring variables. Block-scoped and cannot be reassigned.
// console.log(accountId);
// accountId = 2    // ------------------>   const variable can't be reassigned 
// console.log(accountId);

// ***************____leeeeeeeeeeeeeeeeeeeeet____***********************
// Best way to declare a variable that needs to be reassigned. Block-scoped.
console.log(accountEmail);
accountEmail="bicky@123"

//***************____vaaaaaaaaaaaaaaaaaaaaaaaar____***********************
// Avoid using in modern JS. Function-scoped (ignores block scope) and prone to hoisting bugs.
console.log(accountPassword);
accountPassword = "bicky123"

//**************______illlllllllllllllllllleeee_______********************
// Never declare variables without a keyword. Leaks into the global scope
// and throws a ReferenceError in Strict Mode ("use strict" / ES Modules).
//Never declar a variable like this wheather i really works but this make code less readable and incompatible 
console.log(accountCity);
accountCity = "bengaluru"

console.table([accountId,accountEmail,accountPassword,accountCity])//tabular logging for printing multiple variables 