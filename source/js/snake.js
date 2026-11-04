"use strict";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const CELL = 24;
const COUNT = canvas.width / CELL;

const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const speedEl = document.getElementById("speed");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayText = document.getElementById("overlay-text");

const directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

const BEST_KEY = "ibasterisk-snake-best-v1";

let snake, food, direction, nextDirection;
let score = 0;
let best = 0;
let running = false;
let paused = false;
let timer = null;
let canTurn = true;

try {
    best = Number(localStorage.getItem(BEST_KEY)) || 0;
} catch (error) {
    console.warn("Rekord sa nepodarilo nacitat.", error);
}

bestEl.textContent = best;

function randomFood() {
    const free = [];

    for (let y = 0; y < COUNT; y++) {
        for (let x = 0; x < COUNT; x++) {
            if (!snake.some(part => part.x === x && part.y === y)) {
                free.push({ x, y });
            }
        }
    }

    if (!free.length) return null;
    return free[Math.floor(Math.random() * free.length)];
}

function resetGame() {
    clearTimeout(timer);

    snake = [
        { x: 12, y: 12 },
        { x: 11, y: 12 },
        { x: 10, y: 12 }
    ];

    direction = directions.right;
    nextDirection = directions.right;
    score = 0;
    running = false;
    paused = false;
    canTurn = true;

    food = randomFood();
    updateStats();
    draw();
}

function updateStats() {
    scoreEl.textContent = score;
    bestEl.textContent = best;
    speedEl.textContent = 1 + Math.floor(score / 50);
}

function delay() {
    return Math.max(65, 150 - Math.floor(score / 50) * 10);
}


/* iBasterisk Snake - SK / EN */

const LANGUAGE_KEY = "ibasterisk-snake-language-v1";

let currentLanguage = "sk";

try {
    currentLanguage =
        localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "sk";
} catch (error) {
    currentLanguage = "sk";
}

const english = {
    "SKÓRE": "SCORE",
    "REKORD": "BEST",
    "RÝCHLOSŤ": "SPEED",
    "⏸ PAUZA": "⏸ PAUSE",
    "↻ NOVÁ HRA": "↻ NEW GAME",
    "🏆 REKORDY": "🏆 HIGHSCORES",
    "🏆 NAJLEPŠIE SKÓRE": "🏆 TOP 10 HIGHSCORES",
    "✕ ZAVRIEŤ": "✕ CLOSE",
    "🐍 ZADAJ SVOJE MENO": "🐍 ENTER YOUR NAME",
    "Meno hráča": "Player name",
    "▶ SPUSTIŤ HRU": "▶ START GAME",
    "ZRUŠIŤ": "CANCEL",
    "Zadaj svoje meno.": "Enter your name.",
    "Zatiaľ žiadne výsledky": "No scores yet",
    "Zbieraj jedlo a vyhýbaj sa stenám.":
        "Collect food and avoid the walls.",
    "KONIEC HRY": "GAME OVER",
    "VÝHRA!": "YOU WIN!",
    "PAUZA": "PAUSED",
    "Hra je pozastavená.": "Game is paused.",
    "▶ POKRAČOVAŤ": "▶ RESUME",
    "▶ HRAŤ ZNOVA": "▶ PLAY AGAIN",
    "Dosiahnuté skóre: ": "Final score: ",
    "ŠÍPKY / WASD = POHYB": "ARROWS / WASD = MOVE",
    "MEDZERNÍK = PAUZA": "SPACE = PAUSE"
};

function translateText(value) {
    if (currentLanguage === "sk") return value;

    if (value.startsWith("Dosiahnuté skóre: ")) {
        return english["Dosiahnuté skóre: "] +
               value.slice("Dosiahnuté skóre: ".length);
    }

    return english[value] || value;
}

let overlayState = {
    title: "SNAKE",
    message: "Zbieraj jedlo a vyhýbaj sa stenám.",
    button: "▶ SPUSTIŤ HRU"
};

function renderOverlayText() {
    overlayTitle.textContent =
        translateText(overlayState.title);

    overlayText.textContent =
        translateText(overlayState.message);

    document.getElementById("start").textContent =
        translateText(overlayState.button);
}

function applyLanguage() {
    const t = translateText;

    const labels = ["SKÓRE", "REKORD", "RÝCHLOSŤ"];

    document.querySelectorAll(".scoreboard div")
        .forEach((element, index) => {
            element.firstChild.textContent =
                t(labels[index]) + " ";
        });

    document.getElementById("pause").textContent =
        t("⏸ PAUZA");

    document.getElementById("restart").textContent =
        t("↻ NOVÁ HRA");

    document.getElementById("highscore-open").textContent =
        t("🏆 REKORDY");

    document.getElementById("highscore-title").textContent =
        t("🏆 NAJLEPŠIE SKÓRE");

    document.getElementById("highscore-close").textContent =
        t("✕ ZAVRIEŤ");

    document.querySelector("#player-modal h2").textContent =
        t("🐍 ZADAJ SVOJE MENO");

    document.getElementById("player-input").placeholder =
        t("Meno hráča");

    document.getElementById("player-confirm").textContent =
        t("▶ SPUSTIŤ HRU");

    document.getElementById("player-cancel").textContent =
        t("ZRUŠIŤ");

    const error = document.getElementById("player-error");

    if (error.textContent.trim()) {
        error.textContent = t("Zadaj svoje meno.");
    }

    const help = document.querySelector(".control-help");

    if (help) {
        help.firstChild.textContent =
            t("ŠÍPKY / WASD = POHYB");

        help.querySelector("span").textContent =
            t("MEDZERNÍK = PAUZA");
    }

    document.querySelectorAll("[data-lang]")
        .forEach(button => {
            const active =
                button.dataset.lang === currentLanguage;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

    renderOverlayText();
    renderHighscores();
}

document.querySelectorAll("[data-lang]")
    .forEach(button => {
        button.addEventListener("click", () => {
            currentLanguage = button.dataset.lang;

            try {
                localStorage.setItem(
                    LANGUAGE_KEY,
                    currentLanguage
                );
            } catch (error) {
                console.warn("Language save failed:", error);
            }

            applyLanguage();
        });
    });

/* iBasterisk Snake - Highscore Modal */

const highscoreModal =
    document.getElementById("highscore-modal");

document.getElementById("highscore-open")
    .addEventListener("click", () => {
        if (running && !paused) togglePause();

        renderHighscores();
        highscoreModal.hidden = false;

        document.getElementById("highscore-close").focus();
    });

document.getElementById("highscore-close")
    .addEventListener("click", () => {
        highscoreModal.hidden = true;
    });

highscoreModal.addEventListener("click", event => {
    if (event.target === highscoreModal) {
        highscoreModal.hidden = true;
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !highscoreModal.hidden) {
        highscoreModal.hidden = true;
    }
});

function showOverlay(title, message, button) {
    overlayState = { title, message, button };
    renderOverlayText();
    overlay.hidden = false;
}

function hideOverlay() {
    overlay.hidden = true;
}

function schedule() {
    clearTimeout(timer);
    if (running && !paused) timer = setTimeout(tick, delay());
}


/* iBasterisk Snake - Player Highscore */

const PLAYER_KEY = "ibasterisk-snake-player-v1";
const SCORES_KEY = "ibasterisk-snake-highscores-v1";

let currentPlayer = "";

function readHighscores() {
    try {
        const scores = JSON.parse(
            localStorage.getItem(SCORES_KEY) || "[]"
        );
        return Array.isArray(scores) ? scores : [];
    } catch (error) {
        return [];
    }
}

function savePlayerScore() {
    if (!currentPlayer || score <= 0) return;

    const scores = readHighscores();

    const existing = scores.findIndex(
        item => String(item.name).toLowerCase() ===
                currentPlayer.toLowerCase()
    );

    if (existing !== -1) {
        if (Number(scores[existing].score) >= score) return;
        scores[existing].score = score;
    } else {
        scores.push({
            name: currentPlayer,
            score: score
        });
    }

    scores.sort((a, b) => b.score - a.score);

    try {
        localStorage.setItem(
            SCORES_KEY,
            JSON.stringify(scores.slice(0, 10))
        );
    } catch (error) {
        console.warn("Highscore save failed:", error);
    }

    renderHighscores();
}

function renderHighscores() {
    const list = document.getElementById("highscore-list");
    list.replaceChildren();

    const scores = readHighscores();

    if (scores.length === 0) {
        const li = document.createElement("li");
        li.textContent = translateText("Zatiaľ žiadne výsledky");
        list.appendChild(li);
        return;
    }

    scores.forEach(item => {
        const li = document.createElement("li");
        const points = document.createElement("span");

        li.appendChild(document.createTextNode(item.name));
        points.textContent = item.score;

        li.appendChild(points);
        list.appendChild(li);
    });
}

function requestPlayerName() {
    if (running && !paused) togglePause();
    const modal = document.getElementById("player-modal");
    const input = document.getElementById("player-input");
    const error = document.getElementById("player-error");

    try {
        input.value = currentPlayer ||
            localStorage.getItem(PLAYER_KEY) || "";
    } catch (storageError) {
        input.value = currentPlayer;
    }

    error.textContent = "";
    modal.hidden = false;
    input.focus();
}

function confirmPlayer() {
    const input = document.getElementById("player-input");
    const error = document.getElementById("player-error");
    const name = input.value.trim().slice(0, 30);

    if (!name) {
        error.textContent = translateText("Zadaj svoje meno.");
        return;
    }

    currentPlayer = name;

    try {
        localStorage.setItem(PLAYER_KEY, name);
    } catch (storageError) {
        console.warn("Player name save failed:", storageError);
    }

    document.getElementById("player-modal").hidden = true;
    startGame();
}

document.getElementById("player-confirm")
    .addEventListener("click", confirmPlayer);

document.getElementById("player-cancel")
    .addEventListener("click", () => {
        document.getElementById("player-modal").hidden = true;
    });

document.getElementById("player-input")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") confirmPlayer();
        if (event.key === "Escape") {
            document.getElementById("player-modal").hidden = true;
        }
    });


function startGame() {
    resetGame();
    running = true;
    hideOverlay();
    schedule();
}

function endGame(won = false) {
    running = false;
    clearTimeout(timer);

    showOverlay(
        won ? "VÝHRA!" : "KONIEC HRY",
        "Dosiahnuté skóre: " + score,
        "▶ HRAŤ ZNOVA"
    );
}

function setDirection(name) {
    if (!running || paused || !canTurn) return;

    const requested = directions[name];
    if (!requested) return;

    if (
        requested.x === -direction.x &&
        requested.y === -direction.y
    ) return;

    nextDirection = requested;
    canTurn = false;
}

function tick() {
    if (!running || paused) return;

    direction = nextDirection;
    canTurn = true;

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    const eating = food &&
        head.x === food.x &&
        head.y === food.y;

    const body = eating ? snake : snake.slice(0, -1);

    const collision =
        head.x < 0 || head.x >= COUNT ||
        head.y < 0 || head.y >= COUNT ||
        body.some(part => part.x === head.x && part.y === head.y);

    if (collision) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eating) {
        score += 10;
        savePlayerScore();

        if (score > best) {
            best = score;
            try {
                localStorage.setItem(BEST_KEY, String(best));
            } catch (error) {
                console.warn("Rekord sa nepodarilo ulozit.", error);
            }
        }

        food = randomFood();
        updateStats();

        if (!food) {
            draw();
            endGame(true);
            return;
        }
    } else {
        snake.pop();
    }

    draw();
    schedule();
}

function draw() {
    ctx.fillStyle = "#050a10";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#112333";
    ctx.lineWidth = 1;

    for (let i = 0; i <= COUNT; i++) {
        const pos = i * CELL;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, canvas.height);
        ctx.moveTo(0, pos);
        ctx.lineTo(canvas.width, pos);
        ctx.stroke();
    }

    if (food) {
        ctx.fillStyle = "#ff476f";
        ctx.shadowColor = "#ff476f";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(
            food.x * CELL + CELL / 2,
            food.y * CELL + CELL / 2,
            CELL * 0.36,
            0, Math.PI * 2
        );
        ctx.fill();
    }

    snake.forEach((part, i) => {
        ctx.fillStyle = i === 0 ? "#00ff88" : "#00c8a0";
        ctx.shadowColor = "#00ff88";
        ctx.shadowBlur = i === 0 ? 15 : 5;
        ctx.fillRect(
            part.x * CELL + 2,
            part.y * CELL + 2,
            CELL - 4,
            CELL - 4
        );
    });

    ctx.shadowBlur = 0;
}

function togglePause() {
    if (!running) return;

    paused = !paused;

    if (paused) {
        clearTimeout(timer);
        showOverlay("PAUZA", "Hra je pozastavená.", "▶ POKRAČOVAŤ");
    } else {
        hideOverlay();
        schedule();
    }
}

document.getElementById("start").addEventListener("click", () => {
    if (paused) togglePause();
    else requestPlayerName();
});

document.getElementById("restart").addEventListener("click", requestPlayerName);
document.getElementById("pause").addEventListener("click", togglePause);

document.querySelectorAll("[data-dir]").forEach(button => {
    button.addEventListener("click", () => setDirection(button.dataset.dir));
});

document.addEventListener("keydown", event => {

    // Pri pisani mena nesmie klavesnica ovladat hada.
    const target = event.target;

    if (
        target instanceof HTMLElement &&
        (
            target.matches("input, textarea, select") ||
            target.isContentEditable
        )
    ) {
        return;
    }

    // Ak je otvoreny dialog, herne klavesy ignorujeme.
    const playerModal = document.getElementById("player-modal");

    if (
        (playerModal && !playerModal.hidden) ||
        (highscoreModal && !highscoreModal.hidden)
    ) {
        return;
    }

    const keys = {
        ArrowUp: "up", KeyW: "up",
        ArrowDown: "down", KeyS: "down",
        ArrowLeft: "left", KeyA: "left",
        ArrowRight: "right", KeyD: "right"
    };

    if (keys[event.code]) {
        event.preventDefault();
        setDirection(keys[event.code]);
    } else if (event.code === "Space") {
        event.preventDefault();
        togglePause();
    }
});

let touchStart = null;

canvas.addEventListener("touchstart", event => {
    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });

canvas.addEventListener("touchend", event => {
    if (!touchStart) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;

    setDirection(
        Math.abs(dx) > Math.abs(dy)
            ? (dx > 0 ? "right" : "left")
            : (dy > 0 ? "down" : "up")
    );
}, { passive: true });

resetGame();
showOverlay("SNAKE", "Zbieraj jedlo a vyhýbaj sa stenám.", "▶ SPUSTIŤ HRU");

renderHighscores();

applyLanguage();
