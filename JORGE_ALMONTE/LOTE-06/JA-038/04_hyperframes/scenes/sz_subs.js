// Subtítulos de cine: texto blanco con sombra, sin caja; la palabra dicha se enciende
(function () {
  const { lib, C, FONT } = REEL;
  let wrap, line, spans = [], cur = -1, grain, gctx, gimg;
  REEL.scene({ id: "subs", start: 0, end: 200, z: 100,
    mount(root) {
      // grano y viñeta de película
      const cv = lib.el("canvas", { position: "absolute", left: "0", top: "0", width: "1080px", height: "1920px", opacity: 0.08, mixBlendMode: "overlay" }, root);
      cv.width = 270; cv.height = 480; gctx = cv.getContext("2d"); gimg = gctx.createImageData(270, 480);
      CINE.box(root, { inset: "0", boxShadow: "inset 0 0 220px rgba(0,0,0,0.85)" });
      wrap = CINE.box(root, { left: "108px", top: "1400px", width: "864px", height: "170px", display: "flex", alignItems: "center", justifyContent: "center" });
      line = lib.el("div", { textAlign: "center", font: `800 56px ${FONT.display}`, lineHeight: "1.15", color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.95), 0 0 2px #000" }, wrap);
    },
    render(lt, t) {
      const f = Math.floor(t * 24), rr = lib.rng(f + 99), d = gimg.data;
      for (let i = 0; i < d.length; i += 4) { const v = rr() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      gctx.putImageData(gimg, 0, 0);
      let gi = -1;
      SUBS.forEach((g, i) => { if (t >= g.s - 0.05 && t < g.e + 0.4) gi = i; });
      if (gi >= 0 && SUBS[gi + 1] && t >= SUBS[gi + 1].s - 0.05) gi++;
      if (t >= 58.3) gi = -1;   // la pregunta final: mandan los rótulos
      if (gi !== cur) { line.innerHTML = ""; spans = []; if (gi >= 0) SUBS[gi].w.forEach((w) => { const s = lib.el("span", { margin: "0 9px", display: "inline-block" }, line); s.textContent = w[0]; spans.push(s); }); cur = gi; }
      wrap.style.opacity = gi < 0 ? 0 : 1;
      if (gi < 0) return;
      SUBS[gi].w.forEach((w, k) => { spans[k].style.opacity = t >= w[1] - 0.03 ? 1 : 0.45; });
    } });
})();
