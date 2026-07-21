let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

updateScore();
/* if (!score) {
     score = {
         wins: 0,
         losses: 0,
         ties: 0
     };
 } */

//JSON.parse(localStorage.getItem('score'));

let isAutoPlaying = false;
let intervalId;

function autoPlay() {
    if (!isAutoPlaying) {
        intervalId = setInterval(function() {
            const playerMove = pickComputerMove();
            playGame(playerMove);
        }, 1000);
        isAutoPlaying = true;
    } else {
        clearInterval(intervalId);
        isAutoPlaying = false;
    }
}

document.querySelector('.js-rock-button').addEventListener('click', function() {
    playGame('rock');
});
document.querySelector('.js-paper-button').addEventListener('click', () => {
    playGame('paper');
})
document.querySelector('.js-scissors-button').addEventListener('click', () => {
    playGame('scissors');
});

function pickComputerMove() {

    let computerMove = '';
    const randomNumber = Math.random();
    if (randomNumber < 1 / 3) {
        computerMove = 'rock';
    } else if (randomNumber < 2 / 3) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissors';
    }
    return computerMove;
}

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        playGame('rock');
    } else if (event.key === 'p') {
        playGame('paper');
    } else if (event.key === 's') {
        playGame('scissors');
    }
});

function playGame(playerMove) {
    const computerMove = pickComputerMove();
    let result = '';

    if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
            result = 'You lose';
        } else if (computerMove === 'paper') {
            result = 'You win';
        } else {
            result = 'tie';
        }
    } else if (playerMove === 'paper') {
        if (computerMove === 'rock') {
            result = 'You win';
        } else if (computerMove === 'paper') {
            result = 'tie';
        } else {
            result = 'You lose';
        }
    } else {

        if (computerMove === 'rock') {
            result = 'tie';
        } else if (computerMove === 'paper') {
            result = 'You lose';
        } else {
            result = 'You win';
        }
    }
    if (result == 'You win') {
        score.wins += 1;
    } else if (result == 'You lose') {
        score.losses += 1;
    } else {
        score.ties += 1;
    }
    localStorage.setItem('score', JSON.stringify(score));
    updateScore();
    document.querySelector('.gaming').innerHTML = `${result}`;
    document.querySelector('.move').innerHTML = `You
        <img src="images/${playerMove}.png" class="move-icon">
        <img src="images/${computerMove}.png" class="move-icon">
         Computer`;
    //alert(`You picked ${playerMove}. computer picked ${computerMove}. ${result}
    //wins:${score.wins}, losses:${score.losses}, ties:${score.ties}`)

}

function updateScore() {
    document.querySelector('.score-display')
        .innerHTML = `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
}