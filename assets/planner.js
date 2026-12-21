/* Bathroom Remodel Scope & Budget Planner. Runs in the browser only. Nothing is sent unless the
   visitor chooses to attach the plan to the quote form and sends that form. No prices of our own. */
(function () {
  "use strict";
  var form = document.getElementById("plForm");
  var out = document.getElementById("plOut");
  if (!form || !out) { return; }

  var TYPES = {
    refresh: { name: "Shower refresh in the same spot", pts: 1, scope: "Replace the shower walls, base or door where the shower already is. The drain and valve stay put unless you tick them below." },
    conversion: { name: "Tub-to-shower conversion", pts: 2, scope: "Remove the bathtub and build a walk-in shower in the same alcove, usually on the existing drain line, with a new shower valve or trim and new walls." },
    walkin: { name: "Walk-in tub in place of a tub", pts: 2, scope: "Remove the old tub and set a walk-in tub with a door and seat in the same alcove, with new supply and drain connections and wall surround." },
    curbless: { name: "Curbless or roll-in shower", pts: 4, scope: "Build a shower with no step or a very low threshold. A true curbless floor means recessing the subfloor or cutting a slab; a low-threshold roll-in base sits on the existing floor." },
    full: { name: "Full bathroom remodel", pts: 4, scope: "Redo the whole room: shower or tub, vanity and top, toilet, flooring, lighting and ventilation." }
  };
  var SIZES = {
    small: { name: "Small or powder (under 40 sq ft)", full: 0 },
    standard: { name: "Standard hall bath (40 to 80 sq ft)", full: 1 },
    master: { name: "Primary bath (80 to 120 sq ft)", full: 2 },
    large: { name: "Large primary (over 120 sq ft)", full: 3 }
  };
  var FINISH = {
    practical: { name: "Practical", pts: 0, txt: "Panel walls or a molded base, a framed door or curtain rod, standard fixtures." },
    mid: { name: "Middle of the road", pts: 1, txt: "Panel walls or mid-range tile, a semi-frameless door, upgraded fixtures." },
    premium: { name: "Premium", pts: 2.5, txt: "Custom tile, frameless heavy glass, designer fixtures and niches." }
  };

  /* Published third-party market figures. Not Aging Safely Baths prices. Checked December 2026. */
  var ANGI_SHOWER = { label: "Angi, shower installation (national, 2026 data)", fig: "Average $8,203; most pay $4,447 to $12,373", url: "https://www.angi.com/articles/how-much-does-shower-installation-cost.htm" };
  var MARKET = {
    refresh: [ANGI_SHOWER],
    conversion: [
      { label: "Angi, tub-to-shower conversion (national, labeled 2025 data)", fig: "About $3,000 average; $1,500 to $8,000 typical", url: "https://angi.com/articles/convert-tub-to-shower-cost.htm" },
      ANGI_SHOWER
    ],
    walkin: [
      { label: "Angi, walk-in bathtub (national, 2026)", fig: "Most spend $4,000 to $15,000 for a complete project", url: "https://angi.com/articles/walk-in-bathtub-cost.htm" }
    ],
    curbless: [
      { label: "Cost vs. Value 2025, universal design bath (national)", fig: "$42,183 job cost for a 5x7 ft bath with a curbless tiled shower, 36-inch door, radiant floor and more", url: "https://www.jlconline.com/cost-vs-value/bath-remodel-universal-design" }
    ],
    full: [
      { label: "Angi, bathroom remodel (national, 2026 data)", fig: "Average $12,122; typical $6,639 to $17,620", url: "https://www.angi.com/articles/how-much-does-bathroom-remodel-cost.htm" },
      { label: "Angi, bathroom remodel (Denver page, undated)", fig: "Average $11,218; typical $5,563 to $16,872", url: "https://www.angi.com/articles/how-much-does-bathroom-remodel-cost/co/denver" },
      { label: "Cost vs. Value 2024, midrange bath remodel (Denver)", fig: "$25,162 job cost for a 5x7 ft bath with all fixtures replaced", url: "https://www.jlconline.com/cost-vs-value/2024/mountain/denver-co/" },
      { label: "Cost vs. Value 2025, upscale bath remodel (national)", fig: "$81,612 job cost", url: "https://jlconline.com/cost-vs-value/2025/" }
    ]
  };

  function val(name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ""; }
  function vals(name) { var r = []; form.querySelectorAll('input[name="' + name + '"]:checked').forEach(function (e) { r.push(e.value); }); return r; }
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) { e.textContent = text; } if (cls) { e.className = cls; } return e; }
  function has(a, v) { return a.indexOf(v) > -1; }

  var lastSummary = "";
  var lastType = "";
  var lastFinish = "";

  function build() {
    var err = document.getElementById("plErr");
    err.textContent = "";
    var t = val("pl_type"), s = val("pl_size"), f = val("pl_finish");
    var home = val("pl_home") || "single", built = val("pl_built") || "unsure", where = val("pl_where") || "unsure";
    var moves = vals("pl_move"), access = vals("pl_access");
    var missing = [];
    if (!t) { missing.push("project type"); }
    if (!s) { missing.push("bathroom size"); }
    if (!f) { missing.push("finish level"); }
    if (missing.length) {
      err.textContent = "Please pick a " + missing.join(", ") + " first.";
      var first = form.querySelector('input[name="' + (!t ? "pl_type" : !s ? "pl_size" : "pl_finish") + '"]');
      if (first) { first.focus(); }
      return;
    }
    var T = TYPES[t], S = SIZES[s], F = FINISH[f];

    /* Relative scope score (not money) */
    var pts = T.pts + F.pts;
    if (t === "full") { pts += S.full; } else if (s === "large" && t === "curbless") { pts += 1; }
    if (has(moves, "drain")) { pts += 2; }
    if (has(moves, "valve")) { pts += 1; }
    if (has(moves, "walls")) { pts += 2; }
    if (has(moves, "electrical")) { pts += 1; }
    if (has(access, "threshold") && t !== "curbless") { pts += 2; }
    if (has(access, "door")) { pts += 1; }
    if (has(access, "grabs")) { pts += 0.5; }
    if (has(access, "seat")) { pts += 0.5; }
    if (home === "condo") { pts += 1; }
    if (built === "pre1978") { pts += 0.5; }
    var level = pts <= 3 ? 1 : pts <= 6.5 ? 2 : pts <= 10 ? 3 : 4;
    var levelName = ["", "Light", "Moderate", "Involved", "Major"][level];

    /* Scope lines */
    var scope = [T.scope];
    scope.push("Room: " + S.name.toLowerCase() + ". " + (t === "full" ? "Size matters here: flooring, tile, lighting and vanity all grow with the room." : "For a shower or tub swap, room size changes the price less than what moves."));
    if (has(moves, "drain")) { scope.push("The drain moves, so the floor opens and the plumber reroutes the line below."); }
    if (has(moves, "valve")) { scope.push("The shower or tub valve is replaced or moved, which means opening the wall behind it. A pressure-balanced or thermostatic valve guards against scalding."); }
    if (has(moves, "walls")) { scope.push("Walls open, move, or the shower gets bigger, so framing changes and the job becomes a layout project."); }
    if (has(moves, "electrical")) { scope.push("New electrical work, such as an exhaust fan, GFCI outlets, a heated floor or a tub heater circuit."); }
    if (has(access, "grabs")) { scope.push("Grab bars anchored to solid blocking set inside the walls while they are open."); }
    if (has(access, "seat")) { scope.push("A built-in or fold-down seat and a handheld shower on a slide bar."); }
    if (has(access, "threshold")) { scope.push("A no-step or very low entry. The floor below decides whether that means recessing the subfloor or a low-threshold base."); }
    if (has(access, "door")) { scope.push("A wider bathroom doorway, which changes the wall framing and trim."); }
    scope.push("Finish level: " + F.name.toLowerCase() + ". " + F.txt);
    if (home === "condo") { scope.push("Condo or townhome: plan for association approval, shared water shutoffs and work-hour rules before the start date."); }
    if (built === "pre1978") { scope.push("Built before 1978: the contractor should be EPA lead-safe certified if more than 6 square feet of painted surface in the room will be disturbed."); }

    /* Drivers: what raises or holds the number */
    var drivers = [];
    if (!has(moves, "drain")) { drivers.push(["down", "Drain stays where it is", "Keeping the drain location is the biggest single saver."]); }
    else { drivers.push(["up", "Drain moves", "Opening the floor and rerouting plumbing adds labor and often a ceiling repair below."]); }
    if (has(moves, "valve")) { drivers.push(["up", "Valve work", "The wall behind the valve has to open; a trim-only swap would cost less."]); }
    if (has(moves, "walls")) { drivers.push(["up", "Layout change", "Moving or opening walls turns a fixture swap into a framing project."]); }
    else { drivers.push(["down", "Same footprint", "Working inside the existing footprint keeps the job predictable."]); }
    if (has(moves, "electrical")) { drivers.push(["up", "Electrical", "New circuits or a fan mean an electrician and an inspection."]); }
    if (has(access, "threshold") || t === "curbless") { drivers.push(["up", "No-step entry", "Recessing a floor or cutting a slab is structural work; a low-threshold base is usually less."]); }
    if (has(access, "door")) { drivers.push(["up", "Wider doorway", "New header, jamb and trim, plus patching on both sides."]); }
    if (f === "premium") { drivers.push(["up", "Premium finishes", "Custom tile is days of skilled labor plus cure time; frameless heavy glass is a wide price swing on its own."]); }
    if (f === "practical") { drivers.push(["down", "Panel walls or molded base", "Grout-free panels and molded bases install faster than tile."]); }
    if (t === "full") { drivers.push(["up", "Room size", "Every square foot adds flooring, tile and finish work."]); }
    else { drivers.push(["flat", "Room size", "A shower or tub swap barely scales with the size of the bathroom."]); }
    drivers.push(["flat", "Subfloor under the old fixture", "Nobody can see it until the old tub or pan is out. A good quote says how rot or soft spots are handled."]);
    if (home === "condo") { drivers.push(["up", "Building logistics", "Elevator booking, parking, shared shutoffs and quiet hours stretch the schedule."]); }
    if (built === "pre1978") { drivers.push(["up", "Lead-safe practices", "Containment and cleanup rules apply when painted surfaces are disturbed."]); }
    drivers.push(["down", "Supply-only option", "Buying the shower or tub supply-only and hiring your own installer removes our labor from the quote."]);

    /* Permit likelihood, consistent with the Littleton permit guide */
    var systemWork = t !== "refresh" || has(moves, "drain") || has(moves, "valve") || has(moves, "walls") || has(moves, "electrical") || has(access, "threshold") || has(access, "door");
    var permitLikely = systemWork;
    var permitHead = permitLikely ? "Permit: likely required" : "Permit: ask the permit office first";
    var permitTxt;
    if (where === "city") {
      permitTxt = permitLikely
        ? "Inside City of Littleton limits, the city requires a permit to install, alter, repair or replace plumbing, electrical, gas or mechanical systems and to alter a building. Your contractor applies through the city's eTRAKiT portal and must hold a City of Littleton license."
        : "Inside City of Littleton limits, replacing shower walls on an existing pan with no valve or drain work may be treated differently from plumbing work. Call the Permit Center at 303-795-3751 to confirm before you start.";
    } else if (where === "county") {
      permitTxt = permitLikely
        ? "Outside city limits, your county building division issues it. Jefferson, Douglas and Arapahoe counties all run their own plumbing permit and inspection programs, so the plumbing goes through the county, not the state."
        : "Outside city limits, ask your county building division. Jefferson County, for example, says cabinet, flooring or counter replacements in the same locations may not need a permit, while remodels that move or modify walls do.";
    } else {
      permitTxt = "A Littleton mailing address can be the City of Littleton or unincorporated Arapahoe, Jefferson or Douglas County. Use the area picker on our permit guide to find your office.";
    }

    /* Render */
    out.textContent = "";
    out.hidden = false;
    out.appendChild(el("h3", "Your scope, in plain language"));
    var ul = el("ul"); scope.forEach(function (x) { ul.appendChild(el("li", x)); }); out.appendChild(ul);

    out.appendChild(el("h3", "How involved is it?"));
    var meter = el("div", "", "pl-meter"); meter.setAttribute("aria-hidden", "true");
    for (var i = 1; i <= 4; i++) { var sp = el("span"); if (i <= level) { sp.className = "on"; } meter.appendChild(sp); }
    out.appendChild(meter);
    out.appendChild(el("p", levelName + " project (" + level + " of 4). This gauge compares scope, not dollars: it counts how many trades, openings and decisions the job involves."));

    out.appendChild(el("h3", "What raises or holds down the number"));
    var dl = el("ul");
    drivers.forEach(function (d) {
      var li = el("li");
      li.appendChild(el("span", d[0] === "up" ? "Raises" : d[0] === "down" ? "Keeps down" : "Depends", "pl-tag " + d[0]));
      var b = el("b", d[1] + ". "); li.appendChild(b);
      li.appendChild(document.createTextNode(d[2]));
      dl.appendChild(li);
    });
    out.appendChild(dl);

    out.appendChild(el("h3", "Permit"));
    var pb = el("div", "", "pl-permit" + (permitLikely ? "" : " maybe"));
    pb.appendChild(el("p", permitHead)).style.fontWeight = "700";
    pb.appendChild(el("p", permitTxt));
    var pl = el("p"); var pa = el("a", "Littleton permit guide and area picker"); pa.href = "/bathroom-remodel-permits-littleton-co/#area-picker"; pl.appendChild(pa); pb.appendChild(pl);
    out.appendChild(pb);

    out.appendChild(el("h3", "What published market figures say"));
    out.appendChild(el("p", "These are third-party averages, not Aging Safely Baths prices, and each source defines the job its own way. Figures as published when checked in December 2026."));
    var tw = el("div", "", "table-wrap");
    var tb = el("table", "", "pl-market");
    var cap = el("caption", "Published market figures for a " + T.name.toLowerCase(), "sr-only"); tb.appendChild(cap);
    var hr = el("tr"); hr.appendChild(el("th", "Source")); hr.appendChild(el("th", "Published figure")); var th = el("thead"); th.appendChild(hr); tb.appendChild(th);
    var body = el("tbody");
    MARKET[t].forEach(function (m) {
      var r = el("tr"); var c1 = el("td"); var a = el("a", m.label); a.href = m.url; a.target = "_blank"; a.rel = "noopener"; c1.appendChild(a); r.appendChild(c1); r.appendChild(el("td", m.fig)); body.appendChild(r);
    });
    tb.appendChild(body); tw.appendChild(tb); out.appendChild(tw);
    var why = el("p"); why.appendChild(document.createTextNode("Why these disagree, and with real Denver quotes: "));
    var wa = el("a", "national averages vs. Denver quotes"); wa.href = "/bathroom-remodel-cost-averages-vs-denver-quotes/"; why.appendChild(wa); why.appendChild(document.createTextNode(".")); out.appendChild(why);

    out.appendChild(el("h3", "Next step"));
    out.appendChild(el("p", "Attach this plan to a free, itemized written quote request. A person reads it before calling you, so you won't have to explain the project twice."));
    var act = el("div", "", "pl-actions");
    var send = el("button", "Attach my plan to a quote request", "btn btn-primary"); send.type = "button"; send.id = "plSend";
    var copy = el("button", "Copy plan", "btn btn-ghost"); copy.type = "button"; copy.id = "plCopy";
    act.appendChild(send); act.appendChild(copy); out.appendChild(act);
    var cs = el("p", "", ""); cs.id = "plCopyMsg"; cs.setAttribute("aria-live", "polite"); out.appendChild(cs);

    /* Plain-text summary for the form */
    var lines = ["PLANNER: " + T.name + " | " + S.name + " | " + F.name + " finish | " + levelName + " scope"];
    if (moves.length) { lines.push("Moves/changes: " + moves.join(", ")); }
    if (access.length) { lines.push("Accessibility: " + access.join(", ")); }
    lines.push("Home: " + (home === "condo" ? "condo/townhome" : "single-family") + " | Built: " + built + " | Jurisdiction: " + where);
    lines.push(permitHead);
    lastSummary = lines.join("\n").slice(0, 900);
    lastType = t; lastFinish = f;

    send.addEventListener("click", attach);
    copy.addEventListener("click", function () {
      var msg = document.getElementById("plCopyMsg");
      var text = lastSummary + "\n\nScope:\n- " + scope.join("\n- ");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { msg.textContent = "Plan copied."; }, function () { msg.textContent = "Copy didn't work in this browser. Use Attach instead."; });
      } else { msg.textContent = "Copy isn't available in this browser. Use Attach instead."; }
    });

    out.querySelector("h3").setAttribute("tabindex", "-1");
    out.querySelector("h3").focus();
  }

  function attach() {
    var hidden = document.getElementById("plannerSummary");
    var note = document.getElementById("plSent");
    var sel = document.getElementById("mScope");
    if (hidden) { hidden.value = lastSummary; }
    if (note) { note.classList.add("show"); }
    if (sel) {
      var map = { conversion: "Tub-to-shower conversion", walkin: "Walk-in tub / accessibility", full: lastFinish === "premium" ? "Full custom tile bathroom" : "Midrange full bathroom remodel" };
      var want = map[lastType] || "Not sure yet";
      for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].text === want) { sel.selectedIndex = i; break; } }
    }
    var target = document.getElementById("consultation");
    if (target) {
      var y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: "smooth" });
      var first = document.getElementById("mName");
      if (first) { setTimeout(function () { first.focus({ preventScroll: true }); }, 500); }
    }
  }

  /* A div, not a form, so analytics never counts a planner run as a lead. */
  var go = document.getElementById("plBuild");
  if (go) { go.addEventListener("click", build); }
})();
