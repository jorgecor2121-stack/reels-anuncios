// Rótulos de la parte 2: aviso de ficción, la lección y el cierre (revisa hoy + sígueme)
(function () {
  const { lib, C, FONT, W } = REEL;
  let tag, l1, l2, cta, h, items = [], btn, brand, TT = 0;
  const show = (n, a, b, fade = 0.4) => { const o = Math.min(lib.P(TT, a, fade), 1 - lib.P(TT, b - fade, fade)); n.style.opacity = o.toFixed(3); n.style.transform = `translateY(${((1 - lib.ease.outCubic(lib.P(TT, a, 0.6))) * 20).toFixed(1)}px)`; };
  REEL.scene({ id: "titulos", start: 0, end: 62.5, z: 50,
    mount(r) {
      tag = CINE.txt(r, "DRAMATIZACIÓN · FICCIÓN", { right: "120px", top: "170px", color: "rgba(232,241,255,0.55)", font: `600 22px ${FONT.mono}`, letterSpacing: "3px" });
      l1 = CINE.txt(r, "UN ACCESO VIEJO", { left: "0", top: "240px", width: W + "px", textAlign: "center", color: C.light, font: `900 84px ${FONT.display}`, letterSpacing: "-2px", whiteSpace: "nowrap", textShadow: "0 0 30px rgba(0,0,0,0.9)" });
      l2 = CINE.txt(r, "QUE NADIE CERRÓ", { left: "0", top: "360px", width: W + "px", textAlign: "center", color: C.red, font: `900 80px ${FONT.display}`, letterSpacing: "-2px", whiteSpace: "nowrap", textShadow: "0 0 30px rgba(255,59,78,0.5)" });
      cta = CINE.box(r, { left: "108px", top: "190px", width: "864px", height: "620px" });
      CINE.box(cta, { left: "-108px", top: "-190px", width: "1080px", height: "860px", background: "linear-gradient(180deg, rgba(1,3,6,0.85), rgba(1,3,6,0))" });
      h = CINE.txt(cta, "REVISA HOY", { left: "0", top: "0", width: "864px", textAlign: "center", color: C.light, font: `900 92px ${FONT.display}`, letterSpacing: "-2px" });
      items = ["🔐 Dónde está abierta tu cuenta", "✅ Verificación en dos pasos"].map((s, i) => CINE.txt(cta, s, { left: "52px", top: 130 + i * 100 + "px", width: "760px", height: "84px", borderRadius: "42px", background: "rgba(8,18,34,0.9)", border: `2px solid ${i ? "#2EE59D" : C.cyan}`, color: C.light, textAlign: "center", lineHeight: "80px", font: `800 36px ${FONT.display}` }));
      btn = CINE.txt(cta, "＋ SÍGUEME", { left: "32px", top: "360px", width: "800px", height: "110px", borderRadius: "55px", background: C.cyan, color: C.dark, textAlign: "center", lineHeight: "110px", font: `900 60px ${FONT.display}` });
      brand = CINE.txt(cta, "@jorgealmonteia · próxima historia", { left: "0", top: "490px", width: "864px", textAlign: "center", color: C.light, font: `700 40px ${FONT.mono}`, textShadow: "0 2px 10px #000" });
    },
    render(lt, t) {
      TT = t;
      tag.style.opacity = t < 6 ? 1 : 0;
      show(l1, 51.9, 54.0, 0.3); show(l2, 52.9, 54.0, 0.3);
      cta.style.display = t >= 54.0 ? "block" : "none";
      if (t >= 54.0) { show(h, 54.05, 63); show(items[0], 55.4, 63); show(items[1], 57.0, 63); show(btn, 58.1, 63); show(brand, 58.6, 63);
        btn.style.transform += ` scale(${(1 + 0.03 * Math.sin(t * 5)).toFixed(3)})`; }
    } });
})();
