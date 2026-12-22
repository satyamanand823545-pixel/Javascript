function sayMyName(){
    console.log("S");
    console.log("a");
    console.log("t");
    console.log("y");
    console.log("a");
    console.log("m");
}

// sayMyName()

function Add( num1, num2){
    console.log(num1 + num2);
}
// Add(3,6)
// Add(3,null)
// Add(3,"4")
// Add(4,"a")

function Add( num1, num2){
    return(num1 + num2)
}
// console.log(Add(3,8));

function loginUserMessage(username){
    if (username === undefined) {
        console.log("Please Enter a Username");
        return
    }
    /* Or we can write a if statement like this also

        if(!username){
            console.log("Please Enter a Username");
            return
        }

    */
    return `${username} just logged in`
}
// loginUserMessage();

// console.log(loginUserMessage());
//                              ^ agar yaha pr empty
//                    string hota to 'undefined' print hota 

// OR if we don't want to get undefined at the console then,
// we can intialise the value of username:::::

function LoginMessage (username="nobody"){
    return `${username} logged in recently`
}

// console.log(LoginMessage());
// console.log(LoginMessage("Satyam Anand"));

// ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::;;;;
// Rest operators(...) :::::::::::::::::::::::::
function calculate(val1, val2, ...num1){
    return num1
}

// console.log(calculate(100,2000,1000,32010));
// val1 = 100
// val2 = 2000
// ...num = 1000 , 32010, ...and so on till we give arguments::

const user = {
    username: "satyam",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}
// handleObject(user)
// or we can directly pass an object into the function::::

// handleObject({
//     username: "Anand",
//     price: 999
// })

myNewArray = [100,200,300,400]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray));
