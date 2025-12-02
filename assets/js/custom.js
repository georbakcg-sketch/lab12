document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const resultsDiv = document.getElementById('formResults');
  
  const sliders = ['rating1', 'rating2', 'rating3'];
  sliders.forEach(id => {
    const slider = document.getElementById(id);
    const span = document.getElementById(id + 'Value');
    span.textContent = slider.value; 
    slider.addEventListener('input', () => {
      span.textContent = slider.value; 
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById('name').value.trim(),
      surname: document.getElementById('surname').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      address: document.getElementById('address').value.trim(),
      rating1: Number(document.getElementById('rating1').value),
      rating2: Number(document.getElementById('rating2').value),
      rating3: Number(document.getElementById('rating3').value)
    };

    console.log('Form Data:', data);

    resultsDiv.innerHTML = ''; 
    for (const key in data) {
      const p = document.createElement('p');

      let label = key.replace(/([A-Z])/g, ' $1');
      label = label.charAt(0).toUpperCase() + label.slice(1);
      p.textContent = `${label}: ${data[key]}`;
      resultsDiv.appendChild(p);
    }

    const average = (data.rating1 + data.rating2 + data.rating3) / 3;
    const avgRounded = Math.round(average * 10) / 10; 

    const avgP = document.createElement('p');
    avgP.textContent = `${data.name} ${data.surname}: ${avgRounded}`;
    
    if (avgRounded >= 0 && avgRounded < 4) {
        avgP.style.color = 'red';
    } else if (avgRounded >= 4 && avgRounded < 7) {
        avgP.style.color = 'orange';
    } else if (avgRounded >= 7 && avgRounded <= 10) {
        avgP.style.color = 'green';
    }

    resultsDiv.appendChild(avgP);

    function showPopup(message) {
        let popup = document.getElementById('formPopup');

        if (!popup) {
            popup = document.createElement('div');
            popup.id = 'formPopup';
            document.body.appendChild(popup);
        }

        popup.textContent = message;
        popup.style.display = 'block';

        setTimeout(() => {
            popup.style.display = 'none';
        }, 3000);
    }

    showPopup('Form submitted successfully!');

    function capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
  });
});

//lab12
// Memory Game
document.addEventListener('DOMContentLoaded', () => {
  const gameBoard = document.getElementById('gameBoard');
  const movesSpan = document.getElementById('moves');
  const matchesSpan = document.getElementById('matches');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const winMessage = document.getElementById('winMessage');
  const difficultySelect = document.getElementById('difficulty');

  let cards = [];
  let flippedCards = [];
  let moves = 0;
  let matches = 0;
  let totalPairs = 0;

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);

  function startGame() {
    moves = 0;
    matches = 0;
    movesSpan.textContent = moves;
    matchesSpan.textContent = matches;
    winMessage.textContent = '';
    flippedCards = [];

    const difficulty = difficultySelect.value;
    let numCards;
    if (difficulty === 'easy') numCards = 6;
    else if (difficulty === 'medium') numCards = 12;
    else numCards = 18;

    totalPairs = numCards / 2;

    const symbols = ['🍎','🍌','🍇','🍓','🍒','🍍','🥝','🍉','🥑'].slice(0,totalPairs);
    cards = [...symbols, ...symbols];
    shuffle(cards);

    gameBoard.innerHTML = '';
    gameBoard.className = 'game-board ' + difficulty;

    cards.forEach((symbol, index) => {
      const card = document.createElement('div');
      card.classList.add('card');
      card.dataset.symbol = symbol;
      card.dataset.index = index;
      card.textContent = ''; 
      card.addEventListener('click', flipCard);
      gameBoard.appendChild(card);
    });
  }

  function flipCard(e) {
    const card = e.currentTarget;
    if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    card.textContent = card.dataset.symbol;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      movesSpan.textContent = moves;

      if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
        flippedCards.forEach(c => c.classList.add('matched'));
        matches++;
        matchesSpan.textContent = matches;
        flippedCards = [];

        if (matches === totalPairs) {
          winMessage.textContent = `🎉 You won in ${moves} moves!`;
        }
      } else {
        setTimeout(() => {
          flippedCards.forEach(c => {
            c.classList.remove('flipped');
            c.textContent = '';
          });
          flippedCards = [];
        }, 800);
      }
    }
  }

  function shuffle(array) {
    for (let i = array.length -1; i >0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
});
//lab12
