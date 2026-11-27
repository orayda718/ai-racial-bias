/* ============================================================
   WATCH, LISTEN & READ: edit this list to add your own finds.
   ------------------------------------------------------------
   Each item:
     type:     'Video' | 'Documentary' | 'Article' | 'Report' | 'Book' | 'Podcast'
     title, creator, year
     youtube:  (optional) the YouTube video ID, the part after "v=" in the link
     url:      (optional) link for non-YouTube items
     note:     2–3 sentences IN YOUR OWN WORDS: why it matters
     connects: which chapter / course idea it links to
   ============================================================ */
window.MEDIA = [
  {
    type: 'Video', title: 'The Coded Gaze: Unmasking Algorithmic Bias', creator: 'Joy Buolamwini', year: 2016,
    youtube: '162VzSzzoPs',
    note: 'The short video where Buolamwini first shows a face tracker ignoring her face until she puts on a white mask. It\'s the clearest two-minute demonstration of "who the system was built to see."',
    connects: 'Chapter 02 · Step 1, Detect',
  },
  {
    type: 'Video', title: 'How I\'m fighting bias in algorithms', creator: 'Joy Buolamwini · TED', year: 2016,
    youtube: 'UG_X_7g63rY',
    note: 'An accessible TED talk on how training data creates the "coded gaze," and why inclusive datasets and audits matter. Good to watch before Chapter 03.',
    connects: 'Chapter 03 · The Evidence',
  },
  {
    type: 'Video', title: 'Gender Shades', creator: 'MIT Media Lab', year: 2018,
    youtube: 'TWWsW1w-BVo',
    note: 'The official video summary of the Gender Shades study, with the intersectional error rates visualized. It pairs directly with Lab 03a.',
    connects: 'Chapter 03 · Lab 03a',
  },
  {
    type: 'Video', title: 'AI, Ain\'t I A Woman?', creator: 'Joy Buolamwini', year: 2018,
    youtube: 'QxuyfWoVV98',
    note: 'A spoken-word piece in which AI systems misgender iconic Black women. The title echoes Sojourner Truth\'s 1851 speech, linking an old struggle over who counts as a "woman" to a new one.',
    connects: 'Chapter 06 · Art as refusal; intersectionality',
  },
  {
    type: 'Documentary', title: 'Coded Bias (trailer)', creator: 'Dir. Shalini Kantayya', year: 2020,
    youtube: 'jZl55PsfZJQ',
    note: 'A feature documentary following Buolamwini\'s research and its fallout, from Brooklyn tenants fighting facial recognition in their building to police trials of live face scanning in London. Watch the full film if you can; availability varies by platform.',
    connects: 'Chapters 03, 04 & 06',
  },
  {
    type: 'Article', title: 'Wrongfully Accused by an Algorithm', creator: 'Kashmir Hill · The New York Times', year: 2020,
    url: 'https://www.nytimes.com/2020/06/24/technology/facial-recognition-arrest.html',
    note: 'The first major report on Robert Williams\'s wrongful arrest. It shows step by step how a blurry still and a database search became an arrest warrant.',
    connects: 'Chapter 04 · Case files',
  },
  {
    type: 'Report', title: 'The Perpetual Line-Up', creator: 'Georgetown Law Center on Privacy & Technology', year: 2016,
    url: 'https://www.perpetuallineup.org/',
    note: 'The report that revealed half of American adults were already in police face-recognition networks, mostly through driver\'s licence photos. It shows how a whole population becomes a "line-up."',
    connects: 'Chapter 03 · 117M stat; Chapter 01 · the archive',
  },
  {
    type: 'Report', title: 'Joint investigation of Clearview AI', creator: 'Office of the Privacy Commissioner of Canada', year: 2021,
    url: 'https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2021/pipeda-2021-001/',
    note: 'The Canadian ruling that Clearview\'s face-scraping was illegal mass surveillance. It\'s a primary source showing how Canadian law frames this harm as a privacy problem.',
    connects: 'Chapter 05 · Canada',
  },
  {
    type: 'Report', title: 'FRVT Part 3: Demographic Effects (NISTIR 8280)', creator: 'Grother, Ngan & Hanaoka · NIST', year: 2019,
    url: 'https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf',
    note: 'The U.S. government\'s large-scale test of 189 algorithms. It\'s dense, but the summary at the start is readable and backs up the 10-to-100-times figure.',
    connects: 'Chapter 03 · NIST',
  },
  {
    type: 'Book', title: 'Race After Technology', creator: 'Ruha Benjamin', year: 2019,
    url: 'https://www.ruhabenjamin.com/race-after-technology',
    note: 'Introduces the "New Jim Code," the idea that technologies can deepen discrimination while appearing neutral or even helpful. It\'s the theoretical backbone for much of this site.',
    connects: 'Chapters 02 & 03',
  },
  {
    type: 'Book', title: 'Dark Matters: On the Surveillance of Blackness', creator: 'Simone Browne', year: 2015,
    url: 'https://www.dukeupress.edu/dark-matters',
    note: 'Traces surveillance from slave ships and lantern laws to biometrics. It shows that facial recognition is a new layer on a very old practice.',
    connects: 'Chapter 04 · Analysis',
  },
  {
    type: 'Book', title: 'Unmasking AI', creator: 'Joy Buolamwini', year: 2023,
    note: 'Buolamwini\'s memoir of the research behind Gender Shades and the Algorithmic Justice League. Very readable, and it shows the human side of auditing.',
    connects: 'Chapters 02, 03 & 06',
  },
];
