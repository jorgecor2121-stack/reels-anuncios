// Rótulos de la parte 2: aviso de ficción y cierre A/B (comenta A o B · Parte 3 mañana)
(function () {
  const { lib, C, FONT, W } = REEL;
  let tag, cta, q, oa, ob, com, p3, brand, TT = 0;
  const show = (n, a, fade = 0.35) => { const o = lib.P(TT, a, fade); n.style.opacity = o.toFixed(3); n.style.transform = `translateY(${((1 - lib.ease.outCubic(lib.P(TT, a, 0.6))) * 24).toFixed(1)}px)`; };
  const opt = (p, letter, text, col, top) => { const b = CINE.box(p, { left: "0", top: top + "px", width: "864px", height: "150px", borderRadius: "24px", background: "rgba(8,14,26,0.92)", border: `4px solid ${col}` });
    CINE.txt(b, letter, { left: "24px", top: "21px", width: "100px", height: "100px", borderRadius: "20px", background: col, color: C.dark, textAlign: "center", font: `900 70px ${FONT.display}`, lineHeight: "100px" });
    CINE.txt(b, text, { left: "150px", top: "0", color: C.light, font: `900 46px ${FONT.display}`, lineHeight: "142px", whiteSpace: "nowrap" }); return b; };
  REEL.scene({ id: "titulos", start: 0, end: 71, z: 50,
    mount(r) {
      tag = CINE.txt(r, "DRAMATIZACIÓN · FICCIÓN", { right: "120px", top: "170px", color: "rgba(232,241,255,0.55)", font: `600 22px ${FONT.mono}`, letterSpacing: "3px" });
      cta = CINE.box(r, { left: "108px", top: "230px", width: "864px", height: "1300px" });
      q = CINE.box(cta, { left: "0", top: "0", width: "864px", textAlign: "center", color: C.light, font: `900 70px ${FONT.display}`, lineHeight: "1.08", letterSpacing: "-1px" });
      q.innerHTML = `¿ABRES LA PUERTA<br>O REVISAS<br><span style="color:${C.cyan}">LOS REGISTROS?</span>`;
      oa = opt(cta, "A", "ABRIR LA PUERTA", C.red, 330);
      ob = opt(cta, "B", "REVISAR LOS REGISTROS", C.cyan, 510);
      com = CINE.txt(cta, "💬 Comenta A o B", { left: "0", top: "720px", width: "864px", textAlign: "center", color: C.light, font: `800 56px ${FONT.display}` });
      p3 = CINE.txt(cta, "PARTE 3 · MAÑANA", { left: "132px", top: "850px", width: "600px", height: "100px", borderRadius: "50px", background: C.accent, color: C.dark, textAlign: "center", font: `900 50px ${FONT.display}`, lineHeight: "100px" });
      brand = CINE.txt(cta, "@jorgealmonteia · El último acceso", { left: "0", top: "990px", width: "864px", textAlign: "center", color: C.grey, font: `700 32px ${FONT.mono}` });
    },
    render(lt, t) {
      TT = t;
      tag.style.opacity = t < 6 || t >= 62.6 ? 1 : 0;
      cta.style.display = t >= 62.6 ? "block" : "none";
      if (t < 62.6) return;
      show(q, 62.65); show(oa, 63.0); show(ob, 64.3); show(com, 66.1); show(p3, 68.36); show(brand, 68.9);
      p3.style.transform += ` scale(${(1 + 0.03 * Math.sin(t * 5)).toFixed(3)})`;
    } });
})();
