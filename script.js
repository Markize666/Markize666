// Game Elements
const startScreen = document.getElementById('start-screen');
const playScreen = document.getElementById('play-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const replayBtn = document.getElementById('replay-btn');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const finalScoreDisplay = document.getElementById('final-score');
const gameArea = document.getElementById('game-area');

// Game State
let score = 0;
let timeLeft = 30;
let gameInterval;
let starInterval;
let isPlaying = false;

// Settings
const GAME_DURATION = 30;
const STAR_SPAWN_RATE = 800; // ms

// Event Listeners
startBtn.addEventListener('click', startGame);
replayBtn.addEventListener('click', startGame);

function startGame() {
    // Reset state
    score = 0;
    timeLeft = GAME_DURATION;
    isPlaying = true;
    updateHUD();

    // Clear area
    gameArea.innerHTML = '';

    // UI Transitions
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    playScreen.classList.remove('hidden');

    // Start timers
    gameInterval = setInterval(updateTime, 1000);
    spawnStar(); // Spawn first star immediately
    starInterval = setInterval(spawnStar, STAR_SPAWN_RATE);
}

function updateTime() {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

function updateHUD() {
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
}

function endGame() {
    isPlaying = false;
    clearInterval(gameInterval);
    clearInterval(starInterval);

    // Clear remaining stars to prevent clicks
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => star.remove());

    // UI Transitions
    playScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    finalScoreDisplay.textContent = score;
}

function spawnStar() {
    if (!isPlaying) return;

    const star = document.createElement('div');
    star.classList.add('star');

    // Star size is fixed at 40px in CSS
    const starSize = 40;

    // Get area dimensions safely
    const areaWidth = gameArea.clientWidth;
    const areaHeight = gameArea.clientHeight;

    if(areaWidth === 0 || areaHeight === 0) return; // Prevent spawning if not fully rendered

    // Calculate max positions to stay within bounds
    const maxX = areaWidth - starSize;
    const maxY = areaHeight - starSize;

    // Random position
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    star.style.left = `${randomX}px`;
    star.style.top = `${randomY}px`;

    // Interaction handling (support both touch and click)
    // Use touchstart for immediate response on mobile, click as fallback
    let touched = false;

    const catchStar = (e) => {
        e.preventDefault(); // Prevent default touch behavior (scrolling/zoom)
        if (touched) return; // Prevent multiple triggers
        touched = true;

        score++;
        scoreDisplay.textContent = score;

        star.classList.add('disappear');
        // Remove element after animation finishes
        setTimeout(() => {
            if(star.parentElement) {
                star.remove();
            }
        }, 300);
    };

    star.addEventListener('touchstart', catchStar, {passive: false});
    star.addEventListener('mousedown', catchStar);

    gameArea.appendChild(star);

    // Optional: make stars disappear after some time to increase difficulty
    setTimeout(() => {
        if (star.parentElement && !touched) {
            star.classList.add('disappear');
            setTimeout(() => {
                if(star.parentElement) star.remove();
            }, 300);
        }
    }, 2000 + Math.random() * 1500); // Disappear after 2-3.5s
}
