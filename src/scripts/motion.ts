/**
 * Subtle page motion, driven by HTML attributes:
 * - .reveal            → gets .on when it scrolls into view (CSS does the fade/slide)
 * - [data-parallax]    → the <img> inside drifts gently while scrolling
 * - [data-count]       → counts up to the number when it scrolls into view
 *                        (optional data-suffix, e.g. "+")
 * Nothing moves for people who ask for reduced motion.
 */

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const target = el.querySelector<HTMLElement>('[data-count-value]') ?? el;
  const finalText = end.toLocaleString('en-US') + suffix;
  if (reduceMotion || !Number.isFinite(end)) {
    target.textContent = finalText;
    return;
  }
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    target.textContent = p < 1 ? Math.round(end * eased).toLocaleString('en-US') : finalText;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setupReveal() {
  const targets = document.querySelectorAll<HTMLElement>('.reveal, [data-count]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('on'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('on');
        if (el.dataset.count) countUp(el);
        io.unobserve(el);
      }
    },
    { threshold: 0.25 },
  );
  targets.forEach((el) => io.observe(el));
}

function setupParallax() {
  if (reduceMotion) return;
  const items = [...document.querySelectorAll<HTMLElement>('[data-parallax]')]
    .map((el) => ({ el, img: el.querySelector('img'), factor: Number(el.dataset.parallax) }))
    .filter((item) => item.img && Number.isFinite(item.factor));
  if (!items.length) return;

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    for (const { el, img, factor } of items) {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const offset = ((r.top + r.height / 2 - vh / 2) * factor) / r.height;
      img!.style.transform = `translate3d(0, ${(offset * 100).toFixed(2)}%, 0)`;
    }
    ticking = false;
  };
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

document.documentElement.classList.add('js');
setupReveal();
setupParallax();
