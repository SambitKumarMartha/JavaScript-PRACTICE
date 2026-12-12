// ==================== JAVASCRIPT STRING METHODS: COMPLETE NOTES ====================
// CORE RULE: Strings are IMMUTABLE.
// Every string method returns a BRAND-NEW string; the original variable NEVER changes.


// ==================== 1. CLEANING & FORMATTING ====================

// 1. .trim() / .trimStart() / .trimEnd()
// What: Removes whitespace from both ends (or only start/end).
// Used in: Cleaning form inputs (emails, usernames, search bars) before saving to DB.
const rawInput = "   sambit@gmail.com   ";
console.log(rawInput.trim());      // "sambit@gmail.com"
console.log(rawInput.trimStart()); // "sambit@gmail.com   "
console.log(rawInput.trimEnd());   // "   sambit@gmail.com"

// 2. .toLowerCase() / .toUpperCase()
// What: Converts all characters to lowercase or uppercase.
// Used in: Normalizing emails/usernames in Auth, case-insensitive search filters.
const email = "Sambit@Gmail.COM";
console.log(email.toLowerCase());  // "sambit@gmail.com"
console.log(email.toUpperCase());  // "SAMBIT@GMAIL.COM"


// ==================== 2. EXTRACTING & SLICING ====================

// 3. .slice(start, end)  --> [end is excluded]
// What: Extracts a section of a string. Supports NEGATIVE indexes (counts from end).
// Used in: Stripping "Bearer " from JWT tokens, truncating long text previews.
const token = "Bearer abc123xyz";
console.log(token.slice(7));       // "abc123xyz"
console.log(token.slice(0, 6));    // "Bearer"
console.log(token.slice(-3));      // "xyz" (last 3 chars)

// 4. .substring(start, end)  --> [end is excluded]
// What: Similar to .slice(), BUT negative values become 0, and if start > end it AUTO-SWAPS them.
// Used in: Legacy codebases and JS interview comparisons with .slice().
const lang = "JavaScript";
console.log(lang.substring(0, 4));  // "Java"
console.log(lang.substring(4, 0));  // "Java" (auto-swapped to 0, 4)
console.log(lang.substring(-5, 4)); // "Java" (-5 treated as 0)

// Note: .substr(start, length) is DEPRECATED. Always use .slice() instead.


// ==================== 3. SEARCHING & VALIDATION ====================

// 5. .includes(substring)
// What: Returns true if substring exists, otherwise false (case-sensitive).
// Used in: Live search bars in React, checking if a URL/string contains a keyword.
const url = "https://github.com/sambit";
console.log(url.includes("github")); // true
console.log(url.includes("gitlab")); // false

// 6. .startsWith(str) / .endsWith(str)
// What: Checks if string begins or ends with specific characters (returns boolean).
// Used in: Validating Auth headers ("Bearer "), checking file extensions (".png", ".pdf").
console.log(token.startsWith("Bearer ")); // true
console.log("resume.pdf".endsWith(".pdf")); // true

// 7. .indexOf(str) / .lastIndexOf(str)
// What: Returns the index of the FIRST (or LAST) match, or -1 if not found.
// Used in: Finding file extensions, locating delimiters in URLs/paths.
const file = "my.profile.pic.png";
console.log(file.indexOf("."));     // 2  (first dot)
console.log(file.lastIndexOf(".")); // 14 (last dot)
console.log(file.indexOf("z"));     // -1 (not found)


// ==================== 4. SPLITTING, REPLACING & JOINING ====================

// 8. .split(separator)
// What: Splits a string into an ARRAY of substrings.
// Used in: Parsing CSV/tags, extracting URL path segments, reversing strings in DSA.
const tags = "react,node,mongodb";
console.log(tags.split(","));      // ["react", "node", "mongodb"]
console.log("hello".split(""));    // ["h", "e", "l", "l", "o"]

// 9. .replace(old, new) / .replaceAll(old, new)
// What: .replace() swaps ONLY the first match. .replaceAll() swaps EVERY match.
// Used in: Creating URL slugs ("learn js" -> "learn-js"), sanitizing user text.
const title = "learn js fast";
console.log(title.replace(" ", "-"));    // "learn-js fast" (first only)
console.log(title.replaceAll(" ", "-")); // "learn-js-fast" (all matches)

// 10. .concat(str1, str2, ...)
// What: Joins two or more strings.
// Used in: Older codebases (in modern JS, template literals `${a} ${b}` are preferred).
console.log("Hello".concat(" ", "World")); // "Hello World"


// ==================== 5. CHARACTER ACCESS & ASCII ====================

// 11. .charAt(index)
// What: Returns the character at index. Returns "" (empty string) if out of bounds.
// Used in: Getting initials, looping through characters safely.
console.log("React".charAt(0));    // "R"
console.log("React".charAt(99));   // ""

// 12. .at(index)  [Modern ES2022]
// What: Returns character at index. Supports NEGATIVE indexes.
// Used in: Cleanly grabbing the last character without writing str[str.length - 1].
console.log("React".at(-1));       // "t"

// 13. .charCodeAt(index)
// What: Returns the UTF-16 / ASCII numeric code of the character.
// Used in: DSA problems (anagrams, frequency maps, character shifting).
console.log("A".charCodeAt(0));    // 65
console.log("a".charCodeAt(0));    // 97


// ==================== 6. PADDING, REPEATING & COMPARING ====================

// 14. .padStart(targetLength, padChar) / .padEnd(targetLength, padChar)
// What: Pads the start or end until the string reaches targetLength.
// Used in: Masking card/phone numbers, formatting dates/timers ("05:09").
console.log("7890".padStart(10, "*")); // "******7890"
console.log("5".padStart(2, "0"));     // "05"

// 15. .repeat(count)
// What: Repeats the string `count` times.
// Used in: Star ratings UI, CLI indentation, masking text.
console.log("★".repeat(4));            // "★★★★"

// 16. .localeCompare(otherStr)
// What: Compares two strings alphabetically (-1 if before, 0 if equal, 1 if after).
// Used in: Sorting arrays of objects by name in React tables/lists.
console.log("apple".localeCompare("banana")); // -1
// Example: users.sort((a, b) => a.name.localeCompare(b.name));


// ==================== 7. REGEX METHODS ====================

// 17. .match(regex)
// What: Returns an array of matches for a Regular Expression (or null if no match).
// Used in: Extracting numbers, emails, hashtags, or mentions from text.
console.log("Order #402 and #509".match(/\d+/g)); // ["402", "509"]

// 18. .search(regex)
// What: Returns the index of the first regex match, or -1 if not found.
// Used in: Checking where a pattern starts in a string.
console.log("User ID: 99".search(/\d/));          // 9


// ==================== FREQUENTLY ASKED INTERVIEW Q&A ====================

// Q1: Why does `str[0] = "H"` not change `"hello"` to `"Hello"`?
// A:  Strings are primitive and IMMUTABLE. You cannot mutate a character in place.
//     You must create a new string: `"H" + str.slice(1)`.

// Q2: What is the difference between .slice(), .substring(), and .substr()?
// A:  - .slice(start, end)     -> Supports negative indexes; does NOT swap if start > end.
//     - .substring(start, end) -> Negative indexes become 0; AUTO-SWAPS if start > end.
//     - .substr(start, length) -> 2nd argument is length, NOT end index. DEPRECATED.

// Q3: What is the difference between str.charAt(100) and str[100]?
// A:  If index is out of bounds:
//     - str.charAt(100) returns "" (empty string).
//     - str[100]        returns undefined.

// Q4: What is the difference between "abc" and new String("abc")?
// A:  - "abc" is a PRIMITIVE stored in the Stack (typeof -> "string").
//     - new String("abc") is an OBJECT stored in the Heap (typeof -> "object").
//     - "abc" === new String("abc") is FALSE.
//     - new String("abc") === new String("abc") is FALSE (different Heap addresses).

// Q5: If strings are primitives (not objects), how can we call methods like "hi".toUpperCase()?
// A:  JavaScript uses "Auto-Boxing". Temporarily, the JS engine wraps the primitive in a
//     String object, runs the method, returns the result, and immediately discards the wrapper.

// Q6: How do you reverse a string in JavaScript?
// A:  Strings have no built-in .reverse() method, so convert to Array -> reverse -> join:
//     const reversed = "sambit".split("").reverse().join(""); // "tibmas"

// Q7: What does .replace() do if a word appears 3 times?
// A:  .replace("a", "b") only replaces the FIRST occurrence.
//     Use .replaceAll("a", "b") or a global regex .replace(/a/g, "b") to replace all.