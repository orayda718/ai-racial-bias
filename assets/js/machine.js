/* Chapter 02 labs: pipeline tabs + "You are the labeller" */

/* ---------- Tabs (WAI-ARIA tabs pattern) ---------- */
(function () {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = t => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });

  // Shimmer the embedding numbers so step 3 feels "live"
  const vec = document.getElementById('vec');
  if (vec && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (document.getElementById('p3').hidden) return;
      const n = Array.from({ length: 16 }, () => (Math.random() * 2 - 1).toFixed(3));
      vec.textContent = '[' + n.join(', ') + ', …]';
    }, 900);
  }
})();

/* ---------- Labelling lab ---------- */
(function () {
  const PEOPLE = [
    { name: 'Sofia, 21', desc: 'Born in Mexico City; moved to London, Ontario at 12. Her grandparents were of Spanish, Nahua (Indigenous Mexican) and Lebanese descent. She speaks Spanish at home and calls herself Latina.' },
    { name: 'Jordan, 19', desc: 'Born in London, Ontario. Their father\'s family has lived in Nova Scotia since the 1780s, descended from Black Loyalists; their mother is of Irish descent. They describe themselves as Black and mixed.' },
    { name: 'Priya, 24', desc: 'Born in Brampton, Ontario. Her parents immigrated from Guyana; her ancestors were brought from India to the Caribbean as indentured labourers in the 1800s. She calls herself Indo-Caribbean.' },
  ];

  const SYSTEMS = [
    { id: 'us1850', name: 'U.S. Census, 1850', kind: 'Census',
      opts: ['White', 'Black', 'Mulatto'],
      why: 'In 1850, "mulatto" was added just as slavery was being challenged. The categories were built to track Black ancestry, not to describe anyone else. Sofia and Priya have no fitting box at all.' },
    { id: 'can1901', name: 'Census of Canada, 1901', kind: 'Census',
      opts: ['White', 'Red', 'Black', 'Yellow'],
      why: 'Canada\'s 1901 census asked enumerators to record each person\'s "colour" using these four words, a direct echo of Blumenbach-style colour-coded races.' },
    { id: 'us1930', name: 'U.S. Census, 1930', kind: 'Census',
      opts: ['White', 'Negro', 'Mexican', 'Indian', 'Chinese', 'Japanese', 'Filipino', 'Hindu', 'Korean', 'Other'],
      why: '"Mexican" was a race only in 1930, then removed after protest. "Hindu" was used for all South Asians, whatever their religion. The boxes followed immigration politics, not biology.' },
    { id: 'gs', name: 'Gender Shades audit (2018)', kind: 'AI research',
      opts: ['Lighter skin', 'Darker skin'],
      why: 'Buolamwini and Gebru avoided race labels and grouped faces by skin type (Fitzpatrick I–III vs IV–VI). Notice you can\'t answer without seeing a photo, and lighting can change the answer.' },
    { id: 'fairface', name: 'FairFace dataset (2021)', kind: 'AI research',
      opts: ['White', 'Black', 'Indian', 'East Asian', 'Southeast Asian', 'Middle Eastern', 'Latino/Hispanic'],
      why: 'FairFace was built to be more balanced, and its labels were assigned by crowd-workers looking at photos. Labellers decided from appearance in seconds. The person pictured was never asked.' },
    { id: 'rfw', name: 'Racial Faces in the Wild (2019)', kind: 'AI research',
      opts: ['Caucasian', 'African', 'Asian', 'Indian'],
      why: 'A benchmark for measuring racial bias in face recognition, with just four groups. Everyone must fit one of them, and "Caucasian" is Blumenbach\'s word from 1795.' },
  ];

  const sysWrap = document.getElementById('systems');
  const result = document.getElementById('label-result');
  const nameEl = document.getElementById('p-name');
  const descEl = document.getElementById('p-desc');
  let current = 0;
  let picks = {};

  function render() {
    const p = PEOPLE[current];
    nameEl.textContent = p.name;
    descEl.textContent = p.desc;
    picks = {};
    sysWrap.innerHTML = SYSTEMS.map(s => `
      <div class="system" data-sys="${s.id}">
        <h3 id="h-${s.id}">${s.name}<span class="mono">${s.kind}</span></h3>
        <div class="choices" role="group" aria-labelledby="h-${s.id}">
          ${s.opts.map(o => `<button type="button" class="choice" aria-pressed="false" data-v="${o}">${o}</button>`).join('')}
          <button type="button" class="choice" aria-pressed="false" data-v="(no fitting box)"><em>None fit</em></button>
        </div>
        <p class="why">${s.why}</p>
      </div>`).join('');
    result.className = 'verdict';
    result.textContent = 'Pick a box for each system to see the result.';
    sysWrap.querySelectorAll('.system').forEach(block => {
      block.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
        block.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        picks[block.dataset.sys] = btn.dataset.v;
        block.querySelector('.why').classList.add('show');
        summarize();
      }));
    });
  }

  function summarize() {
    const done = Object.keys(picks).length;
    if (done < SYSTEMS.length) {
      result.className = 'verdict';
      result.textContent = `${done} of ${SYSTEMS.length} systems labelled…`;
      return;
    }
    const distinct = new Set(Object.values(picks).map(v => v.toLowerCase()));
    const first = PEOPLE[current].name.split(',')[0];
    result.className = 'verdict bad';
    result.innerHTML = `<strong>${first} was put into ${distinct.size} different categories across 6 systems.</strong>
      <div class="result-strip">${SYSTEMS.map(s => `<span>${s.name.split(' (')[0].replace('U.S. Census, ', 'US ').replace('Census of Canada, ', 'CA ')}: ${picks[s.id]}</span>`).join('')}</div>
      <p style="margin:12px 0 0">Same person, same body, different boxes. In a real dataset, ${first} would never be asked. A stranger would choose one label from a photo, and a model would learn it as a fact.</p>`;
  }

  document.querySelectorAll('.persona-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.persona-btn').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    current = +b.dataset.p;
    render();
  }));

  render();
})();
