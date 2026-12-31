const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

// Menu khola ba bondho kora
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? '✕' : '☰';
}

menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setMenu(!navLinks.classList.contains('open'));
});

// Link-e ba baire click korle menu bondho
document.addEventListener('click', () => setMenu(false));

// Screen boro hole menu reset
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) setMenu(false);
});

// Scroll korle navbar ektu sada hobe
window.addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', window.scrollY > 30);
});

// Gallery slider
const slider = document.querySelector('.slider');
if (slider) {
  const stage = slider.querySelector('.show-stage');
  const slides = [...stage.querySelectorAll('img')];
  const dots = slider.querySelector('.show-dots');
  const total = slides.length;
  let current = 2;
  let paused = false;
  let timer;

  function show(index) {
    current = (index + total) % total;
    slides.forEach((img, i) => {
      // -2 theke 2 porjonto jayga
      img.dataset.pos = ((i - current + total + 2) % total) - 2;
    });
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', i === current));
  }

  // 4 second por por nije nije ghurbe
  function autoplay() {
    clearInterval(timer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => { if (!paused) show(current + 1); }, 4000);
  }

  function go(index) { show(index); autoplay(); }

  slides.forEach((img, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Photo ' + (i + 1));
    dot.addEventListener('click', () => go(i));
    dots.appendChild(dot);
    img.addEventListener('click', () => go(i));
  });

  slider.querySelector('.show-prev').addEventListener('click', () => go(current - 1));
  slider.querySelector('.show-next').addEventListener('click', () => go(current + 1));
  slider.addEventListener('mouseenter', () => { paused = true; });
  slider.addEventListener('mouseleave', () => { paused = false; });
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(current - 1);
    if (e.key === 'ArrowRight') go(current + 1);
  });

  // Mobile-e swipe
  let startX = null;
  stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    if (startX !== null && Math.abs(e.clientX - startX) > 40) go(current + (e.clientX < startX ? 1 : -1));
    startX = null;
  });
  stage.addEventListener('pointercancel', () => { startX = null; });

  show(current);
  autoplay();
}
