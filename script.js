const choices = document.querySelectorAll(".choice");

const userChoiceText = document.getElementById("userChoice");
const computerChoiceText = document.getElementById("computerChoice");
const winnerText = document.getElementById("winner");

const userScoreText = document.getElementById("userScore");
const computerScoreText = document.getElementById("computerScore");

const resetBtn = document.getElementById("reset");

let userScore = 0;
let computerScore = 0;

const options = ["Stone", "Paper", "Scissors"];

choices.forEach(button => {
    button.addEventListener("click", () => {
        const userChoice = button.dataset.choice;
        const computerChoice = options[Math.floor(Math.random() * 3)];

        userChoiceText.textContent = "Your Choice: " + userChoice;
        computerChoiceText.textContent = "Computer Choice: " + computerChoice;

        let result = "";

        if (userChoice === computerChoice) {
            result = "It's a Draw!";
        } else if (
            (userChoice === "Stone" && computerChoice === "Scissors") ||
            (userChoice === "Paper" && computerChoice === "Stone") ||
            (userChoice === "Scissors" && computerChoice === "Paper")
        ) {
            result = "You Win! 🎉";
            userScore++;
        } else {
            result = "Computer Wins! 🤖";
            computerScore++;
        }

        winnerText.textContent = "Result: " + result;

        userScoreText.textContent = userScore;
        computerScoreText.textContent = computerScore;
    });
});

resetBtn.addEventListener("click", () => {
    userScore = 0;
    computerScore = 0;

    userScoreText.textContent = 0;
    computerScoreText.textContent = 0;

    userChoiceText.textContent = "Your Choice: -";
    computerChoiceText.textContent = "Computer Choice: -";
    winnerText.textContent = "Result: -";
});