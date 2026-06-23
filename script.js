/* =========================================================
   ROMANTIC CINEMATIC SITE — SCRIPT
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------- */
  const loader = document.getElementById('loader');
  const loaderPercent = document.getElementById('loaderPercent');
  document.body.style.overflow = 'hidden';
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.random() * 12 + 4;
    if (progress >= 100) {
      progress = 100;
      loaderPercent.textContent = '100%';
      clearInterval(loadInterval);
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.style.overflow = 'auto';
      }, 450);
    } else {
      loaderPercent.textContent = Math.floor(progress) + '%';
    }
  }, 180);

  /* ---------------------------------------------------
     2. CURSOR GLOW
  --------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let glowX = mouseX, glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    if (cursorGlow) cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  /* ---------------------------------------------------
     3. FLOATING HEARTS (ambient background)
  --------------------------------------------------- */
  const heartsLayer = document.getElementById('floatingHearts');
  const heartChars = ['♥', '♡'];

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
    const left = Math.random() * 100;
    const size = 10 + Math.random() * 16;
    const duration = 10 + Math.random() * 10;
    const drift = (Math.random() * 80 - 40) + 'px';
    heart.style.left = left + 'vw';
    heart.style.fontSize = size + 'px';
    heart.style.animationDuration = duration + 's';
    heart.style.setProperty('--drift', drift);
    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 500);
  }
  setInterval(spawnHeart, 1200);
  for (let i = 0; i < 5; i++) setTimeout(spawnHeart, i * 400);

  /* ---------------------------------------------------
     4. SCROLL PROGRESS BAR
  --------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ---------------------------------------------------
     5. SECTION NAV DOTS (active state + click scroll)
  --------------------------------------------------- */
  const navDots = document.querySelectorAll('.nav-dot');
  const sections = document.querySelectorAll('main section');

  navDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(dot.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navDots.forEach(dot => {
          dot.classList.toggle('active', dot.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(sec => navObserver.observe(sec));

  /* ---------------------------------------------------
     6. GENERIC REVEAL-ON-SCROLL
  --------------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    '.reveal-fade, .reveal-up, .t-item, .r-card, .g-item, .music-card'
  );
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.18 });
  revealTargets.forEach(el => revealObserver.observe(el));

  // staggered delay for reasons cards
  document.querySelectorAll('.r-card').forEach((card, i) => {
    card.style.setProperty('--rd', (i % 3) * 0.12 + 's');
  });

  /* ---------------------------------------------------
     7. TIMELINE PROGRESS FILL
  --------------------------------------------------- */
  const timeline = document.getElementById('timeline');
  const timelineFill = document.getElementById('timelineFill');
  function updateTimelineFill() {
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const total = rect.height;
    const visible = Math.min(Math.max(viewportH * 0.6 - rect.top, 0), total);
    const pct = total > 0 ? (visible / total) * 100 : 0;
    timelineFill.style.height = Math.min(pct, 100) + '%';
  }
  window.addEventListener('scroll', updateTimelineFill, { passive: true });
  updateTimelineFill();

  /* ---------------------------------------------------
     8. REASON CARDS — cursor-follow glow
  --------------------------------------------------- */
  document.querySelectorAll('.r-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });

  /* ---------------------------------------------------
     9. STARRY NIGHT — canvas + clickable messages
  --------------------------------------------------- */
  const starsCanvas = document.getElementById('starsCanvas');
  const skySection = document.getElementById('sky');
  const skyMessage = document.getElementById('skyMessage');
  const ctx = starsCanvas.getContext('2d');

  const starMessages = [
    'Чи миний амьдралд тохиолдсон хамгийн сайхан зүйл.',
    'Чамайг бодоход л өдөр минь гэрэлтдэг.',
    'Чиний инээмсэглэл бол миний дуртай гэрэл.',
    'Чамтай хамт байх мөч бүр үнэхээр үнэтэй.',
    'Чи миний зүрхний хамгийн дулаан хэсэг.',
    'Хэдэн од ч гэсэн чиний гэрэл шиг гэрэлтэхгүй.',
    'Чамайг хайрлах нь миний өдрийн хамгийн амар зүйл.',
    'Чи бол миний дурласан хамгийн сайхан мөрөөдөл.',
    'Энэ ертөнцөд чамтай адил хоёр дахь хүн байхгүй.',
    'Чамтай хамт бол ямар ч шөнө гайхалтай.'
  ];

  let stars = [];
  let clickableStars = [];
  let skyW, skyH;

  function resizeStarsCanvas() {
    skyW = skySection.offsetWidth;
    skyH = skySection.offsetHeight;
    starsCanvas.width = skyW;
    starsCanvas.height = skyH;
    initStars();
  }

  function initStars() {
    stars = [];
    const count = Math.floor((skyW * skyH) / 6000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * skyW,
        y: Math.random() * skyH,
        r: Math.random() * 1.4 + 0.4,
        baseAlpha: Math.random() * 0.5 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        clickable: false
      });
    }
    // pick special clickable stars
    clickableStars = [];
    const specialCount = Math.min(starMessages.length, Math.floor(count * 0.08) + 6);
    const usedIndexes = new Set();
    let attempts = 0;
    while (clickableStars.length < specialCount && attempts < 400) {
      attempts++;
      const idx = Math.floor(Math.random() * stars.length);
      if (usedIndexes.has(idx)) continue;
      usedIndexes.add(idx);
      stars[idx].r = Math.random() * 1.6 + 2.2;
      stars[idx].baseAlpha = 0.85;
      stars[idx].clickable = true;
      stars[idx].message = starMessages[clickableStars.length % starMessages.length];
      clickableStars.push(stars[idx]);
    }
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, skyW, skyH);
    stars.forEach(star => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.35 + 0.65;
      const alpha = star.baseAlpha * twinkle;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.clickable ? star.r * (1 + twinkle * 0.3) : star.r, 0, Math.PI * 2);
      ctx.fillStyle = star.clickable
        ? `rgba(232,163,176,${alpha})`
        : `rgba(255,255,255,${alpha})`;
      ctx.shadowBlur = star.clickable ? 10 : 0;
      ctx.shadowColor = 'rgba(232,163,176,0.8)';
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resizeStarsCanvas();
  requestAnimationFrame(drawStars);
  window.addEventListener('resize', resizeStarsCanvas);

  starsCanvas.addEventListener('click', (e) => {
    const rect = starsCanvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    let closest = null;
    let closestDist = 26;
    clickableStars.forEach(star => {
      const dist = Math.hypot(star.x - clickX, star.y - clickY);
      if (dist < closestDist) {
        closestDist = dist;
        closest = star;
      }
    });
    if (closest) {
      skyMessage.textContent = closest.message;
      skyMessage.classList.add('show');
      // little pulse via re-render
      closest.r += 0.6;
      setTimeout(() => { closest.r -= 0.6; }, 300);
    }
  });

  /* ---------------------------------------------------
     10. MUSIC PLAYER (placeholder)
  --------------------------------------------------- */
  const playBtn = document.getElementById('playBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const vinyl = document.getElementById('vinyl');
  const visualizer = document.getElementById('visualizer');
  const audioPlayer = document.getElementById('audioPlayer');
  const musicTitle = document.getElementById('musicTitle');
  const musicArtist = document.getElementById('musicArtist');
  let isPlaying = false;

  // Set the new song metadata and local source path
  musicTitle.textContent = 'close to YOU';
  musicArtist.textContent = 'sash.';
  audioPlayer.src = 'audio/sash-close-to-you.mp3';

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playIcon.style.display = isPlaying ? 'none' : 'block';
    pauseIcon.style.display = isPlaying ? 'block' : 'none';
    vinyl.classList.toggle('spinning', isPlaying);
    visualizer.classList.toggle('playing', isPlaying);

    if (audioPlayer.src) {
      if (isPlaying) {
        audioPlayer.play().catch(() => {});
      } else {
        audioPlayer.pause();
      }
    }
  });

  /* ---------------------------------------------------
     11. ENVELOPE / LOVE LETTER
  --------------------------------------------------- */
  const envelope = document.getElementById('envelope');
  const envelopeWrap = document.getElementById('envelopeWrap');

  envelope.addEventListener('click', () => {
    const isOpen = envelope.classList.toggle('open');
    envelopeWrap.classList.toggle('opened', isOpen);
  });

  /* ---------------------------------------------------
     12. DATE INVITATION — yes / dodge-no / confetti
  --------------------------------------------------- */
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const inviteContent = document.getElementById('inviteContent');
  const inviteSuccess = document.getElementById('inviteSuccess');
  const inviteButtons = document.querySelector('.invite-buttons');

  const noTexts = [
    'Бодоод үзье',
    'Үгүй ээ... 🙈',
    'Чи намайг бариад үзээч',
    'Дахиад бодъё дээ',
    'Бас л үгүй 😄',
    'Барьж чадахгүй шүү!'
  ];
  let noClickCount = 0;

  function dodgeButton() {
    const wrapRect = inviteButtons.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    const maxX = wrapRect.width - btnRect.width;
    const maxY = 70;
    const randX = (Math.random() - 0.5) * Math.min(maxX, 260);
    const randY = (Math.random() - 0.5) * maxY;
    btnNo.style.position = 'relative';
    btnNo.style.transition = 'transform .35s ease';
    btnNo.style.transform = `translate(${randX}px, ${randY}px)`;
  }

  btnNo.addEventListener('mouseenter', () => {
    noClickCount++;
    btnNo.textContent = noTexts[Math.min(noClickCount, noTexts.length - 1)];
    dodgeButton();
  });
  btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    noClickCount++;
    btnNo.textContent = noTexts[Math.min(noClickCount, noTexts.length - 1)];
    dodgeButton();
  });
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    noClickCount++;
    btnNo.textContent = noTexts[Math.min(noClickCount, noTexts.length - 1)];
    dodgeButton();
  }, { passive: false });

  btnYes.addEventListener('click', () => {
    inviteContent.classList.add('hidden');
    inviteSuccess.classList.add('show');
    launchConfetti();
    launchHeartBurst();
  });

  /* ---------------------------------------------------
     13. CONFETTI CANVAS
  --------------------------------------------------- */
  const confettiCanvas = document.getElementById('confettiCanvas');
  const cctx = confettiCanvas.getContext('2d');
  const inviteSection = document.getElementById('invite');
  let confettiPieces = [];
  let confettiRunning = false;

  function resizeConfettiCanvas() {
    confettiCanvas.width = inviteSection.offsetWidth;
    confettiCanvas.height = inviteSection.offsetHeight;
  }
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);

  const confettiColors = ['#e8a3b0', '#d9b27c', '#c97b8d', '#f4ecdf', '#7a3349'];

  function launchConfetti() {
    confettiPieces = [];
    const count = 140;
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * 200,
        w: Math.random() * 8 + 4,
        h: Math.random() * 12 + 6,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        life: 0,
        maxLife: 240 + Math.random() * 80
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let stillAlive = false;
    confettiPieces.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      p.life++;
      if (p.life < p.maxLife && p.y < confettiCanvas.height + 30) stillAlive = true;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate((p.rotation * Math.PI) / 180);
      cctx.fillStyle = p.color;
      cctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cctx.restore();
    });
    if (stillAlive) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiRunning = false;
      cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* ---------------------------------------------------
     14. HEART BURST (on "yes")
  --------------------------------------------------- */
  function launchHeartBurst() {
    for (let i = 0; i < 18; i++) {
      setTimeout(() => {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = '♥';
        heart.style.left = (40 + Math.random() * 20) + 'vw';
        heart.style.bottom = '20vh';
        heart.style.fontSize = (16 + Math.random() * 20) + 'px';
        heart.style.animationDuration = (3 + Math.random() * 2) + 's';
        heart.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
        heart.style.color = Math.random() > 0.5 ? '#e8a3b0' : '#d9b27c';
        heartsLayer.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
      }, i * 60);
    }
  }

  /* ---------------------------------------------------
     15. SMOOTH ANCHOR SCROLL FOR SCROLL CUE
  --------------------------------------------------- */
  const scrollCue = document.querySelector('.scroll-cue');
  if (scrollCue) {
    scrollCue.style.cursor = 'pointer';
    scrollCue.addEventListener('click', () => {
      document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------
     16. PARALLAX ON HERO GLOWS (mouse-follow)
  --------------------------------------------------- */
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const glow1 = heroSection.querySelector('.glow-1');
      const glow2 = heroSection.querySelector('.glow-2');
      if (glow1) glow1.style.transform = `translate(${px * 30}px, ${py * 30}px)`;
      if (glow2) glow2.style.transform = `translate(${px * -30}px, ${py * -30}px)`;
    });
  }

});
