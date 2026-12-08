# Joyce Family / Muintir Seoighe — Irish Roadmap to Ireland, July 2027

DRAFT for Mr. Joyce's edits. A static page for a Connacht Irish learning plan from December 2026 to July 2027.

The page is plain HTML, CSS and JavaScript. Ticks for the 25 milestones stay in the browser (`localStorage`) and can be exported, imported or cleared. Progress is only "N of 25 milestones done, M remaining".

The Joyce Family name and crest are branding only. The page does not include family history or a travel itinerary.

## View locally

From this folder:

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## GitHub Pages

The site is published at [https://gojohn-1-1.github.io/irish-roadmap/](https://gojohn-1-1.github.io/irish-roadmap/).

`.github/workflows/pages.yml` deploys the page with GitHub Actions when `main` changes. Pages has to be set to **GitHub Actions** as the source.

## Map and crest

- Coastline: Natural Earth, public domain, simplified in `assets/map-geometry.json`.
- Gaeltacht areas: © Tailte Éireann, CC BY 4.0, simplified. The official map decides any boundary question.
- Connacht is a simplified dialect-region shade, not an official boundary.
- Crest: the Joyce family mark (`assets/crest_white.png`), used as branding.

No OpenStreetMap tiles are used.

## Note

Every Irish phrase is a draft to check. Anything not confirmed is marked on the page.
