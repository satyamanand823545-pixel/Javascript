// alert("JavaScript is working!");
// console.log("JS file loaded successfully");
const boxes = document.querySelectorAll(".Boxes");
const body = document.querySelector("body");

boxes.forEach(function(Box){
    // console.log(Box);
    Box.addEventListener("click",function(e){
        // console.log(e);
        // console.log(e.target);
        if(e.target.id === "box1"){
            body.style.backgroundColor = "grey";
        }
        else if(e.target.id === "box2"){
            body.style.backgroundColor = "blue";
        }
        else if(e.target.id === "box3"){
            body.style.backgroundColor = "red";
        }
        else if(e.target.id === "box4"){
            body.style.backgroundColor = "green";
        }
        
    })    
})
