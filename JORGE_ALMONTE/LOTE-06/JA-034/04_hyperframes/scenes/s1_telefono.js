// Primera persona: mi teléfono en la mano, en un cuarto oscuro a las 6:42 p. m. Todas las pantallas (banco ficticio, sin logos reales)
(function () {
  const { lib, C, FONT, W, H } = REEL;
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const SW = 744, SH = 1564;                         // pantalla (origen en la página: 168, 248)
  // cámara: [escala inicial, final, foco x, foco y (mundo), destino x, y (página), giro]
  const CAM = { mesa: [0.55, 0.58, 540, 1030, 540, 1180, -7], mano: [1.0, 1.03, 540, 960, 540, 960, 0], cerca: [1.06, 1.13, 540, 800, 540, 830, 0],
    sacude: [1.02, 1.06, 540, 900, 540, 900, 0], boton: [1.0, 1.3, 540, 1203, 540, 1000, 0], empuje: [1.0, 1.15, 540, 760, 540, 790, 0] };
  let root, room, table, cam, phone, scr, glowRed, glowBlue, hand, thumb, hook, hookA, hookB, L = {}, E = {};
  const layer = (n, bg) => (L[n] = CINE.box(scr, { left: "0", top: "0", width: SW + "px", height: SH + "px", background: bg, display: "none" }));
  const T = (p, t, x, y, css) => CINE.txt(p, t, Object.assign({ left: x + "px", top: y + "px" }, css));
  const center = (p, t, y, css) => T(p, t, 0, y, Object.assign({ width: SW + "px", textAlign: "center" }, css));
  const shield = (p, x, y, s, col) => { const v = lib.svg("svg", { width: s, height: s, viewBox: "0 0 100 100", style: `position:absolute;left:${x}px;top:${y}px` }, p);
    lib.svg("path", { d: "M50 6 L88 20 V48 C88 72 70 88 50 95 C30 88 12 72 12 48 V20 Z", fill: lib.rgba(col, 0.15), stroke: col, "stroke-width": 5 }, v);
    lib.svg("path", { d: "M34 50 L46 62 L68 38", fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, v); return v; };
  const lock = (p, x, y, s, col) => { const v = lib.svg("svg", { width: s, height: s, viewBox: "0 0 100 100", style: `position:absolute;left:${x}px;top:${y}px` }, p);
    lib.svg("path", { d: "M30 46 V32 C30 12 70 12 70 32 V46", fill: "none", stroke: col, "stroke-width": 8 }, v);
    lib.svg("rect", { x: 20, y: 44, width: 60, height: 46, rx: 10, fill: col }, v); lib.svg("circle", { cx: 50, cy: 66, r: 7, fill: "#05070B" }, v); return v; };
  const warn = (p, x, y, s, col) => { const v = lib.svg("svg", { width: s, height: s, viewBox: "0 0 100 100", style: `position:absolute;left:${x}px;top:${y}px` }, p);
    lib.svg("path", { d: "M50 8 L94 88 H6 Z", fill: lib.rgba(col, 0.18), stroke: col, "stroke-width": 6, "stroke-linejoin": "round" }, v);
    lib.svg("rect", { x: 46, y: 36, width: 8, height: 28, rx: 3, fill: col }, v); lib.svg("circle", { cx: 50, cy: 74, r: 5, fill: col }, v); return v; };
  const circleBtn = (p, x, y, d, col, label) => { const b = CINE.box(p, { left: x + "px", top: y + "px", width: d + "px", height: d + "px", borderRadius: "50%", background: col });
    const v = lib.svg("svg", { width: d, height: d, viewBox: "0 0 100 100", style: "position:absolute;left:0;top:0" }, b);   // auricular
    lib.svg("path", { d: "M28 58 C40 46 60 46 72 58 L66 66 L58 61 V55 C53 53 47 53 42 55 V61 L34 66 Z", fill: "#fff", transform: col === C.green ? "rotate(-135 50 56)" : "" }, v);
    if (label) T(p, label, x - 40, y + d + 14, { width: d + 80 + "px", textAlign: "center", color: C.grey, font: mono(24, 600) }); return b; };
  const pill = (p, x, y, w, col, text, sz = 26) => { const n = T(p, text, x, y, { width: w + "px", height: "56px", borderRadius: "28px", background: lib.rgba(col, 0.16), border: `2px solid ${col}`, color: col, textAlign: "center", font: mono(sz, 800), lineHeight: "52px" }); return n; };
  const status = (p, col = C.light) => { const b = CINE.box(p, { left: "56px", top: "34px", width: SW - 112 + "px", height: "44px", color: col, font: mono(28, 700), display: "flex", justifyContent: "space-between" });
    const h = lib.el("span", {}, b); lib.el("span", { letterSpacing: "2px" }, b).textContent = "▂▄▆  ▮▮▮▯"; return h; };
  const pop = (n, t, t0, d = 0.35) => { const on = t >= t0; n.style.display = on ? "block" : "none"; if (!on) return;
    const k = lib.ease.outBack(lib.P(t, t0, d)); n.style.opacity = lib.P(t, t0, 0.12).toFixed(2); n.style.transform = `translateY(${((1 - k) * 30).toFixed(1)}px) scale(${(0.94 + 0.06 * k).toFixed(3)})`; };
  const card = (p, y, h, col) => CINE.box(p, { left: "40px", top: y + "px", width: SW - 80 + "px", height: h + "px", borderRadius: "26px", background: "rgba(10,20,36,0.96)", border: `3px solid ${col}`, boxShadow: `0 0 40px ${lib.rgba(col, 0.25)}` });

  REEL.scene({ id: "telefono", start: 0, end: 77, z: 10,
    mount(r) {
      root = r;
      // cuarto oscuro detrás del teléfono (desenfocado): ventana del atardecer fría, lámpara cálida lejana
      room = CINE.box(r, { inset: "0", background: "linear-gradient(180deg,#060B16 0%,#03060C 60%,#020306 100%)" });
      CINE.box(room, { left: "620px", top: "120px", width: "520px", height: "760px", background: "linear-gradient(180deg,#1C3156 0%,#2A3F66 55%,#5A4A63 100%)", filter: "blur(38px)", opacity: 0.55 });
      CINE.box(room, { left: "-120px", top: "980px", width: "360px", height: "360px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,170,90,0.35), transparent 65%)", filter: "blur(20px)" });
      [[140, 430, 70], [880, 1240, 50], [960, 560, 36], [60, 300, 40]].forEach(([x, y, d]) => CINE.box(room, { left: x + "px", top: y + "px", width: d + "px", height: d + "px", borderRadius: "50%", background: "rgba(150,190,255,0.10)", filter: "blur(6px)" }));
      CINE.box(room, { left: "0", top: "1500px", width: W + "px", height: "420px", background: "linear-gradient(180deg,transparent,#010204)" });
      // mesa vista desde arriba (solo en el gancho)
      table = CINE.box(r, { inset: "0", background: "radial-gradient(70% 45% at 50% 62%, #121822 0%, #05070B 70%)" });
      for (let i = 0; i < 14; i++) CINE.box(table, { left: "0", top: 120 + i * 130 + "px", width: W + "px", height: "2px", background: "rgba(120,140,170,0.05)" });
      glowBlue = CINE.box(r, { inset: "0", background: "radial-gradient(45% 35% at 50% 50%, rgba(60,141,255,0.20), transparent 70%)" });
      glowRed = CINE.box(r, { inset: "0", background: `radial-gradient(60% 45% at 50% 50%, ${lib.rgba(C.red, 0.42)}, transparent 72%)`, opacity: 0 });
      // texto del gancho
      hook = CINE.box(r, { left: "108px", top: "250px", width: "864px", height: "330px" });
      hookA = T(hook, "LLAMADA", 0, 0, { width: "864px", textAlign: "center", color: C.light, font: disp(120), letterSpacing: "-2px" });
      hookB = T(hook, "DEL BANCO", 0, 140, { width: "864px", textAlign: "center", color: C.red, font: disp(120), letterSpacing: "-2px", textShadow: `0 0 40px ${lib.rgba(C.red, 0.55)}` });
      // el teléfono
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "0 0" });
      phone = CINE.box(cam, { left: "150px", top: "230px", width: "780px", height: "1600px", borderRadius: "92px", background: "#05070B", border: "3px solid #222C3C", boxShadow: "0 40px 120px rgba(0,0,0,0.8)" });
      scr = CINE.box(phone, { left: "15px", top: "15px", width: SW + "px", height: SH + "px", borderRadius: "76px", overflow: "hidden", background: "#000" });
      CINE.box(phone, { left: "320px", top: "34px", width: "140px", height: "38px", borderRadius: "20px", background: "#000", zIndex: 5 });   // isla de la cámara
      // mano (silueta oscura con luz de borde fría): pulgar a la izquierda, dedos a la derecha
      hand = lib.svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible" }, cam);
      const sk = { fill: "#0B0E14", stroke: "rgba(140,190,255,0.22)", "stroke-width": 3 };
      lib.svg("path", Object.assign({ d: "M60 1960 C70 1700 90 1480 128 1330 C142 1270 190 1262 200 1318 C206 1400 196 1520 210 1620 C230 1760 250 1860 260 1960 Z" }, sk), hand);
      [[1060, 140], [1200, 150], [1350, 150]].forEach(([y, h]) => lib.svg("rect", Object.assign({ x: 896, y, width: 120, height: h, rx: 58 }, sk), hand));
      lib.svg("path", Object.assign({ d: "M960 1000 L1120 1000 L1120 1960 L880 1960 C900 1700 920 1500 960 1000 Z" }, sk), hand);
      thumb = lib.svg("path", Object.assign({ d: "M0 0 C-10 -60 -6 -150 30 -190 C60 -220 100 -200 104 -150 C110 -80 120 0 130 60 Z", opacity: 0 }, sk), hand);

      // ── pantallas ──────────────────────────────────────────────
      // llamada entrante
      const en = layer("entrante", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)");
      E.enHora = status(en);
      center(en, "llamada entrante…", 150, { color: C.grey, font: mono(30, 600), letterSpacing: "2px" });
      E.enRing = CINE.box(en, { left: SW / 2 - 110 + "px", top: "230px", width: "220px", height: "220px", borderRadius: "50%", border: `3px solid ${lib.rgba(C.cyan, 0.5)}` });
      const av = CINE.box(en, { left: SW / 2 - 90 + "px", top: "250px", width: "180px", height: "180px", borderRadius: "50%", background: "#10233F" }); shield(av, 35, 32, 110, C.cyan);
      center(en, "TU BANCO", 480, { color: C.light, font: disp(84), letterSpacing: "-1px" });
      center(en, "Seguridad · Fraude", 590, { color: C.cyan, font: disp(40, 700) });
      center(en, "+1 (809) 555-0142", 654, { color: C.grey, font: mono(34, 600) });
      E.dec = circleBtn(en, 120, 1010, 140, C.red, "Rechazar"); E.acc = circleBtn(en, SW - 260, 1010, 140, C.green, "Aceptar");
      // pantalla de bloqueo con la hora
      const rl = layer("reloj", "radial-gradient(90% 60% at 50% 30%, #13284A 0%, #03060C 75%)");
      center(rl, "martes, 8 de diciembre", 200, { color: C.light, font: disp(38, 700) });
      E.rlHora = center(rl, "6:42", 250, { color: C.light, font: disp(250, 800), letterSpacing: "-6px" });
      center(rl, "p. m.", 520, { color: C.grey, font: disp(52, 700) });
      E.rlBan = card(rl, 680, 170, C.cyan);
      const rb = CINE.box(E.rlBan, { left: "26px", top: "34px", width: "100px", height: "100px", borderRadius: "24px", background: "#10233F" }); shield(rb, 12, 10, 76, C.cyan);
      T(E.rlBan, "TU BANCO · Seguridad", 150, 36, { color: C.light, font: disp(40, 800), whiteSpace: "nowrap" });
      T(E.rlBan, "Llamada entrante…", 150, 92, { color: C.green, font: mono(30, 700) });
      // en llamada (con modos: datos, tensión, colgar, notificación, voz)
      const cl = layer("call", "linear-gradient(180deg,#0A1628 0%,#04080F 70%)");
      E.clHora = status(cl);
      E.clName = center(cl, "TU BANCO", 150, { color: C.light, font: disp(72), letterSpacing: "-1px" });
      center(cl, "Seguridad · Fraude", 245, { color: C.cyan, font: disp(36, 700) });
      E.clTimer = center(cl, "00:00", 300, { color: C.green, font: mono(40, 700) });
      E.clCount = pill(cl, SW / 2 - 170, 370, 340, C.red, "⏱ QUEDAN 03:00", 26);
      E.grid = CINE.box(cl, { left: "0", top: "500px", width: SW + "px", height: "400px" });
      [["silenciar", 0], ["teclado", 1], ["altavoz", 2]].forEach(([n, i]) => { const x = 92 + i * 210;
        CINE.box(E.grid, { left: x + "px", top: "40px", width: "140px", height: "140px", borderRadius: "50%", background: "rgba(255,255,255,0.10)" });
        T(E.grid, n, x - 30, 196, { width: "200px", textAlign: "center", color: C.grey, font: mono(24, 600) }); });
      E.hang = circleBtn(cl, SW / 2 - 75, 880, 150, C.red, "");
      // datos que el hombre sabía
      E.cards = CINE.box(cl, { left: "0", top: "470px", width: SW + "px", height: "520px" });
      const dc = (y, k, v, col) => { const c = card(E.cards, y, 140, col); T(c, k, 34, 22, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" }); T(c, v, 34, 62, { color: C.light, font: disp(46, 800), whiteSpace: "nowrap" }); return c; };
      E.d1 = dc(0, "SABÍA MI NOMBRE", "Sr. Almonte", C.cyan); E.d2 = dc(165, "SABÍA MI SALDO", "RD$248,350.00", C.cyan);
      // onda de voz del que llama
      E.wave = CINE.box(cl, { left: "72px", top: "560px", width: "600px", height: "300px" }); E.bars = [];
      for (let i = 0; i < 24; i++) E.bars.push(CINE.box(E.wave, { left: i * 25 + "px", top: "150px", width: "14px", height: "10px", borderRadius: "7px", background: C.cyan }));
      // notificación que baja
      E.notif = CINE.box(cl, { left: "28px", top: "110px", width: SW - 56 + "px", height: "190px", borderRadius: "34px", background: "rgba(22,30,46,0.97)", border: "2px solid rgba(255,255,255,0.12)", boxShadow: "0 20px 60px rgba(0,0,0,0.7)" });
      const ni = CINE.box(E.notif, { left: "26px", top: "40px", width: "100px", height: "100px", borderRadius: "24px", background: "#10233F" }); shield(ni, 12, 10, 76, C.cyan);
      T(E.notif, "TU BANCO · ahora", 150, 36, { color: C.grey, font: mono(26, 700) });
      T(E.notif, "Transferencia enviada", 150, 76, { color: C.light, font: disp(42, 800), whiteSpace: "nowrap" });
      T(E.notif, "−RD$85,000.00 · ****4471", 150, 128, { color: C.red, font: mono(30, 800) });
      E.glitch = CINE.box(cl, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(255,59,78,0.20) 0 4px, transparent 4px 10px)", opacity: 0 });
      // app del banco: saldo y movimientos
      const ap = layer("app", "#060C18");
      E.apHora = status(ap);
      E.apCall = pill(ap, SW / 2 - 150, 100, 300, C.green, "● EN LLAMADA", 24);
      T(ap, "Banca Móvil", 56, 190, { color: C.light, font: disp(46, 800) });
      shield(ap, SW - 140, 180, 80, C.cyan);
      const sc = card(ap, 290, 260, C.cyan);
      T(sc, "SALDO DISPONIBLE", 34, 34, { color: C.grey, font: mono(28, 700), letterSpacing: "2px" });
      E.saldo = T(sc, "RD$248,350.00", 34, 84, { color: C.light, font: disp(84, 900), letterSpacing: "-2px", whiteSpace: "nowrap" });
      T(sc, "Cuenta de ahorro ****2210", 34, 196, { color: C.grey, font: mono(26, 600) });
      T(ap, "MOVIMIENTOS", 56, 600, { color: C.grey, font: mono(28, 700), letterSpacing: "2px" });
      const mov = (y, a, b, col) => { const m = CINE.box(ap, { left: "40px", top: y + "px", width: SW - 80 + "px", height: "110px", borderBottom: "2px solid rgba(255,255,255,0.08)" });
        T(m, a, 16, 20, { color: C.light, font: disp(36, 700), whiteSpace: "nowrap" }); T(m, b, 0, 64, { width: SW - 100 + "px", textAlign: "right", color: col, font: mono(32, 800) }); return m; };
      E.m1 = mov(650, "Compra · Supermercado", "−RD$3,240.00", C.light);
      E.m2 = mov(650, "Transferencia ****4471", "−RD$85,000.00", C.red);
      E.m3 = mov(650, "Transferencia ****9032", "−RD$60,000.00", C.red);
      E.m4 = mov(650, "Transferencia ****1185", "−RD$87,700.00", C.red);
      E.mDot = CINE.box(ap, { left: "40px", top: "650px", width: SW - 80 + "px", height: "110px", borderRadius: "18px", border: `3px solid ${C.accent}`, opacity: 0 });
      // alerta de seguridad
      const al = layer("alerta", "linear-gradient(180deg,#3A0710 0%,#12030A 70%)");
      E.alHora = status(al);
      warn(al, SW / 2 - 110, 150, 220, C.red);
      center(al, "ALERTA DE", 400, { color: C.light, font: disp(78), letterSpacing: "-1px" });
      center(al, "SEGURIDAD", 486, { color: C.red, font: disp(78), letterSpacing: "-1px" });
      E.alC = card(al, 640, 330, C.red);
      T(E.alC, "Intento de acceso", 34, 34, { color: C.light, font: disp(46, 800) });
      [["Dispositivo", "desconocido"], ["Ubicación", "no verificada"], ["Hora", "6:43 p. m."]].forEach(([k, v], i) => {
        T(E.alC, k, 34, 124 + i * 62, { color: C.grey, font: mono(30, 600) }); T(E.alC, v, 0, 124 + i * 62, { width: SW - 120 + "px", textAlign: "right", color: C.red, font: mono(30, 800) }); });
      // cuenta regresiva de 3 minutos
      const cu = layer("cuenta", "radial-gradient(80% 50% at 50% 40%, #2A0810 0%, #05060B 75%)");
      E.cuHora = status(cu);
      center(cu, "TIEMPO PARA DETENERLO", 230, { color: C.grey, font: mono(32, 800), letterSpacing: "3px" });
      const ring = lib.svg("svg", { width: 560, height: 560, viewBox: "0 0 560 560", style: `position:absolute;left:${SW / 2 - 280}px;top:320px` }, cu);
      lib.svg("circle", { cx: 280, cy: 280, r: 250, fill: "none", stroke: "rgba(255,255,255,0.08)", "stroke-width": 18 }, ring);
      E.arc = lib.svg("circle", { cx: 280, cy: 280, r: 250, fill: "none", stroke: C.red, "stroke-width": 18, "stroke-linecap": "round", transform: "rotate(-90 280 280)", "stroke-dasharray": 1571, "stroke-dashoffset": 0 }, ring);
      E.cuNum = T(cu, "03:00", 0, 520, { width: SW + "px", textAlign: "center", color: C.light, font: mono(150, 800), letterSpacing: "-4px" });
      center(cu, "o tu dinero se pierde", 930, { color: C.red, font: disp(44, 800) });
      // transferencia que yo no hice
      const tr = layer("transfer", "linear-gradient(180deg,#4A0812 0%,#160309 70%)");
      E.trHora = status(tr);
      warn(tr, SW / 2 - 80, 150, 160, "#fff");
      center(tr, "TRANSFERENCIA", 350, { color: C.light, font: disp(78), letterSpacing: "-2px" });
      center(tr, "ENVIADA", 436, { color: C.light, font: disp(78), letterSpacing: "-2px" });
      center(tr, "−RD$85,000.00", 560, { color: "#fff", font: mono(84, 800), letterSpacing: "-3px", textShadow: `0 0 30px ${lib.rgba(C.red, 0.8)}` });
      center(tr, "Destino: cuenta ****4471", 700, { color: "rgba(255,255,255,0.75)", font: mono(32, 700) });
      E.stamp = T(tr, "YO NO HICE ESTO", SW / 2 - 290, 820, { width: "580px", height: "130px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.35)", textAlign: "center", font: disp(62), lineHeight: "114px", whiteSpace: "nowrap" });
      // iniciar sesión
      const lg = layer("login", "#060C18");
      E.lgHora = status(lg);
      shield(lg, SW / 2 - 80, 220, 160, C.cyan);
      center(lg, "Banca Móvil", 410, { color: C.light, font: disp(62, 800) });
      center(lg, "Iniciando sesión…", 520, { color: C.grey, font: mono(34, 600) });
      const pw = CINE.box(lg, { left: "100px", top: "640px", width: SW - 200 + "px", height: "100px", borderRadius: "22px", border: "3px solid rgba(255,255,255,0.15)" });
      E.dots = T(pw, "", 0, 0, { width: SW - 200 + "px", textAlign: "center", color: C.light, font: mono(56, 800), lineHeight: "94px", letterSpacing: "10px" });
      E.spin = lib.svg("svg", { width: 120, height: 120, viewBox: "0 0 120 120", style: `position:absolute;left:${SW / 2 - 60}px;top:820px` }, lg);
      lib.svg("circle", { cx: 60, cy: 60, r: 48, fill: "none", stroke: C.cyan, "stroke-width": 10, "stroke-dasharray": "200 400", "stroke-linecap": "round" }, E.spin);
      // sesión expirada + último acceso
      const ex = layer("expirada", "radial-gradient(80% 50% at 50% 35%, #101C30 0%, #04060B 75%)");
      E.exHora = status(ex);
      E.exClock = center(ex, "6:45:31 p. m.", 110, { color: C.red, font: mono(40, 800), letterSpacing: "2px" });
      lock(ex, SW / 2 - 100, 180, 200, C.light);
      center(ex, "Su sesión", 410, { color: C.light, font: disp(84), letterSpacing: "-2px" });
      center(ex, "ha expirado", 505, { color: C.light, font: disp(84), letterSpacing: "-2px" });
      E.exBtn = T(ex, "Iniciar sesión", 100, 650, { width: SW - 200 + "px", height: "100px", borderRadius: "50px", background: "rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.35)", textAlign: "center", font: disp(40, 800), lineHeight: "100px" });
      E.ult = card(ex, 800, 290, C.red);
      T(E.ult, "ÚLTIMO ACCESO", 0, 34, { width: SW - 80 + "px", textAlign: "center", color: C.grey, font: mono(32, 800), letterSpacing: "4px" });
      E.ultN = T(E.ult, "hace 38 segundos", 0, 92, { width: SW - 80 + "px", textAlign: "center", color: C.red, font: disp(66), whiteSpace: "nowrap", textShadow: `0 0 30px ${lib.rgba(C.red, 0.6)}` });
      T(E.ult, "Dispositivo: no reconocido", 0, 196, { width: SW - 80 + "px", textAlign: "center", color: C.light, font: mono(30, 700) });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "tel" ? "block" : "none";
      if (sh[2] !== "tel") return;
      const sc = sh[3], ck = sh[4], [s0, s1, fx, fy, px, py, rot] = CAM[ck], u = lib.P(t, sh[0], sh[1] - sh[0]);
      const s = s0 + (s1 - s0) * lib.ease.inOutCubic(u);
      const a = CINE.lastAlert(t), ra = t - a >= 0 ? Math.max(0, 1 - (t - a) / 2.2) : 0;
      // pulso de mano (más en las alertas), vibración del teléfono en la mesa
      const hk = ck === "mesa" ? 0 : (ck === "sacude" ? 2.2 : 1) * (1 + ra * 2);
      let jx = (Math.sin(t * 1.7) * 4 + Math.sin(t * 5.3) * 1.5) * hk, jy = (Math.cos(t * 1.3) * 4 + Math.sin(t * 4.1) * 1.2) * hk, jr = Math.sin(t * 0.9) * 0.4 * hk;
      if (ck === "mesa" && (t % 1.0) < 0.45 && t > 0.15) { jx += Math.sin(t * 160) * 7; jr += Math.sin(t * 140) * 0.8; }
      cam.style.transformOrigin = `${fx}px ${fy}px`;
      cam.style.transform = `translate(${(px - fx + jx).toFixed(1)}px,${(py - fy + jy).toFixed(1)}px) scale(${s.toFixed(4)}) rotate(${(rot + jr).toFixed(2)}deg)`;
      table.style.display = ck === "mesa" ? "block" : "none";
      hand.style.display = ck === "mesa" ? "none" : "block";
      hook.style.display = ck === "mesa" ? "block" : "none";
      if (ck === "mesa") { hookA.style.opacity = lib.P(t, 0.35, 0.2).toFixed(2); hookB.style.opacity = lib.P(t, 0.9, 0.2).toFixed(2);
        hookB.style.transform = `translateX(${(t > 0.9 && t < 1.2 ? Math.sin(t * 90) * 10 : 0).toFixed(1)}px)`; }
      glowRed.style.opacity = (ra * (0.65 + 0.35 * Math.sin(t * 22))).toFixed(3);
      const redScreen = sc === "alerta" || sc === "transfer" || sc === "cuenta";
      glowRed.style.opacity = Math.max(+glowRed.style.opacity, redScreen ? 0.45 + 0.1 * Math.sin(t * 6) : 0).toFixed(3);
      glowBlue.style.opacity = redScreen ? 0.2 : (0.85 + 0.1 * Math.sin(t * 2.3)).toFixed(3);
      phone.style.boxShadow = `0 40px 120px rgba(0,0,0,0.8), 0 0 ${(80 + ra * 80).toFixed(0)}px ${lib.rgba(redScreen || ra > 0.1 ? C.red : C.blue, 0.25 + ra * 0.3)}`;
      // pantalla activa
      const key = { datos: "call", tension: "call", colgar: "call", notif: "call", voz: "call", saldo: "app", acceso: "expirada" }[sc] || sc;
      for (const n in L) L[n].style.display = n === key ? "block" : "none";
      scr.style.filter = ck === "mesa" ? `brightness(${lib.P(t, 0.1, 0.15).toFixed(2)})` : "none";
      const hh = CINE.hora(t);
      [E.enHora, E.clHora, E.apHora, E.alHora, E.cuHora, E.trHora, E.lgHora, E.exHora].forEach((n) => (n.textContent = hh));
      if (key === "entrante") {
        const p = (t * 1.2) % 1; E.enRing.style.transform = `scale(${(1 + p * 0.5).toFixed(3)})`; E.enRing.style.opacity = (1 - p).toFixed(2);
        const g = 1 + 0.06 * Math.sin(t * 8); E.acc.style.transform = `scale(${g.toFixed(3)})`;
        E.acc.style.boxShadow = sh[0] === 9.6 && t > 10.3 ? `0 0 0 ${(20 * lib.P(t, 10.3, 0.3)).toFixed(0)}px ${lib.rgba(C.green, 0.35)}` : "none";
      }
      if (key === "reloj") pop(E.rlBan, t, 7.25);
      if (key === "call") {
        E.clTimer.textContent = CINE.mmss(CINE.callSecs(t));
        E.clCount.style.display = t >= 21.9 ? "block" : "none"; E.clCount.textContent = "⏱ QUEDAN " + CINE.mmss(CINE.quedan(t));
        E.clCount.style.opacity = Math.floor(t * 2) % 2 ? 1 : 0.6;
        E.cards.style.display = sc === "datos" ? "block" : "none";
        if (sc === "datos") { pop(E.d1, t, 12.15); pop(E.d2, t, 13.35); }
        E.wave.style.display = sc === "voz" ? "block" : "none";
        E.grid.style.display = sc === "datos" || sc === "voz" ? "none" : "block";
        if (sc === "voz") { const talk = (t >= 34.62 && t < 39.98) || (t >= 50.48 && t < 53.52), f = Math.floor(t * 20);
          E.bars.forEach((b, i) => { const h = 10 + (talk ? (0.25 + 0.75 * lib.hash(i, f)) * 240 * (0.6 + 0.4 * Math.sin(i * 0.5 + t * 3)) : 4 * lib.hash(i, f));
            b.style.height = h.toFixed(0) + "px"; b.style.top = (150 - h / 2).toFixed(0) + "px"; b.style.background = t > 50 ? C.red : C.cyan; }); }
        E.notif.style.display = sc === "notif" ? "block" : "none";
        if (sc === "notif") { const k = lib.ease.outBack(lib.P(t, 28.0, 0.5)); E.notif.style.transform = `translateY(${((1 - k) * -300).toFixed(0)}px)`; }
        // el nombre de quien llama falla con la frase del final
        const gl = (t >= 48.3 && t < 48.7) || (t >= 51.0 && t < 51.3) || (t >= 52.9 && t < 53.55);
        E.glitch.style.opacity = gl ? 1 : (sc === "tension" ? 0.15 + 0.1 * Math.sin(t * 3) : 0);
        E.clName.style.transform = gl ? `translateX(${(Math.sin(t * 120) * 16).toFixed(1)}px)` : "none";
        E.clName.style.color = gl ? C.red : C.light;
        L.call.style.background = sc === "tension" || t > 49 ? "linear-gradient(180deg,#22070E 0%,#05060B 70%)" : "linear-gradient(180deg,#0A1628 0%,#04080F 70%)";
        // pulgar que se acerca a colgar
        const th = sc === "colgar" ? lib.ease.inOutCubic(lib.P(t, 25.6, 1.4)) : 0;
        thumb.setAttribute("opacity", 0);
        thumb.setAttribute("transform", `translate(${(700 - 140 * th).toFixed(0)},${(1900 - 470 * th).toFixed(0)}) rotate(-28)`);
        E.hang.style.boxShadow = sc === "colgar" ? `0 0 ${(30 + 30 * Math.sin(t * 8)).toFixed(0)}px ${lib.rgba(C.red, 0.8)}` : "none";
      } else thumb.setAttribute("opacity", 0);
      if (key === "app") {
        const saldoMode = sc === "saldo";
        E.apCall.textContent = "● EN LLAMADA · " + CINE.mmss(CINE.callSecs(t));
        const v0 = 248350, v1 = 12410, k = saldoMode ? lib.ease.inOutCubic(lib.P(t, 41.2, 2.8)) : 0, v = v0 - (v0 - v1) * k;
        E.saldo.textContent = "RD$" + Math.round(v).toLocaleString("en-US") + ".00";
        E.saldo.style.color = saldoMode && k > 0 ? C.red : C.light;
        E.saldo.style.transform = saldoMode && k > 0 && k < 1 ? `translateX(${(Math.sin(t * 70) * 4).toFixed(1)}px)` : "none";
        const rows = saldoMode ? [[E.m4, 42.4], [E.m3, 41.8], [E.m2, 41.2], [E.m1, -1]] : [[E.m1, -1]];
        [E.m1, E.m2, E.m3, E.m4].forEach((m) => (m.style.display = "none"));
        let y = 650; const vis = rows.filter(([, a0]) => t >= a0);
        vis.forEach(([m, a0]) => { m.style.display = "block"; m.style.top = y + "px"; m.style.opacity = a0 < 0 ? 1 : lib.P(t, a0, 0.2).toFixed(2); y += 120; });
        E.mDot.style.opacity = !saldoMode && t >= 16.3 ? (0.6 + 0.4 * Math.sin(t * 8)).toFixed(2) : 0;
      }
      if (key === "alerta") pop(E.alC, t, 20.3);
      if (key === "cuenta") { const q = 180 - Math.floor(Math.max(0, t - 22.8) * 4); E.cuNum.textContent = CINE.mmss(Math.max(0, q));
        E.arc.setAttribute("stroke-dashoffset", (1571 * (1 - q / 180)).toFixed(0)); E.cuNum.style.color = Math.floor(t * 2) % 2 ? C.light : C.red; }
      if (key === "transfer") { pop(E.stamp, t, 31.4, 0.25); if (t >= 31.4) E.stamp.style.transform = `rotate(-8deg) scale(${(1.6 - 0.6 * lib.ease.outExpo(lib.P(t, 31.4, 0.25))).toFixed(3)})`; }
      if (key === "login") { E.dots.textContent = "●".repeat(Math.min(8, Math.floor(lib.P(t, 56.0, 1.2) * 8))); E.spin.style.transform = `rotate(${(t * 400) % 360}deg)`; E.spin.style.display = t > 57.1 ? "block" : "none"; }
      if (key === "expirada") { pop(E.ult, t, 62.75); E.ult.style.display = sc === "acceso" ? "block" : "none";
        const sec = 31 + Math.floor(t - 61.8); E.exClock.textContent = `6:45:${String(Math.max(31, sec)).padStart(2, "0")} p. m.`; E.exClock.style.display = sc === "acceso" ? "block" : "none";
        E.ultN.textContent = `hace ${38 + Math.max(0, Math.floor(t - 64.3))} segundos`; }
    } });
})();
