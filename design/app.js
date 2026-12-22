const FLAVOURS = [
  {
    name: 'ananas',
    sub: 'au gingembre',
    bg: '#F4D23C',
    ink: '#3D2F00',
    img: 'assets/can-ananas-gingembre-cutout.png',
    fruitImg: 'assets/fruit-ananas-gingembre.png',
    label: 'Ananas au Gingembre',
    desc: "Ananas pressé au Bénin relevé d'une touche de gingembre frais. Frais, franc, sans sucre ajouté."
  },
  {
    name: 'passion',
    sub: 'acidulé & intense',
    bg: '#F7A41D',
    ink: '#4A2600',
    img: 'assets/can-passion-cutout.png',
    fruitImg: 'assets/fruit-passion.png',
    label: 'Fruit de la Passion',
    desc: 'Une acidité vibrante et un parfum tropical pur. Rien que du fruit dans une canette transparente.'
  },
  {
    name: 'bissap',
    sub: "fleurs d'hibiscus",
    bg: '#9E1B32',
    ink: '#FFF6EA',
    img: 'assets/can-bissap-cutout.png',
    fruitImg: 'assets/fruit-bissap.png',
    label: 'Bissap',
    desc: "Infusion profonde de fleurs d'hibiscus, une pointe de fraîcheur, zéro sucre ajouté."
  },
  {
    name: 'pastèque',
    sub: 'frais & désaltérant',
    bg: '#F07C8E',
    ink: '#5E1424',
    img: 'assets/can-pasteque-cutout.png',
    fruitImg: 'assets/fruit-pasteque.png',
    label: 'Pastèque',
    desc: 'Ultra-désaltérante et légère. La vraie couleur et le goût net de la pastèque fraîche.'
  },
  {
    name: 'ananas',
    sub: '100 % pur jus',
    bg: '#F4D23C',
    ink: '#3D2F00',
    img: 'assets/can-ananas-cutout.png',
    fruitImg: 'assets/fruit-ananas.png',
    label: 'Ananas',
    desc: 'Le classique solaire du Bénin. Doux naturellement, sans conservateur ni sirop.'
  },
  {
    name: 'coco',
    sub: 'eau de coco pure',
    bg: '#5DB35A',
    ink: '#0F3D17',
    img: 'assets/can-coco-cutout.png',
    fruitImg: 'assets/fruit-coco.png',
    label: 'Eau de Coco',
    desc: "Hydratation naturelle et fraîcheur cristalline, directement de la noix à la canette."
  },
  {
    name: 'orange',
    sub: 'pressé à froid',
    bg: '#E8562F',
    ink: '#FFF6EA',
    img: 'assets/can-orange-cutout.png',
    fruitImg: 'assets/fruit-orange.png',
    label: 'Orange',
    desc: 'Riche, lumineux et authentique. Pressé sans sucre ajouté pour garder toute sa vivacité.'
  },
  {
    name: 'tamarin',
    sub: 'doux & acidulé',
    bg: '#6B4226',
    ink: '#FFF6EA',
    img: 'assets/can-tamarin-cutout.png',
    fruitImg: 'assets/fruit-tamarin.png',
    label: 'Tamarin',
    desc: 'Un caractère rond et acidulé typiquement d’ici. À boire bien glacé.'
  }
];

const WHY_ITEMS = [
  {
    eyebrow: 'POURQUOI SHOOT FRUITÉ · 01 / 04',
    title: '0 g<br>sucre ajouté',
    desc: 'Chaque touche sucrée vient uniquement du fruit. Pas de sirop, pas de conservateur, rien à cacher derrière une canette opaque.',
    bg: '#F7A41D',
    img: 'assets/can-passion-cutout.png'
  },
  {
    eyebrow: 'POURQUOI SHOOT FRUITÉ · 02 / 04',
    title: '0<br>conservateur',
    desc: 'Uniquement du jus pressé et mis en canette avec soin. Aucun additif, aucun colorant artificiel.',
    bg: '#9E1B32',
    img: 'assets/can-bissap-cutout.png'
  },
  {
    eyebrow: 'POURQUOI SHOOT FRUITÉ · 03 / 04',
    title: 'Canette<br>transparente',
    desc: 'Vous voyez la couleur réelle du jus avant même d’ouvrir la canette. Transparence totale sur le contenu.',
    bg: '#5DB35A',
    img: 'assets/can-coco-cutout.png'
  },
  {
    eyebrow: 'POURQUOI SHOOT FRUITÉ · 04 / 04',
    title: 'Produit<br>au Bénin',
    desc: 'Une marque locale fièrement élaborée à Cotonou avec des parfums authentiques que l’on aime.',
    bg: '#E8562F',
    img: 'assets/can-orange-cutout.png'
  }
];

(() => {
  const N = FLAVOURS.length;
  let currentIdx = 0;
  let isShowcase = false;
  let lastManualClickAt = 0;

  const heroTrack = document.getElementById('flavours');
  const heroSticky = document.getElementById('hero-sticky');
  const heroStage = document.getElementById('hero-stage');
  const heroName = document.getElementById('hero-name');
  const heroSub = document.getElementById('hero-sub');
  const dotsWrap = document.getElementById('hero-dots');
  const sideDotsWrap = document.getElementById('hero-side-dots');
  const showcaseEyebrow = document.getElementById('showcase-eyebrow');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseDesc = document.getElementById('showcase-desc');
  const heroFruitCard = document.getElementById('hero-fruit-card');
  const heroFruitImg = document.getElementById('hero-fruit-img');

  const wrapIdx = (i) => ((i % N) + N) % N;

  // Offset circulaire signé dans [-3, +4] pour animer toujours par le chemin le plus court
  function signedOffset(i, active) {
    let diff = i - active;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    return diff;
  }

  // Créer les 8 vraies canettes dans le DOM (carrousel continu)
  const canEls = FLAVOURS.map((f, i) => {
    const img = document.createElement('img');
    img.className = 'hero-can';
    img.src = f.img;
    img.alt = `Canette Shoot Fruité ${f.label}`;
    img.draggable = false;
    img.addEventListener('click', () => {
      if (i !== currentIdx) {
        lastManualClickAt = Date.now();
        setFlavour(i);
      }
    });
    heroStage.appendChild(img);
    return img;
  });

  // Créer les 8 pastilles du bas et les 8 points verticaux à droite
  const bottomDots = FLAVOURS.map((f, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot';
    dot.setAttribute('aria-label', f.label);
    dot.addEventListener('click', () => {
      lastManualClickAt = Date.now();
      setFlavour(i);
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  const sideDots = FLAVOURS.map((f, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-side-dot';
    dot.setAttribute('aria-label', f.label);
    dot.addEventListener('click', () => {
      // Scroller doucement vers la tranche correspondante dans heroTrack
      const scrollable = heroTrack.offsetHeight - window.innerHeight;
      const targetY = heroTrack.offsetTop + scrollable * ((i + 1) / (N + 1));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      setFlavour(i);
    });
    sideDotsWrap.appendChild(dot);
    return dot;
  });

  function layoutCans() {
    const vw = window.innerWidth;
    const isMobile = vw < 810;
    const step1 = isMobile ? Math.min(130, vw * 0.34) : Math.min(290, vw * 0.2);
    const step2 = isMobile ? Math.min(240, vw * 0.65) : Math.min(520, vw * 0.36);

    canEls.forEach((el, i) => {
      const d = signedOffset(i, currentIdx);
      const absD = Math.abs(d);
      el.classList.toggle('is-active', d === 0);

      let x = 0;
      let y = 0;
      let scale = 1;
      let rot = 0;
      let opacity = 1;
      let z = 1;

      if (isShowcase) {
        // Mode Showcase éditorial (Desktop : canette à 47% ; Mobile : canette chevauchant le bas droit de la carte fruit)
        if (d === 0) {
          x = isMobile ? vw * 0.22 : -vw * 0.03;
          y = isMobile ? -Math.min(95, window.innerHeight * 0.12) : 0;
          scale = isMobile ? 0.9 : 1.02;
          rot = -5;
          opacity = 1;
          z = 6;
        } else {
          x = d < 0 ? -step2 * 1.45 : step2 * 1.45;
          y = 30;
          scale = 0.6;
          rot = d < 0 ? -24 : 24;
          opacity = 0;
          z = 1;
        }
      } else {
        // Mode éventail (scrollY = 0)
        if (d === 0) {
          x = 0; y = -6; scale = 1; rot = 0; opacity = 1; z = 5;
        } else if (absD === 1) {
          x = d * step1; y = 10; scale = isMobile ? 0.72 : 0.78; rot = d * 9; opacity = 1; z = 3;
        } else if (absD === 2) {
          x = d * (step2 / 2); y = 26; scale = isMobile ? 0.52 : 0.6; rot = d * 17; opacity = isMobile ? 0 : 0.95; z = 2;
        } else {
          x = (d < 0 ? -1 : 1) * step2 * 1.25; y = 40; scale = 0.45; rot = d < 0 ? -26 : 26; opacity = 0; z = 1;
        }
      }

      el.style.setProperty('--can-x', x);
      el.style.setProperty('--can-y', y);
      el.style.setProperty('--can-scale', scale);
      el.style.setProperty('--can-rot', rot);
      el.style.setProperty('--can-opacity', opacity);
      el.style.setProperty('--can-z', z);
    });
  }

  function setFlavour(idx) {
    currentIdx = wrapIdx(idx);
    const f = FLAVOURS[currentIdx];

    heroSticky.style.setProperty('--hero-bg', f.bg);
    heroSticky.style.setProperty('--hero-ink', f.ink);
    heroName.textContent = f.name;
    heroSub.textContent = `0${currentIdx + 1} / 08 · ${f.sub}`;

    showcaseEyebrow.textContent = `0${currentIdx + 1} / 08 — ${f.sub.toUpperCase()}`;
    showcaseTitle.textContent = f.name;
    showcaseDesc.textContent = f.desc;

    if (heroFruitImg) {
      heroFruitImg.src = f.fruitImg;
      heroFruitImg.alt = f.label;
    }

    bottomDots.forEach((d, i) => d.classList.toggle('is-active', i === currentIdx));
    sideDots.forEach((d, i) => d.classList.toggle('is-active', i === currentIdx));

    layoutCans();
  }

  document.getElementById('hero-prev').addEventListener('click', () => {
    lastManualClickAt = Date.now();
    setFlavour(currentIdx - 1);
  });

  document.getElementById('hero-next').addEventListener('click', () => {
    lastManualClickAt = Date.now();
    setFlavour(currentIdx + 1);
  });

  // Navigation clavier + swipe tactile sur mobile pour le Hero
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'ArrowLeft') setFlavour(currentIdx - 1);
    if (e.key === 'ArrowRight') setFlavour(currentIdx + 1);
  });

  let touchStartX = 0;
  let touchStartY = 0;
  heroSticky.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  heroSticky.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      lastManualClickAt = Date.now();
      setFlavour(dx < 0 ? currentIdx + 1 : currentIdx - 1);
    }
  }, { passive: true });

  // Autoplay du carrousel éventail à scrollY = 0 (mesuré sur Brio : ~3.2s, pause si Showcase ou reduced-motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplayTimer = null;
  let isHoveringHero = false;

  function startAutoplay() {
    if (prefersReduced || autoplayTimer) return;
    autoplayTimer = setInterval(() => {
      if (!isShowcase && !isHoveringHero && document.visibilityState === 'visible' && Date.now() - lastManualClickAt > 3500) {
        setFlavour(currentIdx + 1);
      }
    }, 3200);
  }

  heroSticky.addEventListener('mouseenter', () => { isHoveringHero = true; });
  heroSticky.addEventListener('mouseleave', () => { isHoveringHero = false; });
  startAutoplay();

  // Liaison au scroll amortie (lerp) — transition progressive éventail → Showcase, réversible haut/bas
  let targetProgress = 0;
  let smoothProgress = 0;
  let rafId = null;

  function stepScroll() {
    rafId = null;

    smoothProgress += (targetProgress - smoothProgress) * 0.18;
    if (Math.abs(targetProgress - smoothProgress) > 0.0004) {
      rafId = requestAnimationFrame(stepScroll);
    } else {
      smoothProgress = targetProgress;
    }

    const nextShowcase = smoothProgress > 0.045;
    if (nextShowcase !== isShowcase) {
      isShowcase = nextShowcase;
      heroSticky.classList.toggle('is-showcase', isShowcase);
      layoutCans();
    }

    if (Date.now() - lastManualClickAt > 800) {
      if (smoothProgress > 0.045) {
        const norm = (smoothProgress - 0.045) / 0.955;
        const exact = norm * N;
        const idx = Math.min(N - 1, Math.floor(exact));
        const local = Math.min(1, Math.max(0, exact - idx));
        if (idx !== currentIdx) setFlavour(idx);

        // Rotation douce continue amortie + révélation rideau clip-path et zoom photo fruit
        const activeCan = canEls[currentIdx];
        if (activeCan) {
          const ry = Math.sin(local * Math.PI) * 20;
          const rz = -5 + Math.cos(local * Math.PI) * 2.5;
          activeCan.style.setProperty('--can-ry', ry.toFixed(2));
          activeCan.style.setProperty('--can-rot', rz.toFixed(2));
        }
        if (heroFruitCard) {
          const clipTop = Math.max(0, (1 - Math.min(1, local * 4.2)) * 100);
          const fScale = 1.08 - local * 0.08;
          heroFruitCard.style.setProperty('--fruit-clip', `${clipTop.toFixed(2)}%`);
          heroFruitCard.style.setProperty('--fruit-scale', fScale.toFixed(4));
        }
      } else {
        if (heroFruitCard) heroFruitCard.style.setProperty('--fruit-clip', '100%');
      }
    }
  }

  function onScroll() {
    const rect = heroTrack.getBoundingClientRect();
    const scrollable = heroTrack.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    targetProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
    if (!rafId) rafId = requestAnimationFrame(stepScroll);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => layoutCans());

  // Initialisation immédiate
  setFlavour(0);

  // Section #why interactive pills
  const whyEyebrow = document.getElementById('why-eyebrow');
  const whyTitle = document.getElementById('why-title');
  const whyDesc = document.getElementById('why-desc');
  const whyVisual = document.getElementById('why-visual');
  const whyImg = document.getElementById('why-img');

  document.querySelectorAll('.why-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.why);
      const item = WHY_ITEMS[idx];
      document.querySelectorAll('.why-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      whyEyebrow.textContent = item.eyebrow;
      whyTitle.innerHTML = item.title;
      whyDesc.textContent = item.desc;
      whyVisual.style.backgroundColor = item.bg;
      whyImg.src = item.img;
    });
  });

  // Pré-sélection depuis les cartes #range vers #commander
  const orderSelect = document.getElementById('order-flavour');
  document.querySelectorAll('.flavour-card[data-flavour]').forEach((card) => {
    card.addEventListener('click', () => {
      const val = card.dataset.flavour;
      if (orderSelect) orderSelect.value = val;
    });
  });

  // Envoi commande WhatsApp
  document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const choice = orderSelect ? orderSelect.value : 'Pack Découverte (8 parfums)';
    const msg = encodeURIComponent(`Bonjour Shoot Fruité, je souhaite commander : ${choice}.`);
    window.open(`https://wa.me/2290190562946?text=${msg}`, '_blank', 'noopener');
  });

  // Accordéon FAQ
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Menu mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const toggleMenu = (force) => {
    const open = force !== undefined ? force : !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? 'Fermer' : 'Menu';
  };
  menuToggle.addEventListener('click', () => toggleMenu());
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

  // Parallax + glissement horizontal opposé (just fruit / & rien d'autre.) sur Statement + Commander
  const stmtSection = document.getElementById('statement');
  const stmtCan = document.getElementById('statement-can');
  const stmtLineTop = document.querySelector('.statement-line--light');
  const stmtLineBot = document.querySelector('.statement-line--amber');
  const orderSection = document.getElementById('commander');
  const orderCanLeft = document.getElementById('order-can-left');
  const orderCanRight = document.getElementById('order-can-right');

  window.addEventListener('scroll', () => {
    const vh = window.innerHeight;
    if (stmtSection && stmtCan) {
      const r = stmtSection.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = (vh - r.top) / (vh + r.height); // 0 -> 1
        // Glissement horizontal opposé mesuré sur Brio (+80px -> -100px)
        const tx = 80 - p * 180;
        if (stmtLineTop) stmtLineTop.style.setProperty('--stmt-tx', tx.toFixed(2));
        if (stmtLineBot) stmtLineBot.style.setProperty('--stmt-tx', tx.toFixed(2));
        stmtCan.style.setProperty('--stmt-y', ((0.5 - p) * 40).toFixed(1));
        stmtCan.style.setProperty('--stmt-rot', (-4 + p * 9).toFixed(2));
      }
    }
    if (orderSection && orderCanLeft && orderCanRight) {
      const r = orderSection.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = (vh - r.top) / (vh + r.height);
        orderCanLeft.style.setProperty('--ord-y-l', ((0.5 - p) * 70).toFixed(1));
        orderCanRight.style.setProperty('--ord-y-r', ((p - 0.5) * 70).toFixed(1));
      }
    }
  }, { passive: true });

  // Révélation au défilement (once: true)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();
