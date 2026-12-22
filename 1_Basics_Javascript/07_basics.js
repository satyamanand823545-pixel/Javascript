// ****************** Printing techniques *****************

const name = "Satyam"
const count = 50

// console.log(`My name is ${name} and count is ${count}`);


// *********************** String *************************

const gameName = new String('satyaman')

// console.log(gameName)
// console.log(gameName[0])
// console.log(gameName.__proto__)

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('t'));

// :::::::::::::::: Substring ::::::::::::::::

const newString = gameName.substring(0, 4) // here 4 will not include.
                    // i.e.it will print only from 0th index to 3rd index
// console.log(newString);

// :::::::::::: Slice ::::::::::::

const anotherString = gameName.slice(-8,4)// here 4 will not include.
// console.log(anotherString);

const word = "JavaScript";
// Example 1: Last 3 characters
// console.log(word.slice(-3));
// Output: "ipt"

// Example 2: From -6 to -1
// console.log(word.slice(-6, -1));
// Output: "Scrip"

// Example 3: From -10 (whole string)
// console.log(word.slice(-10));
// Output: "JavaScript"

// //////////////// Trim :::::::::::::::

// const newStringOne = "   satyam  "

// console.log(newStringOne);
// console.log(newStringOne.trim());

const url = "https://wikipedia.com/satyam%20biography" // string

// console.log(url.replace('%20','_'));

// console.log(url.includes('sundar'));// used to whether a entered string is present or not 

// console.log(url.split('%20'));
// console.log(typeof url.split("%20")) // object
// # split is used to seperate a string into two different strings::::::::

//////// replaceAll replaces all the 'be' from the sentence with code::::

// console.log(url.replaceAll('a','_'))
// # OUTPUT : replaces all 'a' --> '_'

// let quote = "To be or not to be";
// quote = quote.replaceAll("be", "code");
// console.log(quote); // "To code or not to code"