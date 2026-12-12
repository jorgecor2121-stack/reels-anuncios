// Ayudas mínimas para «La IA puede crear un negocio…» (JA-038)
(function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  window.CINE = { box, txt, warp: (t) => t };
})();
