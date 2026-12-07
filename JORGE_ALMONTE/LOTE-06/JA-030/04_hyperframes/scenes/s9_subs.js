(function () {
  const { lib, C, FONT } = REEL;
  let wrap, boxEl, spans = [], cur = -1;
  REEL.scene({ id: "subs", start: 0, end: 23, z: 100,
    mount(root) {
      wrap = UI.box(root, { left: "108px", top: "1420px", width: "864px", height: "150px", display: "flex", alignItems: "center", justifyContent: "center" });
      boxEl = lib.el("div", { padding: "14px 30px", borderRadius: "26px", background: "rgba(11,11,20,0.82)", textAlign: "center", maxWidth: "864px", boxSizing: "border-box",
        font: `800 60px ${FONT.display}`, lineHeight: "1.15", color: C.light }, wrap);
    },
    render(lt) {
      const t = lt;
      let gi = -1;
      SUBS.forEach((g, i) => { if (t >= g.s - 0.05 && t < g.e + 0.45) gi = i; });
      if (gi >= 0 && SUBS[gi + 1] && t >= SUBS[gi + 1].s - 0.05) gi++;
      if (gi !== cur) {
        boxEl.innerHTML = ""; spans = [];
        if (gi >= 0) SUBS[gi].w.forEach((w, k) => { const s = lib.el("span", { display: "inline-block", margin: "0 8px" }, boxEl); s.textContent = w[0]; spans.push(s); });
        cur = gi;
      }
      wrap.style.opacity = gi < 0 ? 0 : 1;
      if (gi < 0) return;
      const g = SUBS[gi];
      const p = UI.pop(t, g.s - 0.05, 0.3, 0.5);
      boxEl.style.transform = `scale(${(0.85 + 0.15 * p).toFixed(3)})`;
      g.w.forEach((w, k) => { const on = t >= w[1] - 0.03; spans[k].style.color = on && (k === g.w.length - 1 || t < g.w[k + 1][1] - 0.03) ? C.accent : C.light; spans[k].style.opacity = on ? 1 : 0.55; });
    } });
})();
