// Primer plano del celular: ventas de noche, alerta al despertar, preguntas sin responder en la mañana
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, wall, clock, date, notes = {}, alert;
  const disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`, mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`;
  const card = (p, y, icon, title, body, col) => {
    const n = CINE.box(p, { left: "30px", top: y + "px", width: "560px", height: "128px", borderRadius: "26px", background: "rgba(20,28,44,0.88)", border: `2px solid ${lib.rgba(col, 0.55)}`, boxShadow: `0 10px 30px rgba(0,0,0,0.4)` });
    CINE.txt(n, icon, { left: "20px", top: "30px", width: "66px", height: "66px", borderRadius: "16px", background: lib.rgba(col, 0.2), textAlign: "center", lineHeight: "66px", font: `38px ${FONT.emoji}` });
    CINE.txt(n, title, { left: "104px", top: "22px", width: "440px", color: col, font: mono(22, 700), letterSpacing: "1px" });
    CINE.txt(n, body, { left: "104px", top: "56px", width: "440px", color: "#fff", font: disp(32, 800), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" });
    return n; };
  REEL.scene({ id: "telefono", start: 0, end: 62.5, z: 12,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(80% 60% at 50% 40%, #0E1A2E 0%, #010205 80%)" });
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%" });
      const ph = CINE.box(cam, { left: "220px", top: "190px", width: "640px", height: "1170px", borderRadius: "70px", background: "#05070B", border: "10px solid #1B2231", boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 2px #2C3548", overflow: "hidden" });
      wall = CINE.box(ph, { inset: "0" });
      CINE.box(ph, { left: "230px", top: "20px", width: "160px", height: "40px", borderRadius: "20px", background: "#000" });
      clock = CINE.txt(ph, "3:12", { left: "0", top: "110px", width: "620px", textAlign: "center", color: "#fff", font: disp(150, 700), letterSpacing: "-4px" });
      date = CINE.txt(ph, "madrugada", { left: "0", top: "86px", width: "620px", textAlign: "center", color: "rgba(255,255,255,0.75)", font: mono(26, 600) });
      // ventas de la noche (se apilan)
      notes.ventas = [["🛒", "TIENDA · AHORA", "Nuevo pedido recibido"], ["💳", "PAGOS · AHORA", "Pago confirmado"], ["🛒", "TIENDA · AHORA", "Nuevo pedido recibido"],
        ["📦", "ENVÍOS · AHORA", "Pedido listo para enviar"], ["🛒", "TIENDA · AHORA", "Nuevo pedido recibido"], ["💬", "ASISTENTE · AHORA", "Cliente atendido ✓"]]
        .map(([i, a, b]) => card(ph, 0, i, a, b, C.green));
      alert = CINE.box(ph, { left: "30px", top: "360px", width: "560px", height: "330px", borderRadius: "30px", background: "rgba(60,8,16,0.92)", border: `3px solid ${C.red}`, boxShadow: `0 0 70px ${lib.rgba(C.red, 0.55)}` });
      CINE.txt(alert, "⚠️", { left: "0", top: "34px", width: "560px", textAlign: "center", font: `80px ${FONT.emoji}` });
      CINE.txt(alert, "HAY UN PROBLEMA", { left: "0", top: "150px", width: "560px", textAlign: "center", color: "#fff", font: disp(52) });
      CINE.txt(alert, "clientes esperando respuesta", { left: "0", top: "230px", width: "560px", textAlign: "center", color: "#FFB3BC", font: mono(26, 600) });
      notes.espera = [["¿Tienen talla M?", "hace 6 h"], ["¿Hacen envíos a Santiago?", "hace 5 h"], ["¿Aceptan transferencia?", "hace 4 h"], ["¿Sigue disponible?", "hace 3 h"],
        ["¿Me pueden llamar?", "hace 2 h"], ["¿Cambian si no me queda?", "hace 1 h"], ["¿Hola? ¿Hay alguien?", "hace 40 min"], ["¿Siguen abiertos?", "hace 10 min"]]
        .map(([q, h]) => card(ph, 0, "💬", "SIN RESPONDER · " + h.toUpperCase(), q, C.red));
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "telefono" ? "block" : "none";
      if (sh[2] !== "telefono") return;
      const k = sh[3], u = lib.P(t, sh[0], sh[1] - sh[0]);
      cam.style.transform = `scale(${(1.0 + 0.06 * lib.ease.inOutCubic(u)).toFixed(4)}) translate(${(Math.sin(t * 1.6) * 3).toFixed(1)}px,${(Math.cos(t * 1.2) * 3).toFixed(1)}px)`;
      const morning = k === "espera";
      wall.style.background = morning ? "linear-gradient(180deg,#F39C6B 0%,#7A4C6E 55%,#1C1830 100%)" : k === "alerta" ? "linear-gradient(180deg,#3A0A14,#07080F)" : "linear-gradient(180deg,#0B1C3A 0%,#050813 100%)";
      clock.textContent = morning ? "8:04" : k === "alerta" ? "7:58" : "3:1" + (2 + Math.floor(lib.P(t, 2.3, 2.1) * 6));
      date.textContent = morning || k === "alerta" ? "lunes · mañana" : "lunes · madrugada";
      clock.style.top = k === "ventas" ? "110px" : "110px";
      // ventas apiladas
      const vs = [0.6, 1.4, 2.4, 2.9, 3.4, 3.9];
      notes.ventas.forEach((n, i) => { const a = vs[i], on = k === "ventas" && t >= a;
        n.style.display = on ? "block" : "none"; if (!on) return;
        const after = vs.filter((x) => x <= t && x > a).length;   // las nuevas entran arriba y empujan
        const e = lib.ease.outBack(lib.P(t, Math.max(a, 2.3), 0.35));
        n.style.top = (330 + after * 142) + "px"; n.style.transform = `translateY(${((1 - e) * -60).toFixed(1)}px) scale(${(0.9 + 0.1 * e).toFixed(3)})`; n.style.opacity = e.toFixed(2); });
      // alerta roja
      alert.style.display = k === "alerta" ? "block" : "none";
      if (k === "alerta") { const e = lib.ease.outBack(lib.P(t, 6.25, 0.4)); alert.style.transform = `scale(${(0.6 + 0.4 * e).toFixed(3)})`; alert.style.opacity = Math.min(1, e).toFixed(2);
        alert.style.boxShadow = `0 0 ${(50 + 40 * Math.sin(t * 12)).toFixed(0)}px ${lib.rgba(C.red, 0.6)}`; }
      // preguntas sin responder (se amontonan)
      const ws = REEL_CONFIG.WAITS.map((x) => x + 1.45);   // en el plano del celular
      notes.espera.forEach((n, i) => { const a = 30.4 + i * 0.26, on = morning && t >= a;
        n.style.display = on ? "block" : "none"; if (!on) return;
        const e = lib.ease.outBack(lib.P(t, a, 0.3)), after = notes.espera.filter((_, j) => j > i && t >= 30.4 + j * 0.26).length;
        n.style.top = (300 + after * 104) + "px"; n.style.transform = `translateY(${((1 - e) * -50).toFixed(1)}px) scale(${(0.92 + 0.08 * e).toFixed(3)})`; n.style.opacity = e.toFixed(2); });
    } });
})();
