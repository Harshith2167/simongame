let gameSeq = [];
let userSeq = [];
let started = false;
let btns = ["red", "green", "blue", "yellow"];
let level = 0;

document.addEventListener("keypress", function() {
    if (!started) {
        console.log("Game started");
        started = true;
        levelup();
    }
});

function gameflash(btn) {
    btn.classList.add('flash');
    setTimeout(function () {
        btn.classList.remove('flash');
    }, 250);
}

function userflash(btn) {
    btn.classList.add('userflash');
    setTimeout(function () {
        btn.classList.remove('userflash');
    }, 250);
}

function levelup() {
    let h2 = document.querySelector("h2");
    level++;
    h2.innerText = "Level " + level;
    let random = Math.floor(Math.random() * 4);  // Fixed range to 4, so the random number is between 0 and 3
    let randomColor = btns[random];
    let rand = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);

    gameflash(rand);
}

function btnpress() {
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("class").split(' ')[1];  // Get the color from class (e.g., "red", "green", etc.)
    userSeq.push(usercolor);
    check(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

function check() {
    let index = userSeq.length - 1;
    if (userSeq[index] === gameSeq[index]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(function () {
                levelup();
                userSeq = [];
            }, 1000);
        }
    } else {
        let h2 = document.querySelector("h2");
        h2.innerHTML = `Game Over! Your score was <b>${level}</b>. Press any key to restart.`;

        // Change background color to red (game over effect)
        let body = document.querySelector("body");
        body.style.backgroundColor = "red";
        setTimeout(function () {
            body.style.backgroundColor = ""; // Reset background color
            body.style.color = ""; // Reset text color
        }, 1000);

        // Add game over class for extra styling (optional)
        body.classList.add("gameover");
        setTimeout(function () {
            body.classList.remove("gameover");
        }, 1000);

        // Reset game state to allow restart
        gameSeq = [];
        userSeq = [];
        level = 0;
        started = false;

        // Add an event listener to restart the game when a key is pressed
        document.addEventListener("keypress", restartGame);
    }
}

function restartGame() {
    // Remove the event listener so it doesn't trigger multiple times
    document.removeEventListener("keypress", restartGame);

    // Reset UI elements
    let h2 = document.querySelector("h2");
    h2.innerText = "Press any key to start the game";

    // Restart the game state
    gameSeq = [];
    userSeq = [];
    level = 0;
    started = false;

    // Reset any other UI or game states
    let body = document.querySelector("body");
    body.style.backgroundColor = "";
    body.style.color = "";

    // Allow the game to start again when a key is pressed
    document.addEventListener("keypress", function () {
        if (!started) {
            console.log("Game started");
            started = true;
            levelup();
        }
    });
}
