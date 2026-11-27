/* Chapter 05 lab: map of facial-recognition cases in Canada.
   The list is the accessible primary interface; the map mirrors it. */
(function () {
  const CASES = [
    { id: 'clearview', type: 'Private company', place: 'Ottawa–Gatineau (federal investigation)', year: '2021', lat: 45.43, lng: -75.72,
      title: 'Clearview AI ruled illegal',
      body: 'Clearview AI built a database of more than three billion face images by scraping social media and other websites, and sold searches to police. A joint investigation by the federal Privacy Commissioner and the privacy authorities of Québec, British Columbia and Alberta found that this amounted to mass surveillance and broke Canadian privacy law. Clearview had already stopped offering its service in Canada during the investigation.',
      cite: 'OPC, 2021a' },
    { id: 'rcmp', type: 'Police', place: 'Ottawa, ON (RCMP headquarters)', year: '2020–21', lat: 45.38, lng: -75.73,
      title: 'The RCMP used Clearview, then denied it',
      body: 'The RCMP first denied using Clearview AI, then admitted in early 2020 that it had. In June 2021, the Privacy Commissioner told Parliament that the RCMP had broken the federal Privacy Act by using a service built on illegally collected images. The Commissioner called for clear legal limits on police use of facial recognition.',
      cite: 'OPC, 2021b' },
    { id: 'tps', type: 'Police', place: 'Toronto, ON', year: '2019–20', lat: 43.66, lng: -79.39,
      title: 'Toronto Police officers trial Clearview',
      body: 'Some Toronto Police officers used Clearview AI from late 2019 without the knowledge of senior leadership. When this became public in February 2020, the police chief ordered them to stop. Toronto\'s police board later adopted one of Canada\'s first policies on police use of AI.',
      cite: 'OPC, 2021b' },
    { id: 'cf', type: 'Retail', place: 'Calgary, AB (and 11 other malls)', year: '2018–20', lat: 50.99, lng: -114.07,
      title: 'Hidden cameras in mall directories',
      body: 'In 2018, a shopper at Calgary\'s Chinook Centre noticed a software error on a mall directory screen that revealed facial-recognition code. Investigators later found that Cadillac Fairview had cameras inside directory screens at 12 malls across Canada, capturing about five million images of shoppers\' faces to estimate age and gender, without meaningful consent. Privacy commissioners found this broke the law.',
      cite: 'OPC, 2020' },
    { id: 'ct', type: 'Retail', place: 'British Columbia (12 stores)', year: '2018–21', lat: 49.25, lng: -123.0,
      title: 'Canadian Tire stores scanned customers',
      body: 'A survey by British Columbia\'s privacy commissioner found that 12 Canadian Tire stores in B.C. had been using facial recognition on customers for about three years. The commissioner investigated four of them and found that they broke B.C. privacy law: customers were not told and did not consent, and the stores could not show a reasonable purpose for collecting faces. The stores shut the systems down and deleted the data, and Canadian Tire later prohibited the technology in its stores.',
      cite: 'OIPC BC, 2023' },
    { id: 'cps', type: 'Police', place: 'Calgary, AB', year: '2014–', lat: 51.05, lng: -114.06,
      title: 'Early police adoption',
      body: 'In 2014, Calgary Police Service became the first police agency in Canada to use facial recognition, comparing crime-scene photos and video against its database of mugshots of people who had been charged. Other services, including Edmonton, followed with similar systems, usually without a specific law setting out when they may be used.',
      cite: 'City of Calgary, 2014' },
    { id: 'cbsa', type: 'Border', place: 'Major airports (e.g., Toronto Pearson)', year: '2017–', lat: 43.68, lng: -79.62,
      title: 'Face checks at the border',
      body: 'The Canada Border Services Agency uses kiosks at major airports that compare travellers\' faces with their passport photos. This is "one-to-one" verification, which is generally more accurate than searching a whole database, but error rates still vary by demographic group, and borders are places where a mistake can have serious consequences for racialized travellers and refugees.',
      cite: 'Grother et al., 2019' },
  ];

  const list = document.getElementById('site-list');
  const detail = document.getElementById('site-detail');
  let filter = 'all';
  let map = null;
  const markers = {};

  function showDetail(c) {
    detail.innerHTML = `<span class="tag">${c.type} · ${c.place} · ${c.year}</span>
      <h3>${c.title}</h3><p>${c.body}</p><p class="cite">${c.cite}</p>`;
    list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === c.id)));
    if (map) {
      map.flyTo([c.lat, c.lng], 6, { duration: 0.8 });
      markers[c.id].openPopup();
    }
  }

  function renderList() {
    const items = CASES.filter(c => filter === 'all' || c.type === filter);
    list.innerHTML = items.map(c => `<li><button type="button" aria-pressed="false" data-id="${c.id}">
      <span class="k">${c.type} · ${c.year}</span><strong>${c.title}</strong></button></li>`).join('');
    list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => showDetail(CASES.find(c => c.id === b.dataset.id))));
    if (map) {
      CASES.forEach(c => {
        const show = filter === 'all' || c.type === filter;
        if (show && !map.hasLayer(markers[c.id])) markers[c.id].addTo(map);
        if (!show && map.hasLayer(markers[c.id])) map.removeLayer(markers[c.id]);
      });
    }
  }

  // Map (progressive enhancement: the list works without it)
  if (window.L) {
    map = L.map('map', { scrollWheelZoom: false }).setView([52, -96], 3);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors', maxZoom: 12,
    }).addTo(map);
    const icon = L.divIcon({ className: '', html: '<span style="display:block;width:16px;height:16px;border-radius:50%;background:#7c3aed;border:3px solid #fff;box-shadow:0 0 0 4px rgba(124,58,237,.25)"></span>', iconSize: [16, 16], iconAnchor: [8, 8] });
    CASES.forEach(c => {
      markers[c.id] = L.marker([c.lat, c.lng], { icon, title: c.title, alt: c.title, keyboard: true })
        .bindPopup(`<strong>${c.title}</strong><br>${c.place}`)
        .on('click', () => showDetail(c))
        .addTo(map);
    });
  } else {
    document.getElementById('map').style.display = 'none';
  }

  document.querySelectorAll('.flt').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.flt').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    filter = b.dataset.f;
    renderList();
  }));

  renderList();
})();
