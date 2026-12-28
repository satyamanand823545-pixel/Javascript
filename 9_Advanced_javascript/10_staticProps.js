class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        return(`Username : ${this.username}`);
    }

    static createId(){
        return `123`
    }
}

const a = new User("satyam")
// console.log(a.logMe());
// console.log(a.createId());

class Teacher extends User{
    constructor(username,emailId) {
        super(username)
        this.emailId = emailId
    }
}

const billa = new Teacher("billa","billa@bagarbilla.com");
// console.log(billa.logMe());
console.log(billa.createId()); // static prohibits to access that!
