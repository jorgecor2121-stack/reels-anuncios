// Plano de pantalla (parte 2): resultado de la votación, rastreo de la IP, mapa del piso, ficha del usuario viejo, cierre de accesos y el chat
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, glitch, P = {};
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const panel = (p, x, y, w, h, color) => CINE.box(p, { left: x + "px", top: y + "px", width: w + "px", height: h + "px", borderRadius: "18px",
    background: "rgba(7,16,30,0.96)", border: `3px solid ${color}`, boxShadow: `0 0 50px ${lib.rgba(color, 0.35)}`, overflow: "hidden" });
  const bar = (p, color, text) => { const b = CINE.box(p, { left: "0", top: "0", width: "100%", height: "70px", background: color, color: C.dark, font: mono(28, 800), padding: "0 28px", lineHeight: "70px", letterSpacing: "2px" }); b.textContent = text; return b; };
  const pop = (n, t, t0) => { const p = lib.ease.outBack(lib.P(t, t0, 0.35)); n.style.transform = `scale(${(0.9 + 0.1 * p).toFixed(3)})`; n.style.opacity = lib.P(t, t0, 0.12).toFixed(2); };
  REEL.scene({ id: "pantalla", start: 0, end: 62.5, z: 10,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(90% 70% at 50% 40%, #0B1A30 0%, #02050A 75%)" });
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%" });
      const top = CINE.box(cam, { left: "140px", top: "212px", width: "800px", height: "50px", color: C.grey, font: mono(24, 500), display: "flex", justifyContent: "space-between", letterSpacing: "2px" });
      P.sys = lib.el("span", {}, top); P.sys.textContent = "◉ SEGURIDAD · PISO 23"; P.clock = lib.el("span", { color: C.cyan }, top);
      // A) resultado de la votación
      P.ganador = panel(cam, 108, 300, 864, 820, C.cyan); bar(P.ganador, C.cyan, "RESULTADO · PARTE 1");
      CINE.txt(P.ganador, "GANÓ LA", { left: "0", top: "120px", width: "864px", textAlign: "center", color: C.light, font: disp(90) });
      P.bigB = CINE.txt(P.ganador, "B", { left: "282px", top: "240px", width: "300px", height: "300px", borderRadius: "40px", background: C.cyan, color: C.dark, textAlign: "center", lineHeight: "300px", font: disp(260) });
      CINE.txt(P.ganador, "Me quedo y rastreo la IP", { left: "0", top: "600px", width: "864px", textAlign: "center", color: C.light, font: disp(46, 800) });
      CINE.txt(P.ganador, "PARTE 2", { left: "0", top: "690px", width: "864px", textAlign: "center", color: C.grey, font: mono(30, 700), letterSpacing: "8px" });
      // B) rastreo
      P.rastreo = panel(cam, 108, 300, 864, 900, C.cyan); bar(P.rastreo, C.cyan, "RASTREO · IP 10.23.4.04");
      P.term = CINE.box(P.rastreo, { left: "36px", top: "100px", width: "792px", height: "360px", color: "#9FE0FF", font: mono(30, 500), lineHeight: "1.6", whiteSpace: "pre" });
      P.pbBg = CINE.box(P.rastreo, { left: "36px", top: "480px", width: "792px", height: "28px", borderRadius: "14px", background: "rgba(255,255,255,0.08)" });
      P.pb = CINE.box(P.pbBg, { left: "0", top: "0", height: "28px", borderRadius: "14px", background: C.cyan });
      P.dev = CINE.box(P.rastreo, { left: "36px", top: "560px", width: "792px", height: "290px", borderRadius: "16px", background: "rgba(89,216,255,0.08)", border: `2px solid ${lib.rgba(C.cyan, 0.5)}` });
      CINE.txt(P.dev, "DISPOSITIVO", { left: "30px", top: "26px", color: C.grey, font: mono(28, 700), letterSpacing: "4px" });
      CINE.txt(P.dev, "💻", { left: "30px", top: "86px", font: `120px ${FONT.emoji}` });
      CINE.txt(P.dev, "Laptop vieja", { left: "210px", top: "100px", color: C.light, font: disp(62, 900) });
      CINE.txt(P.dev, "Modelo de hace años · sin actualizar", { left: "210px", top: "190px", color: C.warm, font: mono(26, 600) });
      // C) mapa del piso 23
      P.mapa = panel(cam, 108, 300, 864, 960, C.red); bar(P.mapa, C.red, "UBICACIÓN · PISO 23");
      const ms = lib.svg("svg", { width: 864, height: 860, viewBox: "0 0 864 860", style: "position:absolute;left:0;top:80px" }, P.mapa);
      P.mapG = lib.svg("g", {}, ms);
      const rooms = [[40, 40, 240, 200, "401"], [300, 40, 240, 200, "402"], [560, 40, 260, 200, "403"], [40, 560, 300, 240, "TÚ"], [560, 560, 260, 240, "404"]];
      lib.svg("rect", { x: 40, y: 280, width: 780, height: 240, fill: "rgba(89,216,255,0.04)", stroke: "rgba(89,216,255,0.3)", "stroke-width": 3 }, P.mapG);
      rooms.forEach(([x, y, w, h, n]) => { lib.svg("rect", { x, y, width: w, height: h, fill: n === "404" ? "rgba(255,59,78,0.10)" : "rgba(89,216,255,0.05)", stroke: n === "404" ? C.red : "rgba(89,216,255,0.45)", "stroke-width": 3 }, P.mapG);
        const tx = lib.svg("text", { x: x + w / 2, y: y + h / 2 + 14, "text-anchor": "middle", fill: n === "404" ? C.red : n === "TÚ" ? C.cyan : "#5A7090", style: `font:800 40px ${FONT.mono}` }, P.mapG); tx.textContent = n === "TÚ" ? "TÚ" : "SALA " + n; });
      P.route = lib.svg("path", { d: "M190 680 L190 400 L690 400 L690 680", fill: "none", stroke: C.red, "stroke-width": 8, "stroke-dasharray": "1100", "stroke-linecap": "round" }, P.mapG);
      P.me = lib.svg("circle", { cx: 190, cy: 680, r: 16, fill: C.cyan }, P.mapG);
      P.dot = lib.svg("circle", { cx: 690, cy: 680, r: 18, fill: C.red }, P.mapG);
      P.ring = lib.svg("circle", { cx: 690, cy: 680, r: 18, fill: "none", stroke: C.red, "stroke-width": 4 }, P.mapG);
      P.dist = CINE.txt(P.mapa, "A 30 METROS", { left: "132px", top: "100px", width: "600px", borderRadius: "16px", background: "rgba(7,16,30,0.92)", textAlign: "center", color: C.red, font: disp(70), textShadow: `0 0 30px ${lib.rgba(C.red, 0.6)}` });
      // D) ficha del usuario viejo
      P.perfil = panel(cam, 108, 300, 864, 1000, C.warm); bar(P.perfil, C.warm, "DUEÑO DEL EQUIPO");
      const av = CINE.box(P.perfil, { left: "36px", top: "110px", width: "200px", height: "200px", borderRadius: "16px", background: "#1A2433", overflow: "hidden" });
      lib.svg("path", { d: "M100 40 a42 42 0 1 1 0.1 0 Z M30 200 q70 -110 140 0 Z", fill: "#3A4A60" }, lib.svg("svg", { width: 200, height: 200 }, av));
      CINE.txt(P.perfil, "Analista de datos", { left: "270px", top: "120px", color: C.light, font: disp(52, 900) });
      CINE.txt(P.perfil, "Usuario: a.analista", { left: "270px", top: "200px", color: C.grey, font: mono(30, 600) });
      P.rows = [["SALIDA DE LA EMPRESA", "hace 2 años", C.light], ["FECHA", "el mes de la filtración", C.red], ["ESTADO DEL USUARIO", "⚠ ACTIVO", C.red]].map(([a, b, col], i) => {
        const r0 = CINE.box(P.perfil, { left: "36px", top: 360 + i * 190 + "px", width: "792px", height: "160px", borderRadius: "14px", background: "rgba(255,255,255,0.04)", borderLeft: `8px solid ${col}` });
        CINE.txt(r0, a, { left: "30px", top: "24px", color: C.grey, font: mono(26, 700), letterSpacing: "3px" });
        const v = CINE.txt(r0, b, { left: "30px", top: "70px", color: col, font: disp(56, 900) }); r0.v = v; return r0; });
      // E) cierre de accesos
      P.cierre = panel(cam, 108, 300, 864, 900, C.cyan); bar(P.cierre, C.cyan, "ACCIONES · CUENTA jorgealmonteia");
      P.checks = [["Laptop de la Sala 404", "DESCONECTADA"], ["Todas mis sesiones", "CERRADAS"], ["Verificación en dos pasos", "ACTIVADA"]].map(([a, b], i) => {
        const r0 = CINE.box(P.cierre, { left: "36px", top: 110 + i * 240 + "px", width: "792px", height: "210px", borderRadius: "18px", background: "rgba(89,216,255,0.06)", border: `2px solid ${lib.rgba(C.cyan, 0.3)}` });
        r0.ck = CINE.txt(r0, "✓", { left: "30px", top: "45px", width: "120px", height: "120px", borderRadius: "60px", background: "#2EE59D", color: C.dark, textAlign: "center", lineHeight: "120px", font: disp(80) });
        CINE.txt(r0, a, { left: "180px", top: "44px", color: C.light, font: disp(44, 800) });
        CINE.txt(r0, b, { left: "180px", top: "112px", color: "#2EE59D", font: mono(34, 800), letterSpacing: "3px" }); return r0; });
      // F) chat del equipo
      P.chat = panel(cam, 108, 300, 864, 820, C.cyan); bar(P.chat, C.cyan, "# equipo-oficina");
      CINE.txt(P.chat, "● 0 en línea", { left: "40px", top: "100px", color: C.grey, font: mono(28, 500) });
      CINE.txt(P.chat, "Yo no fui", { right: "34px", top: "170px", padding: "20px 32px", borderRadius: "30px 30px 6px 30px", background: C.blue, color: "#fff", font: disp(44, 800), opacity: 0.6 });
      CINE.txt(P.chat, "11:49 p. m. · enviado", { right: "38px", top: "270px", color: C.grey, font: mono(22, 500) });
      P.newTag = CINE.txt(P.chat, "— MENSAJE NUEVO —", { left: "0", top: "350px", width: "864px", textAlign: "center", color: C.red, font: mono(26, 700), letterSpacing: "3px" });
      P.who = CINE.txt(P.chat, "jorgealmonteia · 12:31 a. m.", { left: "40px", top: "410px", color: C.red, font: mono(26, 700) });
      P.typing = CINE.txt(P.chat, "• • •", { left: "40px", top: "460px", padding: "20px 32px", borderRadius: "30px 30px 30px 6px", background: "rgba(255,255,255,0.1)", color: C.light, font: disp(44, 800) });
      P.ghost = CINE.txt(P.chat, "Yo tampoco fui.", { left: "40px", top: "460px", padding: "24px 36px", borderRadius: "30px 30px 30px 6px", background: "#3A0C14", border: `3px solid ${C.red}`, color: "#fff", font: disp(60, 900), boxShadow: `0 0 40px ${lib.rgba(C.red, 0.5)}` });
      // líneas de escaneo, glitch rojo y marco del monitor
      CINE.box(r, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 5px)", pointerEvents: "none" });
      glitch = CINE.box(r, { inset: "0", background: "rgba(255,59,78,0.0)", mixBlendMode: "screen" });
      CINE.box(r, { left: "24px", top: "110px", width: "1032px", height: "1700px", borderRadius: "46px", border: "22px solid #04070C", boxShadow: "inset 0 0 120px rgba(0,0,0,0.9), 0 0 0 400px #010204", pointerEvents: "none" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "pantalla" ? "block" : "none";
      if (sh[2] !== "pantalla") return;
      const k = sh[3], u = lib.P(t, sh[0], sh[1] - sh[0]);
      cam.style.transform = `scale(${(1 + 0.05 * u).toFixed(4)}) rotate(${(Math.sin(t * 0.9) * 0.4).toFixed(3)}deg) translateY(${(Math.sin(t * 1.3) * 4).toFixed(1)}px)`;
      ["ganador", "rastreo", "mapa", "perfil", "cierre", "chat"].forEach((n) => P[n].style.display = n === k ? "block" : "none");
      const mins = [[0, "12:09"], [4.6, "12:10"], [12.9, "12:14"], [34.3, "12:26"], [42.4, "12:31"]];
      let ck = "12:09"; mins.forEach(([a, c]) => { if (t >= a) ck = c; }); P.clock.textContent = ck + " a. m.";
      const a = CINE.lastAlert(t), ra = Math.max(0, 1 - (t - a) / 0.6);
      glitch.style.background = lib.rgba(C.red, 0.25 * ra * (Math.sin(t * 50) > 0 ? 1 : 0.3));
      if (k === "ganador") { pop(P.ganador, t, 0); const b = lib.ease.outBack(lib.P(t, 0.45, 0.5), 2.2); P.bigB.style.transform = `scale(${(0.4 + 0.6 * b).toFixed(3)})`; }
      if (k === "rastreo") {
        const lines = ["> rastrear 10.23.4.04", "  buscando ruta…", "  saltos: 3 · red interna", "  identificando equipo…"];
        const n = Math.floor((t - 4.65) / 0.35); P.term.textContent = lines.slice(0, Math.max(1, Math.min(4, n + 1))).join("\n") + (Math.floor(t * 3) % 2 ? " ▍" : "");
        P.pb.style.width = (792 * lib.ease.inOutCubic(lib.P(t, 4.7, 1.5))).toFixed(1) + "px";
        P.dev.style.display = t >= 6.25 ? "block" : "none"; if (t >= 6.25) pop(P.dev, t, 6.25);
      }
      if (k === "mapa") {
        const z = lib.ease.inOutCubic(lib.P(t, 10.6, 1.6));
        P.mapG.setAttribute("transform", `translate(${(-690 * z * 0.3).toFixed(1)},${(-680 * z * 0.3).toFixed(1)}) scale(${(1 + 0.3 * z).toFixed(3)})`);
        P.route.setAttribute("stroke-dashoffset", (1100 * (1 - lib.ease.outCubic(lib.P(t, 9.1, 1.4)))).toFixed(1));
        const rp = ((t - 7.8) % 1); P.ring.setAttribute("r", (18 + 40 * rp).toFixed(1)); P.ring.setAttribute("opacity", (1 - rp).toFixed(2));
        P.dist.style.display = t >= 11.0 ? "block" : "none"; if (t >= 11.0) pop(P.dist, t, 11.0);
      }
      if (k === "perfil") {
        pop(P.perfil, t, 12.95);
        const at = [15.7, 17.7, 19.1];
        P.rows.forEach((r0, i) => { r0.style.display = t >= at[i] ? "block" : "none"; if (t >= at[i]) pop(r0, t, at[i]); });
        P.rows[2].v.style.opacity = t >= 19.1 ? (0.6 + 0.4 * (Math.floor(t * 4) % 2)).toFixed(2) : 1;
      }
      if (k === "cierre") {
        const at = [34.5, 36.2, 38.1];
        P.checks.forEach((r0, i) => { const on = t >= at[i]; r0.style.opacity = on ? 1 : 0.25; r0.ck.style.transform = `scale(${on ? lib.ease.outBack(lib.P(t, at[i], 0.35), 2.5).toFixed(3) : 0})`;
          r0.style.borderColor = on ? "#2EE59D" : lib.rgba(C.cyan, 0.3); });
      }
      if (k === "chat") {
        P.newTag.style.opacity = lib.P(t, 43.5, 0.2); P.who.style.opacity = lib.P(t, 44.85, 0.2);
        P.typing.style.display = t >= 44.85 && t < 46.35 ? "block" : "none";
        P.ghost.style.display = t >= 46.35 ? "block" : "none"; if (t >= 46.35) { pop(P.ghost, t, 46.35); P.ghost.style.transform += ` translateX(${(Math.sin(t * 80) * 10 * Math.max(0, 1 - (t - 46.35) / 0.5)).toFixed(1)}px)`; }
      }
    } });
})();
