const board = document.getElementById("game-board");
const timerElement = document.getElementById("timer");
const resultDiv = document.getElementById("result");
const scoreElement = document.getElementById("score");
const ratingElement = document.getElementById("rating");
const submitBtn = document.getElementById("submitBtn");

let cardsArray = ["🍎","🍎","🍌","🍌","🍇","🍇","🍓","🍓"];
let firstCard, secondCard;
let lockBoard = false;
let matches = 0;
let moves = 0;
let countdown;
let totalTime = 5 * 60; 

cardsArray.sort(() => 0.5 - Math.random());

cardsArray.forEach(symbol => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.symbol = symbol;
  card.innerText = "?";
  card.addEventListener("click", flipCard);
  board.appendChild(card);
});

function startTimer() {
  countdown = setInterval(() => {
    let minutes = Math.floor(totalTime / 60);
    let seconds = totalTime % 60;
    timerElement.innerText = `Time Left: ${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
    totalTime--;

    if (totalTime < 0) {
      clearInterval(countdown);
      endGame();
    }
  }, 1000);
}

startTimer();

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

  this.innerText = this.dataset.symbol;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++; 
  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    matches++;
    resetTurn();
    if (matches === cardsArray.length / 2) {
      endGame();
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.innerText = "?";
      secondCard.innerText = "?";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 1000);
  }
}

function resetTurn() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function endGame() {
  clearInterval(countdown);
  board.style.pointerEvents = "none";
  resultDiv.classList.remove("hidden");
  scoreElement.innerText = `Your Moves: ${moves}`;

  const minMoves = cardsArray.length / 2; 
  let stars = 5;

  if (moves > minMoves) {
    stars = Math.max(1, 5 - Math.floor((moves - minMoves) / 2));
  }

  ratingElement.innerHTML = "Rating: " + Array(stars).fill('<span class="star">★</span>').join('');
}

submitBtn.addEventListener("click", endGame);
