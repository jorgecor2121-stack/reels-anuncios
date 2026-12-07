(function () {
  const { lib, C, FONT, W } = REEL;
  let notif, bub, hi, pole, blur, l1;
  REEL.scene({ id: "s1", start: 0, end: 2.5,
    mount(root) {
      notif = UI.box(root, { left: "130px", top: "190px", width: "820px", height: "130px", borderRadius: "34px", background: "rgba(255,255,255,0.10)",
        border: "2px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", padding: "0 30px", gap: "24px" });
      const av = UI.avatar(notif, 0, 0, 80, C.pink, "C", C.light); av.style.position = "relative";
      const tx = lib.el("div", { color: C.light }, notif);
      tx.innerHTML = `<div style="font:500 26px ${FONT.mono};opacity:.65">CLIENTE · AHORA</div><div style="font:700 40px ${FONT.display}">¿Hay turno ahora?</div>`;
      bub = UI.box(root, { left: "108px", top: "560px", width: "864px", height: "470px", borderRadius: "70px", background: C.light, transformOrigin: "20% 100%" });
      lib.svg("path", { d: "M0 0 L90 0 L10 70 Z", fill: C.light }, lib.svg("svg", { width: 100, height: 80, style: "position:absolute;left:90px;top:466px" }, bub));
      l1 = UI.text(bub, "¿Hay turno", { left: "0", top: "60px", width: "864px", textAlign: "center", color: C.dark, font: `900 150px ${FONT.display}`, fontVariationSettings: '"wdth" 100', letterSpacing: "-3px" });
      hi = UI.text(bub, "ahora?", { left: "182px", top: "250px", width: "500px", height: "170px", borderRadius: "30px", background: C.accent, textAlign: "center", lineHeight: "170px",
        color: C.dark, font: `900 150px ${FONT.display}`, fontVariationSettings: '"wdth" 100', letterSpacing: "-3px" });
      pole = UI.pole(root, 800, 1080, 110, 250);
      blur = lib.motionBlur(bub);
    },
    render(lt) {
      const n = lib.ease.outExpo(lib.P(lt, 0.05, 0.45));
      notif.style.transform = `translateY(${(-260 * (1 - n)).toFixed(1)}px)`; notif.style.opacity = n;
      const s = 0.9 + 0.1 * UI.pop(lt, 0, 0.55, 0.4);
      const vib = lt > 1.34 && lt < 2.0 ? Math.sin(lt * 70) * 2.2 * (1 - lib.P(lt, 1.34, 0.66)) : 0;
      const out = lib.ease.inExpo(lib.P(lt, 2.2, 0.3));
      bub.style.transform = `translateY(${(-out * 300).toFixed(1)}px) scale(${(s * (1 + out * 0.4)).toFixed(4)}) rotate(${vib.toFixed(2)}deg)`;
      bub.style.opacity = 1 - out;
      blur(0, out * 30);
      const hs = 0.85 + 0.15 * UI.pop(lt, 0.5, 0.5, 0.35);
      hi.style.transform = `scale(${hs.toFixed(4)}) rotate(${(-3 * lib.P(lt, 0.5, 0.3)).toFixed(2)}deg)`;
      pole.update(lt);
      const pp = UI.pop(lt, 0.2, 0.6, 0.4);
      pole.wrap.style.opacity = lt < 0.2 ? 0 : 1;
      pole.wrap.style.transform = `translateY(${((1 - pp) * 500 + out * 600).toFixed(1)}px) rotate(${(8 * Math.sin(lt * 3)).toFixed(2)}deg)`;
    } });
})();
