let highScore = localStorage.getItem("highScore") || 0;

document.addEventListener("click", unlockSound, { once: true });
document.addEventListener("keydown", unlockSound, { once: true });

function unlockSound() {
    let testAudio = new Audio("sounds/red.mp3");
    testAudio.play();
}


let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let colors = ["red", "green", "yellow", "blue"];

let h2 = document.querySelector("h2");

/* ---------- GAME START ---------- */
document.addEventListener("keydown", function () {
    if (!started) {
        started = true;
        h2.innerHTML = `Level ${level}<br><small>High Score: ${highScore}</small>`;
        levelUp();
    }
});

/* ---------- FLASH FUNCTIONS ---------- */
function gameFlash(btn) {
    btn.classList.add("gameFlash");
    let color = btn.getAttribute("id");
    playSound(color);

    setTimeout(() => {
        btn.classList.remove("gameFlash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");

    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, 250);
}

/* ---------- LEVEL UP ---------- */
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    h2.innerHTML = `Level ${level}<br><small>High Score: ${highScore}</small>`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = colors[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    gameFlash(randBtn);
}

/* ---------- CHECK ANSWER ---------- */
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        playSound("wrong");
        let score = level-1;
        if (score > highScore){
            highScore = score;
            localStorage.setItem("highScore",highScore);
        }

        //h2.innerHTML = `Game Over! <b>Your Score: ${level - 1}</b><br>Press any key to restart.`;
        h2.innerHTML = `
        Game Over! <br>
        <b>Your Score: ${score}</b><br>
        <b>Highest Score: ${highScore}</b><br>
        Press any key to restart`;

        document.querySelector("body").style.background = "red"
        setTimeout (function () {
           document.querySelector("body").style.background = "white" 
        }, 250)
        reset();
    }
}

/* ---------- BUTTON PRESS ---------- */
function btnPress() {
    if (!started) return;

    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    playSound(userColor);

    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

/* ---------- EVENT LISTENERS ---------- */
let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

/* ---------- RESET ---------- */
function reset() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}

/* ---------- SOUND ---------- */
function playSound(color) {
    let audio = new Audio(`sounds/${color}.mp3`);
    audio.currentTime = 0;
    audio.play();
}
