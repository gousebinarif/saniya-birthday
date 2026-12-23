const $ = (selector) => document.querySelector(selector);

$("#year").textContent = new Date().getFullYear();

const toast = (message) => {
  const node = $("#toast");
  node.textContent = message;
  node.classList.add("show");
  window.setTimeout(() => node.classList.remove("show"), 2400);
};

function makeHearts(count = 18) {
  const symbols = ["♥", "♡", "✧", "·"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.bottom = `${8 + Math.random() * 20}%`;
    heart.style.fontSize = `${12 + Math.random() * 22}px`;
    heart.style.animationDelay = `${Math.random() * .45}s`;
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 2700);
  }
}

const cake = $(".cake-wrap");
const wishButton = $("#wishBtn");
function makeWish() {
  if (cake.classList.contains("blown")) {
    cake.classList.remove("blown");
    $(".wish-message").textContent = "Your candles are glowing again. Make another wish. 💗";
    wishButton.textContent = "Make a wish ✨";
    return;
  }
  cake.classList.add("blown");
  $(".wish-message").textContent = "Wish made! May every beautiful thing find its way to you my love, Saniya Gouse Maryam. 💗";
  wishButton.textContent = "Light the candles again";
  makeHearts(28);
}
cake.addEventListener("click", makeWish);
cake.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    makeWish();
  }
});
wishButton.addEventListener("click", makeWish);

$("#heartBtn").addEventListener("click", () => {
  makeHearts(45);
  toast("A little more love, sent just for you, Saniya Gouse Maryam. ♥");
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.setAttribute("tabindex", "-1");
  });
});
