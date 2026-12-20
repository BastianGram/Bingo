// Game State
let gameState = {
  players: [],
  drawnNumbers: [],
  availableNumbers: [],
  currentChallenge: null,
  decks: {}, // shuffled piles (tasks, categories, players), refilled when empty
  categoryDecksBuilt: 0, // how many category piles have been made this game
  patternStep: 0, // where we are in drawPattern
  lastChallengeType: null,
};

// Semi-random draws: the rhythm is fixed, only the challenge type is random.
// drawPattern repeats forever (now 1 number, then 2 challenges). "number" draws a number, "challenge" takes the
// next card from the shuffled challenge pile below.
const drawPattern = ["number", "challenge", "challenge"];

// The challenge pile. When it runs out a new one is shuffled, so every 11
// challenges has exactly this mix. The same type never comes twice in a row
// when it can be avoided.
const categoryCards = {
  individual: 4,
  quick: 3,
  group: 2,
  cheers: 2,
};

// Challenge list
const indivudalChallenges = [
  "Procent i din drink er tallet",
  "Længden på din fod er tallet",
  "Tiden du kan være i et opkald og kun sige 2 unikke ord er tallet",
  "Hvor længe kan du stå på et ben med lukkede øjne",
  "Tid om at bunde en øl",
  "Antal sekunder du kan holde vejret",
  "Antal armbøjninger du kan lave på 30 sekunder",
  "Luk øjnene og sig stop når du tror der er gået 60 sekunder. Det rigtige antal sekunder er tallet",
  "Tid om at komme udenfor og tilbage igen",
  "Antal genstande drukket i aften",
  "Tag en tår af 4 forskellige drinks på under 30 sekunder for at få lov til at vælge et tal",
  "Nyn sange i 1 minut. Antal sange de andre gætter × 10 er tallet",
  "Antal sekunder du kan tale om et emne de andre vælger uden at sige 'øh'",
  "Antal gange du kan klappe i hænderne på 10 sekunder",
  "Antal dyr du kan nævne på 30 sekunder × 3",
  "Antal ord der starter med B du kan sige på 20 sekunder × 3",
  "Antal sekunder du kan stirre en anden spiller i øjnene uden at grine (de andre vælger hvem)",
  "Antal sekunder du kan balancere en tom flaske eller dåse på hovedet",
  "Antal sekunder det tager dig at sige alfabetet baglæns",
  "Lav pantomime af et ord de andre vælger. Antal sekunder før nogen gætter det er tallet",
  "Byg det højeste tårn af ting fra bordet på 1 minut. Højden i cm er tallet",
  "Kast en kapsel eller mønt op og grib den. Antal greb i træk × 5 er tallet",
  "Antal sekunder du kan synge en sang de andre vælger uden at stoppe",
  "Lav en dyrelyd, de andre gætter dyret. Antal sekunder før nogen gætter det er tallet",
  "Drik din drink uden at bruge hænderne. Tiden i sekunder er tallet",
  "Antal slurke det tager dig at tømme din drink × 5",
  "Tag en tår af en anden spillers drink med lukkede øjne og gæt hvad det er. Rigtigt: vælg et tal. Forkert: drik 3 tårer og spring over",
  "Kast en kapsel eller mønt i en anden spillers glas. Antal forsøg × 5 er tallet, og ejeren af glasset drikker når du rammer",
  "Sig 'fem flade flødeboller på et fladt fad' 5 gange hurtigt og tag en tår for hver fejl. Tiden i sekunder er tallet",
  "Tag en tår hver gang du griner, mens de andre prøver at få dig til at grine i 30 sekunder. Antal sekunder uden grin × 3 er tallet",
];
const quickChallenges = [
  "Første til at åbne en ny øl og bunde den",
  "Første til at hente en drink fra et andet rum og drikke den",
  "Første til at slå en 6'er (brug en terning-app hvis I ikke har en terning)",
  "Første til at tage et shot",
  "Første til at få en anden (rigtig person) til at tage telefonen",
  "Første til at drikke noget uden alkohol i",
  "Første til at sige sang navnet",
  "Første til at sige navnet på kunstneren",
  "Første til at lave en kolbøtte",
  "Første til at færdiggøre sin drink",
  "Første til at give alle de andre spillere en high five",
  "Første til at skåle med alle de andre spillere",
  "Første til at finde noget rødt og holde det op",
  "Første til at stå op på en stol",
  "Første til at tage begge sko af og på igen",
  "Første til at finde noget med et tal på og holde det op",
  "Første til at tage en selfie med alle spillerne i billedet",
  "Første til at ligge fladt på gulvet",
  "Første til at nævne 5 forskellige cocktails",
  "Første til at røre en væg i et andet rum og komme tilbage",
  "Første til at synge et (helt) omkvæd højt",
  "Første til at balancere en ske på næsen",
  "Første til at løfte sit glas over hovedet. Den sidste drikker 3 tårer",
  "Første til at bytte drink med en anden spiller og tage en tår",
  "Første til at tage en tår uden at bruge hænderne",
  "Første til at fylde en anden spillers glas op",
  "Første til at skåle og sige skål på 3 forskellige sprog",
  "Første til at blande en drink til en anden spiller, som så skal drikke den",
];
const groupChallenges = [
  "Alle peger samtidig på den der har været sjovest i aften, den med flest stemmer vælger et tal",
  "Alle på 2 minutter skal finde det mest pinlige billede af sig selv, den med flest stemmer vælger et tal",
  "Alle skiftes til at bunde en drink, den samlede tid er tallet",
  "Alle sig et tal (samtidig) fra 1-(90/antal spillere) læg dem sammen",
  "Alle skriver et tal, den som skrevet det højeste tal skal tage det antal slurke og det er tallet. (Spillet fortsætter først når slurkene er taget (Øl=10, shot=4))",
  "Alle skiftes til at tage en tår, den sidste som tager en tår får lov at vælge et tal",
  "Alle åbner en ny øl, den som drikker anden mest får lov at vælge et tal",
  "Sten, saks, papir-turnering. Vinderen vælger et tal",
  "Gæt tallet: én spiller tænker på et tal fra 1-90, de andre gætter på skift og får at vide 'højere' eller 'lavere'. Hvert forkert gæt koster en tår, den til at gætte tallet vælger et tal",
  "Alle står på et ben. Den sidste der står vælger et tal",
  "Alle holder vejret samtidig. Den sidste der trækker vejret vælger et tal",
  "Stirrekonkurrence i par, vinderne mødes til der er én tilbage. Vinderen vælger et tal",
  "Tæl på skift op fra 1, men sig 'bum' i stedet for tal med 7 eller som kan deles med 7. Den der fejler drikker, og tallet I nåede til er tallet",
  "Ord-kæde: på skift siger alle et ord der starter med sidste bogstav i det forrige. Den der går i stå drikker, den der sagde det sidste ord vælger et tal",
  "Kategori-runde: den første vælger en kategori (fx bilmærker) og alle nævner noget på skift. Den der går i stå drikker, den sidste vælger et tal",
  "Alle nævner på skift en sang med et tal i titlen. Den der går i stå drikker, den sidste vælger et tal",
  "Mest sandsynligt: én spiller spørger 'hvem er mest sandsynligt til…', og alle peger på 3. Den med flest stemmer drikker 3 tårer, den der spurgte vælger et tal",
  "Skål-kæde: alle skåler med alle, én efter én, og tager en tår hver gang. Tiden i sekunder er tallet (over 90: den første vælger)",
  "Rim-runde: på skift siger alle et ord der rimer på 'skål'. Den der går i stå drikker 3 tårer, den sidste tilbage vælger et tal",
  "Alle laver hemmeligt et bud i tåre den der byder højst skal drikek så meget og får lov at vælge tallet (shot = 5, genstand = 10)",
  "Auktion: der bydes åbent på skift i tårer om retten til at vælge tallet. Man kan hæve eller stå af. Vinderen drikker sit bud og vælger tallet (shot = 5, genstand = 10)",
  "Dobbelt eller kvit: den yngste starter med at byde 2 tårer om retten til at vælge tallet. På skift kan man doble buddet eller stå af. Den sidste tilbage drikker buddet og vælger tallet",
  "Alle byder hemmeligt 1-10 tårer. Den med det laveste bud som ingen andre har valgt vælger tallet. Alle andre drikker deres bud",
  "Alle byder hemmeligt i tårer. Den der byder højest vælger tallet, men den der byder lavest skal drikke det højeste bud",
  "Alle satser hemmeligt 1-5 tårer og gætter plat eller krone. Slå plat og krone (fx på telefonen). Dem der tog fejl drikker deres indsats, og vinderen med den højeste indsats vælger tallet",
  "Alle skriver hemmeligt et tal fra 1-90. Det bud der er tættest på gennemsnittet af alle bud vælger tallet. Den der er længst fra drikker 5 tårer",
  "Byd på dig selv: sig hvor mange tårer du kan drikke på 10 sekunder. De andre kan byde over. Den der byder højest skal klare det. Lykkes det, vælger de tallet. Ellers drikker de buddet igen",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Det næstlaveste tal bliver tallet, og alle andre end den der valgte det drikker en tår",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Det næsthøjeste tal bliver tallet, og alle andre end den der valgte det drikker en tår",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Tallet tættest på 45 bliver tallet, og den der er længst fra drikker 3 tårer",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Det midterste tal bliver tallet, og dem med det højeste og det laveste tal drikker 2 tårer",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Har to valgt det samme, drikker de 3 tårer hver. Det højeste tal som kun én har valgt bliver tallet",
  "Alle vælger hemmeligt et tal fra 1-90 og viser det samtidig. Det højeste minus det laveste bliver tallet, og de to der valgte dem drikker 2 tårer",
];

// Shuffle a list in place (Fisher-Yates)
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Take the next task from a shuffled pile. No task repeats until every task
// in that pile has been used, then the pile is reshuffled.
function drawFromDeck(name, tasks) {
  if (!gameState.decks[name] || gameState.decks[name].length === 0) {
    gameState.decks[name] = shuffle([...tasks]);
  }
  return gameState.decks[name].pop();
}

// Build a shuffled pile of categories from categoryCards. The first pile of a
// game holds at least one individual challenge per player, so everyone gets
// one early, even in a big group.
function buildCategoryDeck() {
  const counts = { ...categoryCards };
  if (gameState.categoryDecksBuilt === 0) {
    counts.individual = Math.max(counts.individual, gameState.players.length);
  }
  gameState.categoryDecksBuilt++;

  // Lay the cards out one at a time, never putting the same type next to
  // itself unless there is no other choice (e.g. a very big group)
  const order = [];
  let previous = gameState.lastChallengeType;
  let left = Object.values(counts).reduce((a, b) => a + b, 0);
  while (left > 0) {
    const types = Object.keys(counts).filter((t) => counts[t] > 0);
    const biggest = types.reduce((a, b) => (counts[b] > counts[a] ? b : a));
    let choices = types.filter((t) => t !== previous);
    if (choices.length === 0) choices = types;
    // If one type would otherwise get stuck at the end, play it now
    if (counts[biggest] > Math.ceil(left / 2) - 1 && biggest !== previous) {
      choices = [biggest];
    }
    // Random pick among the choices, weighted by how many cards are left
    const total = choices.reduce((a, t) => a + counts[t], 0);
    let roll = Math.random() * total;
    let pick = choices[choices.length - 1];
    for (const t of choices) {
      if (roll < counts[t]) {
        pick = t;
        break;
      }
      roll -= counts[t];
    }
    order.push(pick);
    counts[pick]--;
    left--;
    previous = pick;
  }
  return order.reverse(); // cards are taken from the end
}

// Pick what kind of draw this is: follow drawPattern, and fill each
// challenge slot from the shuffled challenge pile
function pickDrawType() {
  const slot = drawPattern[gameState.patternStep % drawPattern.length];
  gameState.patternStep++;
  if (slot === "number") return "number";

  if (!gameState.decks.category || gameState.decks.category.length === 0) {
    gameState.decks.category = buildCategoryDeck();
  }
  const deck = gameState.decks.category;

  const type = deck.pop();
  gameState.lastChallengeType = type;
  return type;
}

// How each kind of draw looks
const drawStyles = {
  individual: { icon: "🎯", label: "Individual challenge" },
  quick: { icon: "⚡", label: "Quick challenge" },
  group: { icon: "👥", label: "Group challenge" },
  cheers: { icon: "🥂", label: "Fællesskål" },
};

// DOM Elements
const $ = (id) => document.getElementById(id);
const landingPage = $("landing-page");
const gamePage = $("game-page");
const playerCountDisplay = $("player-count-display");
const playerNamesContainer = $("player-names-container");
const decreasePlayersBtn = $("decrease-players");
const increasePlayersBtn = $("increase-players");
const startGameBtn = $("start-game");
const newGameBtn = $("new-game");
const drawBtn = $("draw-btn");
const drawBall = $("draw-ball");
const drawCount = $("draw-count");
const numberBoard = $("number-board");
const drawnNumbersContainer = $("drawn-numbers");
const playersList = $("players-list");
const challengeSection = $("challenge-section");
const challengeBadge = $("challenge-badge");
const challengePlayer = $("challenge-player");
const challengeText = $("challenge-text");
const challengeHint = $("challenge-hint");
const challengeInputGroup = $("challenge-input-group");
const challengeNumberInput = $("challenge-number");
const challengeError = $("challenge-error");
const submitChallengeBtn = $("submit-challenge");
const skipChallengeBtn = $("skip-challenge");
const showQuickChallengeBtn = $("show-quick-challenge");
const quickChallengeText = $("quick-challenge-text");
const rerollBtn = $("reroll-challenge");
const timerBox = $("timer");
const timerLabel = $("timer-label");
const timerResult = $("timer-result");
const timerStartBtn = $("timer-start");
const timerStopBtn = $("timer-stop");
const timerUseBtn = $("timer-use");

let playerCount = 2;

// Initialize
function init() {
  updatePlayerInputs();
  generateNumberBoard();
  bindEvents();
}

// Bind Events
function bindEvents() {
  decreasePlayersBtn.addEventListener("click", () =>
    setPlayerCount(playerCount - 1),
  );
  increasePlayersBtn.addEventListener("click", () =>
    setPlayerCount(playerCount + 1),
  );

  startGameBtn.addEventListener("click", startGame);
  newGameBtn.addEventListener("click", resetGame);
  drawBtn.addEventListener("click", draw);
  submitChallengeBtn.addEventListener("click", submitChallengeNumber);
  skipChallengeBtn.addEventListener("click", clearChallenge);
  showQuickChallengeBtn.addEventListener("click", showQuickChallenge);
  rerollBtn.addEventListener("click", rerollChallenge);
  timerStartBtn.addEventListener("click", startTimer);
  timerStopBtn.addEventListener("click", () => stopTimer(false));
  timerUseBtn.addEventListener("click", () =>
    pickNumber(Number(timerUseBtn.dataset.number)),
  );

  challengeNumberInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitChallengeNumber();
  });

  // Enter in the last name box starts the game
  playerNamesContainer.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startGame();
  });

  // Space or Enter draws, so the host can keep a hand on the drink
  document.addEventListener("keydown", (e) => {
    if (!gamePage.classList.contains("active")) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "BUTTON") return;
    // Space starts and stops the timer while a timed challenge is showing
    if (
      e.key === " " &&
      !timerBox.classList.contains("hidden") &&
      !challengeSection.classList.contains("hidden")
    ) {
      e.preventDefault();
      if (timer.running) stopTimer(false);
      else startTimer();
      return;
    }
    if ((e.key === " " || e.key === "Enter") && !drawBtn.disabled) {
      e.preventDefault();
      draw();
    }
  });

  // Tap a free number on the board to pick it during a challenge
  numberBoard.addEventListener("click", (e) => {
    const cell = e.target.closest(".number-cell");
    if (!cell || !needsNumber()) return;
    pickNumber(Number(cell.dataset.number));
  });
}

function setPlayerCount(count) {
  if (count < 1 || count > 10) return;
  // Keep the names already typed
  const names = [...playerNamesContainer.querySelectorAll("input")].map(
    (i) => i.value,
  );
  playerCount = count;
  playerCountDisplay.textContent = playerCount;
  updatePlayerInputs(names);
}

// Update Player Name Inputs
function updatePlayerInputs(names = []) {
  playerNamesContainer.innerHTML = "";
  for (let i = 1; i <= playerCount; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "player-input";
    input.placeholder = `Player ${i}`;
    input.id = `player-${i}`;
    input.value = names[i - 1] || "";
    playerNamesContainer.appendChild(input);
  }
  decreasePlayersBtn.disabled = playerCount <= 1;
  increasePlayersBtn.disabled = playerCount >= 10;
}

// Generate Number Board (1-90)
function generateNumberBoard() {
  numberBoard.innerHTML = "";
  for (let i = 1; i <= 90; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "number-cell";
    cell.id = `cell-${i}`;
    cell.dataset.number = i;
    cell.textContent = i;
    numberBoard.appendChild(cell);
  }
}

// Start Game
function startGame() {
  const players = [];
  for (let i = 1; i <= playerCount; i++) {
    const name = $(`player-${i}`).value.trim() || `Player ${i}`;
    players.push(name);
  }

  gameState.players = players;
  gameState.drawnNumbers = [];
  gameState.availableNumbers = Array.from({ length: 90 }, (_, i) => i + 1);
  gameState.currentChallenge = null;
  gameState.decks = {};
  gameState.categoryDecksBuilt = 0;
  gameState.patternStep = 0;
  gameState.lastChallengeType = null;
  gameState.individualDone = new Set();

  updatePlayersDisplay();
  resetNumberBoard();
  drawnNumbersContainer.innerHTML = '<span class="muted">No numbers yet</span>';
  setBall("idle", "", "Press Draw");
  updateDrawCount();
  clearChallenge();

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
    tag.title = "Gets a ✓ after their individual challenge";
    playersList.appendChild(tag);
  });
}

// Reset Number Board
function resetNumberBoard() {
  numberBoard.querySelectorAll(".number-cell").forEach((cell) => {
    cell.className = "number-cell";
  });
  numberBoard.classList.remove("picking");
}

// The big ball at the top shows the latest number, or an icon for a challenge
function setBall(kind, big, small) {
  drawBall.className = `draw-ball ball-${kind}`;
  drawBall.innerHTML = "";
  if (big !== "") {
    const b = document.createElement("span");
    b.className = "ball-big";
    b.textContent = big;
    drawBall.appendChild(b);
  }
  if (small) {
    const s = document.createElement("span");
    s.className = "ball-small";
    s.textContent = small;
    drawBall.appendChild(s);
  }
  restartAnimation(drawBall, "pop");
}

// Play a CSS animation again, even if the class is already there
function restartAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

// A burst of confetti from an element (used for skål and quick challenges)
function confetti(fromEl, count = 40) {
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const rect = fromEl.getBoundingClientRect();
  const colors = ["#f5c451", "#ff5c8a", "#4fd1c5", "#ff8a5c", "#ffffff"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 160;
    piece.style.left = `${rect.left + rect.width / 2}px`;
    piece.style.top = `${rect.top + rect.height / 2}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 60}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 80}ms`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function updateDrawCount() {
  drawCount.textContent = `${gameState.drawnNumbers.length} / 90`;
}

function needsNumber() {
  const c = gameState.currentChallenge;
  // A quick challenge only takes a number once it has been revealed
  return Boolean(c && c.needsNumber && (c.type !== "quick" || c.revealed));
}

// Show the challenge card, resetting every part of it so nothing is left
// over from the previous challenge
function showChallengeCard({ kind, player, text, needsNumber, quick }) {
  const style = drawStyles[kind];
  challengeSection.dataset.kind = kind;
  challengeBadge.textContent = `${style.icon} ${style.label}`;
  challengePlayer.textContent = player;
  challengePlayer.classList.toggle("hidden", !player);
  challengeText.textContent = text;
  challengeText.classList.toggle("hidden", !text);
  quickChallengeText.textContent = "";
  quickChallengeText.classList.add("hidden");
  showQuickChallengeBtn.classList.toggle("hidden", !quick);
  // For a quick challenge the number box appears when it is revealed
  challengeHint.classList.toggle("hidden", !needsNumber || quick);
  challengeInputGroup.classList.toggle("hidden", !needsNumber || quick);
  skipChallengeBtn.classList.toggle("hidden", !needsNumber);
  // Individual and group challenges can be swapped at once; quick ones once revealed
  rerollBtn.classList.toggle(
    "hidden",
    !(kind === "individual" || kind === "group"),
  );
  challengeNumberInput.value = "";
  showError("");
  challengeSection.classList.remove("hidden");
  restartAnimation(challengeSection, "enter");
  numberBoard.classList.toggle("picking", needsNumber && !quick);

  // Drawing waits until a number-picking challenge is done or skipped
  drawBtn.disabled = needsNumber;

  setBall(kind, style.icon, kind === "cheers" ? "Skål!" : "");
  setupTimer(kind === "individual" || kind === "group" ? text : "");
  challengeSection
    .querySelector(".challenge-card")
    .classList.remove("revealed");
  if (kind === "cheers") confetti(drawBall);
}

// ---------- Timer ----------
// Challenges that measure time get a stopwatch; challenges with a fixed time
// ("på 30 sekunder", "i 1 minut") get a countdown. The time is hidden while
// it runs, so nobody can peek, and shown when it stops.
const timer = {
  running: false,
  mode: null,
  seconds: 0,
  startedAt: 0,
  timeout: null,
};

function timerModeFor(text) {
  const fixed = text.match(
    /(?:på|i)\s+(?:under\s+)?(\d+)\s+(sekunder|minut(?:ter)?)/i,
  );
  if (fixed) {
    const amount = Number(fixed[1]);
    return {
      mode: "countdown",
      seconds: fixed[2].startsWith("minut") ? amount * 60 : amount,
    };
  }
  if (/\btid(en)?\b|sekunder|hvor længe/i.test(text))
    return { mode: "stopwatch", seconds: 0 };
  return null;
}

function setupTimer(text) {
  resetTimer();
  const found = text ? timerModeFor(text) : null;
  timerBox.classList.toggle("hidden", !found);
  if (!found) return;
  timer.mode = found.mode;
  timer.seconds = found.seconds;
  timerStartBtn.textContent =
    found.mode === "countdown"
      ? `⏳ Start ${formatDuration(found.seconds)} countdown`
      : "⏱ Start timer";
  timerLabel.textContent =
    found.mode === "countdown"
      ? "The time is hidden. You'll hear when it's up."
      : "The time is hidden until you press Stop.";
}

function resetTimer() {
  clearTimeout(timer.timeout);
  timer.running = false;
  timerBox.classList.remove("running", "done");
  timerStartBtn.classList.remove("hidden");
  timerStopBtn.classList.add("hidden");
  timerUseBtn.classList.add("hidden");
  timerResult.classList.add("hidden");
  timerResult.textContent = "";
}

function startTimer() {
  if (timer.running || !timer.mode) return;
  resetTimer();
  timer.running = true;
  timer.startedAt = performance.now();
  timerBox.classList.add("running");
  timerStartBtn.classList.add("hidden");
  timerStopBtn.classList.remove("hidden");
  timerLabel.textContent = "Timer running…";
  if (timer.mode === "countdown") {
    timer.timeout = setTimeout(() => stopTimer(true), timer.seconds * 1000);
  }
}

function stopTimer(finished) {
  if (!timer.running) return;
  clearTimeout(timer.timeout);
  timer.running = false;
  const elapsed = (performance.now() - timer.startedAt) / 1000;
  timerBox.classList.remove("running");
  timerBox.classList.add("done");
  restartAnimation(timerBox, "done");
  timerStopBtn.classList.add("hidden");
  timerStartBtn.classList.remove("hidden");
  timerStartBtn.textContent = "↺ Again";
  timerResult.classList.remove("hidden");

  if (timer.mode === "countdown") {
    timerResult.textContent = finished
      ? "Time's up!"
      : `Stopped after ${Math.round(elapsed)} s`;
    timerLabel.textContent = "";
    if (finished) {
      beep();
      confetti(timerBox, 25);
    }
    return;
  }

  const n = Math.round(elapsed);
  timerResult.textContent = `${n} s`;
  timerLabel.textContent = "";
  // Offer the time as the number, when it can be used
  if (
    n >= 1 &&
    n <= 90 &&
    !gameState.drawnNumbers.includes(n) &&
    needsNumber()
  ) {
    timerUseBtn.dataset.number = n;
    timerUseBtn.textContent = `Use ${n} as the number`;
    timerUseBtn.classList.remove("hidden");
  }
}

function formatDuration(seconds) {
  return seconds >= 60 && seconds % 60 === 0
    ? `${seconds / 60} min`
    : `${seconds} sec`;
}

// A short double beep made in the browser, no sound files needed
function beep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = beep.ctx || (beep.ctx = new AudioCtx());
    [0, 0.25].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + delay + 0.2,
      );
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.2);
    });
  } catch (e) {
    // Sound is a bonus; ignore if the browser blocks it
  }
}

// Draw
function draw() {
  if (drawBtn.disabled) return;
  if (gameState.availableNumbers.length === 0) {
    setBall("idle", "", "All numbers drawn!");
    return;
  }

  // Close a quick challenge or cheers that is still showing from the last draw
  clearChallenge();

  // The first draw is always a fællesskål with a number
  if (gameState.drawnNumbers.length === 0) {
    const number = drawNumber();
    showChallengeCard({
      kind: "cheers",
      player: "",
      text: "Alle skåler og drikker!",
      needsNumber: false,
      quick: false,
    });
    setBall("cheers", number, "Fællesskål!");
    return;
  }

  const type = gameState.players.length > 0 ? pickDrawType() : "number";

  if (type === "individual") {
    showIndividualChallenge();
  } else if (type === "quick") {
    gameState.currentChallenge = {
      type: "quick",
      needsNumber: true,
      revealed: false,
    };
    showChallengeCard({
      kind: "quick",
      player: "Everyone",
      text: "",
      needsNumber: true,
      quick: true,
    });
  } else if (type === "group") {
    showGroupChallenge();
  } else if (type === "cheers") {
    gameState.currentChallenge = { type: "cheers", needsNumber: false };
    showChallengeCard({
      kind: "cheers",
      player: "",
      text: "Alle skåler og drikker!",
      needsNumber: false,
      quick: false,
    });
  } else {
    drawNumber();
  }
}

// Individual challenge: one player wins the right to a number
function showIndividualChallenge() {
  // Players take turns in a shuffled order: nobody gets a second individual
  // challenge until everyone has had one
  const playerIndex = drawFromDeck(
    "players",
    gameState.players.map((_, i) => i),
  );
  const player = gameState.players[playerIndex];
  const challenge = drawFromDeck("individual", indivudalChallenges);

  gameState.currentChallenge = {
    type: "individual",
    playerIndex,
    player,
    challenge,
    needsNumber: true,
  };

  showChallengeCard({
    kind: "individual",
    player,
    text: challenge,
    needsNumber: true,
    quick: false,
  });
  highlightPlayer(playerIndex);
  gameState.individualDone.add(playerIndex);
  $(`player-tag-${playerIndex}`).classList.add("done");
}

// Group challenge: everyone plays, the result becomes a number
function showGroupChallenge() {
  const challenge = drawFromDeck("group", groupChallenges);
  gameState.currentChallenge = { type: "group", challenge, needsNumber: true };
  showChallengeCard({
    kind: "group",
    player: "All players",
    text: challenge,
    needsNumber: true,
    quick: false,
  });
}

// Quick challenge: hidden until someone presses the button, then everyone races
function showQuickChallenge() {
  quickChallengeText.textContent = drawFromDeck("quick", quickChallenges);
  quickChallengeText.classList.remove("hidden");
  showQuickChallengeBtn.classList.add("hidden");

  rerollBtn.classList.remove("hidden");

  // Make it big and loud
  challengeSection.querySelector(".challenge-card").classList.add("revealed");
  confetti(quickChallengeText, 30);

  // The winner picks the next number
  gameState.currentChallenge.revealed = true;
  challengeHint.classList.remove("hidden");
  challengeInputGroup.classList.remove("hidden");
  numberBoard.classList.add("picking");
  challengeNumberInput.focus();
}

// Swap the current challenge for another of the same kind. An individual
// challenge stays with the same player.
function rerollChallenge() {
  const c = gameState.currentChallenge;
  if (!c) return;
  const lists = {
    individual: indivudalChallenges,
    group: groupChallenges,
    quick: quickChallenges,
  };
  const list = lists[c.type];
  if (!list) return;

  let next = drawFromDeck(c.type, list);
  if (
    next ===
      (c.type === "quick" ? quickChallengeText.textContent : c.challenge) &&
    list.length > 1
  ) {
    next = drawFromDeck(c.type, list); // never show the same one again right away
  }

  showError("");
  challengeNumberInput.value = "";
  if (c.type === "quick") {
    quickChallengeText.textContent = next;
    restartAnimation(quickChallengeText, "swap");
  } else {
    c.challenge = next;
    challengeText.textContent = next;
    restartAnimation(challengeText, "swap");
    setupTimer(next);
  }
}

// Draw a random number
function drawNumber() {
  if (gameState.availableNumbers.length === 0) return null;
  const randomIndex = Math.floor(
    Math.random() * gameState.availableNumbers.length,
  );
  const number = gameState.availableNumbers[randomIndex];
  addDrawnNumber(number);
  return number;
}

// Add a number to drawn numbers
function addDrawnNumber(number) {
  if (number < 1 || number > 90) return;
  if (gameState.drawnNumbers.includes(number)) return;

  gameState.drawnNumbers.push(number);
  const availableIndex = gameState.availableNumbers.indexOf(number);
  if (availableIndex > -1) gameState.availableNumbers.splice(availableIndex, 1);

  setBall("number", number, "");
  updateDrawCount();

  // Board: mark it, and move the "latest" ring to it
  numberBoard
    .querySelectorAll(".latest")
    .forEach((c) => c.classList.remove("latest"));
  const cell = $(`cell-${number}`);
  cell.classList.add("drawn", "latest", "just-drawn");
  setTimeout(() => cell.classList.remove("just-drawn"), 700);

  // History, newest first
  if (gameState.drawnNumbers.length === 1) drawnNumbersContainer.innerHTML = "";
  const drawnNumber = document.createElement("div");
  drawnNumber.className = "drawn-number";
  drawnNumber.textContent = number;
  drawnNumbersContainer.prepend(drawnNumber);
}

// Pick a number as the result of a challenge, from the box or the board
function pickNumber(number) {
  if (isNaN(number) || number < 1 || number > 90) {
    showError("Pick a number from 1 to 90");
    return;
  }
  if (gameState.drawnNumbers.includes(number)) {
    showError(`${number} is already drawn, pick another`);
    return;
  }
  addDrawnNumber(number);
  clearChallenge();
}

function submitChallengeNumber() {
  pickNumber(parseInt(challengeNumberInput.value, 10));
}

function showError(message) {
  challengeError.textContent = message;
  challengeError.classList.toggle("hidden", !message);
}

// Clear Challenge
function clearChallenge() {
  resetTimer();
  gameState.currentChallenge = null;
  challengeSection.classList.add("hidden");
  numberBoard.classList.remove("picking");
  drawBtn.disabled = false;
  clearPlayerHighlight();
}

// Highlight Player
function highlightPlayer(index) {
  clearPlayerHighlight();
  const tag = $(`player-tag-${index}`);
  if (tag) tag.classList.add("active");
}

// Clear Player Highlight
function clearPlayerHighlight() {
  document
    .querySelectorAll(".player-tag")
    .forEach((tag) => tag.classList.remove("active"));
}

// Initialize on load
document.addEventListener("DOMContentLoaded", init);
