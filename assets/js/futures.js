/* Chapter 06 lab: policy builder. Choices stay in the browser only. */
(function () {
  const USES = [
    { id: 'phone', label: 'Unlocking your own phone with your face',
      law: 'Generally allowed everywhere. This is one-to-one verification you opt into, and your face data usually stays on your device.' },
    { id: 'mugshot', label: 'Police searching a mugshot database after a violent crime',
      law: 'Allowed with limits in most places. Detroit\'s 2024 settlement bans arrests based only on a face match. Canada has no specific law yet, and the Privacy Commissioner has called for one.' },
    { id: 'protest', label: 'Police scanning faces live at a public protest',
      law: 'The EU AI Act bans live remote biometric identification by police in public spaces, except in narrow cases such as searching for a specific missing person or preventing an imminent terrorist threat.' },
    { id: 'store', label: 'A store scanning every shopper to spot "known shoplifters"',
      law: 'B.C.\'s privacy commissioner found Canadian Tire stores broke the law doing this without consent. Even with consent, stores must show a reasonable purpose.' },
    { id: 'race', label: 'Software that labels people\'s race from their face',
      law: 'The EU AI Act bans biometric categorization systems that infer race. It is the clearest legal rejection of Galton-style "type reading."' },
    { id: 'scrape', label: 'A company scraping social media to build a face database',
      law: 'Found illegal in Canada (Clearview AI, 2021) and banned outright under the EU AI Act.' },
  ];
  const OPTS = ['Allow', 'Limit', 'Ban'];
  const picks = {};
  const root = document.getElementById('policy');

  root.innerHTML = USES.map(u => `
    <div class="system" data-u="${u.id}">
      <h3 id="pl-${u.id}">${u.label}</h3>
      <div class="choices" role="group" aria-labelledby="pl-${u.id}">
        ${OPTS.map(o => `<button type="button" class="choice" aria-pressed="false" data-v="${o}">${o}</button>`).join('')}
      </div>
      <p class="why" aria-live="polite"><strong>What the law says:</strong> ${u.law}</p>
    </div>`).join('') + '<div class="verdict" id="policy-sum" aria-live="polite">Make a choice for each use to see your overall stance.</div>';

  root.querySelectorAll('.system').forEach(block => {
    block.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
      block.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      picks[block.dataset.u] = b.dataset.v;
      block.querySelector('.why').classList.add('show');
      summary();
    }));
  });

  function summary() {
    const el = document.getElementById('policy-sum');
    const n = Object.keys(picks).length;
    if (n < USES.length) { el.textContent = `${n} of ${USES.length} decided…`; return; }
    const count = v => Object.values(picks).filter(x => x === v).length;
    const bans = count('Ban'), limits = count('Limit'), allows = count('Allow');
    let stance;
    if (bans >= 4) stance = 'You lean toward <strong>refusal</strong>: like San Francisco and the EU, you think some uses are too dangerous to fix with better accuracy.';
    else if (allows >= 4) stance = 'You lean toward <strong>permission</strong>. Look back at Chapter 04: who carries the risk when these systems fail?';
    else stance = 'You lean toward <strong>regulation</strong>: the technology can be used, but only with firm limits. That is close to where Canada\'s Privacy Commissioner stands.';
    el.innerHTML = `<strong>Your rulebook:</strong> ${allows} allow · ${limits} limit · ${bans} ban. ${stance}<br><span class="muted" style="font-size:14px">Your choices are not saved or sent anywhere.</span>`;
  }
})();
