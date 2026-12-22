// # Datatypes

// # Primitive Datatype (call by value)
// 7 types : String, Number, Boolean, null, undefined, symbol, BigInt

// # Reference (Non Primitive)
// Array, Objects, Functions

// Number contains all types of data such as integer, decimal,etc...
// const score = 100
// const scoreValue = 100.56

// const isLoggedIn = false

// console.log(score);
// console.log(scoreValue);
// console.log(isLoggedIn);


// const id = Symbol('242')
// const anotherId = Symbol('242')

// console.log(id === anotherId);

// const bigNumber = 4353534264535515254n // by using this n at the end, 
                                          // it will act as bigInt datatype


// ::::::::::::Arrays :::::::::::::::::

// const heros = ["doraemon", "nobita", "shizuka"]; // object
// let myObj = { // object
//     name: "Satyam",
//     age: 20,
// }

// console.log(heros,myObj);

// Function

// const myFunction = function() {
//     console.log("helooo world");
// }

// // console.log(typeof heros); // --> object
// console.log(typeof function(){}); // --> function
// console.log(typeof myFunction) // --> function

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// ****************************Memory*************************

// Types:- a)Stack  b)Heap

// 1) Stack(Primitive)    2) Heap(Nonprimitive)


/* **************** Pass By Value *******************

let myName = "Satyam"

let anotherName = myName
anotherName = "Anand"

console.log(anotherName);
console.log(myName);

*/

/* *************** Pass By Reference ****************

let userOne = {
    email:"satyam@google.com",
    upi: "user@upi",
}

let userTwo = userOne

userTwo.email = "anand@google.com"

console.log(userOne.email); // anand@google.com
console.log(userTwo.email); // anand@google.com

*/
