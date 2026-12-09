// Progresso salvo no localStorage (só neste navegador).
(function () {
  var KEY = "roadmap-fde-ptbr:done";
  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

  var boxes = Array.prototype.slice.call(document.querySelectorAll("input[data-id]"));
  boxes.forEach(function (b) {
    b.checked = !!done[b.dataset.id];
    b.addEventListener("change", function () {
      if (b.checked) done[b.dataset.id] = 1; else delete done[b.dataset.id];
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
      update();
    });
  });

  function update() {
    var all = 0, ok = 0;
    document.querySelectorAll(".step").forEach(function (step) {
      var bs = step.querySelectorAll("input[data-id]");
      if (!bs.length) return;
      var c = 0;
      bs.forEach(function (b) { if (b.checked) c++; b.closest("li").classList.toggle("is-done", b.checked); });
      all += bs.length; ok += c;
      var pct = Math.round((c / bs.length) * 100);
      step.querySelector(".done").textContent = c;
      step.querySelector(".bar span").style.width = pct + "%";
      step.classList.toggle("complete", c === bs.length);
      var navPct = document.querySelector('[data-step-pct="' + step.dataset.step + '"]');
      if (navPct) navPct.textContent = c === bs.length ? "✓" : (c ? pct + "%" : "");
    });
    document.getElementById("overall-done").textContent = ok;
    document.getElementById("overall-total").textContent = all;
    document.getElementById("overall-bar").style.width = (all ? (ok / all) * 100 : 0) + "%";
  }

  document.getElementById("reset").addEventListener("click", function () {
    if (!confirm("Zerar todo o progresso salvo neste navegador?")) return;
    done = {};
    try { localStorage.removeItem(KEY); } catch (e) {}
    boxes.forEach(function (b) { b.checked = false; });
    update();
  });

  // Destaca a etapa visível no sumário.
  if ("IntersectionObserver" in window) {
    var links = {};
    document.querySelectorAll(".toc a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          if (links[e.target.id]) links[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".step").forEach(function (s) { io.observe(s); });
  }

  update();
})();
