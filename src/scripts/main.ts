/**
 * Page behaviour: language preference, chalk dust, scroll reveals,
 * header chrome, scroll spy and portrait parallax.
 * All copy and markup are rendered at build time; this only moves things.
 */

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* ---------------- language preference ---------------- */

document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = link.dataset.langLink;
    if (target !== 'en' && target !== 'ar') return;
    try {
      localStorage.setItem('abd-lang', target);
    } catch {
      /* private mode: the link still navigates */
    }
  });
});

/* ---------------- chalk dust ---------------- */

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  amp: number;
  phase: number;
  speed: number;
  alpha: number;
}

const canvas = document.querySelector<HTMLCanvasElement>('#dust');

if (canvas && !reduceMotion) {
  const ctx = canvas.getContext('2d');

  if (ctx) {
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;

    const make = (): void => {
      const count = Math.min(84, Math.max(26, Math.round((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.5 + Math.random() * 1.6,
        vy: 0.05 + Math.random() * 0.2,
        amp: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0004 + Math.random() * 0.0009,
        alpha: 0.05 + Math.random() * 0.12,
      }));
    };

    const resize = (): void => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
    };

    const draw = (t: number): void => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#efedf8';
      for (const p of particles) {
        p.y -= p.vy;
        if (p.y < -6) {
          p.y = height + 6;
          p.x = Math.random() * width;
        }
        const x = p.x + Math.sin(t * p.speed + p.phase) * p.amp;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        raf = requestAnimationFrame(draw);
      }
    });
  }
}

/* ---------------- reveal on scroll ---------------- */

const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');

if ('IntersectionObserver' in window && revealables.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ---------------- header, progress, spy ---------------- */

const header = document.querySelector<HTMLElement>('#header');
const bar = document.querySelector<HTMLElement>('.progress');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav a'));
const sections = navLinks
  .map((a) => {
    const href = a.getAttribute('href');
    return href ? document.querySelector<HTMLElement>(href) : null;
  })
  .filter((section): section is HTMLElement => section !== null);

let ticking = false;

const onScroll = (): void => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (header) header.classList.toggle('is-scrolled', y > 28);
    if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max)})`;

    let active = '';
    const mark = y + window.innerHeight * 0.42;
    for (const section of sections) {
      if (section.offsetTop <= mark) active = section.id;
    }
    if (active) {
      navLinks.forEach((a) => {
        a.setAttribute('aria-current', a.getAttribute('href') === `#${active}` ? 'true' : 'false');
      });
    } else {
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
    }
    ticking = false;
  });
};

addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
onScroll();

/* ---------------- portrait parallax ---------------- */

const hero = document.querySelector<HTMLElement>('.hero');
const portrait = document.querySelector<HTMLElement>('.portrait');

if (hero && portrait && finePointer && !reduceMotion) {
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let running = false;

  const loop = (): void => {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    portrait.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
    if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  };

  hero.addEventListener(
    'pointermove',
    (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 10;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 8;
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    },
    { passive: true },
  );

  hero.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  });
}
