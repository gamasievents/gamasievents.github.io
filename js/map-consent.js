/* Mappa Google caricata solo su richiesta: nessun contatto con Google finché non si tocca il pulsante. */
(function () {
  function init() {
    document.querySelectorAll("iframe[data-map-src]").forEach(function (fr) {
      var box = document.createElement("div");
      box.className = "map-placeholder";
      box.style.cssText = "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;text-align:center;background:#EFE3D6;color:#6b5a50;font:inherit;";
      box.innerHTML =
        '<strong style="color:#b97c5f">Via Nazionale 11, Piano Tavola (CT)</strong>' +
        '<button type="button" style="font:inherit;font-weight:600;border:0;border-radius:999px;padding:12px 20px;background:#b57952;color:#fff;cursor:pointer">Mostra la mappa</button>' +
        '<small style="max-width:280px;line-height:1.4">Toccando il pulsante si carica la mappa di Google, che può usare i propri cookie.</small>';
      var wrap = fr.parentNode;
      if (getComputedStyle(wrap).position === "static") wrap.style.position = "relative";
      wrap.style.width = "100%";
      wrap.style.maxWidth = "100%";
      if (wrap.getBoundingClientRect().height < 200) wrap.style.minHeight = "260px";
      wrap.appendChild(box);
      box.querySelector("button").addEventListener("click", function () {
        fr.src = fr.getAttribute("data-map-src");
        box.remove();
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
