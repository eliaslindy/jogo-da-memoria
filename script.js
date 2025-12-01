console.log("Script carregado. Inicializando jogo...");

// Seleções do DOM
const cards = document.querySelectorAll('.memory-card');
const winPopup = document.getElementById('win-popup');   // pode ser null se não existir no HTML
const restartBtn = document.getElementById('restart-btn'); // idem

// Estado do jogo
let hasFlippedCard = false;
let lockBoard = false;
let firstCard = null;
let secondCard = null;
let matches = 0;
const totalMatches = cards.length / 2;

// Função que vira a carta (evento de clique)
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

// Verifica se é par
function checkForMatch() {
  const isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

// Quando é par: remove evento e conta o par
function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);

  matches++;
  resetBoard();

  if (matches === totalMatches) {
    console.log("🎉 Todos os pares encontrados!");
    // Se existir popup, mostra; senão reseta automaticamente
    if (winPopup) {
      showWinMessage();
    } else {
      setTimeout(resetGame, 1200);
    }
  }
}

// Quando não é par: desvira após timeout
function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

// Reseta variáveis de controle
function resetBoard() {
  hasFlippedCard = false;
  lockBoard = false;
  firstCard = null;
  secondCard = null;
}

// Embaralha as cartas (redefine order)
function shuffle() {
  cards.forEach(card => {
    const randomPos = Math.floor(Math.random() * cards.length);
    card.style.order = randomPos;
  });
  console.log("Cartas embaralhadas");
}

// Mostra o popup de vitória (se existir)
function showWinMessage() {
  if (!winPopup) return;
  winPopup.classList.remove('hidden');
  // opcional: travar o tabuleiro enquanto o popup está visível
  lockBoard = true;
}

// Reinicia o jogo: esconde popup, desvira todas, reativa listeners e embaralha
function resetGame() {
  matches = 0;
  // esconde popup se existir
  if (winPopup) winPopup.classList.add('hidden');

  // Para evitar duplicar listeners, removemos e adicionamos novamente
  cards.forEach(card => {
    card.classList.remove('flip');
    card.removeEventListener('click', flipCard);
    card.addEventListener('click', flipCard);
  });

  // pequeno delay para garantir que as transições tenham terminado antes de embaralhar
  setTimeout(() => {
    shuffle();
    resetBoard(); // garante estado limpo
  }, 100);
}

// Configura inicial: embaralha e adiciona listeners
shuffle();
cards.forEach(card => card.addEventListener('click', flipCard));

// Botão 'Jogar Novamente' (se existir)
if (restartBtn) {
  restartBtn.addEventListener('click', () => {
    resetGame();
  });
}

// DEBUG: informar se popup não foi encontrado (só para ajudar)
if (!winPopup) {
  console.warn("Aviso: elemento #win-popup não encontrado no HTML. O jogo irá reiniciar automaticamente sem mostrar popup.");
}