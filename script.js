/* script.js - Thiệp 20-10 Premium */
const envelope = document.getElementById('envelope');
const envTop = document.querySelector('.env-top');
const card = document.getElementById('card');
const bgm = document.getElementById('bgm');
const lines = document.querySelectorAll('.line');
const sparkCanvas = document.getElementById('sparkles');

/* === Danh sách ảnh slideshow === */
const photos = [
  "2fa4881c-a299-4dd6-97cf-573b0813292d.jpg",
  "4aa73078-a3f0-40d2-8372-488e1256a5b9.jpg",
  "69c9b38b-f05b-40e3-911a-2174d1939c87 (1).jpg",
  "267949b7-4365-44ec-8481-28c91115132c.jpg"
]; // thêm bao nhiêu ảnh tùy thích
let currentPhoto = 0;
const photoEl = document.getElementById('photo');

/* Hàm slideshow mượt */
function startPhotoSlideshow() {
  if (!photoEl || photos.length === 0) return;
  setInterval(() => {
    photoEl.style.opacity = 0; // fade out
    setTimeout(() => {
      currentPhoto = (currentPhoto + 1) % photos.length;
      photoEl.src = photos[currentPhoto];
      photoEl.style.opacity = 1; // fade in
    }, 1000); // thời gian chờ mờ dần
  }, 3000); // 2 giây đổi ảnh 1 lần
}

/* Mở phong bì */
function openEnvelope() {
  envTop.style.transform = 'rotateX(180deg)';
  envelope.style.transform = 'scale(.96) translateY(-10px)';
  setTimeout(() => {
    envelope.style.opacity = '0';
    envelope.style.transform = 'scale(.9) translateY(-20px)';
    showCard();
  }, 700);
}

/* Hiện thiệp */
function showCard() {
  card.classList.add('show');
  card.setAttribute('aria-hidden', 'false');
  try { bgm.play().catch(() => {}); } catch (e) {}
  animateText();
  startHearts();
  startPetals();
  startSparkles();
  startPhotoSlideshow(); // <== gọi slideshow
}

/* Animation text */
function animateText() {
  const head = document.getElementById('headline');
  head.style.transform = 'translateY(-20px) scale(1.02)';
  head.style.opacity = '1';
  lines.forEach((el, i) => {
    setTimeout(() => {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.animate([{ transform: 'translateY(6px)' }, { transform: 'translateY(0)' }],
        { duration: 400, fill: 'forwards' });
    }, 700 + i * 600);
  });
}

function playAgain() {
  card.classList.remove('show');
  setTimeout(() => {
    envTop.style.transform = 'none';
    envelope.style.opacity = '1';
    envelope.style.transform = 'none';
    lines.forEach(el => { el.style.opacity = 0; el.style.transform = 'translateY(26px)'; });
  }, 300);
  setTimeout(() => { envelope.style.opacity = 1; }, 600);
}

/* Hiệu ứng trái tim */
function startHearts() {
  const createHeart = () => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    const size = 12 + Math.random() * 12;
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.left = (10 + Math.random() * 80) + 'vw';
    heart.style.bottom = '-10vh';
    heart.style.background = 'rgba(255,111,148,' + (0.6 + Math.random() * 0.4) + ')';
    document.body.appendChild(heart);
    const dur = 4000 + Math.random() * 4000;
    heart.animate([
      { transform: 'translateY(0) rotate(45deg)', opacity: 1 },
      { transform: 'translateY(-120vh) rotate(45deg)', opacity: 0 }
    ], { duration: dur, easing: 'linear' });
    setTimeout(() => heart.remove(), dur + 200);
  };
  setInterval(createHeart, 350);
}

/* Cánh hoa rơi */
function startPetals() {
  const createPetal = () => {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.position = 'fixed';
    p.style.width = (6 + Math.random() * 10) + 'px';
    p.style.height = (10 + Math.random() * 16) + 'px';
    p.style.background = 'rgba(255,200,220,' + (0.6 + Math.random() * 0.3) + ')';
    p.style.borderRadius = '50% 50% 40% 40% / 60% 60% 40% 40%';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '-10vh';
    p.style.zIndex = 1;
    document.body.appendChild(p);
    const dur = 5000 + Math.random() * 7000;
    p.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: 'translateY(120vh) rotate(' + (200 + Math.random() * 200) + 'deg)', opacity: 0 }
    ], { duration: dur, easing: 'linear' });
    setTimeout(() => p.remove(), dur + 200);
  };
  setInterval(createPetal, 420);
}

/* Lấp lánh nền */
function startSparkles() {
  if (!sparkCanvas) return;
  sparkCanvas.width = sparkCanvas.clientWidth * devicePixelRatio;
  sparkCanvas.height = sparkCanvas.clientHeight * devicePixelRatio;
  const ctx = sparkCanvas.getContext('2d');
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const w = sparkCanvas.clientWidth, h = sparkCanvas.clientHeight;
  const sparks = [];
  function spawn() {
    sparks.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2, a: 1, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
  }
  for (let i = 0; i < 30; i++) spawn();
  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,220,230,' + s.a + ')';
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      s.x += s.vx; s.y += s.vy; s.a -= 0.002;
      if (s.a <= 0) { sparks.splice(i, 1); spawn(); }
    }
    requestAnimationFrame(loop);
  }
  loop();
}

/* Khôi phục nhạc nếu tạm dừng */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    try { bgm.play().catch(() => {}); } catch (e) {}
  }
});
