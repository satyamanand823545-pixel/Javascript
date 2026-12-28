// ::::::::: Importance of "this" keyword :::::::::
const user = {
    username : "satyam",
    loginCount : 8,
    signedIn : true,

    getUserDetails : function() {
        console.log("Got user details from database");
        console.log(`Username : ${this.username}`);
        console.log(this);
        
    }
}

// console.log(user.username);
// console.log(user.getUserDetails());

// console.log(this);

// ::::::::::: Importance of "new" keyword ::::::::::

// eg 1: const promiseOne = new Promise()
// eg 2: const date = new Date();

function User(username,loginCount,isLoggedin) {
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedin = isLoggedin;

    this.greetings = function() {
        console.log(`Welcome ${this.username}`);
    }

    return this;
}

const userOne = new User("Satyam",10,true);
const userTwo = new User("Anand",120,false);

// here if new keyword is not used before calling
// each function than the userTwo values will overwrite
// the values of userOne even if userOne is called.

// console.log(userOne);
// console.log(userTwo);

User.prototype.followers = 100;
// console.log(User.prototype.followers);
// console.log(userOne.followers);
// console.log(userTwo.followers);

User.prototype.greetingsTwo = function(username) {
    console.log(`Welcome ${username} to our website`);
}

console.log(User.prototype.greetingsTwo("Rohit"));


// :::::::: Important Note on "new" keyword ::::::

// Firstly, whenever we use a "new" keyword a empty
// object is created known as "instance".

// Secondly, a constructor function is called due to
// new keyword which packs up all the arguments and return to us.

// Thirdly, all the arguments gets injected into "this".

// Lastly, we get all the values in the function.

console.log(userOne.constructor);
