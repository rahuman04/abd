const hearts = document.getElementById("hearts");
const confetti = document.getElementById("confetti");
const sparkles = document.getElementById("sparkles");
const nameRain = document.getElementById("namerain");
const card = document.getElementById("card");
const proposal = document.getElementById("proposal");

const name = "Safrin Kutty"; // ❤️ change name here

// Floating hearts
for (let i = 0; i < 30; i++) {
  const h = document.createElement("span");
  h.innerText = ["❤️","💕","💖","💗"][Math.floor(Math.random()*4)];
  h.style.left = Math.random() * 100 + "%";
  h.style.top = Math.random() * 100 + "%";
  h.style.fontSize = (Math.random()*25 + 15) + "px";
  hearts.appendChild(h);
}

function openProposal() {
  card.classList.add("hidden");
  proposal.classList.remove("hidden");
}

function back() {
  proposal.classList.add("hidden");
  card.classList.remove("hidden");
}

function yesClick() {
  createConfetti();
  createSparkles();
  createNameRainBurst();
  alert("Happy Valentine's Day 💖 " + name);
}

// 🎉 Burst effects on YES
function createConfetti() {
  for (let i = 0; i < 30; i++) {
    const c = document.createElement("div");
    c.innerText = ["🎉","💕","💘","✨","💖"][Math.floor(Math.random()*5)];
    c.className = "animate-confetti";
    c.style.left = Math.random() * 100 + "%";
    confetti.appendChild(c);
    setTimeout(() => c.remove(), 3000);
  }
}

function createSparkles() {
  for (let i = 0; i < 15; i++) {
    const s = document.createElement("div");
    s.innerText = "✨";
    s.className = "animate-sparkle";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    sparkles.appendChild(s);
    setTimeout(() => s.remove(), 2000);
  }
}

// 🌧️ One-time burst of name rain (on Yes)
function createNameRainBurst() {
  for (let i = 0; i < 20; i++) {
    spawnNameDrop();
  }
}

// 🌧️ Continuous name rain (ALWAYS running)
function spawnNameDrop() {
  const n = document.createElement("div");
  n.innerText = name;
  n.className = "animate-namerain";
  n.style.left = Math.random() * 100 + "%";
  n.style.fontSize = (Math.random() * 18 + 12) + "px";
  nameRain.appendChild(n);

  setTimeout(() => n.remove(), 4500);
}

// Start continuous rain
setInterval(spawnNameDrop, 500);  // every 0.5 second new name drops
