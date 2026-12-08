(function () {
  var R = window.ROADMAP;
  var PAL = {
    deep: "#0B3D2E",
    emerald: "#1F8A5B",
    saffron: "#E3A72F",
    atlantic: "#1B4F72",
    sea: "#CFE0EA",
    land: "#EDE6D2",
    stone: "#8A8D84",
    cream: "#F4EEDC",
    ink: "#1E2A24",
  };

  var svgNS = "http://www.w3.org/2000/svg";
  var state = {
    view: "all",
    showGael: true,
    sel: "louisburgh",
    done: {},
    saving: "checking",
    geo: null,
  };

  var svg = document.getElementById("map");
  var stopsLayer = null;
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

  function stopById(id) {
    for (var i = 0; i < R.stops.length; i++) {
      if (R.stops[i].id === id) return R.stops[i];
    }
    return R.stops[0];
  }

  function stopIndex(id) {
    for (var i = 0; i < R.stops.length; i++) {
      if (R.stops[i].id === id) return i;
    }
    return 0;
  }

  function phaseById(n) {
    return R.phases[n];
  }

  function phaseItems(phaseId) {
    var items = [];
    R.stops.forEach(function (stop) {
      if (stop.phase === phaseId) items = items.concat(stop.items);
    });
    return items;
  }

  function stateOf(stop) {
    var n = 0;
    stop.items.forEach(function (item) {
      if (isDone(item.id)) n += 1;
    });
    if (n === 0) return 0;
    if (n === stop.items.length) return 2;
    return 1;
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
    var header = $("header-progress");
    if (header) header.textContent = line;

    var stop = stopById(state.sel);
    var phase = phaseById(stop.phase);
    var items = phaseItems(stop.phase);
    var pd = 0;
    items.forEach(function (item) {
      if (isDone(item.id)) pd += 1;
    });
    $("phase-progress").textContent = phase.name + ": " + pd + " of " + items.length + " done.";
  }

  function renderSaveNote() {
    var el = $("save-note");
    if (state.saving === "saved") {
      el.textContent = "Ticks are saved in this browser, on this device only. Recorded status on the page itself changes only when Cormac edits the page. To record progress on the page itself, tell Cormac. Export keeps a copy you can import in another browser.";
    } else if (state.saving === "session") {
      el.textContent = "This browser does not allow saving, so ticks last only until the page reloads. Tell Cormac what is done and it can be recorded on the page itself. Export can still download a copy of the ticks on this screen.";
    } else {
      el.textContent = "";
    }
  }

  function setMessage(text) {
    var el = $("tick-message");
    el.textContent = text || "";
    el.hidden = !text;
  }

  function shortLabel(stop) {
    return stop.name.split(",")[0].split(" (")[0];
  }

  function labelLines(stop) {
    if (stop.roots) return ["Louisburgh", "Cluain Cearbán"];
    return [shortLabel(stop)];
  }

  function placeLabel(stop, x, fs, r) {
    var lines = labelLines(stop);
    var longest = lines.reduce(function (max, line) {
      return Math.max(max, line.length);
    }, 0);
    var est = longest * fs * 0.54;
    var gap = r + fs * 0.55;
    var anchor = stop.anchor;
    var leftEdge = state.view === "west" ? R.map.west[0] : 0;
    var rightEdge = state.view === "west" ? R.map.west[0] + R.map.west[2] : R.map.w;
    var left = x - leftEdge;
    var right = rightEdge - x;
    if (anchor === "end" && left < est + gap && right > left) anchor = "start";
    if (anchor === "start" && right < est + gap && left > right) anchor = "end";
    var dx = (anchor === "end" ? -1 : 1) * gap;
    return { lines: lines, anchor: anchor, dx: dx, dy: stop.labelDy || 0 };
  }

  function showLabel(stop) {
    if (state.view === "west") return true;
    if (stop.id === state.sel) return true;
    return ["dublin", "salthill", "louisburgh", "achill", "knock", "shannon"].indexOf(stop.id) >= 0;
  }

  function inWest(lat, lon) {
    var p = R.project(lat, lon);
    var v = R.map.west;
    return p[0] >= v[0] && p[0] <= v[0] + v[2] && p[1] >= v[1] && p[1] <= v[1] + v[3];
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

  function pathOf(pts) {
    return pts
      .map(function (p, i) {
        var q = R.project(p[0], p[1]);
        return (i === 0 ? "M" : "L") + q[0].toFixed(1) + " " + q[1].toFixed(1);
      })
      .join(" ");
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
    gaelPath = el("path", {
      d: state.geo.gael,
      fill: PAL.emerald,
      "fill-opacity": 0.5,
      stroke: PAL.deep,
      "stroke-width": 0.8,
      "vector-effect": "non-scaling-stroke",
      "fill-rule": "evenodd",
    });
    gaelPath.style.display = state.showGael ? "" : "none";
    svg.appendChild(gaelPath);

    ["day1", "day3", "day4", "day5"].forEach(function (key) {
      var d = pathOf(R.routes[key]);
      svg.appendChild(
        el("path", {
          d: d,
          fill: "none",
          stroke: PAL.ink,
          "stroke-width": 5,
          "stroke-linejoin": "round",
          "stroke-linecap": "round",
          "vector-effect": "non-scaling-stroke",
          opacity: 0.85,
          "pointer-events": "none",
        })
      );
      svg.appendChild(
        el("path", {
          d: d,
          fill: "none",
          stroke: PAL.saffron,
          "stroke-width": 2.6,
          "stroke-linejoin": "round",
          "stroke-linecap": "round",
          "vector-effect": "non-scaling-stroke",
          "pointer-events": "none",
        })
      );
    });

    var aran = pathOf(R.routes.aran);
    svg.appendChild(
      el("path", {
        d: aran,
        fill: "none",
        stroke: PAL.ink,
        "stroke-width": 2.4,
        "stroke-dasharray": "6 5",
        "stroke-linecap": "round",
        "vector-effect": "non-scaling-stroke",
        "pointer-events": "none",
      })
    );
    svg.appendChild(
      el("path", {
        d: aran,
        fill: "none",
        stroke: PAL.atlantic,
        "stroke-width": 1.5,
        "stroke-dasharray": "6 5",
        "stroke-linecap": "round",
        "vector-effect": "non-scaling-stroke",
        "pointer-events": "none",
      })
    );

    stopsLayer = el("g", { id: "stops-layer" });
    svg.appendChild(stopsLayer);
    $("map-status").textContent = "";
  }

  function drawStops() {
    if (!stopsLayer) return;
    while (stopsLayer.firstChild) stopsLayer.removeChild(stopsLayer.firstChild);
    var u = state.view === "all" ? 1 : 0.33;
    var r = 13 * u;
    var fs = 24 * u;
    var ordered = R.stops.slice().sort(function (a, b) {
      if (a.id === state.sel) return 1;
      if (b.id === state.sel) return -1;
      return a.n - b.n;
    });
    ordered.forEach(function (stop) {
      var p = R.project(stop.lat, stop.lon);
      var st = stateOf(stop);
      var selected = stop.id === state.sel;
      var g = el("g", {
        role: "button",
        tabindex: "0",
        "data-stop": stop.id,
        "aria-current": selected ? "true" : "false",
        "aria-label":
          "Stop " +
          stop.n +
          ", " +
          stop.name +
          (stop.irish ? ", " + stop.irish : "") +
          (stop.roots ? ", family roots" : "") +
          (selected ? ", selected" : ""),
      });
      g.style.cursor = "pointer";
      if (stop.roots) {
        g.appendChild(
          el("circle", {
            cx: p[0],
            cy: p[1],
            r: r * 2.15,
            fill: PAL.saffron,
            "fill-opacity": 0.28,
            stroke: PAL.ink,
            "stroke-width": 3.2,
            "vector-effect": "non-scaling-stroke",
            "pointer-events": "none",
          })
        );
        g.appendChild(
          el("circle", {
            cx: p[0],
            cy: p[1],
            r: r * 2.15,
            fill: "none",
            stroke: PAL.saffron,
            "stroke-width": 2.2,
            "vector-effect": "non-scaling-stroke",
            "pointer-events": "none",
          })
        );
      }
      if (selected) {
        g.appendChild(
          el("circle", {
            cx: p[0],
            cy: p[1],
            r: r * 1.55,
            fill: "none",
            stroke: PAL.cream,
            "stroke-width": 3.4,
            "vector-effect": "non-scaling-stroke",
            "pointer-events": "none",
          })
        );
        g.appendChild(
          el("circle", {
            cx: p[0],
            cy: p[1],
            r: r * 1.55,
            fill: "none",
            stroke: PAL.atlantic,
            "stroke-width": 1.8,
            "vector-effect": "non-scaling-stroke",
            "pointer-events": "none",
          })
        );
      }
      g.appendChild(
        el("circle", {
          cx: p[0],
          cy: p[1],
          r: Math.max(r * 2.2, 16 * u),
          fill: "transparent",
          stroke: "none",
        })
      );
      g.appendChild(
        el("circle", {
          cx: p[0],
          cy: p[1],
          r: r,
          fill: st === 2 ? PAL.emerald : PAL.cream,
          stroke: stop.optional ? PAL.atlantic : PAL.deep,
          "stroke-width": 2,
          "stroke-dasharray": stop.optional ? "3 2" : null,
          "vector-effect": "non-scaling-stroke",
          "pointer-events": "none",
        })
      );
      if (st === 1) {
        g.appendChild(
          el("circle", {
            cx: p[0],
            cy: p[1],
            r: r * 0.42,
            fill: PAL.emerald,
            "pointer-events": "none",
          })
        );
      }
      var num = el("text", {
        x: p[0],
        y: p[1],
        "text-anchor": "middle",
        "dominant-baseline": "middle",
        "font-size": fs * 0.78,
        "font-family": "Source Sans 3, Segoe UI, sans-serif",
        "font-weight": 700,
        fill: st === 2 ? PAL.cream : PAL.ink,
        stroke: st === 2 ? PAL.deep : PAL.cream,
        "stroke-width": 3 * u,
        "paint-order": "stroke",
        "pointer-events": "none",
      });
      num.textContent = String(stop.n);
      g.appendChild(num);
      if (showLabel(stop)) {
        var placed = placeLabel(stop, p[0], fs, r);
        var label = el("text", {
          x: p[0] + placed.dx,
          y: p[1],
          "text-anchor": placed.anchor,
          "dominant-baseline": "middle",
          "font-size": fs,
          "font-family": "Source Sans 3, Segoe UI, sans-serif",
          fill: PAL.ink,
          stroke: PAL.cream,
          "stroke-width": Math.max(2.5, 3.5 * u),
          "paint-order": "stroke",
          "pointer-events": "none",
        });
        placed.lines.forEach(function (line, i) {
          var first = placed.lines.length > 1 ? -0.55 : 0;
          var span = el("tspan", {
            x: p[0] + placed.dx,
            dy: (i === 0 ? first + placed.dy : 1.15) + "em",
          });
          span.textContent = line;
          label.appendChild(span);
        });
        g.appendChild(label);
      }
      g.addEventListener("click", function () {
        selectStop(stop.id);
      });
      g.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectStop(stop.id);
        }
      });
      stopsLayer.appendChild(g);
    });
  }

  function renderStopList() {
    document.querySelectorAll("[data-pick]").forEach(function (btn) {
      var id = btn.getAttribute("data-pick");
      var stop = stopById(id);
      var st = stateOf(stop);
      var on = id === state.sel;
      btn.setAttribute("aria-current", on ? "true" : "false");
      btn.setAttribute("data-state", String(st));
    });
    var select = $("stop-select");
    if (select && select.value !== state.sel) select.value = state.sel;
    document.querySelectorAll("[data-phase]").forEach(function (btn) {
      var stop = stopById(state.sel);
      var on = String(stop.phase) === btn.getAttribute("data-phase");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var current = document.querySelector('.stop-jump [data-pick="' + state.sel + '"]');
    var jump = $("stop-jump");
    if (current && jump) {
      var left = current.offsetLeft - jump.offsetLeft;
      jump.scrollTo({ left: Math.max(0, left - 8) });
    }
  }

  function renderPanel() {
    var stop = stopById(state.sel);
    var phase = phaseById(stop.phase);
    $("stop-kicker").textContent = "Stop " + stop.n + " of 12";
    var title = stop.name + (stop.irish ? " · " + stop.irish : "");
    $("stop-title").textContent = title;
    var facts = [
      ["Route", stop.route],
      ["Coordinates", String(stop.lat) + ", " + String(stop.lon) + " (approximate)"],
      ["Gaeltacht", stop.gael + " (approximate; the official map decides any boundary question)"],
      ["Phase", phase.name + " · " + phase.dates + " · " + phase.level],
    ];
    if (stop.note) facts.push(["Note", stop.note]);
    var dl = $("stop-facts");
    dl.textContent = "";
    facts.forEach(function (pair) {
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = pair[0];
      var dd = document.createElement("dd");
      dd.textContent = pair[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      dl.appendChild(wrap);
    });
    var off = $("offview");
    if (state.view === "west" && !inWest(stop.lat, stop.lon)) {
      off.hidden = false;
      off.textContent = stop.name.split(",")[0] + " is outside the West view. Switch to All Ireland to see it on the map.";
    } else {
      off.hidden = true;
      off.textContent = "";
    }
    var bullets = $("phase-notes");
    bullets.textContent = "";
    phase.bullets.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      bullets.appendChild(li);
    });
    var list = $("ticks");
    list.textContent = "";
    stop.items.forEach(function (item) {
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
        drawStops();
        renderStopList();
        setMessage("");
      });
      var span = document.createElement("span");
      span.textContent = item.text;
      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      list.appendChild(li);
    });
  }

  function selectStop(id) {
    state.sel = id;
    renderPanel();
    renderStopList();
    renderProgress();
    drawStops();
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
          if (Object.prototype.hasOwnProperty.call(parsed, item.id) || (parsed && parsed.done && Object.prototype.hasOwnProperty.call(parsed.done, item.id)) || Array.isArray(parsed)) {
            any = true;
          }
        });
        if (!parsed || typeof parsed !== "object" || (!parsed.done && !Array.isArray(parsed) && !any)) {
          throw new Error("unrecognized");
        }
        state.done = next;
        persist();
        renderPanel();
        renderStopList();
        renderProgress();
        drawStops();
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
    var ok = window.confirm("Clear all ticks in this browser?");
    if (!ok) return;
    state.done = {};
    persist();
    renderPanel();
    renderStopList();
    renderProgress();
    drawStops();
    setMessage("All ticks cleared in this browser.");
  }

  function bind() {
    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view");
        applyViewBox();
        renderPanel();
        drawStops();
      });
    });
    $("gael-toggle").addEventListener("change", function (event) {
      state.showGael = event.target.checked;
      if (gaelPath) gaelPath.style.display = state.showGael ? "" : "none";
    });
    document.querySelectorAll("[data-phase]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var phase = phaseById(Number(btn.getAttribute("data-phase")));
        selectStop(phase.first);
      });
    });
    document.querySelectorAll("[data-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectStop(btn.getAttribute("data-pick"));
      });
    });
    $("stop-select").addEventListener("change", function (event) {
      selectStop(event.target.value);
    });
    $("prev-stop").addEventListener("click", function () {
      var i = stopIndex(state.sel);
      selectStop(R.stops[(i + R.stops.length - 1) % R.stops.length].id);
    });
    $("next-stop").addEventListener("click", function () {
      var i = stopIndex(state.sel);
      selectStop(R.stops[(i + 1) % R.stops.length].id);
    });
    $("export-ticks").addEventListener("click", exportTicks);
    $("import-file").addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) importTicks(file);
    });
    $("clear-ticks").addEventListener("click", clearTicks);
    svg.addEventListener("keydown", function (event) {
      if (event.target === svg) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        $("next-stop").click();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        $("prev-stop").click();
      }
    });
    window.addEventListener("hashchange", openHash);
    window.addEventListener("storage", function (event) {
      if (event.key !== R.storageKey) return;
      state.done = readStore();
      renderPanel();
      renderStopList();
      renderProgress();
      drawStops();
    });
  }

  function openHash() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (!el) return;
    var details = el.closest("details");
    if (details) details.open = true;
  }

  function fillControls() {
    var select = $("stop-select");
    var jump = $("stop-jump");
    R.stops.forEach(function (stop) {
      var opt = document.createElement("option");
      opt.value = stop.id;
      opt.textContent = stop.n + ". " + stop.name;
      select.appendChild(opt);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stop-num" + (stop.optional ? " is-optional" : "") + (stop.roots ? " is-roots" : "");
      btn.setAttribute("data-pick", stop.id);
      var chip = stop.name.split(",")[0].split(" (")[0];
      btn.textContent = stop.n + " " + chip;
      btn.setAttribute("aria-label", "Stop " + stop.n + ", " + stop.name);
      jump.appendChild(btn);
    });
  }

  async function init() {
    document.documentElement.classList.add("js");
    state.saving = probeStorage();
    state.done = readStore();
    fillControls();
    bind();
    applyViewBox();
    renderSaveNote();
    selectStop("louisburgh");
    openHash();
    try {
      var url = new URL("assets/map-geometry.json", document.baseURI);
      var res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      state.geo = await res.json();
      if (!state.geo.coast || !state.geo.gael) throw new Error("geometry");
      drawBase();
      drawStops();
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
