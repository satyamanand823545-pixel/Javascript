let randomNumber = parseInt(Math.random()*100) + 1;

let popperInterval = null;

const submit = document.getElementById('submit');
const userInput = document.querySelector('.guessField');
const guessSlot = document.querySelector('.guesses');
const lastguesses = document.querySelector('.lastguesses');
const lowOrHigh = document.querySelector('.lowOrHigh');
const result = document.querySelector('.result');

let playGame = true;
let prevGuess = [];
let numGuess = 0;
const p = document.createElement('p');

if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault()
        if(!playGame) return;
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    })
}

function validateGuess(guess) {
    if(isNaN(guess)){
        alert("Please enter a valid Number");
    }
    else if(guess > 100){
        alert("Please enter a number lower than 100")
    }
    else if(guess < 1){
        alert("Please enter a number greater than 1")
    }
    else{
        prevGuess.push(guess)
        if(numGuess > 10 && guess != randomNumber){
            displayGuess(guess)
            displayMessage(`Game Over, Random number was - ${randomNumber}`)
            endgame();
        }
        else{
            checkGuess(guess)
            displayGuess(guess)
        }
    }
}

function checkGuess(guess) {
    if(guess === randomNumber){
        displayMessage(`You guessed the Correct number in ${numGuess+1} guesses`);
        launchPopper();
        endgame()
    }
    else if (guess < randomNumber) {
        displayMessage(`You guessed number is Tooo LOW`);
        if(numGuess === 9){
            displayMessage(`Game Over, Random number was ${randomNumber}`)
            endgame();
        }
    }
    else if (guess > randomNumber) {
        displayMessage(`You guessed number is Tooo HIGH`);
        if(numGuess === 9){
            displayMessage(`Game Over, Random number was ${randomNumber}`)
            endgame();
        }
    }
}

function displayGuess(guess) {
    userInput.value = '';
    guessSlot.innerHTML += `${guess}  `;
    numGuess++;
    lastguesses.innerHTML = `${10-numGuess}`;
    const remaining = 10 - numGuess;
    if(remaining <= 3) {
        lastguesses.classList.add('danger');
        lastguesses.style.color = '#ff002f';
        lastguesses.style.borderColor = '#ff002f';
        lastguesses.style.background = 'rgba(255, 0, 47, 0.18)';
        lastguesses.style.boxShadow = '0 0 16px rgba(255, 0, 47, 0.45)';
    }
}

function displayMessage(message) {
    lowOrHigh.innerHTML = `<h2>${message}</h2>`;
}

function endgame(guess) {
    userInput.value = '';
    userInput.setAttribute("disabled", '');
    submit.setAttribute("disabled", '');
    p.classList.add("button");
    p.innerHTML = '<h2 id="newGame">Start New Game</h2>'
    result.appendChild(p);
    playGame = false;
    startOver();
}

function startOver(guess) {
    const newGame = document.getElementById('newGame');
    newGame.addEventListener('click',function(e) {
        clearInterval(popperInterval);
        popperInterval = null;
        document.querySelectorAll('.confetti').forEach((piece) => piece.remove());
        randomNumber = parseInt(Math.random()*100)+1;
        prevGuess = [];
        numGuess = 0;
        guessSlot.innerHTML = '';
        lastguesses.innerHTML = `${10-numGuess}`;
        lastguesses.classList.remove('danger');
        lowOrHigh.innerHTML = '';
        lastguesses.style.color = '';
        lastguesses.style.borderColor = '';
        lastguesses.style.background = '';
        lastguesses.style.boxShadow = '';
        userInput.removeAttribute("disabled");
        submit.removeAttribute("disabled");
        result.removeChild(p);
        playGame = true;
    })
}

function launchPopper() {
    clearInterval(popperInterval);
    burstConfetti();
    popperInterval = setInterval(burstConfetti, 1200);
}

function burstConfetti() {
    const colors = ['#00dfd8', '#ff0080', '#fbbf24', '#a855f7', '#34d399', '#38bdf8', '#ff4d6d'];
    for(let i = 0; i < 60; i++){
        const piece = document.createElement('span');
        piece.classList.add('confetti');

        const x = (Math.random() - 0.5) * 520;
        const yUp = -(Math.random() * 260 + 80);
        const yDown = yUp + (Math.random() * 260 + 220);
        const r = (Math.random() - 0.5) * 1080;
        const d = (Math.random() * 0.8 + 1.4).toFixed(2);

        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty('--x', `${x}px`);
        piece.style.setProperty('--y-up', `${yUp}px`);
        piece.style.setProperty('--y-down', `${yDown}px`);
        piece.style.setProperty('--r', `${r}deg`);
        piece.style.setProperty('--d', `${d}s`);

        if(Math.random() > 0.65){
            piece.style.borderRadius = '50%';
            piece.style.height = '10px';
        }

        document.body.appendChild(piece);
        setTimeout(() => {
            piece.remove();
        }, 2400);
    }
}
