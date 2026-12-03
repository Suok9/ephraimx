
/* =================================
   CHRISTMAS TIME LOCK
================================= */

const giftScreen = document.getElementById("gift-screen");
const openGiftButton = document.getElementById("open-gift");
const countdown = document.getElementById("christmas-countdown");
const websiteContent = document.getElementById("website-content");
const christmasAudio = document.getElementById("christmas-audio");

const christmasDate = new Date("2026-12-24T23:00:00Z");

let giftOpened = false;

function checkChristmasUnlock() {

    if (giftOpened) return;

    const now = new Date();
    const remaining = christmasDate.getTime() - now.getTime();

    if (remaining <= 0) {

        countdown.textContent = "Merry Christmas!";

        openGiftButton.disabled = false;
        openGiftButton.textContent = "OPEN PRESENT 🎁";
        openGiftButton.classList.add("unlocked");

        return;
    }

    const days = Math.floor(
        remaining / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (remaining / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (remaining / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (remaining / 1000) % 60
    );

    countdown.textContent =
        `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;

    openGiftButton.disabled = true;
    openGiftButton.textContent = "LOCKED 🎁";
}

checkChristmasUnlock();

const countdownInterval = setInterval(
    checkChristmasUnlock,
    1000
);


/* =================================
   OPEN THE CHRISTMAS PRESENT
================================= */

openGiftButton.addEventListener("click", async function () {

    if (openGiftButton.disabled || giftOpened) {
        return;
    }

    giftOpened = true;

    clearInterval(countdownInterval);

    openGiftButton.disabled = true;

    giftScreen.classList.add("opening");

    // Start the Christmas music.
    try {

        await christmasAudio.play();

    } catch (error) {

        console.error("Music playback failed:", error);

    }

    // Reveal the website.
    setTimeout(function () {

        websiteContent.classList.add("visible");

        giftScreen.classList.add("hidden");

        document.body.classList.remove("locked");

        startSleighAnimation();

    }, 1000);

});


/* =================================
   SLEIGH ANIMATION
================================= */

/* =================================
   REINDEER ANIMATION
================================= */

const reindeerContainer = document.getElementById(
    "reindeer-container"
);

let reindeerDirection = true;

function createReindeerGroup() {
    
    const group = document.createElement("div");
    
    group.classList.add(
        "reindeer-group",
        reindeerDirection ? "left-to-right" : "right-to-left"
    );
    
    const randomHeight = Math.floor(
        Math.random() * 65 + 10
    );
    
    group.style.top = randomHeight + "%";
    
    group.innerHTML = `
        <span>🦌 🦌 🦌 🦌</span>
        <span>🛷</span>
        <span>✨ ✨</span>
    `;
    
    reindeerContainer.appendChild(group);
    
    reindeerDirection = !reindeerDirection;
    
    group.addEventListener("animationend", function() {
        group.remove();
    });
    
}

let reindeerInterval;

function startSleighAnimation() {
    
    createReindeerGroup();
    
    reindeerInterval = setInterval(
        createReindeerGroup,
        2000
    );
    
}


/* =================================
   ANIMATED SNOWFALL
================================= */

const canvas = document.getElementById("snowfall");
const ctx = canvas.getContext("2d");

let snowflakes = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


function createSnowflakes() {

    snowflakes = [];

    const amount = Math.min(
        150,
        Math.floor(window.innerWidth / 7)
    );

    for (let i = 0; i < amount; i++) {

        snowflakes.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            radius: Math.random() * 3 + 1,

            speed: Math.random() * 1.5 + 0.5,

            wind: Math.random() * 0.8 - 0.4

        });

    }

}

createSnowflakes();


function animateSnowfall() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "rgba(255,255,255,0.85)";

    ctx.beginPath();

    snowflakes.forEach(function (snow) {

        ctx.moveTo(snow.x, snow.y);

        ctx.arc(
            snow.x,
            snow.y,
            snow.radius,
            0,
            Math.PI * 2
        );

        snow.y += snow.speed;
        snow.x += snow.wind;

        if (snow.y > canvas.height) {

            snow.y = -5;
            snow.x = Math.random() * canvas.width;

        }

        if (snow.x > canvas.width) {
            snow.x = 0;
        }

        if (snow.x < 0) {
            snow.x = canvas.width;
        }

    });

    ctx.fill();

    requestAnimationFrame(animateSnowfall);

}

animateSnowfall();
