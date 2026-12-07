// La frase central en tipografía: AUTOMATIZAR ≠ DESAPARECER
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, a, b, no, letters = [], sub;
  REEL.scene({ id: "titulo", start: 0, end: 62.5, z: 14,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(80% 60% at 50% 45%, #2A1A14 0%, #07060A 80%)" });
      a = CINE.txt(r, "AUTOMATIZAR", { left: "108px", top: "420px", width: "864px", textAlign: "center", color: "#fff", font: `900 118px ${FONT.display}`, fontStretch: "75%", letterSpacing: "-2px" });
      sub = CINE.txt(r, "un negocio", { left: "108px", top: "560px", width: "864px", textAlign: "center", color: C.warm, font: `italic 84px ${FONT.serif}` });
      no = CINE.txt(r, "NO ES", { left: "108px", top: "700px", width: "864px", textAlign: "center", color: C.red, font: `900 140px ${FONT.display}`, letterSpacing: "4px" });
      b = CINE.box(r, { left: "108px", top: "900px", width: "864px", textAlign: "center", color: "#fff", font: `900 92px ${FONT.display}`, fontStretch: "80%", whiteSpace: "nowrap" });
      const l1 = CINE.box(r, { left: "108px", top: "1010px", width: "864px", textAlign: "center", color: "#fff", font: `900 104px ${FONT.display}`, fontStretch: "80%", whiteSpace: "nowrap" });
      [["HACERLO", b], ["DESAPARECER", l1]].forEach(([w, p], li) => [...w].forEach((ch, i) => { const s = lib.el("span", { display: "inline-block" }, p); s.textContent = ch; letters.push({ s, i, li }); }));
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "titulo" ? "block" : "none";
      if (sh[2] !== "titulo") return;
      const show = (n, at) => { const e = lib.ease.outBack(lib.P(t, at, 0.4)); n.style.opacity = Math.min(1, e).toFixed(2); n.style.transform = `translateY(${((1 - e) * 60).toFixed(1)}px) scale(${(0.85 + 0.15 * e).toFixed(3)})`; };
      show(a, 41.55); show(sub, 42.3); show(no, 42.9);
      no.style.transform += ` rotate(${(Math.sin(t * 9) * (t > 42.9 && t < 43.4 ? 2 : 0)).toFixed(2)}deg)`;
      // las letras aparecen y luego se desvanecen hacia arriba como humo
      letters.forEach(({ s, i, li }) => {
        const inn = lib.ease.outExpo(lib.P(t, 43.6 + li * 0.35 + i * 0.03, 0.3));
        const out = lib.ease.inCubic(lib.P(t, 44.85 + i * 0.03 + li * 0.08, 0.45));
        const r = lib.hash(i, li);
        s.style.opacity = (inn * (1 - out)).toFixed(2);
        s.style.transform = `translate(${((r - 0.5) * 60 * out).toFixed(1)}px,${(-140 * out + (1 - inn) * 40).toFixed(1)}px) rotate(${((r - 0.5) * 40 * out).toFixed(1)}deg)`;
        s.style.filter = `blur(${(out * 10).toFixed(1)}px)`; });
    } });
})();
