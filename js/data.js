/* Joyce Family Irish roadmap.
   Milestones, phases and caveats. No itinerary and no family history.
   Irish phrases are drafts to check with Cormac. */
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
    phases: [
      {
        id: 0,
        name: "0 Sounds",
        dates: "Dec 8 to Dec 31",
        level: "Start of A1",
        bullets: [
          "Grammar: spelling and sound only; no tenses.",
          "Thread: hear the first line of the Ár nAthair.",
        ],
        items: [
          { id: "p0a", text: "Read simple Irish words aloud with the right broad and slender sounds (by Dec 31)" },
          { id: "p0b", text: "Say 10 set phrases: hello, thanks, please, I don't understand, my name" },
          { id: "p0c", text: "Ár nAthair: first line learned by ear with the audio" },
          { id: "p0d", text: "Dec 27 check: one-minute baseline recording and first self-assessment chat with Cormac" },
        ],
      },
      {
        id: 1,
        name: "1 Foundations",
        dates: "Jan 1 to Feb 28",
        level: "A1",
        bullets: [
          "Grammar: the copula (is) against tá, séimhiú basics, numbers 1 to 20, days and times.",
          "Thread: introduce himself and where he is from; Sé do bheatha, a Mhuire.",
        ],
        items: [
          { id: "p1a", text: "Jan 31 check: two-minute recording" },
          { id: "p1b", text: "Sé do bheatha, a Mhuire: learned (Phase 1 prayer)" },
          { id: "p1c", text: "Introduce himself in about eight sentences (Phase 1 goal)" },
          { id: "p1d", text: "Answer five simple questions in a slow role-play with Cormac (Phase 1 goal)" },
          { id: "p1e", text: "Feb 28 check: Phase 1 self-assessment chat and recording" },
        ],
      },
      {
        id: 2,
        name: "2 Past and present",
        dates: "Mar 1 to Apr 30",
        level: "A1 toward A2",
        bullets: [
          "Grammar: present and past tenses, urú basics, prepositional pronouns (agam, agat, liom, leat).",
          "Thread: Glory Be.",
          "Optional: an in-person beginner intensive, if he chooses one.",
        ],
        items: [
          { id: "po", text: "Optional: decide on an in-person beginner intensive week. Mr. Joyce's call" },
          { id: "p2a", text: "Talk about the past in about eight simple sentences (Phase 2 goal)" },
          { id: "p2b", text: "Order a drink and a meal in a short role-play (Phase 2 goal)" },
          { id: "p2c", text: "Mar 28 check: two-minute recording" },
          { id: "p2d", text: "Glory Be: learned (Phase 2 prayer)" },
          { id: "p2e", text: "Apr 25 check: Phase 2 self-assessment chat and recording" },
        ],
      },
      {
        id: 3,
        name: "3 Scenarios",
        dates: "May 1 to Jun 15",
        level: "Low A2",
        bullets: [
          "Grammar: future tense, more prepositional pronouns, numbers with nouns and prices, the genitive through place names.",
          "Thread: Mass responses and prayers.",
        ],
        items: [
          { id: "p3a", text: "Three role-plays of two to three minutes (pub, B&B, directions), mostly in Irish (Phase 3 goal)" },
          { id: "p3b", text: "May 30 check: two-minute recording" },
          { id: "p3c", text: "Mass responses checked against an Irish missal" },
          { id: "p3d", text: "Jun 15 check: Phase 3 self-assessment chat" },
        ],
      },
      {
        id: 4,
        name: "4 Rehearse",
        dates: "Jun 16 to July 2027",
        level: "Low A2, consolidated",
        bullets: [
          "No new grammar. Reuse what is known and rehearse the opener An bhfuil cead agam beagán Gaeilge a labhairt leat? (draft).",
          "Plan for an English reply: thank them, try one more line, and let it go if they prefer English.",
          "Do not cram. Rest is part of the plan.",
        ],
        items: [
          { id: "p4a", text: "Rehearse the opener: An bhfuil cead agam beagán Gaeilge a labhairt leat? (draft)" },
          { id: "p4b", text: "If possible, have a teacher or Irish speaker hear one recording" },
          { id: "p4c", text: "Plan for an English reply: thank them, try one more line, and let it go if they prefer English" },
          { id: "p4d", text: "Jun 27 final check: every task in the SMART goal, in a role-play with Cormac" },
          { id: "p4e", text: "Jun 27: two-minute recording without reading it" },
          { id: "p4f", text: "July 2027: ready to give it a shot. The attempt is the goal, not the outcome" },
        ],
      },
    ],
  };

  window.ROADMAP.allItems = window.ROADMAP.phases.reduce(function (list, phase) {
    return list.concat(phase.items);
  }, []);
})();
