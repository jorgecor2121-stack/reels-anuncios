// La Sala 404: la puerta se abre, la sala está vacía y solo hay una laptop encendida con un programa automático
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, room, door, inside, lap, lapGlow, scr, close, list, rows = [], head, dust = [];
  const USERS = ["m.contabilidad", "r.ventas", "admin_temp", "s.recepcion", "l.finanzas", "p.sistemas", "jorgealmonteia"];
  REEL.scene({ id: "sala", start: 0, end: 62.5, z: 12,
    mount(r) {
      root = r;
      // --- plano de la puerta y la sala ---
      room = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 48%" });
      CINE.box(room, { inset: "0", background: "linear-gradient(180deg,#05080E,#0A1220 60%,#03050A)" });
      // pasillo: pared y piso
      const sv = lib.svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: "position:absolute;left:0;top:0" }, room);
      lib.svg("path", { d: `M0 1500 L1080 1500 L1080 1920 L0 1920 Z`, fill: "#05080D" }, sv);
      for (let i = 0; i < 8; i++) lib.svg("line", { x1: i * 160, y1: 1500, x2: i * 160 - 200, y2: 1920, stroke: "rgba(89,216,255,0.06)", "stroke-width": 2 }, sv);
      // marco de la puerta
      CINE.box(room, { left: "250px", top: "420px", width: "580px", height: "1090px", background: "#010204", border: "18px solid #141D2B" });
      CINE.txt(room, "SALA 404", { left: "380px", top: "330px", width: "320px", height: "70px", borderRadius: "8px", background: "#1A2433", color: C.grey, textAlign: "center", lineHeight: "70px", font: `800 40px ${FONT.mono}`, letterSpacing: "4px" });
      CINE.txt(room, "CERRADA", { left: "620px", top: "300px", padding: "6px 14px", background: C.red, color: C.dark, font: `900 24px ${FONT.mono}`, transform: "rotate(8deg)" });
      // interior (se ve por la puerta)
      inside = CINE.box(room, { left: "268px", top: "438px", width: "544px", height: "1054px", overflow: "hidden", background: "#020306" });
      const isv = lib.svg("svg", { width: 544, height: 1054, viewBox: "0 0 544 1054" }, inside);
      lib.svg("path", { d: "M0 700 L544 700 L544 1054 L0 1054 Z", fill: "#060A12" }, isv);
      [[40, 640], [380, 640]].forEach(([x, y]) => { lib.svg("rect", { x, y, width: 130, height: 16, fill: "#0E1522" }, isv); lib.svg("rect", { x: x + 20, y: y + 16, width: 8, height: 90, fill: "#0E1522" }, isv); lib.svg("rect", { x: x + 100, y: y + 16, width: 8, height: 90, fill: "#0E1522" }, isv); });
      [[60, 690], [400, 690], [250, 760]].forEach(([x, y]) => { lib.svg("rect", { x, y, width: 70, height: 60, rx: 10, fill: "#0A101B" }, isv); lib.svg("rect", { x: x + 4, y: y - 70, width: 62, height: 70, rx: 10, fill: "#0A101B" }, isv); });
      lib.svg("rect", { x: 170, y: 600, width: 210, height: 18, fill: "#121B2A" }, isv);
      lib.svg("rect", { x: 190, y: 618, width: 10, height: 110, fill: "#121B2A" }, isv); lib.svg("rect", { x: 350, y: 618, width: 10, height: 110, fill: "#121B2A" }, isv);
      lap = lib.svg("path", { d: "M215 600 L230 520 L320 520 L335 600 Z", fill: "#123A55" }, isv);
      lapGlow = CINE.box(inside, { left: "70px", top: "380px", width: "420px", height: "420px", borderRadius: "50%", background: `radial-gradient(circle, ${lib.rgba(C.cyan, 0.45)}, transparent 65%)`, mixBlendMode: "screen" });
      door = CINE.box(room, { left: "268px", top: "438px", width: "544px", height: "1054px", background: "linear-gradient(90deg,#1B2535,#111924)", transformOrigin: "0 50%", border: "2px solid #26324A" });
      CINE.box(door, { left: "470px", top: "520px", width: "22px", height: "70px", borderRadius: "8px", background: "#5A6B85" });
      const r2 = lib.rng(404);
      for (let i = 0; i < 30; i++) dust.push({ n: CINE.box(inside, { left: "0", top: "0", width: "4px", height: "4px", borderRadius: "50%", background: "rgba(160,220,255,0.7)" }), x: 120 + r2() * 300, y: 300 + r2() * 500, sp: 4 + r2() * 8, ph: r2() * 6.28 });
      // --- primer plano de la pantalla de la laptop ---
      close = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", background: "radial-gradient(80% 60% at 50% 40%, #071423, #010204 80%)", transformOrigin: "50% 40%" });
      const scr0 = CINE.box(close, { left: "108px", top: "290px", width: "864px", height: "1040px", borderRadius: "22px", background: "#020A12", border: "16px solid #0B111A", boxShadow: `0 0 90px ${lib.rgba(C.cyan, 0.35)}`, overflow: "hidden" });
      head = CINE.txt(scr0, "auto_acceso · EN EJECUCIÓN", { left: "0", top: "0", width: "100%", height: "70px", background: "#0A2236", color: C.cyan, font: `800 30px ${FONT.mono}`, lineHeight: "70px", padding: "0 28px", letterSpacing: "2px" });
      CINE.txt(scr0, "Activo desde hace 2 años", { left: "28px", top: "92px", color: C.warm, font: `600 28px ${FONT.mono}` });
      CINE.txt(scr0, "Entra con usuarios que nadie cerró", { left: "28px", top: "136px", color: C.grey, font: `600 26px ${FONT.mono}` });
      list = CINE.box(scr0, { left: "28px", top: "200px", width: "790px", height: "800px", overflow: "hidden" });
      USERS.forEach((u, i) => { const row = CINE.box(list, { left: "0", top: i * 108 + "px", width: "790px", height: "92px", borderRadius: "12px", background: "rgba(89,216,255,0.06)" });
        CINE.txt(row, "usuario: " + u, { left: "22px", top: "0", lineHeight: "92px", color: C.light, font: `600 32px ${FONT.mono}` });
        row.st = CINE.txt(row, "✓ ACCESO", { right: "22px", top: "0", lineHeight: "92px", color: "#2EE59D", font: `800 30px ${FONT.mono}` }); rows.push(row); });
      scr = CINE.box(close, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 5px)" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "sala" ? "block" : "none";
      if (sh[2] !== "sala") return;
      const k = sh[3], u = lib.P(t, sh[0], sh[1] - sh[0]);
      room.style.display = k === "puerta" ? "block" : "none"; close.style.display = k === "laptop" ? "block" : "none";
      if (k === "puerta") {
        room.style.transform = `scale(${(1 + 0.22 * lib.ease.inOutCubic(u)).toFixed(4)}) translateY(${(Math.sin(t * 2.2) * 5).toFixed(1)}px)`;
        const o = lib.ease.inOutCubic(lib.P(t, 21.7, 1.4));
        door.style.transform = `perspective(1400px) rotateY(${(-82 * o).toFixed(1)}deg)`;
        const on = lib.P(t, 24.9, 0.4); lapGlow.style.opacity = (0.25 + 0.75 * on * (0.9 + 0.1 * Math.sin(t * 9))).toFixed(2);
        lap.setAttribute("fill", on > 0.5 ? "#59D8FF" : "#123A55");
        dust.forEach((d) => { d.n.style.transform = `translate(${(d.x + Math.sin(t * 0.5 + d.ph) * 20).toFixed(1)}px,${(d.y - ((t * d.sp) % 300)).toFixed(1)}px)`; d.n.style.opacity = (0.2 + 0.4 * on).toFixed(2); });
      }
      if (k === "laptop") {
        close.style.transform = `scale(${(1 + 0.06 * lib.ease.inOutCubic(u)).toFixed(4)})`;
        // los usuarios van pasando; el último (el suyo) llega con «el mío»
        const n = Math.min(USERS.length, 1 + Math.floor((t - 27.0) / 0.9));
        const last = t >= 33.2 ? USERS.length : Math.min(n, USERS.length - 1);
        rows.forEach((row, i) => { const on = i < last; row.style.display = on ? "block" : "none";
          const mine = i === USERS.length - 1; row.style.background = mine ? lib.rgba(C.red, 0.22) : "rgba(89,216,255,0.06)";
          row.style.border = mine ? `3px solid ${C.red}` : "none"; row.st.style.color = mine ? C.red : "#2EE59D";
          if (on && i === last - 1) { const p = lib.ease.outBack(lib.P(t, i === USERS.length - 1 ? 33.2 : 27.0 + i * 0.9, 0.3)); row.style.transform = `translateX(${((1 - p) * -40).toFixed(1)}px)`; row.style.opacity = Math.min(1, p).toFixed(2); } else row.style.transform = "none"; });
        head.style.background = t >= 33.2 ? lib.mix("#0A2236", "#5A0E18", 0.6 + 0.4 * Math.sin(t * 14)) : "#0A2236";
      }
    } });
})();
