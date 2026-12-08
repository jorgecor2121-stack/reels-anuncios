// Monitor (parte 2 · Sala 404): rastreo, origen interno, usuario eliminado, bloqueo denegado, sesión con su nombre, reloj y mensaje de NOVA_ADMIN
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, glitch, dim, P = {};
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const panel = (p, x, y, w, h, color) => CINE.box(p, { left: x + "px", top: y + "px", width: w + "px", height: h + "px", borderRadius: "18px",
    background: "rgba(7,16,30,0.96)", border: `3px solid ${color}`, boxShadow: `0 0 50px ${lib.rgba(color, 0.35)}`, overflow: "hidden" });
  const bar = (p, color, text) => { const b = CINE.box(p, { left: "0", top: "0", width: "100%", height: "70px", background: color, color: C.dark, font: mono(28, 800), padding: "0 28px", lineHeight: "70px", letterSpacing: "2px" }); b.textContent = text; return b; };
  const pop = (n, t, t0) => { const p = lib.ease.outBack(lib.P(t, t0, 0.35)); n.style.transform = `scale(${(0.9 + 0.1 * p).toFixed(3)})`; n.style.opacity = lib.P(t, t0, 0.12).toFixed(2); };
  const at = (n, t, t0) => { n.style.display = t >= t0 ? "block" : "none"; if (t >= t0) pop(n, t, t0); };
  REEL.scene({ id: "pantalla", start: 0, end: 71, z: 10,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(90% 70% at 50% 40%, #0B1A30 0%, #02050A 75%)" });
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%" });
      const top = CINE.box(cam, { left: "140px", top: "212px", width: "800px", height: "50px", color: C.grey, font: mono(24, 500), display: "flex", justifyContent: "space-between", letterSpacing: "2px" });
      P.sys = lib.el("span", {}, top); P.sys.textContent = "◉ SEGURIDAD · PISO 23"; P.clock = lib.el("span", { color: C.cyan }, top);
      // A) rastreo iniciado
      P.rastreo = panel(cam, 108, 300, 864, 900, C.cyan); bar(P.rastreo, C.cyan, "RASTREO · IP DEL ÚLTIMO ACCESO");
      P.r1 = CINE.txt(P.rastreo, "RASTREO INICIADO", { left: "0", top: "150px", width: "864px", textAlign: "center", color: C.cyan, font: disp(78), letterSpacing: "-1px" });
      P.r2 = CINE.txt(P.rastreo, "HORA: 12:06 A. M.", { left: "0", top: "290px", width: "864px", textAlign: "center", color: C.light, font: mono(46, 700) });
      P.pbBg = CINE.box(P.rastreo, { left: "60px", top: "400px", width: "744px", height: "24px", borderRadius: "12px", background: "rgba(255,255,255,0.08)" });
      P.pb = CINE.box(P.pbBg, { left: "0", top: "0", height: "24px", borderRadius: "12px", background: C.cyan });
      P.r3 = CINE.box(P.rastreo, { left: "60px", top: "500px", width: "744px", height: "300px", borderRadius: "18px", background: lib.rgba(C.red, 0.14), border: `4px solid ${C.red}` });
      CINE.txt(P.r3, "ORIGEN:", { left: "0", top: "40px", width: "744px", textAlign: "center", color: C.grey, font: mono(40, 700), letterSpacing: "6px" });
      CINE.txt(P.r3, "INTERNO", { left: "0", top: "110px", width: "744px", textAlign: "center", color: C.red, font: disp(130), letterSpacing: "-2px", textShadow: `0 0 40px ${lib.rgba(C.red, 0.6)}` });
      // B) origen: no viene de fuera, viene de dentro del edificio
      P.origen = panel(cam, 108, 300, 864, 1000, C.red); bar(P.origen, C.red, "ORIGEN DE LA CONEXIÓN");
      const os = lib.svg("svg", { width: 864, height: 930, viewBox: "0 0 864 930", style: "position:absolute;left:0;top:70px" }, P.origen);
      P.net = lib.svg("g", {}, os);
      lib.svg("circle", { cx: 150, cy: 120, r: 62, fill: "none", stroke: "#5A7090", "stroke-width": 4 }, P.net);
      lib.svg("ellipse", { cx: 150, cy: 120, rx: 26, ry: 62, fill: "none", stroke: "#5A7090", "stroke-width": 3 }, P.net);
      lib.svg("line", { x1: 88, y1: 120, x2: 212, y2: 120, stroke: "#5A7090", "stroke-width": 3 }, P.net);
      const tx = (x, y, s, c, txt, anchor = "middle") => { const n = lib.svg("text", { x, y, "text-anchor": anchor, fill: c, style: `font:800 ${s}px ${FONT.mono}` }, os); n.textContent = txt; return n; };
      tx(150, 225, 26, "#5A7090", "FUERA");
      P.cross = tx(150, 145, 90, C.red, "✕");
      // edificio de 26 pisos
      const bx = 430, bw = 320, fh = 26, by = 60;
      for (let i = 0; i < 26; i++) { const fl = 26 - i, y = by + i * fh;
        lib.svg("rect", { x: bx, y, width: bw, height: fh - 4, fill: fl === 23 ? "rgba(255,59,78,0.10)" : "rgba(89,216,255,0.05)", stroke: fl === 23 ? C.red : "rgba(89,216,255,0.25)", "stroke-width": fl === 23 ? 3 : 1.5 }, os); }
      P.f23 = lib.svg("rect", { x: bx - 6, y: by + 3 * fh - 4, width: bw + 12, height: fh + 4, fill: "rgba(255,59,78,0.5)", stroke: C.red, "stroke-width": 4, opacity: 0 }, os);
      tx(bx - 18, by + 3 * fh + 16, 26, C.red, "23", "end");
      P.path = lib.svg("path", { d: `M212 120 L380 120 L380 ${by + 3 * fh + 9} L${bx + 230} ${by + 3 * fh + 9}`, fill: "none", stroke: C.red, "stroke-width": 7, "stroke-dasharray": "900", "stroke-linecap": "round" }, os);
      P.dot = lib.svg("circle", { cx: bx + 230, cy: by + 3 * fh + 9, r: 12, fill: C.red, opacity: 0 }, os);
      P.ring = lib.svg("circle", { cx: bx + 230, cy: by + 3 * fh + 9, r: 12, fill: "none", stroke: C.red, "stroke-width": 4, opacity: 0 }, os);
      P.oTag = CINE.box(P.origen, { left: "60px", top: "790px", width: "744px", height: "170px", borderRadius: "16px", background: "rgba(7,16,30,0.95)", border: `3px solid ${C.red}` });
      CINE.txt(P.oTag, "PISO 23", { left: "0", top: "14px", width: "744px", textAlign: "center", color: C.light, font: disp(60) });
      CINE.txt(P.oTag, "SALA 404", { left: "0", top: "86px", width: "744px", textAlign: "center", color: C.red, font: disp(62), letterSpacing: "4px" });
      // C) registros: el usuario eliminado
      P.usuario = panel(cam, 108, 300, 864, 1000, C.warm); bar(P.usuario, C.warm, "REGISTROS DE ACCESO");
      P.log = CINE.box(P.usuario, { left: "36px", top: "96px", width: "792px", height: "250px", overflow: "hidden", color: "#7FA6C8", font: mono(24, 500), lineHeight: "1.55", whiteSpace: "pre" });
      P.card = CINE.box(P.usuario, { left: "36px", top: "360px", width: "792px", height: "600px" });
      P.uName = CINE.box(P.card, { left: "0", top: "0", width: "792px", height: "130px", borderRadius: "16px", background: "rgba(255,184,102,0.1)", border: `3px solid ${C.warm}` });
      CINE.txt(P.uName, "USUARIO", { left: "28px", top: "14px", color: C.grey, font: mono(24, 700), letterSpacing: "4px" });
      CINE.txt(P.uName, "NOVA_ADMIN", { left: "28px", top: "46px", color: C.light, font: mono(62, 800) });
      P.uRows = [["ESTADO", "ELIMINADO", C.red], ["ÚLTIMA ACTIVIDAD", "HACE 2 AÑOS", C.light], ["ORIGEN", "SALA 404", C.red]].map(([a, b, col], i) => {
        const r0 = CINE.box(P.card, { left: "0", top: 150 + i * 150 + "px", width: "792px", height: "130px", borderRadius: "14px", background: "rgba(255,255,255,0.04)", borderLeft: `8px solid ${col}` });
        CINE.txt(r0, a, { left: "28px", top: "16px", color: C.grey, font: mono(24, 700), letterSpacing: "3px" });
        r0.v = CINE.txt(r0, b, { left: "28px", top: "50px", color: col, font: disp(58) }); return r0; });
      // D) bloqueo → permiso denegado → sesión nueva con su nombre
      P.bloqueo = panel(cam, 108, 300, 864, 1000, C.cyan); bar(P.bloqueo, C.cyan, "BLOQUEAR CONEXIÓN · NOVA_ADMIN");
      P.bTxt = CINE.txt(P.bloqueo, "BLOQUEO EN PROCESO…", { left: "0", top: "170px", width: "864px", textAlign: "center", color: C.light, font: disp(54), whiteSpace: "nowrap" });
      P.bBg = CINE.box(P.bloqueo, { left: "70px", top: "290px", width: "724px", height: "30px", borderRadius: "15px", background: "rgba(255,255,255,0.08)" });
      P.bPb = CINE.box(P.bBg, { left: "0", top: "0", height: "30px", borderRadius: "15px", background: C.cyan });
      P.bPct = CINE.txt(P.bloqueo, "0 %", { left: "0", top: "340px", width: "864px", textAlign: "center", color: C.grey, font: mono(34, 700) });
      P.deny = CINE.box(P.bloqueo, { left: "50px", top: "460px", width: "764px", height: "300px", borderRadius: "20px", background: lib.rgba(C.red, 0.18), border: `5px solid ${C.red}` });
      CINE.txt(P.deny, "⛔", { left: "0", top: "20px", width: "764px", textAlign: "center", font: `90px ${FONT.emoji}` });
      CINE.txt(P.deny, "PERMISO DENEGADO", { left: "0", top: "150px", width: "764px", textAlign: "center", color: C.red, font: disp(62), letterSpacing: "-1px", whiteSpace: "nowrap", textShadow: `0 0 30px ${lib.rgba(C.red, 0.6)}` });
      dim = CINE.box(P.bloqueo, { inset: "0", background: "#000", opacity: 0 });
      P.sess = CINE.box(P.bloqueo, { left: "50px", top: "220px", width: "764px", height: "560px", borderRadius: "20px", background: "#050B14", border: `3px solid ${C.red}`, boxShadow: `0 0 60px ${lib.rgba(C.red, 0.4)}` });
      CINE.txt(P.sess, "NUEVA SESIÓN INICIADA", { left: "0", top: "40px", width: "764px", textAlign: "center", color: C.grey, font: mono(30, 700), letterSpacing: "4px" });
      CINE.txt(P.sess, "USUARIO ACTIVO:", { left: "0", top: "140px", width: "764px", textAlign: "center", color: C.light, font: mono(38, 700) });
      P.name = CINE.txt(P.sess, "", { left: "0", top: "220px", width: "764px", textAlign: "center", color: "#fff", font: disp(70), letterSpacing: "-1px", whiteSpace: "nowrap" });
      P.from = CINE.txt(P.sess, "Desde: SALA 404 · 12:08 a. m.", { left: "0", top: "400px", width: "764px", textAlign: "center", color: C.red, font: mono(34, 700) });
      // E) reloj
      P.reloj = CINE.box(cam, { left: "108px", top: "420px", width: "864px", height: "700px" });
      P.digits = CINE.txt(P.reloj, "12:08", { left: "0", top: "60px", width: "864px", textAlign: "center", color: C.light, font: mono(230, 800), letterSpacing: "-6px", textShadow: `0 0 40px ${lib.rgba(C.cyan, 0.5)}` });
      CINE.txt(P.reloj, "A. M.", { left: "0", top: "340px", width: "864px", textAlign: "center", color: C.grey, font: mono(48, 700), letterSpacing: "10px" });
      P.live = CINE.txt(P.reloj, "● SALA 404 · CONECTADO", { left: "0", top: "470px", width: "864px", textAlign: "center", color: C.red, font: mono(38, 800), letterSpacing: "2px" });
      // F) mensaje de una cuenta eliminada
      P.mensaje = panel(cam, 108, 300, 864, 1000, C.red); bar(P.mensaje, C.red, "1 MENSAJE NUEVO");
      CINE.txt(P.mensaje, "De:", { left: "40px", top: "110px", color: C.grey, font: mono(30, 600) });
      CINE.txt(P.mensaje, "NOVA_ADMIN", { left: "110px", top: "98px", color: C.light, font: mono(50, 800) });
      CINE.txt(P.mensaje, "CUENTA ELIMINADA", { left: "40px", top: "176px", padding: "6px 16px", borderRadius: "8px", background: C.red, color: C.dark, font: mono(24, 800), letterSpacing: "2px" });
      CINE.box(P.mensaje, { left: "40px", top: "250px", width: "784px", height: "2px", background: "rgba(255,255,255,0.12)" });
      P.dots = CINE.txt(P.mensaje, "• • •", { left: "40px", top: "300px", padding: "20px 32px", borderRadius: "30px 30px 30px 6px", background: "rgba(255,255,255,0.1)", color: C.light, font: disp(44, 800) });
      P.m1 = CINE.box(P.mensaje, { left: "40px", top: "300px", width: "784px", padding: "30px 36px", borderRadius: "30px 30px 30px 6px", background: "#1A0A10", border: `3px solid ${C.red}`, color: "#fff", font: disp(54, 800), lineHeight: "1.2" });
      P.m1.innerHTML = `Si estás leyendo esto…<br><span style="color:${C.red}">no cierres el servidor.</span>`;
      P.m2 = CINE.txt(P.mensaje, "Revisa la cámara del piso 23.", { left: "40px", top: "620px", width: "784px", padding: "30px 36px", borderRadius: "30px 30px 30px 6px", background: "#1A0A10", border: `3px solid ${C.red}`, color: "#fff", font: disp(54, 800), lineHeight: "1.2" });
      P.seen = CINE.txt(P.mensaje, "12:11 a. m.", { left: "44px", top: "870px", color: C.grey, font: mono(24, 500) });
      // escaneo, glitch rojo y marco del monitor
      CINE.box(r, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 2px, transparent 2px 5px)", pointerEvents: "none" });
      glitch = CINE.box(r, { inset: "0", background: "rgba(255,59,78,0.0)", mixBlendMode: "screen" });
      CINE.box(r, { left: "24px", top: "110px", width: "1032px", height: "1700px", borderRadius: "46px", border: "22px solid #04070C", boxShadow: "inset 0 0 120px rgba(0,0,0,0.9), 0 0 0 400px #010204", pointerEvents: "none" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "pantalla" ? "block" : "none";
      if (sh[2] !== "pantalla") return;
      const k = sh[3], u = lib.P(t, sh[0], sh[1] - sh[0]);
      const push = k === "mensaje" ? 0.08 : 0.05;
      cam.style.transform = `scale(${(1 + push * u).toFixed(4)}) rotate(${(Math.sin(t * 0.9) * 0.4).toFixed(3)}deg) translateY(${(Math.sin(t * 1.3) * 4).toFixed(1)}px)`;
      ["rastreo", "origen", "usuario", "bloqueo", "reloj", "mensaje"].forEach((n) => P[n].style.display = n === k ? "block" : "none");
      const mins = [[0, "12:06"], [14.0, "12:07"], [21.2, "12:08"], [31.3, "12:09"], [37.6, "12:11"]];
      let ck = "12:06"; mins.forEach(([a, c]) => { if (t >= a) ck = c; }); P.clock.textContent = ck + " a. m.";
      const a = CINE.lastAlert(t), ra = Math.max(0, 1 - (t - a) / 0.6);
      glitch.style.background = lib.rgba(C.red, 0.25 * ra * (Math.sin(t * 50) > 0 ? 1 : 0.3));
      if (k === "rastreo") {
        pop(P.r1, t, 0.05); at(P.r2, t, 0.9);
        P.pb.style.width = (744 * lib.ease.inOutCubic(lib.P(t, 0.9, 1.3))).toFixed(1) + "px";
        at(P.r3, t, 2.2); if (t >= 2.2) P.r3.style.transform += ` translateX(${(Math.sin(t * 90) * 12 * Math.max(0, 1 - (t - 2.2) / 0.4)).toFixed(1)}px)`;
      }
      if (k === "origen") {
        pop(P.origen, t, 8.1);
        P.cross.setAttribute("opacity", lib.P(t, 9.3, 0.15).toFixed(2));
        P.path.setAttribute("stroke-dashoffset", (900 * (1 - lib.ease.inOutCubic(lib.P(t, 10.1, 1.1)))).toFixed(1));
        const hit = t >= 11.2; P.dot.setAttribute("opacity", hit ? 1 : 0); P.f23.setAttribute("opacity", hit ? (0.5 + 0.5 * Math.sin(t * 8)).toFixed(2) : 0);
        const rp = (t - 11.2) % 1; P.ring.setAttribute("opacity", hit ? (1 - rp).toFixed(2) : 0); P.ring.setAttribute("r", (12 + 30 * rp).toFixed(1));
        at(P.oTag, t, 11.4);
      }
      if (k === "usuario") {
        const L = ["12:01:14  acceso  m.contabilidad  OK", "12:02:40  acceso  r.ventas        OK", "12:03:05  lectura finanzas/q4    OK", "12:04:51  acceso  servidores      OK",
          "12:05:22  perfil  jorgealmonteia  OK", "12:06:09  origen  10.23.4.04  ???", "12:06:10  buscando usuario…"];
        const n = Math.max(1, Math.min(L.length, Math.floor((t - 14.0) / 0.28) + 1));
        P.log.textContent = L.slice(Math.max(0, n - 6), n).join("\n");
        P.card.style.display = t >= 16.4 ? "block" : "none"; if (t >= 16.4) pop(P.uName, t, 16.4);
        [17.4, 18.3, 19.5].forEach((a0, i) => at(P.uRows[i], t, a0));
        P.uRows[0].v.style.opacity = t >= 19.1 ? (0.55 + 0.45 * (Math.floor(t * 4) % 2)).toFixed(2) : 1;
      }
      if (k === "bloqueo") {
        const pr = Math.min(0.87, 0.87 * lib.ease.outCubic(lib.P(t, 21.3, 2.0)));
        P.bPb.style.width = (724 * pr).toFixed(1) + "px"; P.bPct.textContent = Math.round(pr * 100) + " %";
        P.bPb.style.background = t >= 23.4 ? C.red : C.cyan;
        at(P.deny, t, 23.4); if (t >= 23.4) P.deny.style.transform += ` translateX(${(Math.sin(t * 90) * 14 * Math.max(0, 1 - (t - 23.4) / 0.5)).toFixed(1)}px)`;
        dim.style.opacity = lib.ease.inOutCubic(lib.P(t, 25.0, 0.7)).toFixed(3);
        P.sess.style.display = t >= 26.0 ? "block" : "none"; if (t >= 26.0) P.sess.style.opacity = lib.P(t, 26.0, 0.5).toFixed(2);
        const NM = "JORGE ALMONTE", c = Math.max(0, Math.min(NM.length, Math.floor((t - 26.5) / 0.055)));
        P.name.textContent = NM.slice(0, c) + (c < NM.length && Math.floor(t * 4) % 2 ? "▍" : "");
        P.name.style.color = t >= 27.3 ? lib.mix("#FFFFFF", C.red, 0.5 + 0.5 * Math.sin(t * 10)) : "#fff";
        P.from.style.opacity = lib.P(t, 27.6, 0.3).toFixed(2);
      }
      if (k === "reloj") {
        P.digits.textContent = t >= 31.3 ? "12:09" : "12:08";
        P.digits.style.transform = `scaleY(${t >= 31.3 ? lib.ease.outBack(lib.P(t, 31.3, 0.25)).toFixed(3) : 1})`;
        P.live.style.opacity = (0.5 + 0.5 * Math.sin(t * 6)).toFixed(2);
      }
      if (k === "mensaje") {
        const o = lib.ease.outCubic(lib.P(t, 32.0, 1.2));
        P.mensaje.style.opacity = o.toFixed(3); P.mensaje.style.transform = `translateY(${((1 - o) * 60).toFixed(1)}px)`;
        P.dots.style.display = t >= 37.7 && t < 38.3 ? "block" : "none";
        P.dots.style.opacity = (0.5 + 0.5 * Math.sin(t * 12)).toFixed(2);
        at(P.m1, t, 38.3); at(P.m2, t, 41.8); P.seen.style.opacity = lib.P(t, 42.3, 0.3).toFixed(2);
      }
    } });
})();
