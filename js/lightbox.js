/* Galleria sfogliabile: tocca una foto per aprirla a schermo intero e scorri le altre. */
(function () {
  function init() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll(".gallery-grid img, section .grid img"));
    if (!imgs.length) return;
    var css = document.createElement("style");
    css.textContent =
      ".lb{position:fixed;inset:0;z-index:1000;background:rgba(30,22,18,.94);display:none;align-items:center;justify-content:center;touch-action:pan-y}" +
      ".lb.on{display:flex}" +
      ".lb img{max-width:92vw;max-height:80vh;width:auto;height:auto;object-fit:contain;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5);transition:opacity .2s}" +
      ".lb button{position:absolute;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:50%;width:48px;height:48px;font-size:24px;line-height:1;cursor:pointer}" +
      ".lb .x{top:16px;right:16px}.lb .p{left:12px;top:50%;transform:translateY(-50%)}.lb .n{right:12px;top:50%;transform:translateY(-50%)}" +
      ".lb .c{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#f3e6d8;font:14px/1.4 sans-serif;padding:0 20px}" +
      ".gallery-grid img,section .grid img{cursor:zoom-in}";
    document.head.appendChild(css);
    var box = document.createElement("div");
    box.className = "lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Galleria foto");
    box.innerHTML = '<img alt=""><button class="x" aria-label="Chiudi">&times;</button><button class="p" aria-label="Foto precedente">&#8249;</button><button class="n" aria-label="Foto successiva">&#8250;</button><div class="c"></div>';
    document.body.appendChild(box);
    var big = box.querySelector("img"), cap = box.querySelector(".c"), i = 0;
    function show(k) {
      i = (k + imgs.length) % imgs.length;
      big.src = imgs[i].currentSrc || imgs[i].src;
      big.alt = imgs[i].alt || "";
      cap.textContent = (i + 1) + " / " + imgs.length + (imgs[i].alt ? " · " + imgs[i].alt : "");
    }
    function open(k) { show(k); box.classList.add("on"); document.body.style.overflow = "hidden"; }
    function close() { box.classList.remove("on"); document.body.style.overflow = ""; }
    imgs.forEach(function (im, k) { im.addEventListener("click", function () { open(k); }); });
    box.querySelector(".x").onclick = close;
    box.querySelector(".p").onclick = function (e) { e.stopPropagation(); show(i - 1); };
    box.querySelector(".n").onclick = function (e) { e.stopPropagation(); show(i + 1); };
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("on")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
