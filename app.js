const sparkles = document.querySelector(".sparkles");
const replayBtn = document.querySelector("#replayBtn");

function burstSparkles() {
  const burst = document.createElement("div");
  burst.className = "burst";
  document.body.appendChild(burst);

  for (let i = 0; i < 34; i += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 34;
    const distance = 80 + Math.random() * 160;
    piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    piece.style.animationDelay = `${Math.random() * 0.18}s`;
    burst.appendChild(piece);
  }

  setTimeout(() => burst.remove(), 1700);
}

function addInteractiveTilt() {
  const card = document.querySelector(".title-card");
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    card.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
  });
  window.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}

replayBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector(".stage").style.animation = "none";
  document.querySelector(".title-card").style.animation = "none";
  requestAnimationFrame(() => {
    document.querySelector(".stage").style.animation = "";
    document.querySelector(".title-card").style.animation = "";
    burstSparkles();
  });
});

window.addEventListener("load", () => {
  addInteractiveTilt();
  setTimeout(burstSparkles, 900);
});

const style = document.createElement("style");
style.textContent = `
  .burst {
    position: fixed;
    left: 50%;
    top: 48%;
    width: 1px;
    height: 1px;
    z-index: 9;
    pointer-events: none;
  }
  .burst span {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #d7b56d;
    box-shadow: 0 0 18px rgba(215, 181, 109, 0.9);
    animation: burst 1.35s ease-out forwards;
  }
  @keyframes burst {
    0% { opacity: 0; transform: translate(0, 0) scale(0.2); }
    18% { opacity: 1; }
    100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(0); }
  }
`;
document.head.appendChild(style);
