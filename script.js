
const birthday = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = birthday - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "<h2>It's Birthday Time! 🎂💚</h2>";

        document.querySelector(".message").innerHTML =
            "Happy Birthday! Make this day magical! ✨";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

function showLetter() {
    document.querySelector(".container").style.display = "none";
    document.getElementById("letterPage").style.display = "flex";
}

function hideLetter() {
    document.querySelector(".container").style.display = "block";
    document.getElementById("letterPage").style.display = "none";
}

function openLetter() {
    document.getElementById("letterContent").style.display = "block";
    document.querySelector(".open-letter-btn").style.display = "none";
}
const wishes = [
    "Nuvvu epudu smile cheyalii 🌷",
    "You deserve all the happiness in the world! 💚",
    "Neku evaru una lekapoyina nenu una PROMISE ✨",
    "Keep shining and spreading happiness! 🌟",
    "Nenu life long netho unta, nenu happy ga unchutha 🎀",
    "Never stop believing in yourself! 🍀",
    "Loveee uuuuu kannnaaa ♡",
    "Nathoney undali neku verey option ledhu!! 🌸"
];

function showWish() {
    const randomIndex = Math.floor(Math.random() * wishes.length);
    document.getElementById("wishText").textContent = wishes[randomIndex];
}
function showWishJar() {
    document.getElementById("wishPage").style.display = "flex";
}

function hideWishJar() {
    document.getElementById("wishPage").style.display = "none";
}