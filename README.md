# Calipers to Code

**How facial-recognition AI inherits the science of race.** An interactive website by Orayda Shagifa, made as an Enhanced Contribution for ANTHRO 2278A: Anthropology of Race, Ethnicity, and Identity (Western University).

**Live site:** https://orayda718.github.io/ai-racial-bias/

The site traces a line from nineteenth-century anthropometry (skull measuring, criminal "types," police mugshot archives) to modern facial recognition, and shows how the same logic of *measure, categorize, archive* produces racial bias today. Instead of long essays, readers work through hands-on labs: labelling faces, setting a match threshold, simulating training data and building their own regulation policy.

## Tech stack

| Area | Tools |
|---|---|
| Markup & styling | Hand-written HTML5 and CSS3 (custom properties, Grid, Flexbox, scroll-reveal animations), no framework |
| Interactivity | Vanilla JavaScript (ES6+), no build step or dependencies |
| Data visualization | Inline SVG charts and diagrams generated in JavaScript |
| Mapping | [Leaflet](https://leafletjs.com/) 1.9.4 with Esri World Light Gray tiles |
| Typography | Instrument Serif, Geist and Geist Mono (Google Fonts) |
| Media | Privacy-friendly YouTube embeds (youtube-nocookie, click-to-load, captions on) |
| Accessibility | WCAG-minded design: semantic landmarks, skip link, ARIA tabs and live regions, keyboard support, `prefers-reduced-motion`, text alternatives for the map; audited with [axe-core](https://github.com/dequelabs/axe-core) (0 violations) |
| Hosting & version control | Git, GitHub and GitHub Pages |

## Features

* **Fake product homepage.** A parody facial-recognition ad whose fine print reveals real error rates.
* **Calipers vs. code slider.** Drag between a Bertillon measurement card and a modern face embedding.
* **"You are the labeller."** See how three fictional people would be labelled by six real census and AI classification systems, and how often the labels disagree.
* **Error-rate chart and training-data simulator.** Explore the Gender Shades results and watch accuracy change as the dataset changes.
* **Threshold game.** Lower the match threshold and see who gets flagged when the real suspect isn't in the database.
* **Interactive map of Canadian cases.** Clearview AI, the RCMP, malls and Canadian Tire, with an accessible list view.
* **Policy builder and myth/fact cards.** Decide what to allow, limit or ban, and compare with real law.
* **Filterable media library, quizzes and a reading-progress bar.**

## Structure

| Page | Content |
|---|---|
| `index.html` | Introduction, key terms, roadmap |
| `history.html` | 01 · Measuring the Body |
| `machine.html` | 02 · Inside the Machine |
| `evidence.html` | 03 · The Evidence |
| `harms.html` | 04 · When the Match Is Wrong |
| `canada.html` | 05 · Closer to Home: Canada |
| `futures.html` | 06 · Refusal & Futures |
| `media.html` | Watch, Listen & Read library |
| `reflection.html` | Reflection and process journal |
| `references.html` | APA 7 reference list |
| `accessibility.html` | Accessibility & privacy statement |

Shared header, footer and page navigation are built by `assets/js/main.js`; each interactive chapter has its own script in `assets/js/`.

No real faces are used anywhere on the site.
