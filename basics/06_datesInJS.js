// ==================== 06_datesInJS.js : COMPLETE MASTER NOTES ====================

// -------------------- 1. CREATING & DISPLAYING DATES --------------------
// Fact: `Date` is a built-in object stored in the Heap. Internally, it stores a single
// number: milliseconds elapsed since the Unix Epoch (January 1, 1970, 00:00:00 UTC).

let mydate = new Date()
// console.log(mydate);                  //---> 2026-12-07T20:18:29.000Z (ISO UTC format in Node.js)
// console.log(mydate.toString());       //---> Mon Dec 07 2026 20:18:29 GMT+0000 (Coordinated Universal Time)
// console.log(mydate.toDateString());   //---> Mon Dec 07 2026        :- Gives only the readable date
// console.log(mydate.toLocaleString()); //---> 12/7/2026, 8:20:36 PM  :- Gives both date and time

// Extra Must-Know Display Methods:
// console.log(typeof mydate);               //---> "object"
// console.log(mydate.toTimeString());       //---> "20:18:29 GMT+0000 (Coordinated Universal Time)" (time only)
// console.log(mydate.toISOString());        //---> "2026-12-07T20:18:29.000Z" (standard format for DBs & REST APIs)
// console.log(mydate.toJSON());             //---> Same as .toISOString(); automatically called by JSON.stringify()
// console.log(mydate.toLocaleDateString()); //---> "12/7/2026" (regional date only)
// console.log(mydate.toLocaleTimeString()); //---> "8:20:36 PM" (regional time only)


// -------------------- 2. CUSTOM DATES (NUMERIC VS. STRING TRAP) --------------------
// Fact: Numeric arguments follow `new Date(year, monthIndex, day, hours, minutes, seconds, ms)`.
// Months are 0-indexed (0 = Jan, 6 = July, 11 = Dec), and omitted time values default to 00:00:00.000.

let myCreatedDate = new Date(2023, 0, 25);
// console.log(myCreatedDate.toDateString()); //---> Wed Jan 25 2023

let UCreatedDate = new Date(2023, 6, 27, 5, 30)
// console.log(UCreatedDate.toLocaleString()); //---> 7/27/2023, 5:30:00 AM :- Prints date and time (values after year, month, day are hours & minutes)

// Extra Must-Know Ways to Create Dates:
// 1. String format -> Months are 1-indexed ("01" = January, NOT 00!):
// let isoDate = new Date("2023-01-25");     // YYYY-MM-DD (parsed as UTC midnight)
// let usDate = new Date("01-25-2023");      // MM-DD-YYYY (parsed as local midnight)
//
// 2. Trap: Calling `Date()` WITHOUT `new` ignores all arguments and returns a plain string:
// console.log(typeof Date());               //---> "string"


// -------------------- 3. TIMESTAMPS (EPOCH MILLISECONDS) --------------------
// Fact: `Date.now()` returns a primitive `number` (faster, zero Heap allocation).
// `.getTime()` is an instance method on `Date` objects (functionally identical to `.valueOf()`).

let myTimeStamp = Date.now() // Returns a primitive number; we can also use `new Date().getTime()` (Date object)
// console.log(myTimeStamp);             //---> 1796675705644 :- Milliseconds from Jan 1, 1970 up to this moment
// console.log(myCreatedDate.getTime()); //---> 1674604800000 :- Milliseconds from Jan 1, 1970 up to myCreatedDate
// console.log(Math.floor(Date.now() / 1000)); // Converts ms to seconds; Math.floor() removes decimals to give a whole integer

// Extra Must-Know Timestamp Facts:
// - Trap: `myTimeStamp.getTime()` throws `TypeError` because `myTimeStamp` is already a `number`, not a `Date` object.
// - Dates before Jan 1, 1970 return NEGATIVE timestamps (e.g., `new Date(1969, 0, 1).getTime()` -> `-31536000000`).
// - Elapsed Time Formula (Subtracting two timestamps from the same 1970 baseline):
//   const diffDays = Math.floor((Date.now() - myCreatedDate.getTime()) / (1000 * 60 * 60 * 24));
// - High-Precision Benchmarking: Use `performance.now()` (microsecond precision) instead of `Date.now()`
//   when profiling function execution speed in interviews.


// -------------------- 4. EXTRACTING & UPDATING DATE PARTS --------------------
let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth() + 1); //---> +1 because getMonth() is 0-indexed (0–11). (Note: `()` is required; without `()`, JS prints the function code + "1")

// Extra Must-Know Getters & Safe Date Math:
// console.log(newDate.getFullYear());       //---> 2026 (4-digit year; avoid deprecated `.getYear()`)
// console.log(newDate.getDate());           //---> 1–31 (Calendar day of the month)
// console.log(newDate.getDay());            //---> 0–6  (Day of the week: 0 = Sunday, 6 = Saturday)
// console.log(newDate.getHours());          //---> 0–23 (24-hour clock)
// console.log(newDate.getMinutes());        //---> 0–59
// console.log(newDate.getSeconds());        //---> 0–59
// console.log(newDate.getTimezoneOffset()); //---> -330 for IST (difference in minutes between UTC and local time)
//
// Safe Date Arithmetic (Auto-Rollover):
// `newDate.setDate(newDate.getDate() + 7)` safely adds 7 days and rolls over months/years automatically
// (e.g., Dec 28 + 7 days cleanly becomes Jan 4 of the next year).


// -------------------- 5. CUSTOM LOCALE FORMATTING & TIMEZONES --------------------
console.log(newDate.toLocaleString("default", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "numeric",
    hour12: true
})); //--> Saturday, Dec 12, 2026, 10:47:27 AM
// Why the time is behind IST: Cloud containers (GitHub Codespaces, AWS, Vercel, Render) typically
// run on UTC (GMT+0000), which is 5 hrs 30 mins behind IST.

// Must-Know Production Fix & Performance Thought:
// 1. Force IST anywhere in the world by passing `"en-IN"` and `timeZone: "Asia/Kolkata"`:
//    newDate.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
// 2. Performance in React / Node loops: Calling `.toLocaleString()` inside `.map()` for 1,000 items
//    rebuilds the locale parser every iteration. Create ONE reusable formatter outside the loop instead:
//    const formatter = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium" });
//    formatter.format(newDate);


// -------------------- 6. MUST-KNOW MERN & PRODUCTION THOUGHTS --------------------
// 1. Database Storage Rule: In Node.js, Express, and MongoDB, store timestamps in UTC (`toISOString()`
//    or `Date.now()`) as a single source of truth, and convert to local time (`Asia/Kolkata`) only on the frontend.
// 2. Date Validation Trap: `new Date("invalid-string")` does NOT throw an error—it creates a `Date` object
//    whose `.getTime()` returns `NaN`. Check validity using: `!Number.isNaN(date.getTime())`.
// 3. Equality Trap: `new Date("2026-12-12") === new Date("2026-12-12")` is `false` because both are separate
//    Heap objects. Compare timestamps instead: `dateA.getTime() === dateB.getTime()`.


// ==================== INTERVIEW FAQ & ANSWERS ====================

// Q1: What is the difference between `new Date()`, `Date.now()`, and `Date()` (without `new`)?
// A:  - `new Date()` -> Constructor returning a `Date` object (`typeof` is `"object"`).
//     - `Date.now()` -> Static method returning current ms timestamp (`typeof` is `"number"`).
//     - `Date()`     -> Calling without `new` ignores arguments and returns current time as a `string`.

// Q2: Why does `Date.now().getTime()` throw a `TypeError`?
// A:  `Date.now()` already returns a primitive `number`, not a `Date` instance. `.getTime()` only exists on `Date.prototype`.

// Q3: Why are months 0-indexed in `new Date(2023, 0, 25)` but 1-indexed in `new Date("2023-01-25")`?
// A:  Numeric arguments follow legacy C/Java `tm_mon` indexing (`0`–`11`), whereas string parsing follows
//     ISO 8601 calendar format (`"01"` = January).

// Q4: What does `.getTime()` measure, and can it ever be negative?
// A:  It measures milliseconds from Jan 1, 1970, 00:00:00 UTC up to that `Date` object. Any date before
//     Jan 1, 1970 returns a negative number.

// Q5: What is the difference between `.getMonth()`, `.getDate()`, and `.getDay()`?
// A:  - `.getMonth()` -> Month index (`0` to `11`, add `+ 1` for display).
//     - `.getDate()`  -> Calendar day of the month (`1` to `31`).
//     - `.getDay()`   -> Day of the week (`0` = Sunday to `6` = Saturday).

// Q6: Why do we use `Math.floor(Date.now() / 1000)`?
// A:  `Date.now()` returns milliseconds, while Unix timestamps in JWTs and APIs use seconds. Dividing by 1000
//     leaves decimals, and `Math.floor()` truncates to a clean integer without rounding up into the future.

// Q7: How do you check if a `Date` object is valid in JavaScript?
// A:  Check `!Number.isNaN(date.getTime())` (or `Number.isFinite(date.getTime())`), because invalid date
//     strings create a `Date` instance holding `NaN` rather than throwing an exception.

// Q8: Why is `new Intl.DateTimeFormat(...)` preferred over `.toLocaleString()` inside large loops?
// A:  `.toLocaleString()` delegates to `Intl.DateTimeFormat` under the hood and re-parses locale options
//     on every single call, whereas instantiating `Intl.DateTimeFormat` once caches the formatter.