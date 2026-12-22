var c = 300
let a = 200
// var is a global variable::
if(true){
    let a = 10
    const b = 200
    // console.log("Inner: ",a);
}

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
// }

// console.log(a);
// console.log(b);
// console.log(c);

// We cannot use function which is stored in a variable
// before initialising it BUT 
// If we declare a function normally we can access it before
// intialising :::: Eg.-

// addTwo(5)
// const addTwo = function(num){
//     return num + 2
// }

// addOne(7)
// function addOne(num){
//     console.log(num + 2);
// }
