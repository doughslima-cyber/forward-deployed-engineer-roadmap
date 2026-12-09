// Progresso salvo no localStorage. Se a pessoa entrar com Google, sync.js
// também guarda o progresso na conta dela, usando a API RoadmapProgress abaixo.
(function () {
  var KEY = "roadmap-fde-ptbr:done";
  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var toggleListeners = [];
  var resetListeners = [];

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
  }

  var boxes = Array.prototype.slice.call(document.querySelectorAll("input[data-id]"));
  boxes.forEach(function (b) {
    b.checked = !!done[b.dataset.id];
    b.addEventListener("change", function () {
      if (b.checked) done[b.dataset.id] = 1; else delete done[b.dataset.id];
      save();
      update();
      toggleListeners.forEach(function (fn) { fn(b.dataset.id, b.checked); });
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
    var msg = document.body.dataset.signedIn
      ? "Zerar todo o progresso? Isso apaga o progresso deste navegador e o salvo na sua conta."
      : "Zerar todo o progresso salvo neste navegador?";
    if (!confirm(msg)) return;
    done = {};
    try { localStorage.removeItem(KEY); } catch (e) {}
    boxes.forEach(function (b) { b.checked = false; });
    update();
    resetListeners.forEach(function (fn) { fn(); });
  });

  window.RoadmapProgress = {
    // Ids (links) dos itens concluídos.
    ids: function () { return Object.keys(done); },
    // Substitui o progresso local pela lista dada (vinda da conta).
    apply: function (ids) {
      done = {};
      ids.forEach(function (id) { done[id] = 1; });
      save();
      boxes.forEach(function (b) { b.checked = !!done[b.dataset.id]; });
      update();
    },
    onToggle: function (fn) { toggleListeners.push(fn); },
    onReset: function (fn) { resetListeners.push(fn); },
  };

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
