const form = document.querySelector("form");

form.addEventListener('submit',function(e){
    e.preventDefault();

    const height = document.querySelector('#height').value;
    const weight = document.querySelector('#weight').value;
    const results = document.querySelector('#results');
    const result2 = document.querySelector('#result2');

    const bmi = ((weight*10000)/(height*height)).toFixed(2);

    results.innerHTML = `<span>${bmi}</span>`;

    if(bmi <= 18.6){
        result2.innerHTML = `Under Weight`;
    }
    else if(bmi > 18.6 && bmi <= 24.9){
        result2.innerHTML = `Normal Weight`;
    }
    else if(bmi > 24.9){
        result2.innerHTML = `Over Weight`;
    }
});