/* Connacht Irish roadmap.
   Milestones, phases and caveats. No itinerary and no family history.
   Phrases on the page use standard spelling. Unset Irish wording is marked on the page. */
(function () {
  var SCALE = 400;
  var LON0 = -10.8;
  var LAT1 = 55.5;

  window.ROADMAP = {
    storageKey: "joyce-irish-roadmap-v1",
    map: {
      w: 1312,
      h: 1660,
      west: [83, 560, 417, 440],
      lon0: LON0,
      lat1: LAT1,
      scale: SCALE,
    },
    project: function (lat, lon) {
      var kx = Math.cos((53.4 * Math.PI) / 180) * SCALE;
      return [(lon - LON0) * kx, (LAT1 - lat) * SCALE];
    },
    /* Simplified Connacht extent for the dialect highlight.
       Drawn wide on the ocean side and clipped to the coastline.
       Not an official boundary. */
    connacht: [
      [54.72, -10.95],
      [54.55, -9.7],
      [54.5, -8.7],
      [54.47, -8.32],
      [54.36, -8.02],
      [54.16, -7.52],
      [53.98, -7.95],
      [53.72, -8.05],
      [53.42, -8.02],
      [53.04, -8.15],
      [52.98, -8.55],
      [53.1, -9.05],
      [53.18, -9.35],
      [53.02, -9.42],
      [52.98, -9.95],
      [53.35, -10.75],
      [54.25, -10.95],
      [54.72, -10.95],
    ],
    /* Simplified Munster and Ulster extents for the dialect map.
       Drawn wide on the ocean side and clipped to the coastline.
       Not official boundaries, and not a description of local speech. */
    munster: [
      [52.78, -10.15],
      [52.84, -9.2],
      [52.8, -8.35],
      [52.7, -7.7],
      [52.55, -7.15],
      [52.25, -6.95],
      [51.9, -7.05],
      [51.5, -6.95],
      [51.4, -7.7],
      [51.42, -8.7],
      [51.5, -9.85],
      [51.7, -10.35],
      [52.1, -10.5],
      [52.5, -10.3],
      [52.78, -10.15],
    ],
    ulster: [
      [55.42, -8.7],
      [55.4, -7.2],
      [55.25, -6.05],
      [55.12, -5.5],
      [54.7, -5.45],
      [54.4, -5.55],
      [54.02, -6.05],
      [53.98, -6.9],
      [54.08, -7.55],
      [54.35, -7.95],
      [54.55, -8.25],
      [54.75, -8.7],
      [55.15, -8.85],
      [55.42, -8.7],
    ],
    phases: [
      {
        id: 0,
        name: "0 Sounds",
        dates: "12/08/26 – 12/31/26",
        level: "Start of A1",
        aims: {
          when: "December 8 to December 31, 2026.",
          points: [
            "By December 31, read simple Irish words aloud with the correct broad and slender sounds, and say and write 10 set phrases.",
            "Grammar is spelling and sound only. No tenses.",
            "Hear and then read the first line of the Ár nAthair.",
            "Check on December 27, 2026: a one-minute baseline recording and the first self-assessment.",
            "Gaelic games: learn the pitch, the side of 15, and the scoring, in English.",
          ],
        },
        duolingo: {
          use: "Check each new word against the broad and slender spelling, then hear it on Abair instead of the app audio.",
          topics: "Section 2, Unit 2, “Use basic phrases,” and Unit 4, “Use common phrases.”",
          connacht: "Broad and slender sounds are the check. Hear them in the Connacht voice on Abair. The app audio is not the Connacht model.",
        },
        items: [
          { id: "p0a", text: "Read simple Irish words aloud with the correct broad and slender sounds by December 31, 2026." },
          { id: "p0b", text: "Say and write 10 set phrases: hello, thanks, please, I don't understand, my name. Duolingo: Section 2, Unit 2, \"Use basic phrases,\" and Unit 4, \"Use common phrases\" (approximate; Duolingo's path changes over time)." },
          { id: "p0c", text: "Ár nAthair: learn the first line by ear with the audio, then read it." },
          { id: "p0d", text: "December 27, 2026 check: one-minute baseline recording and first self-assessment with Cormac." },
          { id: "gaa1", text: "State in English the pitch, the side of 15, and the scoring in hurling and in Gaelic football: a goal under the bar counts as 3 points, and a point over the bar counts as 1." },
        ],
      },
      {
        id: 1,
        name: "1 Foundations",
        dates: "01/01/27 – 02/28/27",
        level: "A1",
        aims: {
          when: "January 1 to February 28, 2027.",
          points: [
            "Speak and write an introduction of about eight sentences, and answer five simple questions in a slow role-play.",
            "Grammar: the copula is against tá, séimhiú basics, numbers 1 to 20, days and times.",
            "Read and say Sé do bheatha, a Mhuire.",
            "Check on February 28, 2027, plus the monthly two-minute recording from January.",
            "Gaelic games: read and say the verified term list.",
          ],
        },
        duolingo: {
          use: "Take 3–5 Duolingo sentences in the week and say them again aloud in the Cormac session.",
          topics: "Section 1, Units 1–6, including Unit 6, “Talk about where you’re from.”",
          connacht: "In Connacht, “what” is céard. Questions use cén, as in cén t\u2011ainm atá ort. Say tá mé, not the Munster táim.",
        },
        items: [
          { id: "p1a", text: "January 31, 2027 check: two-minute recording." },
          { id: "p1b", text: "Sé do bheatha, a Mhuire: learned, read, and said (Phase 1 prayer)." },
          { id: "p1c", text: "Give an introduction of about eight sentences, spoken and written (Phase 1 aim). Duolingo: Section 1, Unit 6, \"Talk about where you're from\" (approximate; Duolingo's path changes over time)." },
          { id: "p1d", text: "Answer five simple questions in a slow role-play with Cormac, listening and speaking (Phase 1 aim)." },
          { id: "p1e", text: "February 28, 2027 check: Phase 1 self-assessment and recording." },
          { id: "gaa2", text: "Read and say these terms with the meanings in Ó Dónaill: iománaíocht, camán, sliotar, an pheil ghaelach, cúl, cúl báire, pointe, imreoir, foireann, réiteoir, cluiche, Maigh Eo. Hear each term with the Connacht audio beside it (Abair.ie)." },
        ],
      },
      {
        id: 2,
        name: "2 Past and Present",
        dates: "03/01/27 – 04/30/27",
        level: "A1 toward A2",
        aims: {
          when: "March 1 to April 30, 2027.",
          points: [
            "Speak and write about the past in about eight simple sentences, and order a drink and a meal in a short role-play, spoken and written.",
            "Grammar: present and past tenses, urú basics, prepositional pronouns (agam, agat, liom, leat).",
            "Read and say the Glory Be.",
            "Optional: an in-person beginner intensive.",
            "Check on April 25, 2027.",
            "Gaelic games: read a score and convert goals and points.",
          ],
        },
        duolingo: {
          use: "Turn a present or past sentence from Duolingo into a Connacht question and answer, then into a verbal-noun line: tá mé ag…",
          topics: "Section 3, Unit 2, “Form the past tense,” and Unit 6, “Say what people did”; Section 1, Unit 1, “Place order at cafe,” and Unit 3, “Order food and drink”; Section 2, Unit 19, “Use prepositions.”",
          connacht: "For bí, Connacht stays analytic: an bhfuil tú?, níl mé, and bhí mé. Nílim is the Munster synthetic. A regular past line stays analytic: cheannaigh mé.",
        },
        items: [
          { id: "po", text: "Optional: decide whether to take an in-person beginner intensive week." },
          { id: "p2a", text: "Speak and write about the past in about eight simple sentences (Phase 2 aim). Duolingo: Section 3, Unit 2, \"Form the past tense,\" and Unit 6, \"Say what people did\" (approximate; Duolingo's path changes over time)." },
          { id: "p2b", text: "Order a drink and a meal in a short role-play, spoken and written (Phase 2 aim). Duolingo: Section 1, Unit 1, \"Place order at cafe,\" and Unit 3, \"Order food and drink\" (approximate; Duolingo's path changes over time)." },
          { id: "p2c", text: "March 28, 2027 check: two-minute recording." },
          { id: "p2d", text: "Glory Be: learned, read, and said (Phase 2 prayer)." },
          { id: "p2e", text: "April 25, 2027 check: Phase 2 self-assessment and recording." },
          { id: "gaa3", text: "Read a score such as 1-12 and state the goals, the points, and the total. Duolingo: Section 1, Unit 9, \"Discuss sports\" (approximate; Duolingo's path changes over time)." },
        ],
      },
      {
        id: 3,
        name: "3 Scenarios",
        dates: "05/01/27 – 06/15/27",
        level: "Low A2",
        aims: {
          when: "May 1 to June 15, 2027.",
          points: [
            "Three role-plays of two to three minutes (pub, B&B, directions), mostly in Irish, each also written as a short paragraph. Repeat and slower-speech lines are allowed.",
            "Grammar: future tense, further prepositional pronouns, numbers with nouns and prices, the genitive through place names.",
            "Read Mass responses against an Irish missal.",
            "Check on June 15, 2027.",
            "Gaelic games: listen to part of a match broadcast and note the score words that are understood.",
          ],
        },
        duolingo: {
          use: "Pull topic words from Duolingo into the travel, Mass, and Gaelic games role-plays, and say them in Connacht.",
          topics: "Section 3, Unit 15, “Understand directions,” Unit 19, “Form the future tense,” and Unit 21, “Say what you will do”; Section 2, Unit 20, “Using the genitive case,” and Unit 28, “Count things.”",
          connacht: "The Connacht greeting is Cén chaoi a bhfuil tú? The standard line Conas atá tú? may stand beside it. Use the Connacht greeting in speech.",
        },
        items: [
          { id: "p3a", text: "Three role-plays of two to three minutes (pub, B&B, directions), mostly in Irish, each also written as a short paragraph (Phase 3 aim). Duolingo: Section 3, Unit 15, \"Understand directions\" (approximate; Duolingo's path changes over time)." },
          { id: "p3b", text: "May 30, 2027 check: two-minute recording." },
          { id: "p3c", text: "Mass responses checked against an Irish missal (reading)." },
          { id: "p3d", text: "June 15, 2027 check: Phase 3 self-assessment." },
          { id: "gaa4", text: "Listen to part of TG4 GAA Beo or an RTÉ Raidió na Gaeltachta match broadcast and note which score words are understood." },
        ],
      },
      {
        id: 4,
        name: "4 Review",
        dates: "06/16/27 – Jul-27",
        level: "Low A2, reviewed",
        aims: {
          when: "June 16, 2027 through July 2027.",
          points: [
            "Final check on June 27, 2027, covering comprehension, speaking, reading, and writing on familiar topics.",
            "No new grammar. Review known material.",
            "Rehearse the request An bhfuil cead agam beagán Gaeilge a labhairt leat?",
            "If the other person answers in English, thank them, add one further line, and stop.",
            "The closing weeks do not add new material.",
            "Gaelic games: listen to one An Spota Dubh episode that discusses Gaelic games.",
          ],
        },
        duolingo: {
          use: "A brief vocabulary refresh only. Keep the speech in Connacht, and add no new grammar.",
          topics: "No new unit list. This phase reviews words already met.",
          connacht: "Follow Connacht pace. Ordinary spoken shortenings come from Connacht voices on TG4 and Raidió na Gaeltachta, which also carry other dialects. The fuller textbook or app line is not the spoken model.",
        },
        items: [
          { id: "p4a", text: "Rehearse the request: An bhfuil cead agam beagán Gaeilge a labhairt leat?" },
          { id: "p4b", text: "If possible, have a teacher or an Irish speaker hear one recording." },
          { id: "p4c", text: "If the other person answers in English, thank them, add one further line, and stop." },
          { id: "p4d", text: "June 27, 2027 final check: comprehension, speaking, reading, and writing on familiar topics, with Cormac." },
          { id: "p4e", text: "June 27, 2027: two-minute recording spoken without a text." },
          { id: "p4f", text: "July 2027 review: note the level reached in listening, speaking, reading, and writing. The base-plan estimate is low A2. A higher result is not assumed." },
          { id: "gaa5", text: "Listen to one An Spota Dubh episode that discusses Gaelic games and list the words that are understood. The programme is a Raidió na Life sports discussion, not match commentary." },
        ],
      },
    ],
  };

  window.ROADMAP.allItems = window.ROADMAP.phases.reduce(function (list, phase) {
    return list.concat(phase.items);
  }, []);
})();
