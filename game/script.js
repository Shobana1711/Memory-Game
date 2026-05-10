// Memory Game Symbols
const symbols = ['🍎', '🍌', '🍇', '🍉', '🍒', '🥝', '🍍', '🍑'];

let cards = [...symbols, ...symbols];

const gameBoard = document.getElementById('gameBoard');
const restartBtn = document.getElementById('restartBtn');

let flippedCards = [];
let matchedCards = [];
let lockBoard = false;

// Shuffle Cards
function shuffleCards() {
  cards.sort(() => Math.random() - 0.5);
}

// Create Game Board
function createBoard() {
  gameBoard.innerHTML = '';

  shuffleCards();

  cards.forEach((symbol, index) => {

    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.dataset.index = index;

    card.innerHTML = `
      <div class="card-face front">${symbol}</div>
      <div class="card-face back">?</div>
    `;

    card.addEventListener('click', flipCard);

    gameBoard.appendChild(card);
  });
}

// Flip Card
function flipCard() {

  if (lockBoard) return;

  if (this.classList.contains('flip')) return;

  this.classList.add('flip');

  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

// Check Match
function checkMatch() {

  const [card1, card2] = flippedCards;

  const isMatch =
    card1.dataset.symbol === card2.dataset.symbol;

  if (isMatch) {
    matchedCards.push(card1, card2);

    flippedCards = [];

    // Win Check
    if (matchedCards.length === cards.length) {
      setTimeout(() => {
        alert('🎉 You Won!');
      }, 500);
    }

  } else {

    lockBoard = true;

    setTimeout(() => {
      card1.classList.remove('flip');
      card2.classList.remove('flip');

      flippedCards = [];
      lockBoard = false;

    }, 1000);
  }
}

// Restart Game
function restartGame() {
  flippedCards = [];
  matchedCards = [];
  lockBoard = false;

  createBoard();
}

// Restart Button Event
restartBtn.addEventListener('click', restartGame);

// Start Game
createBoard();