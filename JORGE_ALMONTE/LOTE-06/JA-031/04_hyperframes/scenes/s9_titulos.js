// Rótulos de cine: hora/piso, Sala 404 y el cierre con la pregunta A o B
(function () {
  const { lib, C, FONT, W } = REEL;
  let tag, t1, t2, s1, s2, cta, q, ab, p2, brand;
  const show = (n, a, b, fade = 0.4) => { const o = Math.min(lib.P(TT, a, fade), 1 - lib.P(TT, b - fade, fade)); n.style.opacity = o.toFixed(3); n.style.transform = `translateY(${((1 - lib.ease.outCubic(lib.P(TT, a, 0.6))) * 20).toFixed(1)}px)`; };
  let TT = 0;
  REEL.scene({ id: "titulos", start: 0, end: 67.5, z: 50,
    mount(r) {
      tag = CINE.txt(r, "DRAMATIZACIÓN · FICCIÓN", { right: "120px", top: "170px", color: "rgba(232,241,255,0.55)", font: `600 22px ${FONT.mono}`, letterSpacing: "3px" });
      t1 = CINE.txt(r, "11:47 P. M.", { left: "0", top: "260px", width: W + "px", textAlign: "center", color: C.light, font: `300 120px ${FONT.mono}`, letterSpacing: "6px", textShadow: "0 0 40px rgba(89,216,255,0.5)" });
      t2 = CINE.txt(r, "PISO 23 · ÚLTIMO EN LA OFICINA", { left: "0", top: "420px", width: W + "px", textAlign: "center", color: C.cyan, font: `600 34px ${FONT.mono}`, letterSpacing: "5px" });
      s1 = CINE.txt(r, "SALA 404", { left: "0", top: "240px", width: W + "px", textAlign: "center", color: C.red, font: `900 110px ${FONT.display}`, letterSpacing: "-2px", textShadow: "0 0 30px rgba(255,59,78,0.6)" });
      s2 = CINE.txt(r, "CERRADA HACE 2 AÑOS · FILTRACIÓN DE DATOS", { left: "0", top: "370px", width: W + "px", textAlign: "center", color: C.light, font: `600 30px ${FONT.mono}`, letterSpacing: "3px" });
      cta = CINE.box(r, { left: "108px", top: "200px", width: "864px", height: "620px" });
      q = CINE.txt(cta, "¿TÚ QUÉ HACES?", { left: "0", top: "0", width: "864px", textAlign: "center", whiteSpace: "nowrap", color: C.light, font: `900 92px ${FONT.display}`, letterSpacing: "-2px", textShadow: "0 0 30px rgba(0,0,0,0.8)" });
      ab = CINE.box(cta, { left: "0", top: "150px", width: "864px", height: "200px", display: "flex", justifyContent: "center", alignItems: "center", gap: "30px", color: C.light, font: `700 50px ${FONT.mono}` });
      ab.innerHTML = `<span>Comenta</span><span style='background:${C.red};color:#03060C;font:900 110px ${FONT.display};padding:0 34px;border-radius:20px'>A</span><span>o</span><span style='background:${C.cyan};color:#03060C;font:900 110px ${FONT.display};padding:0 34px;border-radius:20px'>B</span>`;
      p2 = CINE.txt(cta, "PARTE 2 · MAÑANA", { left: "0", top: "370px", width: "864px", textAlign: "center", color: C.light, font: `700 40px ${FONT.mono}`, letterSpacing: "6px" });
      brand = CINE.txt(cta, "@jorgealmonteia", { left: "0", top: "440px", width: "864px", textAlign: "center", color: C.grey, font: `600 32px ${FONT.mono}` });
    },
    render(lt, t) {
      TT = t;
      tag.style.opacity = t < 6 ? 1 : 0;
      show(t1, 6.6, 11.9); show(t2, 9.0, 11.9);
      show(s1, 46.4, 50.8); show(s2, 46.9, 50.8);
      cta.style.display = t >= 60.8 ? "block" : "none";
      if (t >= 60.8) { show(q, 60.85, 68); show(ab, 62.05, 68); show(p2, 63.95, 68); show(brand, 64.6, 68);
        ab.style.transform += ` scale(${(1 + 0.03 * Math.sin(t * 4)).toFixed(3)})`;
        p2.style.opacity = (Math.min(1, lib.P(t, 63.95, 0.4)) * (Math.floor(t * 2) % 2 ? 1 : 0.6)).toFixed(2); }
    } });
})();
