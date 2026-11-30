/* Curbless shower floor check. Runs on this page only; nothing is sent anywhere. */
(function () {
  "use strict";
  var out = document.getElementById("fc-out");
  if (!out) { return; }
  var pick = { below: null, user: null };
  var below = {
    unfinished: ["Likely approach: lower the subfloor in the shower area between the joists and move the drain from the basement.", ["Which way do the joists run under the shower?", "Do any joists need reinforcing after past plumbing cuts?"]],
    finished: ["Likely approach: the same recessed floor, after opening part of the basement ceiling below.", ["Is the ceiling repair and paint below in the quote?", "Will any lights, ducts or sprinkler lines below need to move?"]],
    crawl: ["Likely approach: lower the subfloor from above and run the drain through the crawlspace.", ["Is there enough crawlspace headroom and access for the plumber?", "Is there any moisture or damaged insulation to fix while it's open?"]],
    slab: ["Likely approach: cut and trench the slab for the drain and a recessed pan, or use a low-threshold base on top.", ["Is this a floating slab, and how will the drain and walls allow for movement?", "Is there a radon mitigation pipe nearby, and how will cuts be resealed?", "In a townhome, does the association own the slab?"]],
    upstairs: ["Likely approach: lower between the joists from above if they are deep enough, or build up the rest of the bathroom floor and add a small transition at the door.", ["What size are the joists, and how much can the floor drop?", "If the floor is built up, how tall is the step at the bathroom door?"]]
  };
  var user = {
    chair: "For a wheelchair or rolling shower chair, ask for the entry to be as close to flush as the floor allows (the ADA reference is half an inch at most) and for a 30 by 60 inch or larger shower.",
    walker: "For a walker or shuffling steps, a low-threshold roll-in base with a short ramp or beveled front edge often works well and avoids structural work.",
    steady: "Planning ahead? A low-threshold base now, with blocking in the walls for future grab bars, keeps options open without a big floor project."
  };
  function render() {
    out.innerHTML = "";
    if (!pick.below && !pick.user) { return; }
    var wrap = document.createElement("div");
    if (pick.below) {
      var p = document.createElement("p"); p.textContent = below[pick.below][0]; wrap.appendChild(p);
    }
    if (pick.user) {
      var p2 = document.createElement("p"); p2.textContent = user[pick.user]; wrap.appendChild(p2);
    }
    if (pick.below) {
      var h = document.createElement("p"); h.style.fontWeight = "600"; h.textContent = "Ask every bidder:"; wrap.appendChild(h);
      var ul = document.createElement("ul");
      below[pick.below][1].concat(["What will the finished threshold height be, in inches?", "Who pulls the permit, and which office issues it?"]).forEach(function (q) {
        var li = document.createElement("li"); li.textContent = q; ul.appendChild(li);
      });
      wrap.appendChild(ul);
    }
    var n = document.createElement("p"); n.style.fontSize = "15px";
    n.textContent = "This is a starting point, not a site assessment. Call 1-888-779-2284 or send photos for a written quote.";
    wrap.appendChild(n);
    out.appendChild(wrap);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".fc-btn"), function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-k");
      pick[k] = b.getAttribute("data-v");
      Array.prototype.forEach.call(document.querySelectorAll('.fc-btn[data-k="' + k + '"]'), function (o) {
        o.setAttribute("aria-pressed", o === b ? "true" : "false");
      });
      render();
    });
  });
})();
