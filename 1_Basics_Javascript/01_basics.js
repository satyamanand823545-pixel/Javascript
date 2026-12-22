const accountId = 12333 // can't change
let accountEmail = "satya@gmail.com" // can change
var accountPassword = "559136262" // can change (we don't use this)
accountCity = "Jamshedpur"
let accountState;

// accountId = 2 // # not allowed (becoz const cannot change once initialised):::::

// # By using console.log(); we can print anything individually::::::
// console.log(accountId);
// console.log(accountEmail);
// console.log(accountPassword);
// console.log(accountCity);

// console.table([accountId ,accountEmail ,accountPassword ,accountCity ,accountState]);
// # console.table([... , ... , ....]) helps to print anything in an organised table:::::

// # Since accountState is not given any value so it prints "undefined":::::
  
/*  
   # Prefer not to use "var" becoz of issue in block scope and functional scope:::::
   # javascript m ';' iske bina bhi run ho jata h.
*/

// const nam = `Satyam`
// console.log(typeof(nam));
// # OUTPUT: string