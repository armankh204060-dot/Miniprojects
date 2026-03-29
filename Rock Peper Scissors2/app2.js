let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

// Generate computer choice
const genCompChoice = () => {
     const options = ["rock", "peper", "scissors"];
     const randIdx = Math.floor(Math.random() * 3);
     return options[randIdx];
};

// Draw game
const drawGame = () => {
     msg.innerText = "Game Draw! Play again";
};

// Show winner
const showWinner = (userWin) => {
     if (userWin) {
          userScore++;
          userScorePara.innerText = userScore;
          msg.innerText = "You Win! 🎉";
     } else {
          compScore++;
          compScorePara.innerText = compScore;
          msg.innerText = "You Lose 😢";
     }
};

// Main game logic
const playGame = (userChoice) => {
     const compChoice = genCompChoice();

     if (userChoice === compChoice) {
          drawGame();
     } else {
          let userWin = true;

          if (userChoice === "rock") {
               userWin = compChoice === "scissors";
          } else if (userChoice === "peper") {
               userWin = compChoice === "rock";
          } else {
               userWin = compChoice === "peper";
          }

          showWinner(userWin);
     }
};

// Click event for choices
choices.forEach((choice) => {
     choice.addEventListener("click", () => {
          const userChoice = choice.getAttribute("id");
          playGame(userChoice);
     });
});

// 🔄 Reset Game
const resetGame = () => {
     userScore = 0;
     compScore = 0;
     userScorePara.innerText = "0";
     compScorePara.innerText = "0";
     msg.innerText = "Play Your Move";
};

resetBtn.addEventListener("click", resetGame);
