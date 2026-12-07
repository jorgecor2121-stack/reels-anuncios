(function () {
  const { lib, C, FONT } = REEL;
  let w1, w2, sc, bladeA, bladeB, phone, badge, badgeN, msgs = [], b1, b2;
  REEL.scene({ id: "s2", start: 2.5, end: 5.5,
    mount(root) {
      w1 = UI.text(root, "MANOS", { left: "0", top: "250px", width: "1080px", textAlign: "center", color: C.light, font: `900 196px ${FONT.display}`, letterSpacing: "-4px" });
      w2 = UI.text(root, "OCUPADAS", { left: "0", top: "500px", width: "1080px", textAlign: "center", color: C.accent, font: `900 150px ${FONT.display}`, letterSpacing: "-3px" });
      b1 = lib.motionBlur(w1); b2 = lib.motionBlur(w2);
      sc = UI.box(root, { left: "340px", top: "820px", width: "400px", height: "460px" });
      const s = lib.svg("svg", { width: 400, height: 460, viewBox: "-200 -230 400 460", style: "overflow:visible" }, sc);
      const mk = (flip) => { const g = lib.svg("g", {}, s);
        lib.svg("path", { d: `M0 0 L${flip * 26} -220 L${flip * -8} -200 Z`, fill: "#E6E4F0", stroke: C.dark, "stroke-width": 4 }, g);
        lib.svg("circle", { cx: flip * -70, cy: 120, r: 58, fill: "none", stroke: flip > 0 ? C.pink : C.accent, "stroke-width": 26 }, g);
        lib.svg("path", { d: `M0 0 L${flip * -46} 70`, stroke: flip > 0 ? C.pink : C.accent, "stroke-width": 26, "stroke-linecap": "round" }, g);
        return g; };
      bladeA = mk(1); bladeB = mk(-1);
      lib.svg("circle", { cx: 0, cy: 0, r: 14, fill: C.dark, stroke: C.light, "stroke-width": 5 }, s);
      phone = UI.box(root, { left: "300px", top: "300px", width: "480px", height: "900px", borderRadius: "64px", background: "#120D22", border: "10px solid #3A3158" });
      ["¿Hay turno ahora?", "¿Hola?", "¿Me atiendes?"].forEach((t, i) => {
        msgs.push(UI.text(phone, t, { left: "34px", top: 140 + i * 150 + "px", padding: "22px 30px", borderRadius: "34px 34px 34px 8px", background: "rgba(255,255,255,0.12)",
          color: C.light, font: `700 38px ${FONT.display}`, whiteSpace: "nowrap" })); });
      UI.text(phone, "sin responder", { left: "0", top: "720px", width: "460px", textAlign: "center", color: C.soft, font: `500 30px ${FONT.mono}`, letterSpacing: "2px" });
      badge = UI.box(root, { left: "700px", top: "250px", width: "130px", height: "130px", borderRadius: "50%", background: C.pink, display: "flex", alignItems: "center", justifyContent: "center",
        color: C.light, font: `900 80px ${FONT.display}` });
      badgeN = badge;
    },
    render(lt) {
      const t = lt + 2.5;
      const out = lib.ease.inOutExpo(lib.P(t, 3.85, 0.3));
      const e1 = lib.ease.outExpo(lib.P(t, 2.5, 0.35)), e2 = lib.ease.outExpo(lib.P(t, 3.0, 0.35));
      w1.style.transform = `translateX(${((1 - e1) * 1100 - out * 1200).toFixed(1)}px) scale(${(1 + 0.15 * (1 - UI.pop(t, 2.5, 0.4))).toFixed(3)})`;
      w1.style.fontVariationSettings = `"wdth" ${(62 + 38 * UI.pop(t, 2.5, 0.5, 0.4)).toFixed(1)}`;
      w2.style.transform = `translateX(${(-(1 - e2) * 1100 + out * 1200).toFixed(1)}px)`;
      w2.style.fontVariationSettings = `"wdth" ${(62 + 23 * UI.pop(t, 3.0, 0.5, 0.4)).toFixed(1)}`;
      w1.style.display = w2.style.display = out >= 1 ? "none" : "block";
      w2.style.opacity = t < 3.0 ? 0 : 1;
      b1(Math.min(40, (1 - e1) * 60 + out * 40), 0); b2(Math.min(40, (1 - e2) * 60 + out * 40), 0);
      const ang = 22 * Math.abs(Math.sin((t - 2.5) * Math.PI * 2));
      bladeA.setAttribute("transform", `rotate(${ang.toFixed(2)})`); bladeB.setAttribute("transform", `rotate(${(-ang).toFixed(2)})`);
      const sp = UI.pop(t, 2.6, 0.5);
      sc.style.transform = `scale(${sp.toFixed(3)}) translateY(${(out * 900).toFixed(1)}px)`; sc.style.opacity = 1 - out;
      const pin = lib.ease.outExpo(lib.P(t, 3.95, 0.4));
      phone.style.transform = `translateY(${((1 - pin) * 1400).toFixed(1)}px)`;
      msgs.forEach((m, i) => { const p = UI.pop(t, 4.1 + i * 0.45, 0.4); m.style.transform = `scale(${p.toFixed(3)})`; m.style.transformOrigin = "0 100%"; m.style.opacity = p > 0.01 ? 1 : 0; });
      phone.style.display = t < 3.95 ? "none" : "block";
      const n = t < 4.1 ? 0 : t < 4.55 ? 1 : t < 5.0 ? 2 : 3;
      badge.textContent = n || "";
      const bp = n ? 0.7 + 0.3 * UI.pop(t, [0, 4.1, 4.55, 5.0][n], 0.35, 0.3) : 0;
      badge.style.transform = `scale(${bp.toFixed(3)})`;
      phone.style.rotate = `${(Math.sin(t * 60) * (t > 4.1 && t < 5.4 ? 0.8 : 0)).toFixed(2)}deg`;
    } });
})();
