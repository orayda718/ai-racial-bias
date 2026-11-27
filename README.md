# Calipers to Code

**How facial-recognition AI inherits the science of race.** An interactive website made as an Enhanced Contribution for ANTHRO 2278A: Anthropology of Race, Ethnicity, and Identity (Western University).

Live site: https://orayda718.github.io/ai-racial-bias/

## Structure

| Page | Content | Interactive lab |
|---|---|---|
| `index.html` | Introduction (fake "FaceMatch" product hero), key terms, roadmap | Fine-print reveal |
| `history.html` | 01 · Measuring the Body: Blumenbach, Morton, Lombroso, Galton, Bertillon | Calipers vs. code slider, timeline |
| `machine.html` | 02 · Inside the Machine: how FRT works, who assigns race labels | Pipeline stepper, "You are the labeller" |
| `evidence.html` | 03 · The Evidence: Gender Shades, NIST | Error-rate chart, training-data simulator |
| `harms.html` | 04 · When the Match Is Wrong: wrongful arrests | Threshold game |
| `canada.html` | 05 · Closer to Home: Clearview, RCMP, malls, Canadian Tire | Map + case list |
| `futures.html` | 06 · Refusal & Futures + conclusion | Policy builder, myth/fact cards |
| `media.html` | Annotated videos, articles, reports, books | Filterable library |
| `reflection.html` | Reflection + process journal (**fill in the yellow TODO boxes**) | |
| `references.html` | APA 7 reference list | |
| `accessibility.html` | Accessibility & privacy statement | |

## Editing

* **Add a video/article to the library:** edit `assets/js/media-data.js` (instructions at the top of the file).
* **Styles:** `assets/css/style.css`. **Shared header/footer/nav:** `assets/js/main.js`.
* After changing CSS/JS, bump the `?v=` number on the asset links so browsers load the new version.

## Preview locally

```bash
python3 -m http.server 8417
```

Then open http://localhost:8417.

## Turnitin transcript

```bash
python3 tools/export_transcript.py
```

Creates `transcript/Calipers-to-Code-transcript.docx` with all written content, including text inside the interactive labs.
