function multiplyByFive(num) {
    this.num = num;
    return num * 5;
}

multiplyByFive.power = 2;

console.log(multiplyByFive(5));
console.log(multiplyByFive.power);
console.log(multiplyByFive.prototype);

function createUser(username,score) {
    this.username = username;
    this.score = score;
}

createUser.prototype.increment = function() {
    this.score++;
    console.log(this.score);    
}
createUser.prototype.printScore = function() {
    console.log(`score is ${this.score}`);    
}

const user1 = new createUser('john', 5);
user1.increment()
user1.printScore();

/*
    HOW THE 'new' KEYWORD WORKS IN JAVASCRIPT

    1. CREATE OBJECT:
       Creates a new empty object {}.

    2. LINK PROTOTYPE:
       Links the new object to the constructor's prototype,
       allowing access to its methods and properties.

    3. CALL CONSTRUCTOR:
       Calls the constructor function with the given arguments.
       'this' refers to the newly created object.

    4. RETURN OBJECT:
       Returns the newly created object automatically.
       However, if the constructor explicitly returns an
       object, that object is returned instead.

    In short:
    new = Create Object + Link Prototype + Call Constructor + Return Object
*/  