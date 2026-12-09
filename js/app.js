(function () {
  var R = window.ROADMAP;
  var PAL = {
    deep: "#0E4D3B",
    emerald: "#0E4D3B",
    connemara: "#0E4D3B",
    sea: "#E4EEEF",
    land: "#F7F1E6",
    stone: "#8A7B72",
  };

  var svgNS = "http://www.w3.org/2000/svg";
  var state = {
    view: "all",
    showGael: true,
    done: {},
    saving: "checking",
    geo: null,
  };

  var svg = document.getElementById("map");
  var gaelPath = null;

  function $(id) {
    return document.getElementById(id);
  }

  function store() {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  }

  function probeStorage() {
    var s = store();
    if (!s) return "session";
    try {
      s.setItem(R.storageKey + ":probe", "1");
      s.removeItem(R.storageKey + ":probe");
      return "saved";
    } catch (e) {
      return "session";
    }
  }

  function knownIds() {
    var ids = {};
    R.allItems.forEach(function (item) {
      ids[item.id] = true;
    });
    return ids;
  }

  function normalizeDone(raw) {
    var ids = knownIds();
    var src = raw;
    if (raw && typeof raw === "object" && raw.done && typeof raw.done === "object" && !Array.isArray(raw.done)) {
      src = raw.done;
    }
    var done = {};
    if (Array.isArray(src)) {
      src.forEach(function (id) {
        if (ids[id]) done[id] = true;
      });
      return done;
    }
    if (!src || typeof src !== "object") return done;
    Object.keys(src).forEach(function (id) {
      if (ids[id] && src[id]) done[id] = true;
    });
    return done;
  }

  function readStore() {
    if (state.saving !== "saved") return {};
    var s = store();
    if (!s) return {};
    try {
      var raw = s.getItem(R.storageKey);
      if (!raw) return {};
      return normalizeDone(JSON.parse(raw));
    } catch (e) {
      return {};
    }
  }

  function persist() {
    if (state.saving !== "saved") return;
    var s = store();
    if (!s) return;
    try {
      var out = {};
      Object.keys(state.done).forEach(function (id) {
        if (state.done[id]) out[id] = true;
      });
      s.setItem(R.storageKey, JSON.stringify(out));
    } catch (e) {
      state.saving = "session";
      renderSaveNote();
    }
  }

  function isDone(id) {
    return !!state.done[id];
  }

  function counts() {
    var total = R.allItems.length;
    var done = 0;
    R.allItems.forEach(function (item) {
      if (isDone(item.id)) done += 1;
    });
    return { done: done, total: total, left: total - done };
  }

  function renderProgress() {
    var c = counts();
    var line = c.done + " of " + c.total + " milestones done, " + c.left + " remaining.";
    $("progress").textContent = line;
    var doneEl = $("kpi-done");
    var leftEl = $("kpi-left");
    var totalEl = $("kpi-total");
    if (doneEl) doneEl.textContent = String(c.done);
    if (leftEl) leftEl.textContent = String(c.left);
    if (totalEl) totalEl.textContent = "of " + c.total + " milestones";
    document.querySelectorAll("[data-phase-count]").forEach(function (el) {
      var phase = R.phases[Number(el.getAttribute("data-phase-count"))];
      var n = 0;
      phase.items.forEach(function (item) {
        if (isDone(item.id)) n += 1;
      });
      el.textContent = phase.name + ": " + n + " of " + phase.items.length + " done.";
    });
  }

  function renderSaveNote() {
    var el = $("save-note");
    if (state.saving === "saved") {
      el.textContent = "Ticks are saved in this browser, on this device only. The record on the page itself changes only when Cormac edits the page. Export keeps a file that can be imported in another browser.";
    } else if (state.saving === "session") {
      el.textContent = "This browser does not allow saving, so ticks last only until the page reloads. Tell Cormac what is done if it should be recorded on the page. Export can still download a file of the ticks on this screen.";
    } else {
      el.textContent = "";
    }
  }

  function setMessage(text) {
    var el = $("tick-message");
    el.textContent = text || "";
    el.hidden = !text;
  }

  function applyViewBox() {
    var frame = $("map-frame");
    if (state.view === "all") {
      svg.setAttribute("viewBox", "0 0 " + R.map.w + " " + R.map.h);
      frame.style.aspectRatio = R.map.w + " / " + R.map.h;
    } else {
      var v = R.map.west;
      svg.setAttribute("viewBox", v[0] + " " + v[1] + " " + v[2] + " " + v[3]);
      frame.style.aspectRatio = v[2] + " / " + v[3];
    }
    document.querySelectorAll("[data-view]").forEach(function (btn) {
      var on = btn.getAttribute("data-view") === state.view;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function ringPath(pts) {
    return pts
      .map(function (p, i) {
        var q = R.project(p[0], p[1]);
        return (i === 0 ? "M" : "L") + q[0].toFixed(1) + " " + q[1].toFixed(1);
      })
      .join(" ") + " Z";
  }

  function el(name, attrs) {
    var node = document.createElementNS(svgNS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] != null) node.setAttribute(key, attrs[key]);
      });
    }
    return node;
  }

  function drawBase() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var defs = el("defs");
    var clip = el("clipPath", { id: "land-clip", clipPathUnits: "userSpaceOnUse" });
    clip.appendChild(el("path", { d: state.geo.coast, "clip-rule": "evenodd" }));
    defs.appendChild(clip);
    svg.appendChild(defs);

    svg.appendChild(el("rect", { x: 0, y: 0, width: R.map.w, height: R.map.h, fill: PAL.sea }));
    svg.appendChild(
      el("path", {
        d: state.geo.coast,
        fill: PAL.land,
        stroke: PAL.stone,
        "stroke-width": 1,
        "vector-effect": "non-scaling-stroke",
        "fill-rule": "evenodd",
      })
    );
    svg.appendChild(
      el("path", {
        id: "connacht",
        d: ringPath(R.connacht),
        fill: PAL.connemara,
        "fill-opacity": 0.2,
        "clip-path": "url(#land-clip)",
        "pointer-events": "none",
      })
    );
    gaelPath = el("path", {
      d: state.geo.gael,
      fill: PAL.emerald,
      "fill-opacity": 0.55,
      stroke: PAL.deep,
      "stroke-width": 0.8,
      "vector-effect": "non-scaling-stroke",
      "fill-rule": "evenodd",
    });
    gaelPath.style.display = state.showGael ? "" : "none";
    svg.appendChild(gaelPath);
    $("map-status").textContent = "";
  }

  function renderPhases() {
    var root = $("phase-list");
    root.textContent = "";
    R.phases.forEach(function (phase) {
      var art = document.createElement("article");
      art.className = "stop-panel";
      art.id = "phase-" + phase.id;
      var kicker = document.createElement("p");
      kicker.className = "kicker-small";
      kicker.textContent = phase.dates + " · " + phase.level;
      var title = document.createElement("h3");
      title.textContent = phase.name;
      var notes = document.createElement("ul");
      notes.className = "phase-notes tuft";
      phase.bullets.forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        notes.appendChild(li);
      });
      var list = document.createElement("ul");
      list.className = "ticks";
      phase.items.forEach(function (item) {
        var li = document.createElement("li");
        var label = document.createElement("label");
        label.className = "tick";
        var input = document.createElement("input");
        input.type = "checkbox";
        input.setAttribute("data-id", item.id);
        input.checked = isDone(item.id);
        input.addEventListener("change", function () {
          if (input.checked) state.done[item.id] = true;
          else delete state.done[item.id];
          persist();
          renderProgress();
          setMessage("");
        });
        var span = document.createElement("span");
        span.textContent = item.text;
        label.appendChild(input);
        label.appendChild(span);
        li.appendChild(label);
        list.appendChild(li);
      });
      var count = document.createElement("p");
      count.className = "fine";
      count.setAttribute("data-phase-count", String(phase.id));
      art.appendChild(kicker);
      art.appendChild(title);
      art.appendChild(notes);
      art.appendChild(list);
      art.appendChild(count);
      root.appendChild(art);
    });
    renderProgress();
  }

  function exportTicks() {
    var done = {};
    R.allItems.forEach(function (item) {
      done[item.id] = !!state.done[item.id];
    });
    var payload = {
      name: "Joyce Irish roadmap ticks",
      version: 1,
      saved: new Date().toISOString(),
      done: done,
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "joyce-irish-roadmap-ticks.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    setMessage("Exported joyce-irish-roadmap-ticks.json.");
  }

  function importTicks(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        var next = normalizeDone(parsed);
        var any = false;
        R.allItems.forEach(function (item) {
          if (
            Object.prototype.hasOwnProperty.call(parsed, item.id) ||
            (parsed && parsed.done && Object.prototype.hasOwnProperty.call(parsed.done, item.id)) ||
            Array.isArray(parsed)
          ) {
            any = true;
          }
        });
        if (!parsed || typeof parsed !== "object" || (!parsed.done && !Array.isArray(parsed) && !any)) {
          throw new Error("unrecognized");
        }
        state.done = next;
        persist();
        renderPhases();
        var c = counts();
        setMessage("Imported ticks. " + c.done + " of " + c.total + " milestones done, " + c.left + " remaining.");
      } catch (e) {
        setMessage("That file could not be read as roadmap ticks.");
      }
    };
    reader.onerror = function () {
      setMessage("That file could not be read as roadmap ticks.");
    };
    reader.readAsText(file);
  }

  function clearTicks() {
    var c = counts();
    if (c.done === 0) {
      setMessage("There are no ticks to clear.");
      return;
    }
    if (!window.confirm("Clear all ticks in this browser?")) return;
    state.done = {};
    persist();
    renderPhases();
    setMessage("All ticks cleared in this browser.");
  }

  function openHash() {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    var details = target.closest("details");
    if (details) details.open = true;
  }

  function bind() {
    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view");
        applyViewBox();
      });
    });
    $("gael-toggle").addEventListener("change", function (event) {
      state.showGael = event.target.checked;
      if (gaelPath) gaelPath.style.display = state.showGael ? "" : "none";
    });
    document.querySelectorAll("[data-phase]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-phase]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        var panel = document.getElementById("phase-" + btn.getAttribute("data-phase"));
        if (panel) panel.scrollIntoView({ block: "start" });
      });
    });
    $("export-ticks").addEventListener("click", exportTicks);
    $("import-file").addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) importTicks(file);
    });
    $("clear-ticks").addEventListener("click", clearTicks);
    window.addEventListener("hashchange", openHash);
    window.addEventListener("storage", function (event) {
      if (event.key !== R.storageKey) return;
      state.done = readStore();
      renderPhases();
    });
  }

  function stackTables() {
    Array.prototype.forEach.call(document.querySelectorAll("table"), function (table) {
      var heads = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) {
        return th.textContent.replace(/\s+/g, " ").trim();
      });
      Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (tr) {
        Array.prototype.forEach.call(tr.children, function (cell, i) {
          if (heads[i]) cell.setAttribute("data-label", heads[i]);
        });
      });
    });
  }

  function bindToTop() {
    var btn = document.querySelector(".to-top");
    if (!btn) return;
    var onScroll = function () {
      btn.hidden = window.scrollY < 500;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  async function init() {
    document.documentElement.classList.add("js");
    state.saving = probeStorage();
    state.done = readStore();
    stackTables();
    bindToTop();
    bind();
    applyViewBox();
    renderSaveNote();
    renderPhases();
    openHash();
    try {
      var url = new URL("assets/map-geometry.json", document.baseURI);
      var res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      state.geo = await res.json();
      if (!state.geo.coast || !state.geo.gael) throw new Error("geometry");
      drawBase();
    } catch (e) {
      $("map-status").textContent = "The map could not be loaded.";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
