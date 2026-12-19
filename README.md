# Irish Roadmap

A static study page for Connacht Irish from December 2026 through July 2027. The page is one document with six sections, opened from the menu: Overview, Plan, Phrases & Dialect, Resources, Gaelic Games, and Long-Term Reading. Plan holds the milestones and the grammar sequence. Resources holds the source list, classes, and Gaeltacht immersion.

The address hash is the section (`#plan`, `#dialect`, and the same for the others). A link to a heading, such as `#aim`, opens the section that contains it. The last section is remembered in this browser.

Ticks, study notes, and the current Duolingo unit bookmark are stored together in this browser. Export writes all three to a JSON file, and import reads that file back. An older file without `duolingoUnit` still imports. The original 25 milestone identifiers are unchanged. Five Gaelic-games items are appended (`gaa1` to `gaa5`).

Connacht clips from Abair.ie, voice ga_CO_pmc_piper, play on every core phrase, the full prayer texts, the Mass responses, and the Gaelic-games headwords. Speed is 1× or 0.8× slow, and one clip plays at a time. Core Phrases can hide the English gloss.

## Local view

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## Pages

Published at [https://gojohn-1-1.github.io/irish-roadmap/](https://gojohn-1-1.github.io/irish-roadmap/). `.github/workflows/pages.yml` deploys on pushes to `main`. The Pages source is GitHub Actions.

## Brand

Headlines, figures, and Irish text use Playfair Display Lining. Body, labels, and the footer use Montserrat. Uncial Antiqua Lining is used for "Irish Roadmap" in the header and for the words "The takeaway." Joyce Symbols supplies the list tuft, the open tuft, and the KPI cross. Licenses are in `assets/fonts/`.

`css/design.css` loads after `css/styles.css` and holds the current layout: the header bar, the Overview hero and phase timeline, the plan's numbered timeline, and the ornament system.

The header is one green bar. On the left are the menu button (the menu opens from the left), the harp, a rule, and the section name. On the right is the white Joyce logo, the crest locked to "Joyce," followed by "Irish Roadmap" in Uncial Antiqua at the same letter size as "Joyce." Font size equals the logo height, because both have an x-height of about 0.54 of that height. Below 760px wide only the logo shows on the right.

The harp is the heraldic harp from [Coat of arms of Ireland](https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Ireland.svg) (Wikimedia Commons, public domain, drawing by Setanta Saki). The shield is removed and the original path data is filled with `#d6ad52`.

The knotwork in `assets/ornaments/` (`interlace`, `triquetra`, `trefoil-small`, `knot-medal`, with saffron versions where needed) is generated, not traced. Each strand is a ribbon with a hairline centre, crossings alternate over and under, and the gaps are cut out with an SVG mask so each file sits on any ground. The interlace is a three-strand plait that tiles across. The triquetra is a trefoil knot interlaced with a circle. The medal is two strands braided around a ring.

Ornament rules: knotwork is bronze `#8d6728` on light grounds and saffron `#d6ad52` on green. On light grounds saffron marks progress only. Plain lines use the rule colour. A plaited band runs along the foot of the header and the top of the menu. Section breaks are band, triquetra, band, and the last break has the Claddagh in the centre. Set-apart cards (prayer cards, the takeaway, the level note) share one frame: a single rule line with a small knot inside the card at the top centre. The card knot is `trefoil-small`, drawn with a heavier ribbon and wider gaps so it stays sharp at 24px. The Overview medallion is the knotted ring holding this phase's count and a saffron progress arc.

The divider Claddagh is the [Claddagh Heart](https://infysvg.com/claddagh-heart-121017760) from InfySVG (`https://cdn.infysvg.com/designs/svg/claddagh-heart-121017760.svg`). The original path is kept, the fill is `#d6ad52`, and the file was run through SVGO. InfySVG allows personal and commercial use without attribution; the source is noted here anyway.

The Irish palette keeps the Joyce roles: deep green for maroon, darker green for oxblood, saffron for wheat, and a light Atlantic blue for the restricted highlight. Parchment, cream, rule, and ink stay close to the Joyce values. Muted is darkened slightly so small text meets WCAG AA. Atlantic `#74C0D4` is now kept for the today marker in the phase strip. The takeaway label is saffron, which meets AA on the green panel (4.6:1).

## CEFR

A1 to C2 name the Common European Framework of Reference (Council of Europe). The one-line descriptions on the Level Estimate section paraphrase Table 1, the global scale, at [coe.int](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale). They were checked against that page in December 2026. They are not the official sentences, and they are not a rating of this plan. The “Meaning here” table is unchanged and is this plan’s own use of A1, A2, and early B1.

## Duolingo units

The four 10-minute Duolingo sessions are a warm-up. They feed the Cormac lesson or the Abair listening on the same day. The Connacht phase order stays as it is. Duolingo does not set that order.

Each phase card has a visible “Duolingo in this phase” note: how to use the session in the lesson, approximate topics as reference only, and one Connacht note. The collapsed drawer on the card is Aims. The Plan tab keeps a Current Duolingo unit bookmark in this browser (`duolingoUnit` on the same saved record as the ticks and notes). The bookmark has its own Clear. Export and import include the field. Clear ticks and notes leaves the bookmark in place and still writes `duolingoUnit` with the saved record.

Unit names are taken from the unofficial public list [Irish from English, 66 units](https://duolingodata.com/dat/gafen66v2.html), dated July 8, 2025 and edited July 9, 2025. That page gives Section 1 (9 units), Section 2 (30 units), and Section 3 (27 units), with a name for each unit. The Duome guidebook for the same course was not publicly readable. A November 2026 summary of unit counts lists a different section structure and does not give unit names. Every citation on the page is therefore marked approximate. Duolingo’s path changes over time.

Duolingo is a standard or mixed variety, not Connacht. Connacht forms from Cormac, Abair, and Ó Siadhail take precedence.

Sports units cited from that July 2025 list: Section 1, Unit 9, “Discuss sports,” and Section 3, Unit 16, “Talk about sports.” They are general sports units, not a GAA course.

## Gaelic games terms

Senses are from Foclóir Gaeilge–Béarla (Ó Dónaill) on teanglann.ie, checked December 2026:

- iománaíocht: hurling
- camán: hurley
- sliotar: hurley ball
- an pheil ghaelach: Gaelic football
- cúl: a goal in sport (also “back”); cúl a chur isteach, to score a goal
- cúl báire: goalkeeper, not the goal
- pointe: a point; pointe a chur, to score a point
- imreoir: player
- foireann: team; foireann iomána, hurling team
- réiteoir: referee
- cluiche: game; cluiche ceannais na hÉireann, All-Ireland final

Maigh Eo is the Irish name of Mayo. Connacht audio is Abair.ie, voice ga_CO_pmc_piper. No phonetic spelling is printed.

Listening: [TG4 GAA Beo](https://www.tg4.ie/en/player/gaa-beo/) (live GAA coverage). RTÉ Raidió na Gaeltachta carried live Irish commentary of the 2026 All-Ireland finals ([RTÉ, July 16, 2026](https://about.rte.ie/ie/2026/07/16/rte-ag-craoladh-beo-i-ngaeilge-on-taobhline-o-na-cluichi-ceannais-peile-agus-iomanaiochta/)). [An Spota Dubh](https://podcasts.apple.com/ie/podcast/an-spota-dubh/id1349901359) is a Raidió na Life sports discussion podcast, presented by Cárthach Bán Breathnach and Cian Ó Griallais, with episodes through 2026. It is not match commentary.

## Bible

The long-term reading text is An Bíobla Naofa, the Maynooth Bible, completed in 1981, copyright An Sagart, 1981. YouVersion and the Global Bible Irish information page describe it as a translation from the Hebrew, Aramaic, and Greek, and list it apart from An Bíobla Naomhtha 1817 (Bedell). The 1981 text is in the YouVersion app. Bedell is not the reference text. The aim is roughly B2 reading and is outside the tracked milestones.

## Map

Natural Earth coastline, public domain. Gaeltacht boundaries © Tailte Éireann, CC BY 4.0, simplified.

## Standing Rules

- **Cloudflare Workers First:** Delegate tasks to Cloudflare Workers whenever possible. AI bots and agents should take on only the tasks that Cloudflare Workers cannot handle.
- **Always Work From Latest:** Before editing, committing, pushing, or merging, fetch/pull and verify you are working off the latest commit on the target branch (re-checking remote HEAD right before pushing or merging). Never force-push or overwrite newer remote commits.
