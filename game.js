// TVS Word Search Puzzle Game

const LEVELS = [
    {
        title: "Level 1 - TVS Bikes",
        words: [
            { word: "APACHE", hint: "Sports bike with RTR variants" },
            { word: "JUPITER", hint: "Comfort scooter" },
            { word: "NTORQ", hint: "Connected scooter" },
            { word: "RAIDER", hint: "125cc commuter" },
            { word: "RONIN", hint: "Neo-retro motorcycle" },
            { word: "RADEON", hint: "110cc commuter" },
            { word: "STARCITY", hint: "Popular commuter" },
            { word: "SPORT", hint: "Entry-level bike" },
            { word: "SCOOTY", hint: "Iconic women's scooter" },
            { word: "IQUBE", hint: "Electric scooter" }
        ],
        gridSize: 10
    },
    {
        title: "Level 2 - TVS Features & Tech",
        words: [
            { word: "SMARTXONNECT", hint: "Bluetooth tech" },
            { word: "RACETUNED", hint: "Fuel injection type" },
            { word: "CRUISE", hint: "Speed control" },
            { word: "GLIDE", hint: "Through Technology" },
            { word: "DISC", hint: "Brake type" },
            { word: "TURBO", hint: "Forced induction" },
            { word: "SYNC", hint: "Phone pairing" },
            { word: "INTELLIGO", hint: "Start-stop system" },
            { word: "ECONOMETER", hint: "Fuel efficiency gauge" },
            { word: "DURAGRIP", hint: "Tyre technology" }
        ],
        gridSize: 12
    },
    {
        title: "Level 3 - TVS Racing & Heritage",
        words: [
            { word: "HOSUR", hint: "TVS headquarters" },
            { word: "DAKAR", hint: "Famous rally" },
            { word: "RACING", hint: "Motorsport division" },
            { word: "SUNDARAM", hint: "TVS founder family" },
            { word: "PODIUM", hint: "Winner's platform" },
            { word: "CHAMPIONSHIP", hint: "Title race" },
            { word: "SUPERCROSS", hint: "Off-road racing" },
            { word: "THROTTLE", hint: "Acceleration control" },
            { word: "TARMAC", hint: "Road surface" },
            { word: "ARAVIND", hint: "TVS Racing rider" }
        ],
        gridSize: 13
    },
    {
        title: "Level 4 - TVS Accessories & Parts",
        words: [
            { word: "HELMET", hint: "Head protection" },
            { word: "VISOR", hint: "Face shield" },
            { word: "CRASHGUARD", hint: "Frame protector" },
            { word: "SADDLEBAG", hint: "Storage accessory" },
            { word: "ALLOY", hint: "Wheel material" },
            { word: "MIRROR", hint: "Rear-view" },
            { word: "EXHAUST", hint: "Silencer system" },
            { word: "MUDGUARD", hint: "Splash protector" },
            { word: "TANKPAD", hint: "Fuel tank protector" },
            { word: "WINDSHIELD", hint: "Wind deflector" }
        ],
        gridSize: 12
    },
    {
        title: "Level 5 - TVS Ultimate Challenge",
        words: [
            { word: "ZEPPELIN", hint: "Concept cruiser" },
            { word: "ELECTRIC", hint: "iQube power" },
            { word: "CREON", hint: "Electric concept" },
            { word: "GRAPHITE", hint: "Special edition color" },
            { word: "TITANIUM", hint: "Premium variant" },
            { word: "MONGOOSE", hint: "TVS classic moped" },
            { word: "SUSPENSION", hint: "Shock absorber system" },
            { word: "BLUETOOTH", hint: "Wireless connectivity" },
            { word: "NAVIGATION", hint: "Turn-by-turn feature" },
            { word: "PERFORMANCE", hint: "What RTR stands for" }
        ],
        gridSize: 13
    }
];

// Directions for word placement: all 8 directions
const DIRECTIONS = [
    [0, 1], [1, 0], [1, 1], [-1, 1],
    [0, -1], [-1, 0], [1, -1], [-1, -1]
];

// Game Constants
const TIMER_DURATION = 5 * 60;
const MAX_LIVES = 5;
const COINS_PER_WORD = 10;
const HINT_COST = 10;

// Game State
let currentLevel = 0;
let completedLevels = new Set();
let grid = [];
let gridSize = 12;
let placedWords = [];
let isSelecting = false;
let selectionStart = null;
let selectionCells = [];
let foundWords = new Set();
let lives = MAX_LIVES;
let timeRemaining = TIMER_DURATION;
let timerInterval = null;
let gameOver = false;
let totalCoins = 0;
let hintsUsed = 0;

// DOM
const homePage = document.getElementById("home-page");
const gamePage = document.getElementById("game-page");
const startBtn = document.getElementById("start-btn");
const levelTitle = document.getElementById("level-title");
const wordGrid = document.getElementById("word-grid");
const wordList = document.getElementById("word-list");
const levelPanel = document.getElementById("level-panel");
const successModal = document.getElementById("success-modal");
const btnNextLevel = document.getElementById("btn-next-level");
const btnCloseModal = document.getElementById("btn-close-modal");
const modalMessage = document.getElementById("modal-message");
const answerBtn = document.getElementById("answer-btn");
const answerOverlay = document.getElementById("answer-overlay");
const answerContent = document.getElementById("answer-content");
const answerCloseBtn = document.getElementById("answer-close-btn");
const foundCount = document.getElementById("found-count");
const totalCount = document.getElementById("total-count");
const timerDisplay = document.getElementById("timer-display");
const livesDisplay = document.getElementById("lives-display");
const retryOverlay = document.getElementById("retry-overlay");
const retryLives = document.getElementById("retry-lives");
const btnRetry = document.getElementById("btn-retry");
const gameoverOverlay = document.getElementById("gameover-overlay");
const btnRestart = document.getElementById("btn-restart");
const coinCountEl = document.getElementById("coin-count");
const hintBtn = document.getElementById("hint-btn");
const hintDisplay = document.getElementById("hint-display");
const hintRemaining = document.getElementById("hint-remaining");

// Create background particles
function createParticles() {
    const container = document.getElementById("particles");
    for (let i = 0; i < 30; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");
        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.animationDelay = Math.random() * 8 + "s";
        p.style.animationDuration = (6 + Math.random() * 6) + "s";
        container.appendChild(p);
    }
}
createParticles();

// Get responsive cell size
function getCellSize() {
    const screenWidth = window.innerWidth;
    if (screenWidth <= 400) return 24;
    if (screenWidth <= 768) return 28;
    return 34;
}

// Start
startBtn.addEventListener("click", () => {
    homePage.style.display = "none";
    gamePage.style.display = "block";
    answerBtn.style.display = "flex";
    lives = MAX_LIVES;
    gameOver = false;
    renderLives();
    loadLevel(currentLevel);
});

btnNextLevel.addEventListener("click", () => {
    successModal.classList.remove("show");
    if (currentLevel < LEVELS.length - 1) {
        currentLevel++;
        loadLevel(currentLevel);
    }
});

btnCloseModal.addEventListener("click", () => {
    successModal.classList.remove("show");
});

// Retry
btnRetry.addEventListener("click", () => {
    retryOverlay.classList.remove("show");
    loadLevel(currentLevel);
});

// Restart
btnRestart.addEventListener("click", () => {
    gameoverOverlay.classList.remove("show");
    currentLevel = 0;
    completedLevels = new Set();
    lives = MAX_LIVES;
    gameOver = false;
    totalCoins = 0;
    renderLives();
    updateCoinDisplay();
    loadLevel(currentLevel);
});

// Answer star
answerBtn.addEventListener("click", showAnswers);
answerCloseBtn.addEventListener("click", () => answerOverlay.classList.remove("show"));
answerOverlay.addEventListener("click", (e) => {
    if (e.target === answerOverlay) answerOverlay.classList.remove("show");
});

// Hint button
hintBtn.addEventListener("click", () => {
    const unfoundWords = placedWords.filter(pw => !pw.found);
    if (unfoundWords.length === 0) return;

    if (totalCoins < HINT_COST) {
        hintDisplay.textContent = "Not enough coins! (need 10 🪙)";
        hintDisplay.classList.remove("empty");
        shakeElement(hintBtn);
        return;
    }

    totalCoins -= HINT_COST;
    updateCoinDisplay();

    const randomIndex = Math.floor(Math.random() * unfoundWords.length);
    const wordToHint = unfoundWords[randomIndex];
    const direction = getWordDirection(wordToHint.positions);
    const startRow = wordToHint.positions[0].row + 1;
    const startCol = wordToHint.positions[0].col + 1;

    hintDisplay.textContent = `"${wordToHint.word}" → ${direction}, row ${startRow}, col ${startCol}`;
    hintDisplay.classList.remove("empty");

    hintsUsed++;
    updateHintRemaining();
});

// Timer
function startTimer() {
    stopTimer();
    timeRemaining = TIMER_DURATION;
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            stopTimer();
            onTimeUp();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerDisplay.textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, "0")}`;
    if (timeRemaining <= 60) {
        timerDisplay.classList.add("warning");
    } else {
        timerDisplay.classList.remove("warning");
    }
}

function onTimeUp() {
    lives--;
    renderLives();
    if (lives <= 0) {
        gameOver = true;
        gameoverOverlay.classList.add("show");
    } else {
        retryLives.textContent = lives;
        retryOverlay.classList.add("show");
    }
}

// Lives
function renderLives() {
    let html = "";
    for (let i = 0; i < MAX_LIVES; i++) {
        html += i < lives
            ? `<span class="heart">❤️</span>`
            : `<span class="heart lost">🖤</span>`;
    }
    livesDisplay.innerHTML = html;
}

// Coins
function updateCoinDisplay() {
    coinCountEl.textContent = totalCoins;
}

function awardCoins(amount, sourceElement) {
    totalCoins += amount;
    updateCoinDisplay();

    const popup = document.createElement("div");
    popup.classList.add("coin-popup");
    popup.textContent = `🪙 +${amount}`;

    if (sourceElement) {
        const rect = sourceElement.getBoundingClientRect();
        popup.style.left = `${rect.left + rect.width / 2 - 20}px`;
        popup.style.top = `${rect.top - 10}px`;
    } else {
        popup.style.left = "50%";
        popup.style.top = "40%";
    }

    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1200);
}

// Hints
function renderHints() {
    hintsUsed = 0;
    hintDisplay.textContent = "Click to reveal a hint";
    hintDisplay.classList.add("empty");
    hintBtn.disabled = false;
    updateHintRemaining();
}

function updateHintRemaining() {
    const unfoundCount = placedWords.filter(pw => !pw.found).length;
    hintRemaining.textContent = `${unfoundCount} words left`;
    hintBtn.disabled = unfoundCount <= 0;
}

function getWordDirection(positions) {
    if (positions.length < 2) return "single";
    const dr = positions[1].row - positions[0].row;
    const dc = positions[1].col - positions[0].col;
    if (dr === 0 && dc === 1) return "→ Across";
    if (dr === 0 && dc === -1) return "← Across";
    if (dr === 1 && dc === 0) return "↓ Down";
    if (dr === -1 && dc === 0) return "↑ Up";
    if (dr === 1 && dc === 1) return "↘ Diagonal";
    if (dr === 1 && dc === -1) return "↙ Diagonal";
    if (dr === -1 && dc === 1) return "↗ Diagonal";
    if (dr === -1 && dc === -1) return "↖ Diagonal";
    return "";
}

// Animations
function shakeElement(el) {
    el.style.animation = "none";
    el.offsetHeight; // trigger reflow
    el.style.animation = "shake 0.4s ease";
    setTimeout(() => el.style.animation = "", 400);
}

function spawnConfetti() {
    const colors = ["#e94560", "#f9d56e", "#2ecc71", "#3498db", "#9b59b6", "#f39c12"];
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
        confetti.style.width = (6 + Math.random() * 8) + "px";
        confetti.style.height = (6 + Math.random() * 8) + "px";
        confetti.style.animationDelay = Math.random() * 0.5 + "s";
        confetti.style.animationDuration = (1.5 + Math.random() * 1.5) + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Show Answers
function showAnswers() {
    const level = LEVELS[currentLevel];
    let gridHtml = `<div class="answer-grid-container"><div class="answer-grid" style="grid-template-columns: repeat(${gridSize}, 22px);">`;

    const highlightedCells = new Set();
    placedWords.forEach(pw => {
        pw.positions.forEach(pos => highlightedCells.add(`${pos.row}-${pos.col}`));
    });

    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            const cls = highlightedCells.has(`${r}-${c}`) ? "answer-grid-cell highlighted" : "answer-grid-cell";
            gridHtml += `<div class="${cls}">${grid[r][c]}</div>`;
        }
    }
    gridHtml += `</div></div>`;

    let listHtml = `<div class="answer-word-list">`;
    placedWords.forEach(pw => {
        const hint = level.words.find(w => w.word === pw.word)?.hint || "";
        const dir = getWordDirection(pw.positions);
        const status = pw.found ? "✓ " : "";
        listHtml += `<div class="answer-item">${status}<span>${pw.word}</span> — ${hint} <span class="answer-direction">(${dir})</span></div>`;
    });
    listHtml += `</div>`;

    answerContent.innerHTML = gridHtml + listHtml;
    answerOverlay.classList.add("show");
}

// Load Level
function loadLevel(levelIndex) {
    currentLevel = levelIndex;
    const level = LEVELS[levelIndex];
    levelTitle.textContent = level.title;
    gridSize = level.gridSize;
    foundWords = new Set();

    generateGrid(level);
    renderGrid();
    renderWordList(level);
    renderHints();
    renderLevelPanel();
    updateScore();
    updateCoinDisplay();
    startTimer();
}

// Grid Generation
function generateGrid(level) {
    grid = [];
    for (let r = 0; r < gridSize; r++) {
        grid[r] = [];
        for (let c = 0; c < gridSize; c++) {
            grid[r][c] = "";
        }
    }

    placedWords = [];
    const words = [...level.words].sort((a, b) => b.word.length - a.word.length);

    words.forEach(wordObj => {
        const placed = placeWord(wordObj.word);
        if (placed) {
            placedWords.push({ word: wordObj.word, positions: placed, found: false });
        }
    });

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            if (grid[r][c] === "") {
                grid[r][c] = letters[Math.floor(Math.random() * 26)];
            }
        }
    }
}

function placeWord(word) {
    const maxAttempts = 200;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
        const [dr, dc] = dir;

        let startRow, startCol;
        if (dr === 0) startRow = Math.floor(Math.random() * gridSize);
        else if (dr === 1) startRow = Math.floor(Math.random() * (gridSize - word.length + 1));
        else startRow = word.length - 1 + Math.floor(Math.random() * (gridSize - word.length + 1));

        if (dc === 0) startCol = Math.floor(Math.random() * gridSize);
        else if (dc === 1) startCol = Math.floor(Math.random() * (gridSize - word.length + 1));
        else startCol = word.length - 1 + Math.floor(Math.random() * (gridSize - word.length + 1));

        let canPlace = true;
        const positions = [];

        for (let i = 0; i < word.length; i++) {
            const r = startRow + i * dr;
            const c = startCol + i * dc;
            if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) { canPlace = false; break; }
            if (grid[r][c] !== "" && grid[r][c] !== word[i]) { canPlace = false; break; }
            positions.push({ row: r, col: c });
        }

        if (canPlace) {
            for (let i = 0; i < word.length; i++) {
                grid[positions[i].row][positions[i].col] = word[i];
            }
            return positions;
        }
    }
    return null;
}

// Render Grid
function renderGrid() {
    const cellSize = getCellSize();
    wordGrid.innerHTML = "";
    wordGrid.style.gridTemplateColumns = `repeat(${gridSize}, ${cellSize}px)`;
    wordGrid.style.gridTemplateRows = `repeat(${gridSize}, ${cellSize}px)`;

    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            const cell = document.createElement("div");
            cell.classList.add("grid-cell");
            cell.style.width = cellSize + "px";
            cell.style.height = cellSize + "px";
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.textContent = grid[r][c];

            cell.addEventListener("mousedown", (e) => { e.preventDefault(); onMouseDown(r, c); });
            cell.addEventListener("mouseenter", () => onMouseEnter(r, c));
            cell.addEventListener("mouseup", () => onMouseUp());

            cell.addEventListener("touchstart", (e) => { e.preventDefault(); onMouseDown(r, c); }, { passive: false });
            cell.addEventListener("touchmove", (e) => {
                e.preventDefault();
                const touch = e.touches[0];
                const el = document.elementFromPoint(touch.clientX, touch.clientY);
                if (el && el.classList.contains("grid-cell")) {
                    onMouseEnter(parseInt(el.dataset.row), parseInt(el.dataset.col));
                }
            }, { passive: false });
            cell.addEventListener("touchend", (e) => { e.preventDefault(); onMouseUp(); }, { passive: false });

            wordGrid.appendChild(cell);
        }
    }
}

function renderWordList(level) {
    wordList.innerHTML = "";
    level.words.forEach(w => {
        const div = document.createElement("div");
        div.classList.add("word-list-item");
        div.id = `word-item-${w.word}`;
        div.textContent = w.word;
        wordList.appendChild(div);
    });
}

function renderLevelPanel() {
    const levelEmojis = ["🏁", "⚡", "🏆", "🔧", "🚀"];
    levelPanel.innerHTML = "<h3>🛣️ Road to Victory</h3>";

    const roadContainer = document.createElement("div");
    roadContainer.classList.add("road-container");

    // Road line
    const roadLine = document.createElement("div");
    roadLine.classList.add("road-line");
    roadContainer.appendChild(roadLine);

    // Bike
    const bike = document.createElement("div");
    bike.classList.add("road-bike");
    bike.textContent = "🏍️";
    roadContainer.appendChild(bike);

    // Level stops
    LEVELS.forEach((level, i) => {
        const stop = document.createElement("div");
        stop.classList.add("road-stop");

        if (completedLevels.has(i)) stop.classList.add("completed");
        else if (i === currentLevel) stop.classList.add("current");
        else if (i <= currentLevel || completedLevels.has(i - 1)) stop.classList.add("unlocked");
        else stop.classList.add("locked");

        const emoji = document.createElement("div");
        emoji.classList.add("stop-emoji");
        emoji.textContent = completedLevels.has(i) ? "✅" : levelEmojis[i];
        stop.appendChild(emoji);

        const label = document.createElement("div");
        label.classList.add("stop-label");
        label.textContent = `Lvl ${i + 1}`;
        stop.appendChild(label);

        stop.addEventListener("click", () => {
            if (!stop.classList.contains("locked")) loadLevel(i);
        });

        roadContainer.appendChild(stop);
    });

    levelPanel.appendChild(roadContainer);

    // Position bike at current level
    setTimeout(() => {
        const stops = roadContainer.querySelectorAll(".road-stop");
        if (stops[currentLevel]) {
            const containerRect = roadContainer.getBoundingClientRect();
            const stopRect = stops[currentLevel].getBoundingClientRect();
            const bikeLeft = stopRect.left - containerRect.left + stopRect.width / 2 - 18;
            bike.style.left = bikeLeft + "px";
        }
    }, 50);
}

// Selection
function onMouseDown(row, col) {
    if (gameOver) return;
    isSelecting = true;
    selectionStart = { row, col };
    selectionCells = [{ row, col }];
    updateSelectionHighlight();
}

function onMouseEnter(row, col) {
    if (!isSelecting || gameOver) return;
    const dr = row - selectionStart.row;
    const dc = col - selectionStart.col;
    const absDr = Math.abs(dr);
    const absDc = Math.abs(dc);

    if (absDr !== 0 && absDc !== 0 && absDr !== absDc) return;

    const steps = Math.max(absDr, absDc);
    if (steps === 0) {
        selectionCells = [{ row, col }];
    } else {
        const stepR = dr / steps;
        const stepC = dc / steps;
        selectionCells = [];
        for (let i = 0; i <= steps; i++) {
            selectionCells.push({
                row: selectionStart.row + Math.round(i * stepR),
                col: selectionStart.col + Math.round(i * stepC)
            });
        }
    }
    updateSelectionHighlight();
}

function onMouseUp() {
    if (!isSelecting || gameOver) return;
    isSelecting = false;

    const selectedWord = selectionCells.map(c => grid[c.row][c.col]).join("");
    const reversedWord = selectedWord.split("").reverse().join("");

    let matchedWord = null;
    placedWords.forEach(pw => {
        if (pw.found) return;
        if (pw.word === selectedWord || pw.word === reversedWord) {
            const posMatch = pw.positions.every((pos, i) =>
                selectionCells[i] && pos.row === selectionCells[i].row && pos.col === selectionCells[i].col
            );
            const posMatchReverse = pw.positions.every((pos, i) => {
                const ri = selectionCells.length - 1 - i;
                return selectionCells[ri] && pos.row === selectionCells[ri].row && pos.col === selectionCells[ri].col;
            });
            if (posMatch || posMatchReverse) matchedWord = pw;
        }
    });

    if (matchedWord) {
        matchedWord.found = true;
        foundWords.add(matchedWord.word);

        // Animate found cells
        matchedWord.positions.forEach((pos, i) => {
            setTimeout(() => {
                const cell = wordGrid.querySelector(`.grid-cell[data-row="${pos.row}"][data-col="${pos.col}"]`);
                if (cell) cell.classList.add("found");
            }, i * 50);
        });

        // Mark word in list
        const wordItem = document.getElementById(`word-item-${matchedWord.word}`);
        if (wordItem) wordItem.classList.add("found");

        // Award coins
        const lastPos = matchedWord.positions[matchedWord.positions.length - 1];
        const sourceCell = wordGrid.querySelector(`.grid-cell[data-row="${lastPos.row}"][data-col="${lastPos.col}"]`);
        awardCoins(COINS_PER_WORD, sourceCell);

        // Update hints
        updateHintRemaining();

        updateScore();
        checkLevelComplete();
    }

    clearSelectionHighlight();
}

function updateSelectionHighlight() {
    wordGrid.querySelectorAll(".grid-cell.selecting").forEach(c => c.classList.remove("selecting"));
    selectionCells.forEach(pos => {
        const cell = wordGrid.querySelector(`.grid-cell[data-row="${pos.row}"][data-col="${pos.col}"]`);
        if (cell) cell.classList.add("selecting");
    });
}

function clearSelectionHighlight() {
    wordGrid.querySelectorAll(".grid-cell.selecting").forEach(c => c.classList.remove("selecting"));
    selectionCells = [];
}

function updateScore() {
    foundCount.textContent = foundWords.size;
    totalCount.textContent = placedWords.length;
}

function checkLevelComplete() {
    if (foundWords.size === placedWords.length) {
        stopTimer();
        completedLevels.add(currentLevel);
        renderLevelPanel();
        spawnConfetti();

        setTimeout(() => {
            if (currentLevel < LEVELS.length - 1) {
                modalMessage.textContent = "Great job! Ready for the next challenge?";
                btnNextLevel.style.display = "inline-block";
            } else {
                modalMessage.textContent = "🏆 Congratulations! You've completed all levels!";
                btnNextLevel.style.display = "none";
            }
            successModal.classList.add("show");
        }, 600);
    }
}

// Global mouseup
document.addEventListener("mouseup", () => { if (isSelecting) onMouseUp(); });

// Resize handler for grid
window.addEventListener("resize", () => {
    if (gamePage.style.display === "block") {
        renderGrid();
        // Re-mark found cells
        placedWords.forEach(pw => {
            if (pw.found) {
                pw.positions.forEach(pos => {
                    const cell = wordGrid.querySelector(`.grid-cell[data-row="${pos.row}"][data-col="${pos.col}"]`);
                    if (cell) cell.classList.add("found");
                });
            }
        });
    }
});
