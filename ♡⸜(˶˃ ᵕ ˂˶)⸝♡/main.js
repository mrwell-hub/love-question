const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const text = document.getElementById("text");
const card = document.querySelector(".card");

noBtn.addEventListener("mouseenter", () => {
    const rect = card.getBoundingClientRect();
    const maxX = rect.width - noBtn.offsetWidth;
    const maxY = rect.height - noBtn.offsetHeight;

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
});

yesBtn.addEventListener("click", () => {
    text.innerText = "Men ham ❤️";

    shoot("left");
    shoot("right");
});

function shoot(side) {
    const s = document.createElement("div");
    s.className = "launcher " + side;
    document.body.appendChild(s);

    setTimeout(() => s.remove(), 1300);
}