/* Chapter 03 labs: Gender Shades chart + toy training-data simulator */

const GROUPS = [
  { id: 'df', name: 'Darker-skinned women' },
  { id: 'dm', name: 'Darker-skinned men' },
  { id: 'lf', name: 'Lighter-skinned women' },
  { id: 'lm', name: 'Lighter-skinned men' },
];

function barRow(name, value, max, bad) {
  const w = Math.max(1.5, (value / max) * 100);
  return `<div class="bar-row"><span class="bar-name">${name}</span>
    <div class="bar-track" aria-hidden="true"><div class="bar-fill${bad ? ' bad' : ''}" style="width:${w}%"></div></div>
    <span class="bar-val">${value.toFixed(1)}%</span></div>`;
}

/* ---------- Gender Shades (Buolamwini & Gebru, 2018, Table 4) ---------- */
(function () {
  const DATA = {
    microsoft: { df: 20.8, dm: 6.0, lf: 1.7, lm: 0.0 },
    facepp:    { df: 34.5, dm: 0.7, lf: 6.0, lm: 0.8 },
    ibm:       { df: 34.7, dm: 12.0, lf: 7.1, lm: 0.3 },
  };
  const wrap = document.getElementById('gs-bars');
  const draw = co => {
    const d = DATA[co];
    const worst = Math.max(...Object.values(d));
    wrap.innerHTML = GROUPS.map(g => barRow(g.name, d[g.id], 40, d[g.id] === worst)).join('');
  };
  document.querySelectorAll('.co').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.co').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    draw(b.dataset.co);
  }));
  draw('ibm');
})();

/* ---------- Toy simulator ---------- */
(function () {
  const PRESETS = {
    lfw: { lm: 64, lf: 19, dm: 13, df: 4 },
    balanced: { lm: 25, lf: 25, dm: 25, df: 25 },
  };
  const share = { ...PRESETS.lfw };
  const sliders = document.getElementById('sliders');
  const bars = document.getElementById('sim-bars');
  const verdict = document.getElementById('sim-verdict');

  // Teaching model: error falls with the square root of a group's share of the data,
  // plus a small floor. Calibrated so the "pale male" preset lands near Gender Shades-sized gaps.
  const err = pct => Math.min(45, 0.4 + 60 / Math.sqrt(Math.max(pct, 0.5) * 3.2) - 3.2);

  sliders.innerHTML = GROUPS.map(g => `
    <div style="margin-bottom:18px">
      <label class="range-label" for="s-${g.id}"><span>${g.name}</span><output id="o-${g.id}"></output></label>
      <input class="range" type="range" id="s-${g.id}" min="1" max="85" step="1" data-g="${g.id}">
    </div>`).join('');

  function normalize(changed) {
    // keep total at 100 by scaling the other groups proportionally
    const others = GROUPS.map(g => g.id).filter(id => id !== changed);
    const rest = 100 - share[changed];
    const sumOthers = others.reduce((s, id) => s + share[id], 0) || 1;
    others.forEach(id => { share[id] = Math.max(1, (share[id] / sumOthers) * rest); });
  }

  function draw() {
    GROUPS.forEach(g => {
      document.getElementById('s-' + g.id).value = Math.round(share[g.id]);
      document.getElementById('o-' + g.id).textContent = Math.round(share[g.id]) + '%';
    });
    const e = Object.fromEntries(GROUPS.map(g => [g.id, Math.max(0.2, err(share[g.id]))]));
    const worst = Math.max(...Object.values(e));
    const best = Math.min(...Object.values(e));
    bars.innerHTML = GROUPS.map(g => barRow(g.name, e[g.id], 40, e[g.id] === worst && worst - best > 2)).join('');
    const ratio = worst / best;
    if (ratio > 4) {
      verdict.className = 'verdict bad';
      verdict.innerHTML = `<strong>Gap: ${ratio.toFixed(0)}× higher error</strong> for the worst-served group than the best. On a press release, the <em>average</em> would still look impressive.`;
    } else if (ratio > 1.6) {
      verdict.className = 'verdict';
      verdict.innerHTML = `<strong>Gap: ${ratio.toFixed(1)}×.</strong> Better, but still unequal. Try making the dataset fully balanced.`;
    } else {
      verdict.className = 'verdict';
      verdict.innerHTML = `<strong>Gap closed (${ratio.toFixed(1)}×).</strong> Balanced data narrows the gap, but now ask: who is this system for, and who will it be pointed at?`;
    }
  }

  sliders.addEventListener('input', e => {
    const id = e.target.dataset.g;
    if (!id) return;
    share[id] = +e.target.value;
    normalize(id);
    draw();
  });
  document.querySelectorAll('.preset').forEach(b => b.addEventListener('click', () => {
    Object.assign(share, PRESETS[b.dataset.preset]);
    draw();
  }));
  draw();
})();
