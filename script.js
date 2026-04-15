// --- HORLOGE ---
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('digital-clock').innerText = timeString;
}
setInterval(updateClock, 1000);
updateClock();

// --- TRADUCTIONS ---
const translations = {
    fr: { navJeux: "Jeux", navSettings: "Paramètres", labelTheme: "Thème", labelLang: "Langue", start: "Démarrer" },
    en: { navJeux: "Games", navSettings: "Settings", labelTheme: "Theme", labelLang: "Language", start: "Start" }
};

function changeLanguage() {
    const lang = document.getElementById('lang-select').value;
    const t = translations[lang];
    document.getElementById('nav-jeux').innerText = t.navJeux;
    document.getElementById('nav-settings').innerText = t.navSettings;
    document.getElementById('btn-start').innerText = t.start;
}

// --- NAVIGATION & THÈME ---
function showSection(id) {
    document.querySelectorAll('.content-section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}
function changeTheme() {
    const theme = document.getElementById('theme-select').value;
    document.documentElement.setAttribute('data-theme', theme);
}

// --- JEU SNAKE ---
const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");
const box = 20;
let snake, food, score, direction, gameInterval;
let highScore = 0;

function startGame() {
    clearInterval(gameInterval);
    snake = [{x: 10 * box, y: 10 * box}];
    score = 0;
    direction = "RIGHT";
    document.getElementById('score-val').innerText = score;
    spawnFood();
    gameInterval = setInterval(draw, 100);
}

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * 19 + 1) * box,
        y: Math.floor(Math.random() * 19 + 1) * box
    };
}

document.addEventListener("keydown", (e) => {
    if(e.keyCode == 37 && direction != "RIGHT") direction = "LEFT";
    else if(e.keyCode == 38 && direction != "DOWN") direction = "UP";
    else if(e.keyCode == 39 && direction != "LEFT") direction = "RIGHT";
    else if(e.keyCode == 40 && direction != "UP") direction = "DOWN";
});

function draw() {
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? accentColor : "#555";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = "white";
    ctx.fillRect(food.x, food.y, box, box);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction == "LEFT") snakeX -= box;
    if(direction == "UP") snakeY -= box;
    if(direction == "RIGHT") snakeX += box;
    if(direction == "DOWN") snakeY += box;

    if(snakeX == food.x && snakeY == food.y) {
        score++;
        document.getElementById('score-val').innerText = score;
        if(score > highScore) {
            highScore = score;
            document.getElementById('high-score-val').innerText = highScore;
        }
        spawnFood();
    } else {
        snake.pop();
    }

    let newHead = { x: snakeX, y: snakeY };

    if(snakeX < 0 || snakeY < 0 || snakeX >= canvas.width || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(gameInterval);
        alert("GAME OVER ! Score: " + score);
    }

    snake.unshift(newHead);
}

function collision(head, array) {
    for(let i = 0; i < array.length; i++) {
        if(head.x == array[i].x && head.y == array[i].y) return true;
    }
    return false;
}