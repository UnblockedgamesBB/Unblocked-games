let allGames = [];

const gameGrid = document.getElementById('game-grid');
const searchBar = document.getElementById('search-bar');
const playerModal = document.getElementById('player-modal');
const gameFrame = document.getElementById('game-frame');
const currentGameTitle = document.getElementById('current-game-title');
const closeBtn = document.getElementById('close-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');

// Fetch games from the JSON file
fetch('games.json')
  .then(response => response.json())
  .then(data => {
    allGames = data;
    renderGames(allGames);
  })
  .catch(error => {
    console.error('Error loading games.json:', error);
    gameGrid.innerHTML = '<p>Failed to load games. Make sure you are running a local server.</p>';
  });

// Display game cards on the page
function renderGames(games) {
  gameGrid.innerHTML = '';
  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <img src="${game.thumbnail}" alt="${game.title}">
      <h3>${game.title}</h3>
    `;
    card.addEventListener('click', () => openGame(game));
    gameGrid.appendChild(card);
  });
}

// Open the game in the iframe
function openGame(game) {
  currentGameTitle.textContent = game.title;
  gameFrame.src = game.iframeUrl;
  playerModal.classList.remove('hidden');
}

// Close the game and stop audio/scripts by clearing the src
closeBtn.addEventListener('click', () => {
  playerModal.classList.add('hidden');
  gameFrame.src = '';
});

// Trigger browser fullscreen on the iframe
fullscreenBtn.addEventListener('click', () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  }
});

// Filter games via search bar
searchBar.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = allGames.filter(game => 
    game.title.toLowerCase().includes(searchTerm)
  );
  renderGames(filtered);
});
