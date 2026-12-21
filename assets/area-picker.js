/* "Who reviews my bath remodel?" area picker for the Littleton permit guide. Runs on this page only; nothing is sent. */
(function () {
  "use strict";
  var sel = document.getElementById("apSel");
  var out = document.getElementById("apOut");
  if (!sel || !out) { return; }
  var LEAD = "If the home was built before 1978, the contractor should be EPA lead-safe certified when more than 6 square feet of painted surface in a room is disturbed. A tub tear-out or a wall opened for a valve can cross that line.";
  var A = {
    city: {
      name: "Inside City of Littleton limits",
      office: "City of Littleton Building Services. Applications, plan uploads, fees and inspection requests all go through the city's eTRAKiT portal. Permit Center: 303-795-3751, permits@littletonco.gov, Monday to Thursday 8 a.m. to 4:30 p.m.",
      rule: "The city requires a permit to alter or repair a building and to install, alter, repair, convert or replace plumbing, electrical, gas or mechanical systems. Valve replacements, conversions, walk-in tubs, moved drains, new fans and wall changes all count. Contractors must hold a City of Littleton license.",
      hoa: "Depends on your subdivision. Read your covenants: architectural committees usually look at exterior changes, so a new bathroom window, a roof or wall vent, or a dumpster on the street is what tends to need sign-off.",
      era: LEAD
    },
    kencaryl: {
      name: "Ken Caryl",
      office: "Jefferson County Building Safety (unincorporated Jefferson County). It processes building, plumbing, electrical and mechanical permits.",
      rule: "Jefferson County says all interior renovations and remodels that move, modify or remove walls or windows need a building permit, while cabinet, flooring or counter replacements in the same general locations may not. Plumbing changes go through the county's own plumbing program.",
      hoa: "The Ken-Caryl Ranch Master Association requires Architectural Committee approval before any exterior improvement starts, including windows and roofs, and a subassociation may need to approve too. Interior bathroom work is not on its exterior list, but a new or resized bathroom window, or a new roof vent for the fan, is. Submit before the contractor orders anything for the outside.",
      era: "Ken-Caryl Ranch's first neighborhoods (The Settlement and Quail Ridge) date to the mid-1970s, and more than 150 families had moved in by January 1977. So some Ken Caryl homes predate 1978. " + LEAD
    },
    columbine: {
      name: "Columbine (unincorporated)",
      office: "Jefferson County Building Safety for most of Columbine. Some nearby addresses are inside the City of Littleton or the Town of Columbine Valley, so confirm on the Jefferson County property record first.",
      rule: "Jefferson County says remodels that move, modify or remove walls or windows need a building permit; cabinet, flooring or counter replacements in the same general locations may not. Plumbing changes go through the county's plumbing program.",
      hoa: "Covenants, if any, depend on your subdivision. Check your title paperwork or ask your association before scheduling a dumpster or changing a window.",
      era: LEAD
    },
    highlands: {
      name: "Highlands Ranch",
      office: "Douglas County Building Division, which issues building permits for unincorporated Douglas County, including Highlands Ranch. Phone 303-660-7497.",
      rule: "Douglas County runs its own plumbing permit and inspection program, so a conversion, valve swap or walk-in tub goes through the county. Ask the Building Division which permit type fits your scope.",
      hoa: "The Highlands Ranch Community Association requires Architectural Review Committee approval for all exterior home improvements. Dumpsters and storage pods must sit in your driveway, not on the public right-of-way; HRCA asks you to contact its Community Improvement Services Department (303-471-8821) with your address and time frame. Interior bathroom work isn't something HRCA says it reviews.",
      era: "Modern Highlands Ranch was founded in 1981, so original homes postdate the 1978 lead paint cutoff and the EPA's pre-1978 renovation rule usually isn't a factor."
    },
    roxborough: {
      name: "Roxborough Park",
      office: "Douglas County Building Division (unincorporated Douglas County). Phone 303-660-7497.",
      rule: "Douglas County runs its own plumbing permit and inspection program; plumbing and electrical work in the bathroom goes through the county.",
      hoa: "Check with your association before exterior changes or a dumpster. We don't publish rules we haven't verified for each Roxborough-area association.",
      era: LEAD
    },
    arapahoe: {
      name: "Unincorporated Arapahoe County (Littleton address)",
      office: "Arapahoe County's building division. Arapahoe runs its own plumbing and electrical inspection programs (Bow Mar and Sheridan city limits excepted), so the permit is local, not state.",
      rule: "Expect permits for plumbing, electrical and structural work, the same pattern as the city. Call the county with your scope before you sign.",
      hoa: "Depends on your subdivision covenants.",
      era: LEAD
    },
    othercity: {
      name: "Centennial, Englewood, Sheridan, Lakewood, Bow Mar or Columbine Valley",
      office: "That city or town's own building department, not Littleton. Call its city or town hall with your address.",
      rule: "Each sets its own submittal rules and fees. The pattern is the same: system and structural work is permitted and inspected; cosmetic work isn't.",
      hoa: "Depends on your subdivision covenants.",
      era: LEAD
    },
    condo: {
      name: "Condo or townhome (any area)",
      office: "The same building department as the area it sits in, plus your association.",
      rule: "Plumbing, floor and wall work usually needs both a permit and association approval, and the association may own the slab, the walls or the risers.",
      hoa: "Expect a written approval request before work starts, with work-hour, elevator and water-shutoff rules. Our condo and townhome guide walks through the sequence.",
      era: LEAD,
      link: ["/condo-townhome-bathroom-remodel-littleton-co/", "Condo and townhome bathroom remodel guide"]
    }
  };
  function row(dl, k, v) {
    var dt = document.createElement("dt"); dt.textContent = k;
    var dd = document.createElement("dd"); dd.textContent = v;
    dl.appendChild(dt); dl.appendChild(dd);
  }
  function render() {
    var a = A[sel.value];
    out.textContent = "";
    if (!a) { return; }
    var h = document.createElement("p"); h.style.fontWeight = "700"; h.style.fontSize = "18px"; h.textContent = a.name; out.appendChild(h);
    var dl = document.createElement("dl");
    row(dl, "Who issues the permit", a.office);
    row(dl, "What usually needs one", a.rule);
    row(dl, "HOA or association review", a.hoa);
    row(dl, "Home age and lead-safe rules", a.era);
    out.appendChild(dl);
    if (a.link) {
      var p = document.createElement("p"); p.style.marginTop = "14px";
      var l = document.createElement("a"); l.href = a.link[0]; l.textContent = a.link[1]; p.appendChild(l); out.appendChild(p);
    }
    var n = document.createElement("p"); n.style.marginTop = "14px"; n.style.fontSize = "15px";
    n.textContent = "Rules change. Confirm with the office before you apply, or call 1-888-779-2284 and we'll list the permit on your written quote.";
    out.appendChild(n);
  }
  sel.addEventListener("change", render);
  render();
})();
