// Subtítulos karaoke arriba: la frase se arma palabra por palabra; la palabra fuerte va en caja roja.
(function () {
  const { lib, C, FONT } = REEL;
  const ROJA = new Set(["delivery?", "noche.", "sitio.", "hambre", "primero", "automática", "segundos,", "restaurante."]);
  const NEGRA = new Set(["diez", "cincuenta", "mañana", "pidieron", "espera:", "pedido.", "menú,", "horario", "pedir.", "cocina.", "Compártelo", "Me"]);
  let line, spans = [], cur = -1;
  REEL.scene({ id: "subs", start: 0, end: 29, z: 100,
    mount(root) {
      const wrap = lib.el("div", { position: "absolute", left: "108px", top: "180px", width: "864px", height: "150px", display: "flex", alignItems: "flex-start", justifyContent: "center" }, root);
      line = lib.el("div", { textAlign: "center", font: `500 50px/1.3 ${FONT.display}`, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,.8)" }, wrap);
    },
    render(lt, t) {
      let gi = -1;
      SUBS.forEach((g, i) => { if (t >= g.s - 0.05) gi = i; });
      if (gi >= 0 && t > SUBS[gi].e + 1.2 && (!SUBS[gi + 1] || t < SUBS[gi + 1].s - 0.05)) gi = -1;
      if (gi !== cur) {
        line.innerHTML = ""; spans = [];
        if (gi >= 0) SUBS[gi].w.forEach((w) => {
          const s = lib.el("span", { display: "inline-block", margin: "0 7px 6px", padding: "0 8px", borderRadius: "6px" }, line);
          s.textContent = w[0];
          if (ROJA.has(w[0])) { s.dataset.r = "1"; s.style.fontWeight = 800; }
          else if (NEGRA.has(w[0])) s.style.fontWeight = 800;
          spans.push(s);
        });
        cur = gi;
      }
      if (gi < 0) return;
      SUBS[gi].w.forEach((w, k) => {
        const u = lib.P(t, w[1] - 0.06, 0.16);
        spans[k].style.opacity = u.toFixed(2);
        spans[k].style.transform = `translateY(${((1 - u) * 10).toFixed(1)}px)`;
        if (spans[k].dataset.r) spans[k].style.background = t >= w[1] ? C.red : "transparent";
      });
    } });
})();
