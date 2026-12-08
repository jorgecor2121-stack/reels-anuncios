// Corte a negro: «NO DEBERÍA HABER NADIE AHÍ» y fondo del cierre A/B
(function () {
  const { lib, C, FONT, W } = REEL;
  let root, red, t1, t2;
  REEL.scene({ id: "negro", start: 0, end: 71, z: 40,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "#000" });
      red = CINE.box(r, { inset: "0", background: `radial-gradient(70% 45% at 50% 45%, ${lib.rgba(C.red, 0.22)}, transparent 70%)`, opacity: 0 });
      t1 = CINE.txt(r, "NO DEBERÍA", { left: "0", top: "700px", width: W + "px", textAlign: "center", color: C.light, font: `900 104px ${FONT.display}`, letterSpacing: "-2px" });
      t2 = CINE.txt(r, "HABER NADIE AHÍ", { left: "0", top: "830px", width: W + "px", textAlign: "center", color: C.red, font: `900 82px ${FONT.display}`, letterSpacing: "-2px", whiteSpace: "nowrap", textShadow: `0 0 40px ${lib.rgba(C.red, 0.6)}` });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "negro" ? "block" : "none";
      if (sh[2] !== "negro") return;
      const txt = sh[3] === "texto";
      t1.style.display = t2.style.display = txt ? "block" : "none";
      t1.style.opacity = lib.P(t, 59.6, 0.25).toFixed(2); t2.style.opacity = lib.P(t, 60.3, 0.25).toFixed(2);
      const jit = t >= 60.3 && t < 60.6 ? Math.sin(t * 90) * 10 : 0; t2.style.transform = `translateX(${jit.toFixed(1)}px)`;
      red.style.opacity = txt ? (t >= 59.3 ? 0.6 + 0.4 * Math.sin(t * 4) : 0) : 0.5 + 0.2 * Math.sin(t * 2);
    } });
})();
