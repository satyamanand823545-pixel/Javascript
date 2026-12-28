let myHeros = ["thor  ", "spiderman", "ironman"];

let heroPower = {
    thor: "hammer",
    spiderman: "slinging webs",
    
    getSpiderPower: function() {
        console.log(`Spidy power is ${this.spiderman}`);
    }
};

Object.prototype.satyam = function() {
    console.log("Hey Satyam");
}

// heroPower.satyam();
// myHeros.satyam();

Array.prototype.Anand = function() {
    console.log("Hey I am a Anand");
}

// myHeros.Anand();

// Inheritance in javascript

const User = {
    username : 'Chai',
    email: 'chai@gmail.com'
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignments : 'Js Assignment',
    fullTime : true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User;
// console.log(Teacher.username)

// modern Syntax
Object.setPrototypeOf(TeachingSupport,Teacher)

// Now we can make our own methods

let myName = "satyam     ";
let myClass = "music    ";

String.prototype.trueLength = function() {
    console.log(`${this}`);
    console.log(`True Length is ${this.trim().length}`);
}

myHeros[1].trueLength();
myName.trueLength();
'dhoni'.trueLength();
'virat'.trueLength();
