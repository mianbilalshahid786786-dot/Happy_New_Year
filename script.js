// Saara text, quotes aur wishes sirf yahan se edit karein:
const CONFIG = {
  eyebrow: "A LITTLE SOMETHING FOR YOU, MY FRIEND",
  introHeading: "Happy New Year 2027",
  introSub1: "Naya saal, nayi umeedein, aur nayi shuruat...",
  introSub2: "Aaj ka din celebration ke liye hai — dosti ke naam.",
  badgeImage: "./badge.png",

  balloonHeading: "Pop the 4 New Year Wishes",
  balloonSub: "Har balloon ke peeche 2027 ke liye ek dua chhupi hai.",
  balloons: [
    { label: "Wish 01", wish: "Naya saal sehat aur sukoon lekar aaye. ✨" },
    { label: "Wish 02", wish: "Tumhare saare khwab poore hon. 🌟" },
    { label: "Wish 03", wish: "Har qadam par kamyabi tumhara saath de. 🏆" },
    { label: "Wish 04", wish: "Khushiyan hamesha tumhare ird-gird rahein. Ameen! 💛" }
  ],

  candleHeading: "2027 ke liye ek achi si wish mango",
  blowBtnText: "Wish mango aur phoonk maro",
  wishLockedMsg: "Wish lock ho gayi ✨ Ab next par click karein.",

  memoriesHeading: "Memories",
  memories: [
    { src: "./photo1.jpg", caption: "Woh lamhe jo hamesha yaad rahenge." },
    { src: "./photo2.jpg", caption: "Bina wajah wali hansi aur best vibes." },
    { src: "./photo3.jpg", caption: "Har mushkil waqt mein sacha saath." },
    { src: "./photo4.jpg", caption: "Naye saal mein aur bhi achi yaadein banani hain." }
  ],

  letterPill: "✨ A Letter For My Friend ✨",
  envelopeHeading: "\"New Year Message For You\"",
  letterTitle: "Happy New Year, Friend ✨",
  letterBody:
    "Tumhari dosti ne meri life mein bohot sukoon aur achi yaadein shamil ki hain. Dua hai ke yeh naya saal 2027 tumhare liye behtareen sehat, kamyabi, aur woh saari khushiyan lekar aaye jin ke tum haqdar ho. Hamesha aise hi muskurate rehna.",
  letterSign: "— Your Friend ✨",

  duaEyebrow: "05 • DUA",
  duaHeading: "For Every Tomorrow",
  duaBody:
    "Har subah nayi umeed laye, har shaam sukoon de, aur naye saal ka har din pehle se behtar ho.",

  reminderEyebrow: "06 • REMINDER",
  reminderHeading: "Never Forget",
  reminderBody:
    "Achi dosti sab se bari naimat hoti hai — shukriya hamesha saath dene ke liye, friend. 💛",

  finaleEyebrow: "07 • FINALE",
  finaleHeading: "Cheers to 2027, Friend ✨",
  finaleSub: "Jab bhi dil kare, phir se open kar lena."
};

const screens = [...document.querySelectorAll(".screen")];
const stepStrip = document.getElementById("stepStrip");
const bgMusic = document.getElementById("bgMusic");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioLabel = document.getElementById("audioLabel");

let currentStep = 0;
let poppedCount = 0;
let photoIndex = 0;

// Hydrate all text from CONFIG
document.getElementById("eyebrowText").textContent = CONFIG.eyebrow;
document.getElementById("introHeading").textContent = CONFIG.introHeading;
document.getElementById("introSub1").textContent = CONFIG.introSub1;
document.getElementById("introSub2").textContent = CONFIG.introSub2;

document.getElementById("balloonHeading").textContent = CONFIG.balloonHeading;
document.getElementById("balloonSub").textContent = CONFIG.balloonSub;

document.getElementById("candleHeading").textContent = CONFIG.candleHeading;
document.getElementById("blowBtn").textContent = CONFIG.blowBtnText;

document.getElementById("memoriesHeading").textContent = CONFIG.memoriesHeading;

document.getElementById("letterPill").textContent = CONFIG.letterPill;
document.getElementById("envelopeHeading").textContent = CONFIG.envelopeHeading;
document.getElementById("letterTitle").textContent = CONFIG.letterTitle;
document.getElementById("letterBody").textContent = CONFIG.letterBody;
document.getElementById("letterSign").textContent = CONFIG.letterSign;

document.getElementById("duaEyebrow").textContent = CONFIG.duaEyebrow;
document.getElementById("duaHeading").textContent = CONFIG.duaHeading;
document.getElementById("duaBody").textContent = CONFIG.duaBody;

document.getElementById("reminderEyebrow").textContent = CONFIG.reminderEyebrow;
document.getElementById("reminderHeading").textContent = CONFIG.reminderHeading;
document.getElementById("reminderBody").textContent = CONFIG.reminderBody;

document.getElementById("finaleEyebrow").textContent = CONFIG.finaleEyebrow;
document.getElementById("finaleHeading").textContent = CONFIG.finaleHeading;
document.getElementById("finaleSub").textContent = CONFIG.finaleSub;

// Optional badge image (falls back cleanly to 2027 SVG if missing)
const badgeCircle = document.querySelector(".badge-circle");
const badgeImg = document.getElementById("badgeImg");
badgeImg.onload = () => badgeCircle.classList.add("has-img");
badgeImg.onerror = () => badgeCircle.classList.remove("has-img");
badgeImg.src = CONFIG.badgeImage;

// Build top step pills 00 .. 07
const stepPills = screens.map((_, idx) => {
  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "step-pill";
  pill.textContent = String(idx).padStart(2, "0");
  pill.addEventListener("click", () => goToStep(idx));
  stepStrip.appendChild(pill);
  return pill;
});

function goToStep(step) {
  currentStep = Math.max(0, Math.min(screens.length - 1, step));
  screens.forEach((s, i) => s.classList.toggle("active", i === currentStep));
  stepPills.forEach((p, i) => p.classList.toggle("active", i === currentStep));
}
goToStep(0);

// Audio controls
function syncAudioUI() {
  const playing = bgMusic && !bgMusic.paused;
  audioToggleBtn.classList.toggle("playing", playing);
  audioLabel.textContent = playing ? "Music playing" : "Music paused";
}

if (bgMusic) {
  bgMusic.addEventListener("error", () => {
    audioLabel.textContent = "music.mp3 not found in ./";
  });
  bgMusic.addEventListener("play", syncAudioUI);
  bgMusic.addEventListener("pause", syncAudioUI);
}

async function toggleMusic(forcePlay = false) {
  if (!bgMusic) return;
  try {
    if (forcePlay || bgMusic.paused) {
      await bgMusic.play();
    } else {
      bgMusic.pause();
    }
  } catch (_) {
    audioLabel.textContent = "Tap music button or check ./music.mp3";
  }
  syncAudioUI();
}

document.getElementById("startBtn").addEventListener("click", async () => {
  await toggleMusic(true);
  goToStep(1);
});
audioToggleBtn.addEventListener("click", () => toggleMusic(false));

// 4 Balloons
const balloonGrid = document.getElementById("balloonGrid");
const balloonStatus = document.getElementById("balloonStatus");
const toCandleBtn = document.getElementById("toCandleBtn");

CONFIG.balloons.forEach((item) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "balloon";

  const shape = document.createElement("span");
  shape.className = "balloon-shape";
  shape.textContent = item.label;
  btn.appendChild(shape);

  btn.addEventListener("click", () => {
    if (btn.classList.contains("popped")) return;
    btn.classList.add("popped");
    shape.textContent = item.wish;
    poppedCount += 1;
    balloonStatus.textContent = `${poppedCount} / ${CONFIG.balloons.length} popped`;
    if (poppedCount === CONFIG.balloons.length) {
      toCandleBtn.disabled = false;
    }
  });

  balloonGrid.appendChild(btn);
});

// Candle
const flame = document.getElementById("flame");
const wishMsg = document.getElementById("wishMsg");
const toMemoriesBtn = document.getElementById("toMemoriesBtn");

document.getElementById("blowBtn").addEventListener("click", () => {
  flame.classList.add("out");
  wishMsg.textContent = CONFIG.wishLockedMsg;
  toMemoriesBtn.disabled = false;
});

// Memories with extension fallback
const memoryImg = document.getElementById("memoryImg");
const memoryCaption = document.getElementById("memoryCaption");
const photoCounter = document.getElementById("photoCounter");

function setImageWithFallback(baseSrc, captionText) {
  const cleanBase = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const candidates = [baseSrc, `${cleanBase}.png`, `${cleanBase}.jpeg`, `${cleanBase}.webp`];
  let i = 0;

  memoryImg.onerror = () => {
    i += 1;
    if (i < candidates.length) {
      memoryImg.src = candidates[i];
    } else {
      memoryImg.onerror = null;
      memoryCaption.textContent = `Image missing: ${baseSrc} (./ check karein)`;
    }
  };
  memoryImg.onload = () => {
    memoryCaption.textContent = captionText;
  };
  memoryImg.src = candidates[0];
}

function renderPhoto() {
  const item = CONFIG.memories[photoIndex];
  memoryCaption.textContent = item.caption;
  photoCounter.textContent = `${photoIndex + 1} / ${CONFIG.memories.length}`;
  setImageWithFallback(item.src, item.caption);
}
renderPhoto();

document.getElementById("prevPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex - 1 + CONFIG.memories.length) % CONFIG.memories.length;
  renderPhoto();
});
document.getElementById("nextPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex + 1) % CONFIG.memories.length;
  renderPhoto();
});

// Interactive Envelope (Step 04)
const envelopeStage = document.getElementById("envelopeStage");
const envelopeBtn = document.getElementById("envelopeBtn");
const letterCard = document.getElementById("letterCard");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");
let envelopeTimer = null;

function resetEnvelope() {
  clearTimeout(envelopeTimer);
  envelopeBtn.classList.remove("opening");
  envelopeStage.classList.remove("is-hidden");
  letterCard.classList.add("hidden-letter");
}

envelopeBtn.addEventListener("click", () => {
  if (envelopeBtn.classList.contains("opening")) return;
  envelopeBtn.classList.add("opening");
  envelopeTimer = setTimeout(() => {
    envelopeStage.classList.add("is-hidden");
    letterCard.classList.remove("hidden-letter");
  }, 520);
});

closeEnvelopeBtn.addEventListener("click", resetEnvelope);

// Navigation
document.querySelectorAll(".prev-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(currentStep - 1));
});
document.querySelectorAll(".next-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(currentStep + 1));
});

// Replay
document.getElementById("replayBtn").addEventListener("click", () => {
  poppedCount = 0;
  photoIndex = 0;
  flame.classList.remove("out");
  wishMsg.textContent = "";
  toCandleBtn.disabled = true;
  toMemoriesBtn.disabled = true;
  balloonStatus.textContent = `0 / ${CONFIG.balloons.length} popped`;
  [...balloonGrid.children].forEach((btn, idx) => {
    btn.classList.remove("popped");
    const shape = btn.querySelector(".balloon-shape");
    if (shape) shape.textContent = CONFIG.balloons[idx].label;
  });
  resetEnvelope();
  renderPhoto();
  goToStep(0);
});

// Falling Gold Confetti / Sparkles across all pages
function initGoldConfetti() {
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;

  const PIECE_COUNT = 34;
  const palettes = [
    "linear-gradient(135deg, #fff5cc, #f5c542, #c9971c)",
    "linear-gradient(135deg, #ffe28a, #d4a017)",
    "linear-gradient(135deg, #ffffff, #ffe8a3)",
    "linear-gradient(135deg, #f5c542, #9e730d)"
  ];

  layer.innerHTML = "";

  for (let i = 0; i < PIECE_COUNT; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";

    const startX = Math.random() * 100;
    const driftX = -90 + Math.random() * 180;
    const size = 6 + Math.random() * 8;
    const duration = 6 + Math.random() * 5.5;
    const delay = Math.random() * 6;
    const rotStart = Math.random() * 360;
    const peakOpacity = (0.55 + Math.random() * 0.4).toFixed(2);
    const radius = i % 3 === 0 ? "50%" : "2px";
    const color = palettes[i % palettes.length];

    piece.style.setProperty("--start-x", `${startX.toFixed(1)}%`);
    piece.style.setProperty("--drift-x", `${driftX.toFixed(0)}px`);
    piece.style.setProperty("--size", `${size.toFixed(0)}px`);
    piece.style.setProperty("--duration", `${duration.toFixed(1)}s`);
    piece.style.setProperty("--delay", `${delay.toFixed(1)}s`);
    piece.style.setProperty("--rot-start", `${rotStart.toFixed(0)}deg`);
    piece.style.setProperty("--peak-opacity", peakOpacity);
    piece.style.setProperty("--radius", radius);
    piece.style.setProperty("--piece-color", color);

    layer.appendChild(piece);
  }
}
initGoldConfetti();