// Rótulos: gancho de entrada, aviso de historia de ejemplo y llamado a seguir la cuenta
(function () {
  const { lib, C, FONT } = REEL;
  let hook, tag, cta, btn, handle, chips = [], dark;
  REEL.scene({ id: "rotulos", start: 0, end: 62.5, z: 30,
    mount(r) {
      hook = CINE.box(r, { left: "108px", top: "190px", width: "864px", textAlign: "center" });
      CINE.txt(hook, "VENDÍA", { position: "relative", color: "#fff", font: `900 128px ${FONT.display}`, fontStretch: "80%", lineHeight: "1", textShadow: "0 6px 30px rgba(0,0,0,0.9)" });
      CINE.txt(hook, "mientras dormía 💤", { position: "relative", color: C.green, font: `italic 74px ${FONT.serif}`, textShadow: "0 4px 20px rgba(0,0,0,0.9)" });
      tag = CINE.txt(r, "HISTORIA DE EJEMPLO", { left: "108px", top: "160px", padding: "8px 18px", borderRadius: "8px", background: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.8)", font: `700 22px ${FONT.mono}`, letterSpacing: "3px" });
      cta = CINE.box(r, { left: "108px", top: "180px", width: "864px", height: "460px" });
      dark = CINE.box(cta, { left: "-108px", top: "-180px", width: "1080px", height: "700px", background: "linear-gradient(180deg, rgba(10,6,8,0.75), rgba(10,6,8,0))" });
      btn = CINE.box(cta, { left: "152px", top: "20px", width: "560px", height: "130px", borderRadius: "65px", background: C.blue, boxShadow: `0 0 50px ${lib.rgba(C.blue, 0.6)}` });
      CINE.txt(btn, "＋ SÍGUEME", { left: "0", top: "0", width: "560px", textAlign: "center", lineHeight: "130px", color: "#fff", font: `900 64px ${FONT.display}`, letterSpacing: "2px" });
      handle = CINE.txt(cta, "@jorgealmonteia", { left: "0", top: "170px", width: "864px", textAlign: "center", color: "#fff", font: `800 58px ${FONT.display}`, textShadow: "0 4px 18px rgba(0,0,0,0.9)" });
      chips = [["🤖", "Negocios con IA"], ["✅", "Sin complicarte"]].map(([i, s], k) => CINE.txt(cta, `${i} ${s}`, { left: 22 + k * 430 + "px", top: "270px", width: "400px", height: "84px", borderRadius: "42px", textAlign: "center", lineHeight: "84px",
        background: "rgba(10,14,24,0.82)", border: `2px solid ${k ? C.green : C.cyan}`, color: "#fff", font: `800 34px ${FONT.display}` }));
    },
    render(lt, t) {
      const pop = (n, at, d = 0.4) => { const on = t >= at; n.style.display = on ? "block" : "none"; if (!on) return 0; const e = lib.ease.outBack(lib.P(t, at, d)); n.style.opacity = Math.min(1, e).toFixed(2); n.style.transform = `scale(${(0.7 + 0.3 * e).toFixed(3)})`; return e; };
      const hOn = t < 2.3; hook.style.display = hOn ? "block" : "none";
      if (hOn) { const e = lib.ease.outExpo(lib.P(t, 0, 0.5)); hook.style.opacity = e.toFixed(2); hook.style.transform = `scale(${(1.15 - 0.15 * e).toFixed(3)})`; }
      tag.style.display = t >= 2.3 && t < 8 && CINE.shotAt(t)[2] !== "telefono" ? "block" : "none";
      tag.style.display = (t >= 4.4 && t < 6.2) ? "block" : "none";
      const on = t >= 54.4; cta.style.display = on ? "block" : "none";
      if (!on) return;
      dark.style.opacity = lib.P(t, 54.4, 0.5).toFixed(2);
      pop(btn, 54.5); pop(handle, 54.8);
      btn.style.transform += ` scale(${(1 + 0.03 * Math.sin(t * 5)).toFixed(3)})`;
      pop(chips[0], 57.4); pop(chips[1], 59.0);
    } });
})();
