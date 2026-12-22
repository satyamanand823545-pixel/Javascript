// console.log("2" > 1); // -> true
// console.log("02" > 1); // -> true

// console.log(null > 0); // false
// console.log(null >= 0); // true <- this is why == and comparision operators works differently 
// console.log(null == 0); // false Comparisions convert null to a number, treating it as zero

// ^ for undefined in above cases we will get false in every case >>>>

// === (strict check checks strictly that means it checks the data type also)

// console.log("2" === 2);