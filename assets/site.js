/* Dil secimi + mobil menu. Takip, analitik veya harici istek yoktur. */
(function () {
  var KEY = "aytc-lang";
  function apply(l) {
    document.documentElement.setAttribute("data-lang", l);
    document.documentElement.setAttribute("lang", l);
    var b = document.querySelectorAll(".langbtn button");
    for (var i = 0; i < b.length; i++) {
      b[i].setAttribute("aria-pressed", String(b[i].dataset.lang === l));
    }
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (!saved) {
    saved = (navigator.language || "tr").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  }
  apply(saved === "en" ? "en" : "tr");
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".langbtn button") : null;
    if (t) { apply(t.dataset.lang); return; }
    if (e.target.closest && e.target.closest(".burger")) {
      var n = document.querySelector(".nav nav");
      var open = n.classList.toggle("open");
      e.target.closest(".burger").setAttribute("aria-expanded", String(open));
    }
  });
  var y = document.getElementById("yil");
  if (y) { y.textContent = String(new Date().getFullYear()); }
})();
