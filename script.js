function getComputerChoice() {
    let randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber < 0.33)
        return "rock";
    else if (randomNumber >= 0.33 && randomNumber < 0.66)
        return "paper";
    else 
        return "scissors";
}

function getHumanChoice() {
    return prompt ("Enter your choice human");
}


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice,computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice)
        console.log("It's a tie!");
    else if (computerChoice === "rock")
        if (humanChoice === "paper") {
            console.log("You win!! Paper beats Rock!");
            humanScore += 1;
        }
        else {
            console.log("You lose!! Rock beats Scissors!");
            computerScore += 1;
        }
    else if (computerChoice === "paper")
        if (humanChoice === "scissors") {
            console.log("You win!! Scissors beats Paper!");
            humanScore += 1;
        }
        else {
            console.log("You lose!! Paper beats Rock!");
            computerScore += 1;
        }
    else if (humanChoice === "rock") {
        console.log("You win!! Rock beats Scissors!");
        humanScore += 1;
        }
        else {
        console.log("You lose!! Scissors beats Paper!");
        computerScore += 1;
        }
}

function playGame() {
    for (let i = 0; i <= 4; i++){
        const computerSelection = getComputerChoice();
        console.log(computerSelection);
        const humanSelection = getHumanChoice();
        playRound(humanSelection, computerSelection);
    }
    if (computerScore > humanScore)
        console.log("Computer wins! Loser!");
    else if (computerScore < humanScore)
        console.log("You win!! Well done!");
    else console.log("It is a tie, lame...");
}

playGame();