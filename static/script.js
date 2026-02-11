const steps = [
    {
        text: "Quiero decirte algo antes de hacerte una pregunta 💭",
        image: "/static/photos/sticker2.png"
    },
    {
        text: "Eres mi lugar seguro 💖",
        image: "/static/photos/sticker3.png"
    },
    {
        text: "Te elijo todos los días ✨",
        image: "/static/photos/sticker1.png"
    },
    {
        text: "Mi parte favorita del día es hablar contigo 🌸",
        image: "/static/photos/sticker4.png"
    }
];

let current = 0;

const textEl = document.getElementById("text");
const imgEl = document.getElementById("stepImage");
const nextBtn = document.getElementById("nextBtn");
const question = document.getElementById("question");

function showStep(index) {
    textEl.textContent = steps[index].text;

    imgEl.src = steps[index].image;
    imgEl.classList.remove("hidden");
    imgEl.classList.add("show");
}

showStep(current); // muestra el primer paso

nextBtn.addEventListener("click", () => {
    current++;

    if (current < steps.length) {
        showStep(current);
    } else {
        nextBtn.style.display = "none";
        imgEl.style.display = "none";
        question.classList.remove("hidden");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const noBtn = document.getElementById("noBtn");

    if (!noBtn) return;

    function moveButton() {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    }

    // PC
    noBtn.addEventListener("mouseenter", moveButton);

    // MÓVIL
    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault(); // evita que lo toquen
        moveButton();
    });
});


document.addEventListener("DOMContentLoaded", function () {

    const heartsContainer = document.getElementById("hearts-container");
    if (!heartsContainer) return;

    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (5 + Math.random() * 5) + "s";
        heart.style.fontSize = (12 + Math.random() * 10) + "px";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }

    setInterval(createHeart, 900);

});




