class User{
    constructor(username,email,password){
        this.username = username;
        this.email = email
        this.password =password
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeCase(){
        return `${this.username.toUpperCase()}`
    }
}

const chai = new User("chai","coffee@falana.com","123")

console.log(chai.encryptPassword());
console.log(chai.changeCase());

// BEHIND the SCENE ::::::::

// function User(username,email,password) {
//     this.username = username
//     this.email = email
//     this.password = password
// }

// User.prototype.encryptPassword = function() {
//     return `${this.password}abc`
// }

// User.prototype.changeCase = function() {
//     return `${this.username.toUpperCase()}`
// }

// const tea = new User("tea","tea@falslana.com","12345678");

// console.log(tea.encryptPassword());
// console.log(tea.changeCase());

