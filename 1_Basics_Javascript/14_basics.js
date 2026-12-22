// ::::::::: Arrow Function :::::::::::::
const user = {
    username: "satyam",
    price: 999,

    welcomeMessage: function(){
       console.log(`${this.username} , welcome to website`);
    }
}

// user.welcomeMessage() // since it is a method we have to use brackets::
// user.username = "Anand" // <-- like this, we can edit contents inside an object:::
// user.welcomeMessage() //

// console.log(this); // prints an empty object:::

// function chaiOrCode(){
//     console.log(this);
// }
// chaiOrCode()

// const chaiOrCode = function() {
//     let username = "satyam"
//     console.log(this.username); // --> not giving 'undefined' but In sir's compiler it was showing::
// }

// :::::::::::::: Arrow Function :::::::::::::

// Parenthesis is not required
// const chaiOrCode = () => {
//     let username = "satyam"
//     console.log(this.username); // --> not giving 'undefined' but In sir's compiler it was showing::
// }

// ::::::::::: Explicit Function ::::::::::
// const addTwo = (num1,num2) => {
//     return num1 + num2
// }
// console.log(addTwo(3,4));

// :::::::::::: Implicit Return ::::::::::::

// const addTwo = (num1,num2) => num1 + num2 
// ::::: OR ::::::
// const addTwo = (num1,num2) => (num1 + num2)
// console.log(addTwo(3,4));

const addTwo = (num1,num2) => ({username: "satyam"})
// To return the object we must use parenthesis ::::::::
// console.log(addTwo(1,2));
// console.log(addTwo())





