/* Before / after toggle for the tub-to-shower graphic. Pauses the loop when a view is picked. */
(function () {
  "use strict";
  document.querySelectorAll(".viz[data-ba]").forEach(function (box) {
    var btns = box.querySelectorAll("[data-ba-mode]");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-ba-mode");
        box.classList.remove("ba-static", "ba-show-before", "ba-show-after");
        if (m !== "play") { box.classList.add("ba-static", "ba-show-" + m); }
        btns.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      });
    });
  });
})();
