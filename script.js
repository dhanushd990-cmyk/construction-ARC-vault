/* =====================================================
   ARCVAULT — Premium Construction Website
   script.js — All animations, Three.js, and interactions
   ===================================================== */

'use strict';

/* ======================== PAGE LOADER ======================== */
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar = document.querySelector('.loader-bar');
  const pct = document.querySelector('.loader-percent');

  let progress = 0;
  const duration = 2200;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    progress = Math.min((elapsed / duration) * 100, 100);
    bar.style.width = progress + '%';
    pct.textContent = Math.floor(progress) + '%';

    if (progress < 100) {
      requestAnimationFrame(step);
    } else {
      // Small pause at 100%, then fade out
      setTimeout(() => {
        loader.style.transition = 'opacity 0.6s ease';
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
          document.body.style.overflow = '';
          // Trigger hero reveal after loader
          revealHeroItems();
        }, 600);
      }, 200);
    }
  }

  document.body.style.overflow = 'hidden';
  requestAnimationFrame(step);
})();

/* ======================== THREE.JS HERO ======================== */
(function initThreeHero() {
  if (typeof THREE === 'undefined') return;

  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 0, 28);

  /* Lighting */
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xc9a84c, 3, 60);
  goldLight.position.set(10, 10, 10);
  scene.add(goldLight);

  const blueLight = new THREE.PointLight(0x2040a0, 1.5, 60);
  blueLight.position.set(-10, -5, 8);
  scene.add(blueLight);

  const rimLight = new THREE.DirectionalLight(0xc9a84c, 0.8);
  rimLight.position.set(0, 20, -10);
  scene.add(rimLight);

  /* Materials */
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c,
    metalness: 0.8,
    roughness: 0.2,
    transparent: true,
    opacity: 0.55,
    wireframe: true,
  });
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0x1a1508,
    metalness: 0.9,
    roughness: 0.15,
    transparent: true,
    opacity: 0.8,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xe8c96e,
    metalness: 1,
    roughness: 0.05,
    transparent: true,
    opacity: 0.9,
    emissive: 0xc9a84c,
    emissiveIntensity: 0.3,
  });

  /* Build a stylised architectural shape cluster */
  const group = new THREE.Group();
  scene.add(group);

  // Main tower — tall box
  const towerGeo = new THREE.BoxGeometry(3, 12, 3);
  const towerSolid = new THREE.Mesh(towerGeo, solidMat);
  const towerWire = new THREE.Mesh(towerGeo, wireMat);
  towerSolid.position.set(0, 0, 0);
  towerWire.position.copy(towerSolid.position);
  group.add(towerSolid, towerWire);

  // Side wing A
  const wingGeoA = new THREE.BoxGeometry(2, 6, 2);
  const wingA = new THREE.Mesh(wingGeoA, solidMat);
  const wingAW = new THREE.Mesh(wingGeoA, wireMat);
  wingA.position.set(-4, -3, 0);
  wingAW.position.copy(wingA.position);
  group.add(wingA, wingAW);

  // Side wing B
  const wingGeoB = new THREE.BoxGeometry(1.5, 4, 1.5);
  const wingB = new THREE.Mesh(wingGeoB, solidMat);
  const wingBW = new THREE.Mesh(wingGeoB, wireMat);
  wingB.position.set(4, -4, 0);
  wingBW.position.copy(wingB.position);
  group.add(wingB, wingBW);

  // Floating accent octahedra
  const octGeo = new THREE.OctahedronGeometry(1, 0);
  const oct1 = new THREE.Mesh(octGeo, accentMat);
  oct1.position.set(6, 4, 2);
  group.add(oct1);

  const oct2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), accentMat);
  oct2.position.set(-6, 5, -2);
  group.add(oct2);

  // Floating torus (architectural ring)
  const torusGeo = new THREE.TorusGeometry(4, 0.12, 16, 80);
  const torus = new THREE.Mesh(torusGeo, accentMat);
  torus.rotation.x = Math.PI / 2.5;
  torus.position.y = 2;
  group.add(torus);

  // Icosahedron far back
  const icoGeo = new THREE.IcosahedronGeometry(5, 1);
  const icoMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c, metalness: 0.7, roughness: 0.3,
    transparent: true, opacity: 0.07, wireframe: true,
  });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  ico.position.set(0, 0, -8);
  group.add(ico);

  /* Floating particles */
  const particleCount = 120;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xc9a84c, size: 0.12, transparent: true, opacity: 0.5,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* Mouse parallax */
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* Resize */
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  /* Animation loop */
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;

    // Smooth mouse follow
    targetX += (mouseX * 1.2 - targetX) * 0.05;
    targetY += (mouseY * 0.8 - targetY) * 0.05;

    group.rotation.y = t * 0.18 + targetX * 0.15;
    group.rotation.x = Math.sin(t * 0.4) * 0.08 + targetY * 0.08;

    oct1.rotation.y = t * 0.9;
    oct1.rotation.x = t * 0.6;
    oct2.rotation.y = -t * 0.7;
    oct2.rotation.z = t * 0.5;

    torus.rotation.z = t * 0.25;
    ico.rotation.y = -t * 0.12;

    oct1.position.y = 4 + Math.sin(t * 1.2) * 0.5;
    oct2.position.y = 5 + Math.cos(t * 0.9) * 0.6;

    // Gold light orbit
    goldLight.position.x = Math.sin(t * 0.5) * 12;
    goldLight.position.z = Math.cos(t * 0.5) * 12;

    particles.rotation.y = t * 0.03;

    renderer.render(scene, camera);
  }
  animate();
})();

/* ======================== HERO REVEAL ======================== */
function revealHeroItems() {
  const heroItems = document.querySelectorAll('.hero-content .reveal-up');
  heroItems.forEach(el => {
    el.classList.add('revealed');
  });
}

/* ======================== NAVBAR ======================== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks = document.querySelectorAll('.mob-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ======================== SCROLL REVEAL ======================== */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => {
    // Skip hero items — they're handled by loader callback
    if (el.closest('#home')) return;
    observer.observe(el);
  });
})();

/* ======================== PARALLAX SCROLLING ======================== */
(function initParallax() {
  const statsBg = document.querySelector('.stats-bg-parallax');
  if (!statsBg) return;

  function onScroll() {
    const rect = statsBg.parentElement.getBoundingClientRect();
    const centerOffset = (window.innerHeight / 2 - (rect.top + rect.height / 2));
    statsBg.style.transform = `scale(1.1) translateY(${centerOffset * 0.12}px)`;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ======================== PROJECT FILTER ======================== */
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.cat === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Inject keyframe if not already present
  if (!document.querySelector('#filterKeyframes')) {
    const style = document.createElement('style');
    style.id = 'filterKeyframes';
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ======================== LIGHTBOX ======================== */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  const projectData = [
    {
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80',
      cat: 'Residential',
      title: 'Villa Serenova',
      desc: '6,200 sq.ft luxury villa built in Coimbatore. Custom marble flooring, climate-controlled wine cellar, infinity pool, and a state-of-the-art home theatre.',
    },
    {
      img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000&q=80',
      cat: 'Commercial',
      title: 'Nexus Tower',
      desc: '32-floor corporate headquarters in Chennai. LEED Gold certified. Features a sky garden, double-height lobby, and integrated smart building systems.',
    },
    {
      img: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1000&q=80',
      cat: 'Residential',
      title: 'Casa Lumière',
      desc: 'A contemporary duplex in Bangalore with dramatic double-volume living spaces, bespoke Italian kitchen, and a sculptural staircase as the centrepiece.',
    },
    {
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80',
      cat: 'Commercial',
      title: 'Axiom Office Park',
      desc: 'A 12-acre tech campus in Hyderabad. Open-plan collaborative workspaces, 4 cafeterias, meditation zones, and biophilic design throughout.',
    },
    {
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&q=80',
      cat: 'Residential',
      title: 'Elara Residences',
      desc: 'A gated community of 240 premium units in Mumbai. Rooftop infinity pool, concierge services, and club facilities spanning 18,000 sq.ft.',
    },
    {
      img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&q=80',
      cat: 'Commercial',
      title: 'The Grand Bistro',
      desc: 'Interior design and fit-out for 11 premium restaurant locations across India. Each location carries a unique identity rooted in regional culture.',
    },
  ];

  document.querySelectorAll('.project-expand').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.idx);
      const proj = projectData[idx];
      if (!proj) return;

      lightboxContent.innerHTML = `
        <img src="${proj.img}" alt="${proj.title}" />
        <div class="lightbox-caption">
          <span class="project-cat">${proj.cat}</span>
          <h3>${proj.title}</h3>
          <p>${proj.desc}</p>
        </div>
      `;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();

/* ======================== ANIMATED COUNTERS ======================== */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  let started = false;

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function animateCounters() {
    if (started) return;
    started = true;

    statNums.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 2200;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
    });
  }

  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  }, { threshold: 0.3 });

  observer.observe(statsSection);
})();

/* ======================== TESTIMONIALS SLIDER ======================== */
(function initSlider() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  let current = 0;
  let autoTimer;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.slider-dot'));

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  prevBtn.addEventListener('click', () => { prev(); resetAuto(); });
  nextBtn.addEventListener('click', () => { next(); resetAuto(); });

  function startAuto() {
    autoTimer = setInterval(next, 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  startAuto();

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next(); else prev();
      resetAuto();
    }
  }, { passive: true });
})();

/* ======================== CONTACT FORM ======================== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.querySelector('#fname').value.trim();
    const phone = form.querySelector('#fphone').value.trim();
    const msg = form.querySelector('#fmsg').value.trim();

    if (!name || !phone || !msg) {
      // Shake invalid empty fields
      [form.querySelector('#fname'), form.querySelector('#fphone'), form.querySelector('#fmsg')]
        .forEach(input => {
          if (!input.value.trim()) {
            input.style.borderColor = '#c0392b';
            input.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
              input.style.animation = '';
              input.style.borderColor = '';
            }, 500);
          }
        });
      return;
    }

    // Simulate submission
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.textContent = 'Send Message →';
      submitBtn.disabled = false;
      successMsg.classList.add('show');
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }, 1400);
  });

  // Inject shake keyframe
  if (!document.querySelector('#shakeKeyframe')) {
    const s = document.createElement('style');
    s.id = 'shakeKeyframe';
    s.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(s);
  }
})();

/* ======================== SMOOTH ANCHOR SCROLLING ======================== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ======================== CURSOR GLOW (desktop only) ======================== */
(function initCursorGlow() {
  if (window.innerWidth < 1024) return;

  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9998;
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(201,168,76,0.9);
    transform: translate(-50%,-50%);
    transition: width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(cursor);

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9997;
    width: 40px; height: 40px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%);
    transform: translate(-50%,-50%);
    transition: transform 0.08s linear;
  `;
  document.body.appendChild(glow);

  let cx = 0, cy = 0;
  let gx = 0, gy = 0;

  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });

  function updateGlow() {
    gx += (cx - gx) * 0.12;
    gy += (cy - gy) * 0.12;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    glow.style.left = gx + 'px';
    glow.style.top = gy + 'px';
    requestAnimationFrame(updateGlow);
  }
  updateGlow();

  // Scale on hover interactive elements
  document.querySelectorAll('a, button, .service-card, .project-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
      cursor.style.opacity = '0.6';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '8px';
      cursor.style.height = '8px';
      cursor.style.opacity = '1';
    });
  });
})();
