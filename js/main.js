// Fit the 1920px design to the viewport width (no horizontal scroll)
const page = document.querySelector('.page');
const fitPage = () => {
  const scale = Math.min(1, document.documentElement.clientWidth / 1920);
  page.style.zoom = scale;
};
fitPage();
window.addEventListener('resize', fitPage);

// Tabs: toggle active state within each tablist
document.querySelectorAll('[role="tablist"]').forEach((list) => {
  const tabs = list.querySelectorAll('[role="tab"]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
    });
  });
});

// Horizontal scrollers: mouse drag + linked progress bar
document.querySelectorAll('.scroll-x').forEach((el) => {
  let startX = 0;
  let startLeft = 0;
  let dragging = false;
  let moved = false;

  el.addEventListener('mousedown', (e) => {
    dragging = true;
    moved = false;
    startX = e.pageX;
    startLeft = el.scrollLeft;
    el.classList.add('is-dragging');
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 3) moved = true;
    el.scrollLeft = startLeft - dx;
  });
  window.addEventListener('mouseup', () => {
    dragging = false;
    el.classList.remove('is-dragging');
  });
  // Prevent link clicks / image drag after a drag gesture
  el.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  el.addEventListener('dragstart', (e) => e.preventDefault());

  const barId = el.dataset.progress;
  const bar = barId && document.getElementById(barId);
  if (bar) {
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const track = bar.parentElement.clientWidth - bar.offsetWidth;
      const ratio = max > 0 ? el.scrollLeft / max : 0;
      bar.style.transform = `translateX(${ratio * track}px)`;
    };
    el.addEventListener('scroll', update, { passive: true });
    update();
  }
});

// Up button: show after 100px of scroll, smooth-scroll to top on click
const upBtn = document.querySelector('.up-btn');
if (upBtn) {
  const toggleUpBtn = () => upBtn.classList.toggle('is-visible', window.scrollY > 100);
  toggleUpBtn();
  window.addEventListener('scroll', toggleUpBtn, { passive: true });
  upBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
