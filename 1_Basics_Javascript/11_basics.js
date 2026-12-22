// :::::::::::::::::::::::::::: OBJECTS Part 1 :::::::::::::::::::::::::
// singleton
// Object.create

///// Object Literals //////
const mySym = Symbol("key1")
const User = {
    name: "Satyam",
    "full name": "Satyam Anand",
    age: 18,
    [mySym]: "mykey1", // if we would have used mySum without brackets
                    // then its data type will change as from symbol to strings. 
    college: "Nit Jsr",
    location: "Jamshedpur",
    email: "satyam@google.com",
    isLoggedin: false,
}
// console.log(User.college);
// console.log(User["full name"]);
// console.log(User[mySym]);

// User.age = 20;
// Object.freeze(User); // Used to freeze the data in the object::::
// User.age = 21;
// console.log(User);

User.greetings = function(){
    console.log("Hello User");
}

// User.greetings = function(){
//     console.log(`hello user, ${this.name}`);
// }

// User.greetings() // Hello User
// console.log(User.greetings()); // Hello User undefined


//:::::::::::::::::::::::::OBJECTS Part 2 :::::::::::::::::::::::://

// const tinderUser = new Object() // singleton object
const tinderUser = {}
tinderUser.id = "555Sas"
tinderUser.name = "Satyam"
tinderUser.isLoggedin = false

// console.log(tinderUser);

const regularUser = {
    email: "satyam@gmail.com",
    fullName: {
        userfullName: {
            firstname: "Satyam",
            lastName: "Anand"
        }
    }
}

// console.log(regularUser.fullName.userfullName.lastName);

// ++++++++++++ Merging Two Objects ++++++++++++++++ //
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

// console.log({obj1,obj2});

const obj3 = {5: "e", 6: "f"}

// Method 1:
const obj4 = Object.assign({},obj1,obj2,obj3)
//                          ^(target , source)
// console.log(obj4);

// Method 2:
const obj5 = {...obj1,...obj2,...obj3}
// console.log(obj5);

// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedin'));

const users = [
    {
        id: 1,
        email: "a@gmail.com"
    },
    {
        id: 1,
        email: "b@gmail.com"
    },
    {
        id: 1,
        email: "c@gmail.com"
    },
]
const obj = users[1].email
// console.log(obj);


///////////////////////////// OBJECT PART 3 /////////////////////////

// Destructuring a object :::::

const course = {
    coursename: "JavaScript",
    price: "000",
    courseInstructor: "Hitesh sir"
}
// Syntax:
const {courseInstructor: Instructor} = course

// console.log(Instructor);