// Immediately Invoked Function Expression (IIFE)

// (function chai(){
//     console.log(`DB Connected`);
// }) (); // <-- here ";" is necessary

// syntax: (// Function Definition) (// Function call);

// (function chai(){
//     console.log(`DB Connected`);    
// })();

((name) => {
    console.log(`DB Connected to ${name}`);
})('satyam');

