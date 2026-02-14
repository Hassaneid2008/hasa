const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const loveSection = document.getElementById("loveSection");
const questionButtons = document.getElementById("questionButtons");

function moveNoButton() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const padding = 20;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", () => {
    questionButtons.style.display = "none";
    loveSection.classList.remove("hidden");
    launchConfetti();
});

function launchConfetti() {
    for (let i = 0; i < 120; i++) {
        const particle = document.createElement("div");
        particle.style.position = "fixed";
        particle.style.width = "6px";
        particle.style.height = "6px";
        particle.style.background = `hsl(${Math.random()*360}, 100%, 60%)`;
        particle.style.top = "50%";
        particle.style.left = "50%";
        particle.style.borderRadius = "50%";
        document.body.appendChild(particle);

        const x = (Math.random() - 0.5) * 800;
        const y = (Math.random() - 0.5) * 800;

        particle.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 1200,
            easing: "ease-out"
        });

        setTimeout(() => particle.remove(), 1200);
    }
}

function goTo(page) {
    document.body.style.opacity = 0;
    setTimeout(() => {
        window.location.href = page;
    }, 400);
}

