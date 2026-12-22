// ::::::::::::::::::::: MAPS :::::::::::::::::::::::::::

const myNumbers = [1,2,3,4,5,6,7,8,9,10]

const newNums1 = myNumbers.map( (num) => num + 10)
// console.log(newNums1)
// OR
const newNums2 = myNumbers.map( (num) => {return num + 10})
// console.log(newNums2)

const newNums3 = myNumbers
                .map( (num) => num * 10)
                .map((num) => num + 1)
                .filter( (num) => num >= 40)
// console.log(newNums3)

// :::::::::::::::::::: REDUCE :::::::::::::::::::::::::::

const arr = [1,2,3,4,5,6,7,8,9,10]

const newArr = arr.reduce( (accumulator,currentValue) => (accumulator + currentValue),0)
// console.log(newArr);

const shopping_cart = [
    { type: "Books", price: 999},
    { type: "Toys" , price: 200},
    { type: "Pens" , price: 300},
    { type: "ToolKit", price: 1200},
    { type: "OfficeEssentials", price: 10000}
]
const totalPrice = shopping_cart.reduce( (acc,item) => (acc + item.price),0)

// console.log(totalPrice);

