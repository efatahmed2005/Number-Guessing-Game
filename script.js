"use strict";

let myNumber = Math.floor(Math.random() * 20) + 1;

let score = 20,
  highScore = 0;
document.getElementById("chbtn").addEventListener("click", function () {
  const guess = Number(document.getElementById("num").value);
  // if user wins
  if (score === 0) {
    resetFunction();
  }
  if (guess === myNumber) {
    document.getElementById("Number").textContent = myNumber;
    document.getElementById("message").textContent = "Correct Number";
    document.getElementById("score").textContent = score;
    document.getElementById("resetBtn").textContent = "Again !";
    // setting high Score

    if (score > highScore) {
      highScore = score;
      document.getElementById("highscore").textContent = highScore;
    }

    document.querySelector("body").classList.add("bg-green-500");
  } else if (guess > myNumber) {
    document.getElementById("message").textContent =
      "Guess is Higher than the number.";
    score--;
    document.getElementById("score").textContent = score;
  } else if (guess < myNumber) {
    document.getElementById("message").textContent =
      "Guess is Lower than the number.";
    score--;
    document.getElementById("score").textContent = score;
  }
});
const resetFunction = function () {
  document.querySelector("body").classList.remove("bg-green-500");
  document.getElementById("num").value = "";
  myNumber = Math.floor(Math.random() * 20) + 1;
  document.getElementById("Number").textContent = "?";
  document.getElementById("message").textContent = "Start Guessing!";
  document.getElementById("resetBtn").textContent = "RESET";
  score = 20;
  document.getElementById("score").textContent = 0;
};

document.getElementById("resetBtn").addEventListener("click", resetFunction);
