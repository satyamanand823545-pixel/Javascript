// Promise 1
const promiseOne = new Promise(function(resolve,reject) {
    // Do & async task
    // DB calls, cryptography, network
    setTimeout(function() {
        console.log('Async task is Complete');
        resolve()
    },1000)
});

promiseOne.then(function() {
    console.log('Promise Consumed');
});

// Promise 2
new Promise(function(resolve,reject) {
    setTimeout(function() {
        console.log("async 2");
        resolve();
    },1000)
}).then(function() {
    console.log("Aynsc task is resolved");    
})

// Promise 3

const promiseThree = new Promise(function(resolve,reject) {
    setTimeout(function() {
        resolve({username: "Satyam", email: "chai@example.com"})
    },1000)
})

promiseThree.then(function(user) {
    console.log(user);
})

const promiseFour = new Promise(function(resolve,reject) {
    setTimeout(function() {
        let error = false;
        if(!error){
            resolve({username : "ANAND", email : "anand@falana.com"})
        }
        else{
            reject('Error occured')
        }
    },1000)
})

promiseFour
.then((user) => {
    console.log(user);
    return user.email
})
.then((useremail) => {
    console.log(useremail);
})
.catch((error) => {
    console.log(error);
})
.finally(() => {
    console.log("The promise is either resolved or rejected");
})

const PromiseFive = new Promise((resolve,reject) => {
    setTimeout(function() {
        let error = true;
        if(!error){
            resolve({username : "IronMan", email : "thor@falana.com"})
        }
        else{
            reject('Error : Something Went Wrong')
        }
    },1000)
})

// async function consumePromiseFive() {
//     const response =  await PromiseFive
//     console.log(response);    
// } // in this method catch is not handled correctly

async function consumePromiseFive() {
    try {
        const response = await PromiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.log("E : ",error);
//     }    
// }

// getAllUsers();

fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json();
})
.then((data) => {console.log(data);
 })
.catch((error) => console.log(error))


