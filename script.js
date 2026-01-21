const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function toggleOpen() {
  envelope.classList.toggle("open");
  const isOpen = envelope.classList.contains("open");
  letter.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) showToast("✨ Abriste la carta detrás de la puerta secreta…");
}

envelope.addEventListener("click", toggleOpen);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleOpen();
  }
});

yesBtn.addEventListener("click", () => {
  showToast("💙 Ella dijo SÍ (aunque sea en código). ¡Feliz San Valentín!");
  confettiBurst();
});

function moveNoButton() {
  const container = noBtn.closest(".choices");
  const rect = container.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = rect.width - btnRect.width - padding * 2;
  const maxY = rect.height - btnRect.height - padding * 2;

  const x = padding + Math.random() * Math.max(0, maxX);
  const y = padding + Math.random() * Math.max(0, maxY);

  noBtn.style.position = "relative";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  showToast("😄 Ese 'No' se escondió...");
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

/* Confetti simple sin librerías */
function confettiBurst() {
  const count = 120;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.style.position = "fixed";
    p.style.left = (window.innerWidth / 2) + "px";
    p.style.top = (window.innerHeight * 0.70) + "px";
    p.style.width = "8px";
    p.style.height = "8px";
    p.style.borderRadius = "2px";
    p.style.background = `hsl(${Math.floor(Math.random() * 360)}, 90%, 65%)`;
    p.style.opacity = "0.9";
    p.style.transform = "translate(-50%, -50%)";
    p.style.pointerEvents = "none";
    p.style.zIndex = "9999";

    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 7;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed - (6 + Math.random() * 5);

    let x = 0, y = 0;
    let life = 0;
    const gravity = 0.22 + Math.random() * 0.06;

    function tick() {
      life++;
      x += vx;
      y += vy + gravity * life;
      p.style.transform = `translate(${x}px, ${y}px) rotate(${life * 8}deg)`;
      p.style.opacity = String(Math.max(0, 1 - life / 80));
      if (life < 80) requestAnimationFrame(tick);
      else p.remove();
    }

    requestAnimationFrame(tick);
    frag.appendChild(p);
  }

  document.body.appendChild(frag);
}
