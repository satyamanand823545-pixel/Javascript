// :::::::::::::::::::::::::::::::::: ARRAY :::::::::::::::::::::::::::::::::::::: //

// :::::::::; Declaration

const arr2 = [1,2,3,4,5,6]
// console.log(arr2);

const arr1 = new Array(1,2,5,3,9,7)
// console.log(arr1);

// :::::::Array methods:::::::::

arr2.push(8) // adds a element to an array
// console.log(arr2);
arr2.pop() // removes the last element of the array
// console.log(arr2);

arr2.unshift(5) // adds an element at the starting of the array
// console.log(arr2);

arr2.shift() // removes an element from the starting of the array
// console.log(arr2);

// console.log(arr2.includes(9));
// // OUTPUT: false :::: boolean data type:::

// console.log(arr2.indexOf(9));
// // OUTPUT: -1 ::::this means it doesn't include 9 :::::

// console.log(arr2.indexOf(3)); //  output : 2 

const newArr = arr2.join() // converts array to a string

// console.log(arr2); [1,2,3,4,5,6] --> object
// console.log(newArr); // 1,2,3,4,5,6 --> string
// console.log(typeof arr2) // object
// console.log(typeof(newArr)); // string

// :::::::::: SLICE AND SPLICE :::::::::::::::::::::

// console.log("A ",arr2);

// const myn1 = arr2.slice(1,3)
// // Slice cuts off the copy of the elements of the array
// console.log(myn1);
// console.log("B ",arr2);

const myn2 = arr2.splice(1,3)
// // Splice cuts off the original elements from the array
// console.log("C ",myn2);
// console.log(arr2);

// :::::::::::::::::: Array 2nd video ::::::::::::::: //

const marvel_heros = ["Ironman", "Captain America", "Thor"]
const dc_heros = ["Superman", "Flash", "Batman"]
const cartoon_heros = ["doramon", "nobita", "shizuka"]
// marvel_heros.push(dc_heros)
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// If we want to merge two arrays then we should 
//  use ".concat" and it should be contained in a different array:::

const all_heroes = marvel_heros.concat(dc_heros)
// console.log(marvel_heros);
// console.log(all_heroes);

// But if we want to merge more than two arrays then
// spread is the best "...array"

const all_new_heros = [...marvel_heros, ...dc_heros, ...cartoon_heros]
// console.log(all_new_heros);

// we use ".flat()" to flaten the array :::::::::::
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array1 = another_array.flat(1)
const real_another_array2 = another_array.flat(Infinity)
// console.log(real_another_array1);
// console.log(real_another_array2);

// console.log(Array.isArray("Satyam"));
// console.log(Array.from("Satyam"));
// console.log(Array.from({name: "Satyam"})); // important

let score = 100
let score_1 = 200
let score_2 = 300

// console.log(Array.of(score,score_1,score_2));
// this merges all the data into an array::::
