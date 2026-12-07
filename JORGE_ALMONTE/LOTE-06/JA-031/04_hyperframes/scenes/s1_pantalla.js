// Plano de pantalla: la interfaz del sistema de seguridad (alerta, chat, registro, admin, elección)
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, glitch, P = {};
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const panel = (p, x, y, w, h, color) => CINE.box(p, { left: x + "px", top: y + "px", width: w + "px", height: h + "px", borderRadius: "18px",
    background: "rgba(7,16,30,0.96)", border: `3px solid ${color}`, boxShadow: `0 0 50px ${lib.rgba(color, 0.35)}`, overflow: "hidden" });
  const bar = (p, color, text) => { const b = CINE.box(p, { left: "0", top: "0", width: "100%", height: "70px", background: color, color: C.dark, font: mono(28, 800), padding: "0 28px", lineHeight: "70px", letterSpacing: "2px" }); b.textContent = text; return b; };
  REEL.scene({ id: "pantalla", start: 0, end: 67.5, z: 10,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(90% 70% at 50% 40%, #0B1A30 0%, #02050A 75%)" });
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%" });
      // barra superior del sistema
      const top = CINE.box(cam, { left: "140px", top: "212px", width: "800px", height: "50px", color: C.grey, font: mono(24, 500), display: "flex", justifyContent: "space-between", letterSpacing: "2px" });
      P.sys = lib.el("span", {}, top); P.sys.textContent = "◉ SEGURIDAD · PISO 23"; P.clock = lib.el("span", { color: C.cyan }, top);
      // A) alerta
      P.alerta = panel(cam, 108, 300, 864, 640, C.red); bar(P.alerta, C.red, "⚠ ALERTA DE SEGURIDAD");
      CINE.txt(P.alerta, "ACCESO", { left: "40px", top: "110px", color: C.light, font: disp(120) });
      CINE.txt(P.alerta, "DETECTADO", { left: "40px", top: "235px", color: C.red, font: disp(120), letterSpacing: "-2px" });
      [["Archivo", "PROYECTO_NOVA.pdf"], ["Usuario", "jorgealmonteia"], ["Hora", "11:47 p. m."]].forEach(([a, b], i) => {
        const row = CINE.box(P.alerta, { left: "40px", top: 400 + i * 66 + "px", font: mono(34, 500), color: C.grey }); row.innerHTML = `${a}: <b style="color:${C.light}">${b}</b>`; });
      // B) chat
      P.chat = panel(cam, 108, 300, 864, 820, C.cyan); bar(P.chat, C.cyan, "# equipo-oficina");
      P.members = CINE.txt(P.chat, "● 0 en línea", { left: "40px", top: "100px", color: C.grey, font: mono(28, 500) });
      P.input = CINE.box(P.chat, { left: "30px", top: "690px", width: "800px", height: "96px", borderRadius: "48px", border: `2px solid ${lib.rgba(C.cyan, 0.5)}`, color: C.light, font: mono(40, 600), padding: "0 34px", lineHeight: "92px" });
      P.msg = CINE.txt(P.chat, "Yo no fui", { right: "34px", top: "420px", padding: "24px 36px", borderRadius: "30px 30px 6px 30px", background: C.blue, color: "#fff", font: disp(52, 800) });
      P.seen = CINE.txt(P.chat, "enviado · nadie lo ha visto", { right: "38px", top: "540px", color: C.grey, font: mono(24, 500) });
      // C) registro de accesos + intentos restantes
      P.log = panel(cam, 108, 290, 864, 1040, C.red); bar(P.log, C.red, "REGISTRO DE ACCESOS · jorgealmonteia");
      P.rows = [["11:52", "Finanzas_Q4/", "NIVEL 2"], ["11:57", "Sala de servidores", "NIVEL 4"], ["12:02", "Perfil: jorgealmonteia", "NIVEL 5"]].map(([h, f, n], i) => {
        const r0 = CINE.box(P.log, { left: "30px", top: 100 + i * 150 + "px", width: "804px", height: "130px", borderRadius: "14px", background: "rgba(255,59,78,0.10)", borderLeft: `8px solid ${C.red}` });
        CINE.txt(r0, h, { left: "26px", top: "18px", color: C.red, font: mono(40, 800) });
        CINE.txt(r0, n, { right: "26px", top: "24px", color: C.grey, font: mono(26, 600) });
        CINE.txt(r0, f, { left: "26px", top: "72px", color: C.light, font: disp(38, 800) });
        return r0; });
      CINE.txt(P.log, "INTENTOS RESTANTES", { left: "0", top: "600px", width: "864px", textAlign: "center", color: C.grey, font: mono(34, 700), letterSpacing: "4px" });
      P.count = CINE.txt(P.log, "3", { left: "0", top: "640px", width: "864px", textAlign: "center", color: C.red, font: disp(330), textShadow: `0 0 60px ${lib.rgba(C.red, 0.7)}` });
      // D) panel de administrador + cámara pequeña
      P.admin = panel(cam, 108, 300, 864, 980, C.cyan); bar(P.admin, C.cyan, "PANEL DE ADMINISTRADOR");
      const urow = CINE.box(P.admin, { left: "30px", top: "100px", width: "804px", height: "150px", borderRadius: "14px", background: "rgba(89,216,255,0.08)" });
      CINE.txt(urow, "jorgealmonteia", { left: "30px", top: "26px", color: C.light, font: disp(46, 800) });
      P.status = CINE.txt(urow, "● CONECTADO (2 SESIONES)", { left: "30px", top: "92px", color: C.red, font: mono(26, 700) });
      P.btn = CINE.txt(P.admin, "BLOQUEAR USUARIO", { left: "30px", top: "280px", width: "804px", height: "110px", borderRadius: "14px", background: C.red, color: "#fff", textAlign: "center", lineHeight: "110px", font: mono(40, 800), letterSpacing: "3px" });
      P.pip = CINE.box(P.admin, { left: "30px", top: "430px", width: "804px", height: "500px", borderRadius: "12px", background: "#0A120E", overflow: "hidden", border: "2px solid #22352A" });
      const ps = lib.svg("svg", { width: 804, height: 500, viewBox: "0 0 804 500" }, P.pip);
      lib.svg("path", { d: "M0 0 L330 200 L474 200 L804 0 Z", fill: "#16241C" }, ps); lib.svg("path", { d: "M0 500 L330 300 L474 300 L804 500 Z", fill: "#1D2E23" }, ps);
      lib.svg("path", { d: "M0 0 L330 200 L330 300 L0 500 Z", fill: "#111C16" }, ps); lib.svg("path", { d: "M804 0 L474 200 L474 300 L804 500 Z", fill: "#0E1712" }, ps);
      lib.svg("rect", { x: 330, y: 200, width: 144, height: 100, fill: "#050806" }, ps);
      CINE.txt(P.pip, "CAM 03 · PASILLO · VACÍO", { left: "18px", top: "14px", color: "#9FE0B0", font: mono(24, 600) });
      P.cursor = CINE.box(P.admin, { left: "0", top: "0", width: "50px", height: "60px" });
      lib.svg("path", { d: "M4 4 L4 50 L16 38 L26 58 L34 54 L24 34 L42 34 Z", fill: "#fff", stroke: "#000", "stroke-width": 3 }, lib.svg("svg", { width: 50, height: 60 }, P.cursor));
      P.modal = CINE.box(cam, { left: "108px", top: "520px", width: "864px", height: "420px", borderRadius: "20px", background: "#1A0408", border: `4px solid ${C.red}`, boxShadow: `0 0 80px ${lib.rgba(C.red, 0.6)}` });
      CINE.txt(P.modal, "⛔ PERMISO", { left: "0", top: "60px", width: "864px", textAlign: "center", color: C.light, font: disp(100) });
      CINE.txt(P.modal, "DENEGADO", { left: "0", top: "170px", width: "864px", textAlign: "center", color: C.red, font: disp(100) });
      P.modalSub = CINE.txt(P.modal, "Usuario administrador ya conectado", { left: "0", top: "320px", width: "864px", textAlign: "center", color: C.light, font: mono(32, 600) });
      // E) elección A / B
      P.choice = panel(cam, 108, 300, 864, 1020, C.light); bar(P.choice, C.light, "ELIGE UNA ACCIÓN");
      P.opts = [["A", "Desconectar el servidor", "Pierdes todo el trabajo del día", C.red], ["B", "Rastrear la IP", "En tiempo real · te quedas", C.cyan]].map(([l, a, b, col], i) => {
        const o = CINE.box(P.choice, { left: "30px", top: 110 + i * 330 + "px", width: "804px", height: "300px", borderRadius: "20px", border: `4px solid ${lib.rgba(col, 0.4)}`, background: "rgba(255,255,255,0.03)" });
        CINE.txt(o, l, { left: "30px", top: "30px", width: "150px", height: "150px", borderRadius: "20px", background: col, color: C.dark, textAlign: "center", lineHeight: "150px", font: disp(110) });
        CINE.txt(o, a, { left: "210px", top: "40px", width: "570px", color: C.light, font: disp(52, 800), lineHeight: "1.1" });
        CINE.txt(o, b, { left: "210px", top: "190px", width: "570px", color: C.grey, font: mono(28, 500) });
        o.col = col; return o; });
      P.timerBg = CINE.box(P.choice, { left: "30px", top: "800px", width: "804px", height: "24px", borderRadius: "12px", background: "rgba(255,255,255,0.1)" });
      P.timer = CINE.box(P.timerBg, { left: "0", top: "0", height: "24px", borderRadius: "12px", background: C.red });
      P.timerTxt = CINE.txt(P.choice, "", { left: "30px", top: "850px", width: "804px", textAlign: "center", color: C.grey, font: mono(30, 600), letterSpacing: "2px" });
      // líneas de escaneo + brillo de la pantalla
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
      ["alerta", "chat", "log", "admin", "modal", "choice"].forEach((n) => P[n].style.display = "none");
      const mins = [[0, "11:47"], [17.3, "11:52"], [21.0, "11:57"], [24.6, "12:02"], [28.9, "12:03"], [50.8, "12:09"]];
      let ck = "11:47"; mins.forEach(([a, c]) => { if (t >= a) ck = c; }); P.clock.textContent = (ck.startsWith("12") ? ck + " a. m." : ck + " p. m.");
      const a = CINE.lastAlert(t), ra = Math.max(0, 1 - (t - a) / 0.6);
      glitch.style.background = lib.rgba(C.red, 0.25 * ra * (Math.sin(t * 50) > 0 ? 1 : 0.3));
      const pop = (n, t0) => { const p = lib.ease.outBack(lib.P(t, t0, 0.35)); n.style.transform = `scale(${(0.9 + 0.1 * p).toFixed(3)})`; n.style.opacity = lib.P(t, t0, 0.12); };
      if (k === "alerta") { P.alerta.style.display = "block"; P.alerta.style.transform = `scale(${(0.97 + 0.03 * lib.ease.outBack(lib.P(t, 0, 0.3))).toFixed(3)}) translateX(${(Math.sin(t * 70) * 6 * Math.max(0, 1 - t / 0.5)).toFixed(1)}px)`; }
      if (k === "chat") {
        P.chat.style.display = "block";
        const n = Math.max(0, Math.min(9, Math.floor((t - 12.4) / 0.12)));
        const sent = t >= 14.2;
        P.input.textContent = sent ? "Escribe un mensaje…" : "Yo no fui".slice(0, n) + (Math.floor(t * 3) % 2 ? "▍" : " ");
        P.input.style.color = sent ? C.grey : C.light;
        pop(P.msg, 14.2); P.msg.style.transformOrigin = "100% 100%"; P.seen.style.opacity = lib.P(t, 14.5, 0.2);
      }
      if (k === "log") {
        P.log.style.display = "block";
        const shown = t < 21.0 ? 1 : t < 24.6 ? 2 : 3;
        P.rows.forEach((r0, i) => { r0.style.display = i < shown ? "block" : "none"; if (i === shown - 1) pop(r0, sh[0] + 0.08); else { r0.style.opacity = 0.55; r0.style.transform = "none"; } });
        P.count.textContent = String(4 - shown);
        const cp = lib.ease.outBack(lib.P(t, sh[0] + 0.25, 0.4), 2.5);
        P.count.style.transform = `scale(${(0.6 + 0.4 * cp).toFixed(3)})`;
        P.count.style.opacity = (0.75 + 0.25 * Math.sin(t * 12)).toFixed(2);
      }
      if (k === "admin") {
        P.admin.style.display = "block";
        const cu = lib.ease.inOutCubic(lib.P(t, 28.95, 0.8));
        P.cursor.style.transform = `translate(${(760 - 340 * cu).toFixed(1)}px,${(860 - 520 * cu).toFixed(1)}px)`;
        const click = t >= 29.9 && t < 30.1;
        P.btn.style.transform = `scale(${click ? 0.96 : 1})`;
        P.btn.textContent = t >= 30.1 && t < 31.06 ? "BLOQUEANDO" + ".".repeat(1 + Math.floor((t - 30.1) * 4) % 3) : "BLOQUEAR USUARIO";
        P.status.style.opacity = (0.6 + 0.4 * Math.sin(t * 6)).toFixed(2);
        if (t >= 31.06) { P.modal.style.display = "block"; pop(P.modal, 31.06);
          P.modal.style.transform += ` translateX(${(Math.sin(t * 80) * 14 * Math.max(0, 1 - (t - 31.06) / 0.4)).toFixed(1)}px)`;
          P.modalSub.style.opacity = lib.P(t, 32.6, 0.2); }
      }
      if (k === "eleccion") {
        P.choice.style.display = "block";
        P.opts.forEach((o, i) => {
          const on0 = i === 0 ? t >= 53.0 : t >= 56.8;
          const blink = t >= 59.7 ? (Math.floor((t - 59.7) * 2) % 2 === i) : (i === 0 ? t >= 53.0 && t < 56.8 : t >= 56.8);
          o.style.opacity = on0 ? 1 : 0.25;
          o.style.borderColor = blink ? o.col : lib.rgba(o.col, 0.3);
          o.style.boxShadow = blink ? `0 0 50px ${lib.rgba(o.col, 0.5)}` : "none";
          o.style.transform = `scale(${blink ? 1.02 : 1})`;
        });
        const left = Math.max(0, 1 - lib.P(t, 50.8, 10));
        P.timer.style.width = (804 * left).toFixed(1) + "px";
        P.timerTxt.textContent = `RESPUESTA EN 00:${String(Math.ceil(left * 10)).padStart(2, "0")}`;
      }
    } });
})();
