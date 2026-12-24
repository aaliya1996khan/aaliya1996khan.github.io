// ---------- Theme toggle ----------
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
function currentTheme() {
  return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
if (toggle) {
  root.dataset.theme = currentTheme();
  toggle.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
}

// ---------- The town's own day and night switch ----------
const night = document.getElementById('night');
if (night) {
  const label = () => { night.textContent = currentTheme() === 'dark' ? 'Wake the town up' : 'Turn on the night'; };
  label();
  night.addEventListener('click', () => toggle.click());
  toggle.addEventListener('click', label);
}

// ---------- Projects: view more ----------
const grid = document.getElementById('workGrid');
const moreBtn = document.getElementById('moreBtn');
if (moreBtn && grid) {
  moreBtn.addEventListener('click', () => {
    const open = grid.classList.toggle('show-all');
    moreBtn.textContent = open ? 'Show fewer projects' : 'View more projects';
    moreBtn.setAttribute('aria-expanded', open);
    if (!open) document.getElementById('projects').scrollIntoView();
  });
}

// ---------- Project dialog ----------
const dlg = document.getElementById('projectDialog');
if (dlg) {
  const title = document.getElementById('dlgTitle');
  const body = document.getElementById('dlgBody');
  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (card.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); card.dispatchEvent(new MouseEvent('click')); }
    });
    card.addEventListener('click', () => {
      const tpl = document.getElementById(card.dataset.project);
      const frag = tpl.content.cloneNode(true);
      title.replaceChildren(frag.querySelector('.num'), frag.querySelector('h3'));
      body.replaceChildren(frag);
      dlg.showModal();
      body.scrollTop = 0;
    });
  });
  document.getElementById('dlgClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
