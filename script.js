// Game State
let gameState = {
  players: [],
  drawnNumbers: [],
  availableNumbers: [],
  currentChallenge: null,
  indvidualChallengeChance: 0.2, // 20% chance of indivdual challenge
  quickChallengeChance: 0.35, // 30-20 = 10 % chance of challenge
  groupChallengeChance: 0.45, //40-30 = 10% chance of a group challenge
  cheersChance: 0.55, // 50-40 = 10% chance of cheers
};

// Challenge list
const indivudalChallenges = [
  "Procent i din drink er tallet",
  "Din skostørrelse er tallet",
  "Tiden du kan være i et opkald og kun sige 2 unikke ord er tallet",
  "Hvor længe du kan stå på et ben med lukkede øjne er tallet",
  "Tid om at bunde en øl",
  "Antal sekunder du kan holde vejret",
  "Antal armbøjninger du kan lave på 30 sekunder",
  "Summen af dine sidste 6 karakterer",
  "Sekunder om at få en high five fra en som ikke er i selskabet (delt med to)",
  "Antal genstande drukket i aften",
  "Tag en tår af 4 forskellige drinks på under 30 sekunder for at få lov til at vælge et tal",
  "Antal sekunder du kan have vand i munden, uden at sluge, hvor alle andre prøver at få dig til at grine",
  "Tid du kan tale uden at bruge bogstavet E (må ikke tøve i mere end 5 sekunder)",
  "Længden på din underarm i cm er tallet",
  "Antal ulæste notifikationer lige nu (beskeder app)",
  "Antal åbne faner i din browser lige nu",
  "Skærmtid i dag (minutter = tallet)",
  "Batteriprocent på din telefon",
  "Antal skridt i dag divideret med 100 er tallet (fra telefon/ur) (over 10.000 = du vælger et tal)",
  "Tid om at drikke et helt glas gennem sugerør",
];

const quickChallenges = [
  "Første til at åbne en ny øl og bunde den vælger et tal",
  "Første til at finde og drikke en smirnoff ice (et andet sted end køleskabet) vælger et tal",
  "Første til at slå en 6'er vælger et tal",
  "Første til at tage et shot vælger et tal",
  "Første til at få en anden (rigtig person) til at tage telefonen vælger et tal",
  "Første til at drikke noget uden alkohol i vælger et tal",
  "Første til at sige sang navnet vælger et tal",
  "Første til at sige navnet på kunstneren vælger et tal",
  "Første til at lave en kolbøtte vælger et tal",
  "Første til at færdiggøre sin drink vælger et tal",
  "Første til at finde et billede fra 2018 på sin telefon vælger et tal",
];

const groupChallenges = [
  "Alle på 2 minutter skal finde det mest pinlige billede af sig selv, den med flest stemmer vælger et tal",
  "Alle siger et tal (samtidig) fra 1-(90/antal spillere) læg dem sammen",
  "Alle skriver et tal, den som har skrevet det højeste tal skal tage det antal slurke og det er tallet. (Spillet fortsætter først når slurkene er taget (Øl=10, shot=4))",
  "Alle skriver et tal mellem 1-90. Det tal der er længst fra gennemsnittet er tallet.",
  "Alle viser seneste Google-søgning. Mest random vinder og vælger et tal.",
  "Alle skriver et nytårsforsæt ned på 1 minut. Det sjoveste (og realistiske) vinder og vælger et tal.",
];

// DOM Elements
const landingPage = document.getElementById("landing-page");
const gamePage = document.getElementById("game-page");
const playerCountDisplay = document.getElementById("player-count-display");
const playerNamesContainer = document.getElementById("player-names-container");
const decreasePlayersBtn = document.getElementById("decrease-players");
const increasePlayersBtn = document.getElementById("increase-players");
const startGameBtn = document.getElementById("start-game");
const newGameBtn = document.getElementById("new-game");
const drawBtn = document.getElementById("draw-btn");
const drawSection = document.getElementById("draw-section");
const currentDraw = document.getElementById("current-draw");
const numberBoard = document.getElementById("number-board");
const drawnNumbersContainer = document.getElementById("drawn-numbers");
const playersList = document.getElementById("players-list");
const challengeSection = document.getElementById("challenge-section");
const challengePlayer = document.getElementById("challenge-player");
const challengeText = document.getElementById("challenge-text");
const challengeNumberInput = document.getElementById("challenge-number");
const submitChallengeBtn = document.getElementById("submit-challenge");
const skipChallengeBtn = document.getElementById("skip-challenge");
const showQuickChallengeBtn = document.getElementById("show-quick-challenge");
const quickChallengeText = document.getElementById("quick-challenge-text");
showQuickChallengeBtn.addEventListener("click", showQuickChallenge);

let playerCount = 2;

// Initialize
function init() {
  updatePlayerInputs();
  generateNumberBoard();
  bindEvents();
}

// Bind Events
function bindEvents() {
  decreasePlayersBtn.addEventListener("click", () => {
    if (playerCount > 1) {
      playerCount--;
      playerCountDisplay.textContent = playerCount;
      updatePlayerInputs();
    }
  });

  increasePlayersBtn.addEventListener("click", () => {
    if (playerCount < 10) {
      playerCount++;
      playerCountDisplay.textContent = playerCount;
      updatePlayerInputs();
    }
  });

  startGameBtn.addEventListener("click", startGame);
  newGameBtn.addEventListener("click", resetGame);
  drawBtn.addEventListener("click", draw);
  submitChallengeBtn.addEventListener("click", submitChallengeNumber);
  skipChallengeBtn.addEventListener("click", skipChallenge);

  challengeNumberInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      submitChallengeNumber();
    }
  });
}

// Update Player Name Inputs
function updatePlayerInputs() {
  playerNamesContainer.innerHTML = "";
  for (let i = 1; i <= playerCount; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "player-input";
    input.placeholder = `Player ${i} name`;
    input.id = `player-${i}`;
    playerNamesContainer.appendChild(input);
  }
}

// Generate Number Board (1-90)
function generateNumberBoard() {
  numberBoard.innerHTML = "";
  for (let i = 1; i <= 90; i++) {
    const cell = document.createElement("div");
    cell.className = "number-cell";
    cell.id = `cell-${i}`;
    cell.textContent = i;
    numberBoard.appendChild(cell);
  }
}

// Start Game
function startGame() {
  // Get player names
  const players = [];
  for (let i = 1; i <= playerCount; i++) {
    const input = document.getElementById(`player-${i}`);
    const name = input.value.trim() || `Player ${i}`;
    players.push(name);
  }

  // Initialize game state
  gameState.players = players;
  gameState.drawnNumbers = [];
  gameState.availableNumbers = Array.from({ length: 90 }, (_, i) => i + 1);
  gameState.currentChallenge = null;

  // Update UI
  updatePlayersDisplay();
  resetNumberBoard();
  drawnNumbersContainer.innerHTML = "";
  currentDraw.innerHTML = '<span class="draw-label">Press Draw</span>';
  challengeSection.classList.add("hidden");

  // Switch to game page
  landingPage.classList.remove("active");
  gamePage.classList.add("active");
}

// Reset Game
function resetGame() {
  gamePage.classList.remove("active");
  landingPage.classList.add("active");
}

// Update Players Display
function updatePlayersDisplay() {
  playersList.innerHTML = "";
  gameState.players.forEach((player, index) => {
    const tag = document.createElement("div");
    tag.className = "player-tag";
    tag.id = `player-tag-${index}`;
    tag.textContent = player;
    playersList.appendChild(tag);
  });
}

// Reset Number Board
function resetNumberBoard() {
  for (let i = 1; i <= 90; i++) {
    const cell = document.getElementById(`cell-${i}`);
    cell.className = "number-cell";
  }
}

// Draw
function draw() {
  if (gameState.availableNumbers.length === 0) {
    currentDraw.innerHTML =
      '<span class="draw-label">All numbers drawn!</span>';
    return;
  }

  const RandomNumber = Math.random();

  // Decide if it's a indivudal challenge or a number
  let isIndivdualChallenge = RandomNumber < gameState.indvidualChallengeChance;

  // Decide if it's a quick challenge or a number
  let isQuickChallenge = RandomNumber < gameState.quickChallengeChance;

  // Decide if it's a quick challenge or a number
  let isGroupChallenge = RandomNumber < gameState.groupChallengeChance;

  //Decide if it is a cheers
  let isCheers = RandomNumber < gameState.cheersChance;

  //Make sure that first draw is fællesskåls
  if (gameState.availableNumbers.length === 90) {
    console.log("First number");
    isCheers = true;
    isGroupChallenge = false;
    isIndivdualChallenge = false;
    isQuickChallenge = false;
  }

  if (isIndivdualChallenge && gameState.players.length > 0) {
    // Issue a challenge
    const randomPlayerIndex = Math.floor(
      Math.random() * gameState.players.length
    );
    const randomPlayer = gameState.players[randomPlayerIndex];
    const randomChallenge =
      indivudalChallenges[
        Math.floor(Math.random() * indivudalChallenges.length)
      ];

    gameState.currentChallenge = {
      playerIndex: randomPlayerIndex,
      player: randomPlayer,
      challenge: randomChallenge,
    };

    // Update current draw display
    currentDraw.innerHTML = '<span class="draw-challenge">CHALLENGE!</span>';

    // Show challenge section
    challengePlayer.textContent = randomPlayer;
    challengeText.textContent = randomChallenge;
    challengeNumberInput.value = "";
    challengeSection.classList.remove("hidden");

    // Highlight player
    highlightPlayer(randomPlayerIndex);

    // Hide draw button during challenge
    drawBtn.style.display = "none";
  } else if (isQuickChallenge && gameState.players.length > 0) {
    currentDraw.innerHTML = `<span class="draw-challenge">Quick challenge!</span>`;

    challengeSection.classList.remove("hidden");

    challengePlayer.textContent = "";
    challengeText.textContent = "";
    quickChallengeText.textContent = "";

    // Show only quick challenge button
    showQuickChallengeBtn.classList.remove("hidden");
    quickChallengeText.classList.add("hidden");

    document.querySelector(".challenge-input-group").classList.add("hidden");
  } else if (isGroupChallenge && gameState.players.length > 0) {
    showGroupChallenge();
  } else if (isCheers && gameState.players.length > 0) {
    //Cheers
    cheers();
  } else {
    // Draw a number
    drawNumber(isCheers);
  }
}

// Handle Group Challenge Display
function showGroupChallenge() {
  // Pick a random group challenge
  const randomIndex = Math.floor(Math.random() * groupChallenges.length);
  const randomChallenge = groupChallenges[randomIndex];

  // Store current challenge in gameState
  gameState.currentChallenge = {
    type: "group",
    challenge: randomChallenge,
  };

  // Update current draw
  currentDraw.innerHTML = `<span class="draw-challenge">Group Challenge!</span>`;

  // Show challenge section
  challengeSection.classList.remove("hidden");

  challengePlayer.textContent = "All Players";
  challengeText.textContent = randomChallenge;

  // Show input group for group number
  document.querySelector(".challenge-input-group").classList.remove("hidden");

  // Hide quick challenge button
  showQuickChallengeBtn.classList.add("hidden");

  // Clear previous input
  challengeNumberInput.value = "";

  // Hide draw button while challenge is active
  drawBtn.style.display = "none";
}

function showQuickChallenge() {
  const randomNumber = Math.floor(Math.random() * quickChallenges.length);
  const randomChallenge = quickChallenges[randomNumber];

  quickChallengeText.textContent = randomChallenge;
  quickChallengeText.classList.remove("hidden");

  // Hide the button after use
  showQuickChallengeBtn.classList.add("hidden");

  // Allow drawing again
  drawBtn.style.display = "block";

  quickChallenges.remove(randomNumber);
}

function cheers() {
  // If first number make sure to draw a number
  if (gameState.availableNumbers.length === 90) {
    drawNumber(true);
  } else {
    currentDraw.innerHTML = `<span class="draw-challenge">Fællesskål!</span>`;
  }
}

// Draw a random number
function drawNumber(firstNumber) {
  if (gameState.availableNumbers.length === 0) return null;

  const randomIndex = Math.floor(
    Math.random() * gameState.availableNumbers.length
  );
  const number = gameState.availableNumbers.splice(randomIndex, 1)[0];

  addDrawnNumber(number);

  if (firstNumber) {
    currentDraw.innerHTML = `<span class="draw-challenge">Fællesskål! ${number}</span>`;
  }

  return number;
}

// Add a number to drawn numbers
function addDrawnNumber(number) {
  if (number < 1 || number > 90) return;
  if (gameState.drawnNumbers.includes(number)) return;

  gameState.drawnNumbers.push(number);

  // Update current draw display
  currentDraw.innerHTML = `<span class="draw-number">${number}</span>`;

  // Update number board
  const cell = document.getElementById(`cell-${number}`);
  cell.classList.add("drawn", "just-drawn");
  setTimeout(() => cell.classList.remove("just-drawn"), 500);

  // Add to drawn numbers history
  const drawnNumber = document.createElement("div");
  drawnNumber.className = "drawn-number";
  drawnNumber.textContent = number;
  drawnNumbersContainer.appendChild(drawnNumber);

  // Remove from available numbers if not already removed
  const availableIndex = gameState.availableNumbers.indexOf(number);
  if (availableIndex > -1) {
    gameState.availableNumbers.splice(availableIndex, 1);
  }
}

// Submit Challenge Number
function submitChallengeNumber() {
  const number = parseInt(challengeNumberInput.value);

  if (isNaN(number) || number < 1 || number > 90) {
    alert("Please enter a valid number between 1 and 90");
    return;
  }

  if (gameState.drawnNumbers.includes(number)) {
    alert("This number has already been drawn!");
    return;
  }

  // Add the number
  addDrawnNumber(number);

  // Clear challenge state
  clearChallenge();
}

// Skip Challenge
function skipChallenge() {
  clearChallenge();
}

// Clear Challenge
function clearChallenge() {
  gameState.currentChallenge = null;
  challengeSection.classList.add("hidden");
  drawBtn.style.display = "block";
  clearPlayerHighlight();
}

// Highlight Player
function highlightPlayer(index) {
  clearPlayerHighlight();
  const tag = document.getElementById(`player-tag-${index}`);
  if (tag) {
    tag.classList.add("active");
  }
}

// Clear Player Highlight
function clearPlayerHighlight() {
  document.querySelectorAll(".player-tag").forEach((tag) => {
    tag.classList.remove("active");
  });
}

// Initialize on load
document.addEventListener("DOMContentLoaded", init);
