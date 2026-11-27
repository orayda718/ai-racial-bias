/* Chapter 04 lab: threshold game. The real thief is NOT in the gallery. */
(function () {
  const GALLERY = [
    { name: 'D. Morgan', init: 'DM', tone: '#5b3a29', score: 0.84 },
    { name: 'K. Asante', init: 'KA', tone: '#6b4430', score: 0.80 },
    { name: 'T. Brooks', init: 'TB', tone: '#4a2f22', score: 0.76 },
    { name: 'J. Clarke', init: 'JC', tone: '#7a5038', score: 0.71 },
    { name: 'R. Novak', init: 'RN', tone: '#c99a7b', score: 0.66 },
    { name: 'M. Chen', init: 'MC', tone: '#b98a63', score: 0.62 },
    { name: 'S. Walsh', init: 'SW', tone: '#d8b094', score: 0.57 },
    { name: 'P. Duarte', init: 'PD', tone: '#a87652', score: 0.53 },
  ];
  // Shuffle display order so the darkest faces aren't simply first
  const ORDER = [4, 0, 6, 2, 5, 1, 7, 3];

  const lineup = document.getElementById('lineup');
  const thr = document.getElementById('thr');
  const out = document.getElementById('thr-out');
  const verdict = document.getElementById('thr-verdict');
  const decision = document.getElementById('decision');
  const topName = document.getElementById('top-name');
  const dOut = document.getElementById('d-out');

  lineup.innerHTML = ORDER.map(i => {
    const p = GALLERY[i];
    return `<div class="suspect" id="g${i}">
      <div class="face${p.score < 0.7 ? ' light' : ''}" style="background:${p.tone}" aria-hidden="true">${p.init}</div>
      <div class="who">${p.name}</div>
      <div class="score">score ${p.score.toFixed(2)}</div>
      <span class="flag">Possible match</span>
    </div>`;
  }).join('');

  function update() {
    const t = +thr.value;
    out.textContent = t.toFixed(2);
    const flagged = GALLERY.map((p, i) => ({ ...p, i })).filter(p => p.score >= t);
    GALLERY.forEach((p, i) => document.getElementById('g' + i).classList.toggle('flagged', p.score >= t));
    dOut.hidden = true;
    if (!flagged.length) {
      verdict.className = 'verdict';
      verdict.innerHTML = '<strong>No matches.</strong> At this threshold the system finds no one similar enough. Try lowering it, as many real investigators do when a search comes back empty.';
      decision.hidden = true;
      return;
    }
    const dark = flagged.filter(p => p.score >= 0.7).length;
    verdict.className = 'verdict bad';
    verdict.innerHTML = `<strong>${flagged.length} possible match${flagged.length > 1 ? 'es' : ''} flagged.</strong> ` +
      (dark === flagged.length
        ? 'Every flagged person is darker-skinned.'
        : `${dark} of ${flagged.length} flagged people are darker-skinned.`) +
      ' Remember: the man in the video is <em>not in this database at all</em>. Every "match" here is an innocent person.';
    const top = flagged.sort((a, b) => b.score - a.score)[0];
    topName.textContent = `${top.name} (score ${top.score.toFixed(2)})`;
    decision.hidden = false;
  }

  document.getElementById('d-arrest').addEventListener('click', () => {
    dOut.hidden = false;
    dOut.className = 'verdict bad';
    dOut.innerHTML = '<strong>You just arrested an innocent person.</strong> This is close to what happened to Robert Williams: a blurry still, a top search result, and a photo line-up built around the computer\'s pick. He spent about 30 hours in custody.';
  });
  document.getElementById('d-investigate').addEventListener('click', () => {
    dOut.hidden = false;
    dOut.className = 'verdict';
    dOut.innerHTML = '<strong>Good call.</strong> Checking alibis, phone records or other evidence would have cleared this person. Detroit\'s 2024 settlement now requires exactly this: a face match alone cannot justify an arrest.';
  });

  thr.addEventListener('input', update);
  update();
})();
