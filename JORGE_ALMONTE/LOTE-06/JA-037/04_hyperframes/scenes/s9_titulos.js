// Rótulos de «La llamada · Parte 4»: aviso de ficción y cierre A/B (comenta A o B · Parte 5 mañana)
(function () {
  const { lib, C, FONT, W } = REEL;
  let tag, cta, q, oa, ob, com, p3, brand, TT = 0;
  const show = (n, a, fade = 0.35) => { const o = lib.P(TT, a, fade); n.style.opacity = o.toFixed(3); n.style.transform = `translateY(${((1 - lib.ease.outCubic(lib.P(TT, a, 0.6))) * 24).toFixed(1)}px)`; };
  const opt = (p, letter, text, col, top) => { const b = CINE.box(p, { left: "0", top: top + "px", width: "864px", height: "150px", borderRadius: "24px", background: "rgba(8,14,26,0.92)", border: `4px solid ${col}` });
    CINE.txt(b, letter, { left: "24px", top: "21px", width: "100px", height: "100px", borderRadius: "20px", background: col, color: C.dark, textAlign: "center", font: `900 70px ${FONT.display}`, lineHeight: "100px" });
    CINE.txt(b, text, { left: "150px", top: "0", color: C.light, font: `900 46px ${FONT.display}`, lineHeight: "142px", whiteSpace: "nowrap" }); return b; };
  REEL.scene({ id: "titulos", start: 0, end: 200, warp: true, z: 50,
    mount(r) {
      tag = CINE.txt(r, "DRAMATIZACIÓN · FICCIÓN · CIFRAS DE EJEMPLO", { left: "220px", top: "156px", width: "640px", height: "40px", borderRadius: "20px", background: "rgba(3,6,12,0.78)", border: "1px solid rgba(232,241,255,0.14)", color: "rgba(232,241,255,0.7)", textAlign: "center", font: `600 18px ${FONT.mono}`, lineHeight: "38px", letterSpacing: "1px", whiteSpace: "nowrap", zIndex: 3 });
      cta = CINE.box(r, { left: "108px", top: "230px", width: "864px", height: "1300px" });
      q = CINE.box(cta, { left: "0", top: "60px", width: "864px", textAlign: "center", color: C.light, font: `900 70px ${FONT.display}`, lineHeight: "1.08", letterSpacing: "-1px" });
      q.innerHTML = `¿ME QUEDO<br><span style="color:${C.red}">O ME VOY?</span>`;
      oa = opt(cta, "A", "ME QUEDO Y LO PRUEBO", C.red, 330);
      ob = opt(cta, "B", "ME VOY A DENUNCIAR", C.cyan, 510);
      com = CINE.txt(cta, "💬 Comenta A o B", { left: "0", top: "720px", width: "864px", textAlign: "center", color: C.light, font: `800 56px ${FONT.display}` });
      p3 = CINE.txt(cta, "PARTE 5 · MAÑANA", { left: "132px", top: "850px", width: "600px", height: "100px", borderRadius: "50px", background: C.accent, color: C.dark, textAlign: "center", font: `900 50px ${FONT.display}`, lineHeight: "100px" });
      brand = CINE.txt(cta, "@jorgealmonteia · La llamada", { left: "0", top: "990px", width: "864px", textAlign: "center", color: C.grey, font: `700 32px ${FONT.mono}` });
    },
    render(lt, t) {
      TT = t;
      tag.style.opacity = t < 7 || t >= 61.7 ? 1 : 0;
      cta.style.display = t >= 61.7 ? "block" : "none";
      if (t < 61.7) return;
      show(q, 61.75); show(oa, 62.1); show(ob, 63.42); show(com, 65.7); show(p3, 67.64); show(brand, 68.3);
      p3.style.transform += ` scale(${(1 + 0.03 * Math.sin(t * 5)).toFixed(3)})`;
    } });
})();
