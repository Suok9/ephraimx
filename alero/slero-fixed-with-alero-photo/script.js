
/* =================================
   BIRTHDAY DATE SETTINGS
================================= */

// December 19, 2026 at midnight Nigerian time
const birthdayDate = new Date("2026-12-19T00:00:00+01:00");

// Change to true temporarily to test the website.
const TEST_MODE = false;


/* =================================
   HTML ELEMENTS
================================= */

const giftScreen = document.getElementById("gift-screen");

const giftContainer = document.querySelector(".gift-container");

const openGiftButton = document.getElementById("open-gift");

const websiteContent = document.getElementById("website-content");

const birthdayAudio = document.getElementById("christmas-audio");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");


/* =================================
   BIRTHDAY COUNTDOWN
================================= */

function updateCountdown() {

    const now = new Date();

    const difference = birthdayDate.getTime() - now.getTime();

    if (TEST_MODE || difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        openGiftButton.disabled = false;

        openGiftButton.textContent = "Open Your Birthday Surprise 🎁";

        openGiftButton.classList.add("unlocked");

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    openGiftButton.disabled = true;
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =================================
   OPEN BIRTHDAY GIFT
================================= */

let giftOpened = false;

openGiftButton.addEventListener("click", async function () {

    if (giftOpened || openGiftButton.disabled) {
        return;
    }

    giftOpened = true;

    giftContainer.classList.add("opening");

    openGiftButton.textContent = "Opening Your Surprise...";

    // Play birthday music
    try {

        await birthdayAudio.play();

    } catch (error) {

        console.log("Music could not start:", error);

    }

    // Display the birthday website
    setTimeout(function () {

        giftScreen.classList.add("hidden");

        websiteContent.classList.add("visible");

        document.body.classList.remove("locked");

        // Start birthday celebrations
        startBalloonAnimation();

        launchConfetti();

    }, 1000);

});


/* =================================
   FLOATING BALLOONS
================================= */

const balloonContainer = document.getElementById(
    "reindeer-container"
);

const balloonColours = [
    "#f18ab8",
    "#c39bea",
    "#f5d47a",
    "#ffffff",
    "#d879b2",
    "#a78be0"
];

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    const randomPosition = Math.random() * 100;

    const randomColour = balloonColours[
        Math.floor(Math.random() * balloonColours.length)
    ];

    const randomDuration = Math.random() * 5 + 7;

    balloon.style.left = randomPosition + "%";

    balloon.style.background = randomColour;

    balloon.style.color = randomColour;

    balloon.style.animationDuration = randomDuration + "s";

    balloonContainer.appendChild(balloon);

    balloon.addEventListener("animationend", function () {

        balloon.remove();

    });

}

let balloonInterval;

function startBalloonAnimation() {

    // Create some balloons immediately
    for (let i = 0; i < 12; i++) {

        setTimeout(createBalloon, i * 250);

    }

    // Keep releasing balloons
    balloonInterval = setInterval(createBalloon, 900);

}


/* =================================
   CONFETTI ANIMATION
================================= */

const canvas = document.getElementById("snow-canvas");

const ctx = canvas.getContext("2d");

let confettiPieces = [];

let confettiAnimationRunning = false;

const confettiColours = [
    "#f18ab8",
    "#c39bea",
    "#f5d47a",
    "#ffffff",
    "#d879b2",
    "#a78be0"
];

function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

function createConfetti() {

    confettiPieces = [];

    for (let i = 0; i < 180; i++) {

        confettiPieces.push({

            x: Math.random() * canvas.width,

            y: Math.random() * -canvas.height,

            width: Math.random() * 8 + 4,

            height: Math.random() * 10 + 5,

            speed: Math.random() * 4 + 2,

            wind: Math.random() * 3 - 1.5,

            rotation: Math.random() * 360,

            rotationSpeed: Math.random() * 8 - 4,

            colour: confettiColours[
                Math.floor(Math.random() * confettiColours.length)
            ]

        });

    }

}

function drawConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    confettiPieces.forEach(function (piece) {

        ctx.save();

        ctx.translate(piece.x, piece.y);

        ctx.rotate(piece.rotation * Math.PI / 180);

        ctx.fillStyle = piece.colour;

        ctx.fillRect(
            -piece.width / 2,
            -piece.height / 2,
            piece.width,
            piece.height
        );

        ctx.restore();

        piece.y += piece.speed;

        piece.x += piece.wind;

        piece.rotation += piece.rotationSpeed;

    });

    confettiPieces = confettiPieces.filter(function (piece) {

        return piece.y < canvas.height + 30;

    });

    if (confettiPieces.length > 0) {

        requestAnimationFrame(drawConfetti);

    } else {

        confettiAnimationRunning = false;

    }

}

function launchConfetti() {

    if (confettiAnimationRunning) {
        return;
    }

    createConfetti();

    confettiAnimationRunning = true;

    drawConfetti();

}


/* =================================
   INITIALIZE CANVAS
================================= */

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
