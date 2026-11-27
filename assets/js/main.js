/* Calipers to Code — shared site behaviour
   Header, footer, pager, reveal-on-scroll, flip cards, quizzes, glitch text. */

document.documentElement.classList.remove('no-js');

const CHAPTERS = [
  { n: '01', href: 'history.html', title: 'Measuring the Body' },
  { n: '02', href: 'machine.html', title: 'Inside the Machine' },
  { n: '03', href: 'evidence.html', title: 'The Evidence' },
  { n: '04', href: 'harms.html', title: 'When the Match Is Wrong' },
  { n: '05', href: 'canada.html', title: 'Closer to Home: Canada' },
  { n: '06', href: 'futures.html', title: 'Refusal & Futures' },
];

const here = location.pathname.split('/').pop() || 'index.html';

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <path d="M6 10V6h4M22 6h4v4M26 22v4h-4M10 26H6v-4" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/>
  <circle cx="16" cy="16" r="6.5" fill="none" stroke="#140217" stroke-width="1.6"/>
  <path d="M9.5 16h13" stroke="#140217" stroke-width="1.2" stroke-dasharray="2 2"/>
</svg>`;

function buildHeader() {
  const slot = document.getElementById('site-header');
  if (!slot) return;
  const chapterItems = CHAPTERS.map(c =>
    `<li><a href="${c.href}"${here === c.href ? ' aria-current="page"' : ''}><span>${c.n}</span>${c.title}</a></li>`).join('');
  const link = (href, label, extra = '') =>
    `<li><a href="${href}"${here === href ? ' aria-current="page"' : ''}${extra}>${label}</a></li>`;
  slot.outerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="progress" aria-hidden="true"></div>
  <header class="site-header">
    <nav class="nav" aria-label="Main">
      <a class="brand" href="index.html">${LOGO}<span>Calipers&nbsp;to&nbsp;Code</span></a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
      <ul class="nav-links" id="nav-links">
        ${link('index.html', 'Home')}
        <li class="chapter-menu">
          <button aria-expanded="false" aria-controls="chapter-list">Chapters <span aria-hidden="true">▾</span></button>
          <ol id="chapter-list">${chapterItems}</ol>
        </li>
        ${link('media.html', 'Watch &amp; Read')}
        ${link('reflection.html', 'Reflection')}
        ${link('references.html', 'Sources')}
        <li><a class="nav-cta" href="history.html">Start&nbsp;→</a></li>
      </ul>
    </nav>
  </header>`;

  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  const chBtn = document.querySelector('.chapter-menu > button');
  const chList = document.getElementById('chapter-list');
  chBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = chList.classList.toggle('open');
    chBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.chapter-menu')) { chList.classList.remove('open'); chBtn.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && chList.classList.contains('open')) {
      chList.classList.remove('open'); chBtn.setAttribute('aria-expanded', 'false'); chBtn.focus();
    }
  });
}

function buildFooter() {
  const slot = document.getElementById('site-footer');
  if (!slot) return;
  slot.outerHTML = `
  <footer class="site-footer">
    <div class="inner">
      <div>
        <h2>Calipers to Code</h2>
        <p>How facial recognition inherits the logic of nineteenth-century race science, and what anthropology can do about it.</p>
        <p>Created by <strong style="color:#fff">Orayda Shagifa</strong> as an Enhanced Contribution for ANTHRO 2278A: Anthropology of Race, Ethnicity, and Identity, Western University, Fall/Winter 2026.</p>
      </div>
      <div>
        <p class="h">Chapters</p>
        <ul>${CHAPTERS.map(c => `<li><a href="${c.href}">${c.n} · ${c.title}</a></li>`).join('')}</ul>
      </div>
      <div>
        <p class="h">More</p>
        <ul>
          <li><a href="media.html">Watch, Listen &amp; Read</a></li>
          <li><a href="reflection.html">Reflection &amp; process journal</a></li>
          <li><a href="references.html">References</a></li>
          <li><a href="accessibility.html">Accessibility statement</a></li>
        </ul>
      </div>
    </div>
    <div class="base"><span>© ${new Date().getFullYear()} Orayda Shagifa · No real faces are used on this site.</span><span>Made for educational purposes</span></div>
  </footer>`;
}

/* Previous / next chapter links */
function buildPager() {
  const slot = document.getElementById('pager');
  if (!slot) return;
  const order = [
    { href: 'index.html', title: 'Introduction', n: '00' },
    ...CHAPTERS,
    { href: 'media.html', title: 'Watch, Listen & Read', n: 'Library' },
    { href: 'reflection.html', title: 'Reflection & Process', n: 'Reflection' },
    { href: 'references.html', title: 'References', n: 'Sources' },
  ];
  const i = order.findIndex(c => c.href === here);
  if (i === -1) return;
  const prev = order[i - 1], next = order[i + 1];
  slot.innerHTML =
    (prev ? `<a href="${prev.href}"><span class="mono">← Previous · ${prev.n}</span><span class="t">${prev.title}</span></a>` : '<span class="empty"></span>') +
    (next ? `<a href="${next.href}"><span class="mono">Next · ${next.n} →</span><span class="t">${next.title}</span></a>` : '');
}

/* Reading progress bar */
function progress() {
  const bar = document.querySelector('.progress');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const pct = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.width = (pct * 100).toFixed(2) + '%';
  };
  document.addEventListener('scroll', update, { passive: true });
  update();
}

/* Reveal on scroll */
function reveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(e => io.observe(e));
}

/* Flip cards (buttons with aria-pressed) */
function flips() {
  document.querySelectorAll('.flip').forEach(card => {
    card.addEventListener('click', () => {
      const on = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!on));
    });
  });
}

/* Quizzes: <form class="quiz"> with fieldsets; each option has data-correct on the right one,
   each fieldset has a .feedback with data-good / data-bad text. */
function quizzes() {
  document.querySelectorAll('form.quiz').forEach(form => {
    const sets = [...form.querySelectorAll('fieldset')];
    const scoreEl = form.querySelector('.quiz-score');
    let answered = 0, right = 0;
    sets.forEach(fs => {
      const btns = [...fs.querySelectorAll('.choice')];
      const fb = fs.querySelector('.feedback');
      btns.forEach(b => b.addEventListener('click', () => {
        if (fs.dataset.done) return;
        fs.dataset.done = '1';
        answered++;
        const ok = b.hasAttribute('data-correct');
        if (ok) right++;
        btns.forEach(x => {
          x.disabled = true;
          if (x.hasAttribute('data-correct')) x.classList.add('correct');
        });
        if (!ok) b.classList.add('wrong');
        b.setAttribute('aria-pressed', 'true');
        fb.innerHTML = `<strong>${ok ? 'Yes.' : 'Not quite.'}</strong> ${fb.dataset.explain}`;
        fb.classList.add('show', ok ? 'good' : 'bad');
        if (scoreEl) scoreEl.textContent = `Score: ${right} / ${sets.length}` + (answered === sets.length ? ' · complete' : '');
      }));
    });
    form.addEventListener('submit', e => e.preventDefault());
  });
}

/* Glitch any .glitch element when it scrolls into view */
function glitches() {
  const els = document.querySelectorAll('.glitch');
  if (!els.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
  }, { threshold: 0.6 });
  els.forEach(e => io.observe(e));
}

/* External links open in a new tab, and say so to screen-reader users.
   Watches for links added later (media cards, map credits). */
function externalLinks(root = document) {
  root.querySelectorAll('a[href^="http"]').forEach(a => {
    if (a.dataset.ext) return;
    let url;
    try { url = new URL(a.href); } catch (e) { return; }
    if (url.origin === location.origin) return;
    a.dataset.ext = '1';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    const note = document.createElement('span');
    note.className = 'sr-only';
    note.textContent = ' (opens in a new tab)';
    a.appendChild(note);
  });
}
new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && externalLinks(n.parentNode || n))))
  .observe(document.documentElement, { childList: true, subtree: true });

buildHeader();
buildFooter();
externalLinks();
buildPager();
progress();
reveal();
flips();
quizzes();
glitches();
