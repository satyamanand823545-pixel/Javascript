class User{
    constructor(username){
        this.username = username
    }
    logME(){
        console.log(`Username is ${this.username}`);
    }
}

class Teacher extends User{
    constructor(username,email,password){
        super(username)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("babu","babu@gmail.com","534698797");

// chai.addCourse();
// chai.logME()

const tea = new User("mamamiya")
// tea.logME();

console.log(chai instanceof User);

