(function () {
  const { lib, C, FONT } = REEL;
  let tag, card, m1, dots, dotEls = [], m2, chip, btns = [], ripple, m3, list, slot, conf, rows = [], cardBlur, listBlur, lt2;
  const bubble = (p, txt, left, top, mine) => UI.text(p, txt, { left: left + "px", top: top + "px", padding: "24px 32px", whiteSpace: "nowrap",
    borderRadius: mine ? "36px 36px 8px 36px" : "36px 36px 36px 8px", background: mine ? C.accent : "rgba(255,255,255,0.13)",
    color: mine ? C.dark : C.light, font: `700 42px ${FONT.display}`, transformOrigin: mine ? "100% 100%" : "0 100%" });
  REEL.scene({ id: "s4", start: 8.0, end: 17.0,
    mount(root) {
      tag = UI.text(root, "SIMULACIÓN · EJEMPLO", { left: "0", top: "170px", width: "1080px", textAlign: "center", color: C.soft, font: `600 28px ${FONT.mono}`, letterSpacing: "4px" });
      card = UI.box(root, { left: "120px", top: "260px", width: "840px", height: "940px", borderRadius: "52px", background: "#15102A", border: "3px solid #2E2650", overflow: "hidden" });
      const hd = UI.box(card, { left: "0", top: "0", width: "840px", height: "140px", background: "#1E1738", display: "flex", alignItems: "center", gap: "24px", padding: "0 34px" });
      const av = UI.text(hd, "💈", { position: "relative", width: "84px", height: "84px", borderRadius: "50%", background: C.light, fontSize: "50px", lineHeight: "84px", textAlign: "center", fontFamily: FONT.emoji });
      const ht = lib.el("div", { color: C.light }, hd);
      ht.innerHTML = `<div style="font:800 40px ${FONT.display}">Tu barbería</div><div style="font:500 25px ${FONT.mono};color:${C.accent}">● asistente automático</div>`;
      m1 = bubble(card, "¿Hay turno ahora?", 34, 190, false);
      dots = UI.box(card, { left: "650px", top: "320px", width: "150px", height: "84px", borderRadius: "36px 36px 8px 36px", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", gap: "14px" });
      for (let i = 0; i < 3; i++) dotEls.push(UI.box(dots, { position: "relative", width: "20px", height: "20px", borderRadius: "50%", background: C.dark }));
      m2 = UI.text(card, "", { right: "34px", top: "320px", padding: "26px 32px", borderRadius: "36px 36px 8px 36px", background: C.accent, color: C.dark, font: `700 42px ${FONT.display}`, transformOrigin: "100% 0", width: "560px" });
      m2.innerHTML = "¡Claro! 🙌<br>Turnos libres hoy:";
      chip = UI.text(card, "⚡ AL MOMENTO", { right: "34px", top: "40px", padding: "14px 24px", rotate: "-4deg", borderRadius: "40px", background: C.pink, color: C.light, font: `700 28px ${FONT.mono}` });
      ["3:00", "4:30", "6:00"].forEach((t, i) => btns.push(UI.text(card, t, { left: 246 + i * 192 + "px", top: "560px", width: "170px", height: "100px", borderRadius: "50px",
        border: `4px solid ${C.accent}`, color: C.accent, textAlign: "center", lineHeight: "92px", font: `800 46px ${FONT.display}` })));
      ripple = UI.box(card, { left: "438px", top: "560px", width: "170px", height: "100px", borderRadius: "50px", border: `6px solid ${C.light}` });
      m3 = bubble(card, "Las 4:30 👍", 34, 720, false);
      list = UI.box(root, { left: "120px", top: "300px", width: "840px", height: "1000px", borderRadius: "52px", background: "#15102A", border: "3px solid #2E2650" });
      UI.text(list, "AGENDA DE HOY", { left: "0", top: "50px", width: "840px", textAlign: "center", color: C.light, font: `900 64px ${FONT.display}`, letterSpacing: "-1px" });
      UI.text(list, "TU LISTA", { left: "0", top: "135px", width: "840px", textAlign: "center", color: C.soft, font: `500 28px ${FONT.mono}`, letterSpacing: "3px" });
      [["3:00", "Libre"], ["4:30", ""], ["6:00", "Libre"]].forEach(([h, s], i) => {
        const r = UI.box(list, { left: "50px", top: 240 + i * 230 + "px", width: "740px", height: "190px", borderRadius: "34px",
          border: i === 1 ? `4px dashed ${lib.rgba(C.light, 0.35)}` : "none", background: i === 1 ? "transparent" : "rgba(255,255,255,0.08)" });
        UI.text(r, h, { left: "40px", top: "0", lineHeight: "190px", color: C.light, font: `900 70px ${FONT.display}` });
        UI.text(r, s, { right: "40px", top: "0", lineHeight: "190px", color: C.soft, font: `600 34px ${FONT.mono}` });
        rows.push(r);
      });
      conf = UI.box(list, { left: "50px", top: "470px", width: "740px", height: "190px", borderRadius: "34px", background: C.accent, color: C.dark });
      UI.text(conf, "4:30", { left: "40px", top: "0", lineHeight: "190px", font: `900 70px ${FONT.display}` });
      UI.text(conf, "Corte", { left: "240px", top: "38px", font: `800 44px ${FONT.display}` });
      UI.text(conf, "✓ CONFIRMADO", { left: "240px", top: "100px", font: `700 30px ${FONT.mono}` });
      cardBlur = lib.motionBlur(card); listBlur = lib.motionBlur(list);
    },
    render(lt) {
      const t = lt + 8.0;
      tag.style.opacity = lib.P(t, 8.0, 0.25);
      const ce = lib.ease.outExpo(lib.P(t, 8.0, 0.5));
      const go = lib.ease.inOutExpo(lib.P(t, 14.55, 0.5));
      card.style.transform = `translateY(${((1 - ce) * 1300 - go * 1500).toFixed(1)}px)`;
      card.style.display = go >= 1 ? "none" : "block";
      cardBlur(0, Math.min(40, (1 - ce) * 50 + Math.sin(Math.PI * lib.P(t, 14.55, 0.5)) * 40));
      const sh = (n, t0) => { const p = UI.pop(t, t0, 0.45); n.style.transform = `scale(${p.toFixed(3)})`; n.style.opacity = t < t0 ? 0 : 1; };
      sh(m1, 8.12);
      const dOn = t > 8.7 && t < 9.72;
      dots.style.opacity = dOn ? 1 : 0;
      dotEls.forEach((d, i) => d.style.transform = `translateY(${(-12 * Math.max(0, Math.sin((t * 6 - i * 0.7) * Math.PI / 2))).toFixed(1)}px)`);
      sh(m2, 9.72); sh(chip, 10.36);
      btns.forEach((b, i) => sh(b, 11.26 + i * 0.2));
      const tap = t >= 13.7;
      btns.forEach((b, i) => {
        if (i === 1) { b.style.background = tap ? C.accent : "transparent"; b.style.color = tap ? C.dark : C.accent;
          if (tap) b.style.transform = `scale(${(1 + 0.12 * Math.sin(Math.PI * lib.P(t, 13.7, 0.3))).toFixed(3)})`; }
        else if (tap) b.style.opacity = 1 - 0.6 * lib.P(t, 13.7, 0.3);
      });
      const rp = lib.P(t, 13.7, 0.5);
      ripple.style.opacity = t < 13.7 ? 0 : (1 - rp); ripple.style.transform = `scale(${(1 + rp * 0.6).toFixed(3)})`;
      sh(m3, 14.1);
      const le = lib.ease.inOutExpo(lib.P(t, 14.6, 0.5));
      list.style.display = t < 14.6 ? "none" : "block";
      list.style.transform = `translateY(${((1 - le) * 1600).toFixed(1)}px)`;
      listBlur(0, Math.min(40, Math.sin(Math.PI * lib.P(t, 14.6, 0.5)) * 40));
      const cd = lib.ease.outBounce(lib.P(t, 15.05, 0.55));
      conf.style.transform = `translateY(${((1 - cd) * -700).toFixed(1)}px) scale(${(1 + 0.05 * Math.sin(Math.PI * lib.P(t, 15.9, 0.4))).toFixed(3)})`;
      conf.style.opacity = t < 15.05 ? 0 : 1;
      list.style.scale = (1 + 0.02 * lib.P(t, 16, 1)).toFixed(4);
    } });
})();
