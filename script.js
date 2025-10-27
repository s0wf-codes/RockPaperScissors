function getComputerChoice() {
    let randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber < 0.33)
        return "rock";
    else if (randomNumber >= 0.33 && randomNumber < 0.66)
        return "paper";
    else 
        return "scissors";
}

/*function getHumanChoice() {
    return prompt ("Enter your choice human");
}*/


let humanScore = 0;
let computerScore = 0;
let counter = 0;

function playRound(humanChoice,computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    const container = document.querySelector("#container");
    const resultdiv = document.createElement("div");
    if (humanChoice === computerChoice)
        //console.log("It's a tie!");
        resultdiv.textContent = "It's a tie!";
    else if (computerChoice === "rock")
        if (humanChoice === "paper") {
            //console.log("You win!! Paper beats Rock!");
            resultdiv.textContent = "You win!! Paper beats Rock!";
            humanScore += 1;
        }
        else {
            //console.log("You lose!! Rock beats Scissors!");
            resultdiv.textContent = "You lose!! Rock beats Scissors!";
        }
    else if (computerChoice === "paper")
        if (humanChoice === "scissors") {
            //console.log("You win!! Scissors beats Paper!");
            resultdiv.textContent = "You win!! Scissors beats Paper!";
            humanScore += 1;
        }
        else {
            //console.log("You lose!! Paper beats Rock!");
            resultdiv.textContent = "You lose!! Paper beats Rock!";
            computerScore += 1;
        }
    else if (humanChoice === "rock") {
       //console.log("You win!! Rock beats Scissors!");
        resultdiv.textContent = "You win!! Rock beats Scissors!";
        humanScore += 1;
        }
        else {
        //console.log("You lose!! Scissors beats Paper!");
        resultdiv.textContent = "You lose!! Scissors beats Paper!";
        computerScore += 1;
        }
    container.appendChild(resultdiv);
}

function playGame() {
    /*for (let i = 0; i <= 4; i++){
        const computerSelection = getComputerChoice();
        console.log(computerSelection);
        const humanSelection = getHumanChoice();
        playRound(humanSelection, computerSelection);
    } */

    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
        console.log(button.id);
        button.addEventListener("click", () => {
            const computerChoice = getComputerChoice();
            playRound(button.id, computerChoice);
            counter += 1;
            console.log(counter);
            if (counter === 5) {
                const container = document.querySelector("#container");
                const resultdiv = document.createElement("div");
                if (computerScore > humanScore)
                //console.log("Computer wins! Loser!");
                resultdiv.textContent = "Computer wins! Loser!";
                else if (computerScore < humanScore)
                //console.log("You win!! Well done!");
                resultdiv.textContent = "You win!! Well done!";
                else 
                //console.log("It is a tie, lame...");
                resultdiv.textContent = "It is a tie, lame...";
                container.appendChild(resultdiv);
                counter = 0;
                humanScore = 0;
                computerScore = 0;
            }
        });
    });
}
playGame();