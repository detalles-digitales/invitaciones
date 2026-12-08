// ==========================================
// 1. CONFIGURACIÓN DEL EVENTO (EDITA AQUÍ PARA CADA CLIENTE)
// ==========================================
const EVENTO = {
  nombreNino: "Yelson",
  fecha: "December 20, 2026 16:00:00",
  telefonoWhatsApp: "51933669654",
  linkGoogleMaps: "https://maps.app.goo.gl/6qsoLENd41J3cpWw8"
};

// ==========================================
// 2. APERTURA TELARAÑA + MÚSICA + PARTÍCULAS
// ==========================================
const openBtn = document.getElementById("open-btn");
const cover = document.getElementById("cover");
const app = document.getElementById("app");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");

openBtn.addEventListener("click", () => {
  cover.style.transform = "translateY(-100%)";
  cover.style.opacity = "0";
  bgMusic.play().catch(() => {});

  setTimeout(() => {
    cover.classList.add("hidden");
    app.classList.remove("hidden");
    spawnComicParticles();
  }, 550);
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.textContent = "🔊";
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  }
});

// Partículas de colores Spider-Verse (rojo, azul, amarillo)
function spawnComicParticles() {
  const layer = document.getElementById("comic-particles");
  const colors = ["#e11d48", "#3b82f6", "#facc15"];
  for (let i = 0; i < 14; i++) {
    const dot = document.createElement("div");
    dot.className = "comic-dot";
    const size = 6 + Math.random() * 8;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.left = `${Math.random() * 95}%`;
    dot.style.animationDuration = `${6 + Math.random() * 6}s`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    layer.appendChild(dot);
  }
}

// ==========================================
// 3. INTERACCIÓN TÁCTIL CON SPIDER-MAN
// ==========================================
const tapSpidey = document.getElementById("tap-spidey");
const spideyImg = tapSpidey.querySelector("img");
const onomatopoeia = document.getElementById("onomatopoeia");
const comicWords = ["¡THWIP!", "¡POW!", "¡ZAP!", "¡SÚPER!", "¡BOOM!"];
let wordIdx = 0;

tapSpidey.addEventListener("click", () => {
  spideyImg.classList.remove("spidey-jump");
  void spideyImg.offsetWidth; // Reinicia la animación
  spideyImg.classList.add("spidey-jump");

  wordIdx = (wordIdx + 1) % comicWords.length;
  onomatopoeia.textContent = comicWords[wordIdx];
});

// ==========================================
// 4. CARRUSEL CON TELARAÑA DE EXTREMO A EXTREMO (GPU)
// ==========================================
const slider = document.getElementById("slider");
const slides = document.querySelectorAll(".slide");
const bars = document.querySelectorAll(".bar");
const counter = document.getElementById("slide-counter");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const canvas = document.getElementById("web-canvas");
const ctx = canvas.getContext("2d");

let currentSlide = 0;
const totalSlides = slides.length;
let isAnimating = false;

function resizeCanvas() {
  const frame = document.getElementById("app");
  canvas.width = frame.clientWidth;
  canvas.height = frame.clientHeight;
}
window.addEventListener("resize", () => {
  resizeCanvas();
  setTrackPosition(-currentSlide * canvas.width);
});

function setTrackPosition(px) {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(${px}px)`;
  });
}

function updateSlideUI(index) {
  currentSlide = index;
  bars.forEach((b, i) => b.classList.toggle("active", i <= index));
  counter.textContent = `${index + 1} / ${totalSlides}`;
  prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
  nextBtn.style.visibility = index === totalSlides - 1 ? "hidden" : "visible";
}

function drawWebFrame(startX, startY, tipX, tipY, waveAmp, splashProgress) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";

  const dx = tipX - startX;
  const dy = tipY - startY;
  const segments = 48;

  // Hilo principal grueso
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const envelope = Math.sin(t * Math.PI);
    const wave = Math.sin(t * 16 - performance.now() * 0.032) * waveAmp * envelope;
    const x = startX + dx * t;
    const y = startY + dy * t + wave;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Segundo hilo entrelazado
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(224, 242, 254, 0.9)";
  ctx.beginPath();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const envelope = Math.sin(t * Math.PI);
    const wave = Math.cos(t * 12 + performance.now() * 0.028) * (waveAmp * 0.85 + 3.5) * envelope;
    const x = startX + dx * t;
    const y = startY + dy * t + wave;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Red de impacto al pegarse
  if (splashProgress > 0) {
    const radius = 32 * splashProgress;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.4;
    for (let a = 0; a < 8; a++) {
      const angle = (a * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX + Math.cos(angle) * radius, tipY + Math.sin(angle) * radius);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(tipX, tipY, radius * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tipX, tipY, radius * 0.9, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(tipX, tipY, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function goToSlideWithWeb(targetIndex) {
  if (isAnimating || targetIndex < 0 || targetIndex >= totalSlides || targetIndex === currentSlide) return;
  isAnimating = true;
  resizeCanvas();

  const goingForward = targetIndex > currentSlide;
  const W = canvas.width;
  const H = canvas.height;

  const startX = goingForward ? -10 : W + 10;
  const startY = H * 0.48;
  const attachX = goingForward ? W * 0.90 : W * 0.10;
  const attachY = H * 0.48;
  const endPullX = goingForward ? W * 0.08 : W * 0.92;

  const startPos = -currentSlide * W;
  const targetPos = -targetIndex * W;

  const tShoot = 240; // Cruza la pantalla de lado a lado
  const tStick = 110; // Se pega con un pequeño tirón
  const tPull = 380;  // Arrastra toda la siguiente diapositiva
  const totalDuration = tShoot + tStick + tPull;
  const startTime = performance.now();

  function animate(now) {
    const elapsed = now - startTime;

    if (elapsed <= tShoot) {
      // FASE 1: Telaraña volando de un borde al otro
      const p = elapsed / tShoot;
      const easeOut = 1 - Math.pow(1 - p, 2);
      const tipX = startX + (attachX - startX) * easeOut;
      const waveAmp = 26 * (1 - p * 0.55);
      drawWebFrame(startX, startY, tipX, attachY, waveAmp, 0);
      requestAnimationFrame(animate);

    } else if (elapsed <= tShoot + tStick) {
      // FASE 2: Impacto y pequeño asomo de la diapositiva entrante
      const p = (elapsed - tShoot) / tStick;
      const peek = Math.sin(p * Math.PI) * (goingForward ? -16 : 16);
      drawWebFrame(startX, startY, attachX + peek, attachY, 5 * (1 - p), p);
      setTrackPosition(startPos + peek);
      requestAnimationFrame(animate);

    } else if (elapsed <= totalDuration) {
      // FASE 3: Jala todas las diapositivas hacia la nueva posición
      const p = (elapsed - tShoot - tStick) / tPull;
      const easeInOut = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

      const tipX = attachX + (endPullX - attachX) * easeInOut;
      drawWebFrame(startX, startY, tipX, attachY, 0, 1 - easeInOut * 0.35);
      setTrackPosition(startPos + (targetPos - startPos) * easeInOut);
      requestAnimationFrame(animate);

    } else {
      // FASE 4: Fijar diapositiva final y limpiar telaraña
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setTrackPosition(targetPos);
      updateSlideUI(targetIndex);
      isAnimating = false;
    }
  }

  requestAnimationFrame(animate);
}

prevBtn.addEventListener("click", () => goToSlideWithWeb(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlideWithWeb(currentSlide + 1));

// Detectar deslizamiento táctil (Swipe en celular)
let touchStartX = 0;
slider.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

slider.addEventListener("touchend", (e) => {
  const diffX = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diffX) > 45) {
    if (diffX > 0) goToSlideWithWeb(currentSlide + 1);
    else goToSlideWithWeb(currentSlide - 1);
  }
}, { passive: true });

updateSlideUI(0);

// ==========================================
// 5. MAPS Y CONFIRMACIÓN POR WHATSAPP
// ==========================================
document.getElementById("btn-maps").href = EVENTO.linkGoogleMaps;

document.getElementById("send-rsvp").addEventListener("click", () => {
  const guest = document.getElementById("guest-name").value.trim() || "Un invitado";
  const status = document.getElementById("guest-status").value;
  const text = `Hola, somos *${guest}*. ${status} (Cumpleaños de ${EVENTO.nombreNino} 🕷️)`;
  window.open(`https://wa.me/${EVENTO.telefonoWhatsApp}?text=${encodeURIComponent(text)}`, "_blank");
});

// ==========================================
// 6. CUENTA REGRESIVA EN VIVO
// ==========================================
const targetDate = new Date(EVENTO.fecha).getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;
  if (distance < 0) return;

  document.getElementById("days").textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  document.getElementById("hours").textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
}, 1000);