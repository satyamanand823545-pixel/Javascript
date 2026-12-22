// :::::::::::::: Dates :::::::::::::::::

let myDate = new Date()

// console.log(myDate); // 2026-01-22T12:39:36.289Z
// // In better way of representation

// console.log(myDate.toString()); // Thu Jan 22 2026 18:09:36 GMT+0530 (Indian Standard Time)
// console.log(myDate.toDateString()); // Thu Jan 22 2026
// console.log(myDate.toLocaleString()); // 22/1/2026, 6:09:36 pm
// console.log(myDate.toLocaleDateString()); // 22/1/2026
// console.log(myDate.toISOString()); // 2026-01-22T12:39:36.289Z
// console.log(myDate.toJSON()); // 2026-01-22T12:39:36.289Z

// let myCreatedDate = new Date(2026,0,22)
// let myCreatedDate = new Date(2026,0,22,6,48)
// let myCreatedDate = new Date("2026-01-22")
let myCreatedDate = new Date("01-22-2026")

// console.log(myCreatedDate.toDateString());
// console.log(myCreatedDate.toLocaleString());

// ::::::::Prefered syntax : MM/DD/YYYY ::::::

let myTimeStamp = Date.now()

// console.log(myTimeStamp); // time in milli seconds from 1970 1 jan
// console.log(myCreatedDate.getTime());

// Days from 1 jan 1970 till now
// console.log(Math.floor(Date.now()/(1000*60*60*24)));

let newDate = new Date() // sunday is considered to be 0th index
// console.log(newDate);
// console.log(newDate.getMonth()+1);
// console.log(newDate.getDay());
// console.log(newDate)

// ::::::::: We can format the dates as per our choices:::::::
let day = newDate.toLocaleString('default',{
    weekday: "long",
    month: "long",
    year: "numeric",
    day: "2-digit"
})

// console.log(day);

