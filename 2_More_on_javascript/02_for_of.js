// ::::::::::::::::: FOR OF LOOP ::::::::::::::::::::::
/*
const arr = [1,2,3,4,5,6]
for(const i of arr){
    console.log(i);
}

const greetings = "Hello World"
for(const greet of greetings){
    console.log(`Each char --> ${greet}`)
}
*/

// ::::::::::::::: Maps ::::::::::::::::::::::
/*
const map = new Map()
map.set('IN', "India")

for(const i of map){
    console.log(i)
}
for(const [i,j] of map){
    console.log(i, ":-", j)
}
*/

// loops does not iterate over object

// ::::::::::::::::::: FOR IN LOOP ::::::::::::::::::::

// ::::::::::: OBJECT :::::::::::
/* // for in loop agar object pe lagate h to 
   // hi usko print kr sakte h
   // yani ki # array - "for of" & # object - "for in"

const myObject = {
    js : "javascript",
    Cpp : "C++",
    rb : "ruby",
    swift : "Swift by Apple"
}

for(const key in myObject){
    console.log(key)
}
for(const key in myObject){
    console.log(`${key} --> ${myObject[key]}`);
}
*/ 

// ::::::::::: Array ::::::::::
// "for in" loop agar arrays pe lagate h 
// to uska indexes print kr sakte h
/*
const program = ["js","cpp","swift","rb","java","python","mongoDB"]
for(const i in program){
    console.log(i);
}
*/
// ::::::::::::::::::::: FOR EACH LOOP :::::::::::::::::::::::

const coding = ["js","cpp","python","java","ruby"]

coding.forEach(function code(i){
    // console.log(i)
})
// OR
coding.forEach((i) => {
    // console.log(i)
})
// OR
function printme(i){
    // console.log(i)
}
coding.forEach(printme)

coding.forEach( (item,i,ar) => {
    // console.log(i,item,ar)
})

// :::: Array of objects ::::::
// [ {}, {}, {}]

const family = [
    { 
        first_name : "abc",
        last_name : "vwx"
    },
    { 
        first_name : "def",
        last_name : "stu"
    },
    { 
        first_name : "ghi",
        last_name : "pqr"
    },
    { 
        first_name : "jkl",
        last_name : "mno"
    }
]

family.forEach( (item) => {
    // console.log(item.first_name)
})

// more on forEach loop
const code = ["js", "python", "java", "cpp"]

const values = code.forEach( (item) => {
    // console.log(item);
    return item;
})
// console.log(values)
// forEach loop kuch return nhi krta