// ::::::::::::::::::Numbers and Maths::::::::::::::::::::::::::

// !!!!!!!!!!!!!!! Numbers !!!!!!!!!!!!!!!!

const score = new Number(100);
// console.log(score);

const p = 44242;
// console.log(p.toString().length);
// console.log(p.toFixed(5));

// ************* Precision **************** //

const oneNumber = 12.567
// console.log(oneNumber.toPrecision(4));

const secondNumber = 123.568
// console.log(secondNumber.toPrecision(3));

const thirdNumber = 1234.568
// console.log(thirdNumber.toPrecision(3)); //  It will give in exponential form

// ::::::::::::::::::: toLocalString ::::::::::::::::::

const hundreds = 15329249000
// console.log(hundreds.toLocaleString()); // according to Indian standards

// console.log(hundreds.toLocaleString('en-US')); // according to US standards

// !!!!!!!!!!!!!!! Maths !!!!!!!!!!!!!!!

// console.log(Math.abs(-5)); // absolute value
// console.log(Math.round(4.6)); // round off
// console.log(Math.ceil(4.2)); // upper value
// console.log(Math.floor(4.9)); // lower value

// console.log(Math.min(1,3,5,5,6,5,22,3)); // minimum value in array
// console.log(Math.max(56,65,66,666,16,6,13)); // maximum value in array

// console.log(Math.random()); // creates a random number btw 0 and 1
// console.log(Math.floor(Math.random() * 100) + 1); // creates a random number btw 1 and 100 ::::

const min = 10
const max = 20

// console.log(Math.floor(Math.random() * (max-min+1)))
// # creates a random number btw 0 & 10 both included.

// console.log(Math.floor(Math.random() * (max - min + 1) + min));
// # creates a random number btw 10 & 20 both included.