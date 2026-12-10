// Parte 3 · primera persona: espero al banco (opción B); todas las pantallas son de un banco ficticio (sin logos reales)
(function () {
  const { lib, C, FONT, W, H } = REEL;
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const SW = 744, SH = 1564;                         // pantalla (origen en la página: 168, 248)
  // cámara: [escala inicial, final, foco x, foco y (mundo), destino x, y (página), giro]
  const CAM = { mesa: [0.55, 0.58, 540, 1030, 540, 1180, -7], mano: [1.0, 1.03, 540, 960, 540, 960, 0], cerca: [1.06, 1.13, 540, 800, 540, 830, 0],
    sacude: [1.02, 1.06, 540, 900, 540, 900, 0], boton: [1.0, 1.3, 540, 1203, 540, 1000, 0], empuje: [1.0, 1.15, 540, 760, 540, 790, 0],
    numero: [1.3, 1.42, 540, 905, 540, 860, 0], fija: [1.04, 1.04, 540, 860, 540, 880, 0] };
  let root, room, table, cam, phone, scr, glowRed, glowBlue, hand, thumb, hook, hookA, hookB, L = {}, E = {}, HR = [];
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
  const M = 48, CW = SW - 2 * M;   // margen único de la pantalla y ancho útil: todo se alinea a esta rejilla
  const pill = (p, x, y, w, col, text, sz = 26) => { const n = T(p, text, x, y, { width: w + "px", height: "56px", borderRadius: "28px", background: lib.rgba(col, 0.16), border: `2px solid ${col}`, color: col, textAlign: "center", font: mono(sz, 800), lineHeight: "52px", whiteSpace: "nowrap" }); return n; };
  // barra de estado como la de un teléfono real: hora a la izquierda, isla al centro, señal + wifi + batería a la derecha
  const status = (p, col = C.light) => { const b = CINE.box(p, { left: "0", top: "28px", width: SW + "px", height: "64px" });
    const h = T(b, "", 78, 8, { width: "150px", textAlign: "center", color: col, font: disp(36, 700), letterSpacing: "0px" });
    const v = lib.svg("svg", { width: 170, height: 40, viewBox: "0 0 170 40", style: `position:absolute;left:${SW - 78 - 170}px;top:12px` }, b);
    [10, 16, 22, 28].forEach((hh, k) => lib.svg("rect", { x: 4 + k * 12, y: 32 - hh, width: 8, height: hh, rx: 2, fill: col }, v));
    lib.svg("path", { d: "M68 15 C80 4 96 4 108 15 L104 19 C94 10 82 10 72 19 Z M75 22 C83 15 93 15 101 22 L97 26 C92 21 84 21 79 26 Z M84 29 C86 27 90 27 92 29 L88 33 Z", fill: col }, v);
    lib.svg("rect", { x: 118, y: 9, width: 40, height: 22, rx: 6, fill: "none", stroke: col, "stroke-width": 2.5, opacity: 0.6 }, v);
    lib.svg("rect", { x: 122, y: 13, width: 26, height: 14, rx: 3, fill: col }, v); lib.svg("rect", { x: 160, y: 16, width: 4, height: 8, rx: 2, fill: col, opacity: 0.6 }, v);
    return h; };
  const fit = (n, txt, sz) => { n.textContent = txt; n.style.fontSize = Math.min(sz, Math.floor((CW - 56) / (txt.length * 0.68))) + "px"; };
  const pop = (n, t, t0, d = 0.35) => { const on = t >= t0; n.style.display = on ? "block" : "none"; if (!on) return;
    const k = lib.ease.outBack(lib.P(t, t0, d)); n.style.opacity = lib.P(t, t0, 0.12).toFixed(2); n.style.transform = `translateY(${((1 - k) * 30).toFixed(1)}px) scale(${(0.94 + 0.06 * k).toFixed(3)})`; };
  const card = (p, y, h, col) => CINE.box(p, { left: M + "px", top: y + "px", width: CW + "px", height: h + "px", borderRadius: "28px", background: "rgba(14,24,40,0.96)", border: `2px solid ${lib.rgba(col, 0.85)}`, boxShadow: `0 0 36px ${lib.rgba(col, 0.2)}`, overflow: "hidden" });

  REEL.scene({ id: "telefono", start: 0, end: 200, warp: true, z: 10,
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
      hookA = T(hook, "UNA LLAMADA.", 0, 0, { width: "864px", textAlign: "center", color: C.light, font: disp(104), letterSpacing: "-2px", whiteSpace: "nowrap" });
      hookB = T(hook, "TU CUENTA EN PELIGRO", 0, 140, { width: "864px", textAlign: "center", color: C.red, font: disp(62), letterSpacing: "-1px", whiteSpace: "nowrap", textShadow: `0 0 40px ${lib.rgba(C.red, 0.55)}` });
      // el teléfono
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "0 0" });
      // teléfono realista: marco de titanio con biselado, botones laterales, borde negro fino, isla dinámica, vidrio con reflejo
      const side = (x, y, h) => CINE.box(cam, { left: x + "px", top: y + "px", width: "9px", height: h + "px", borderRadius: "4px", background: "linear-gradient(90deg,#1B1F26,#5B626D 50%,#1B1F26)" });
      side(144, 470, 70); side(144, 580, 120); side(144, 720, 120); side(927, 600, 190);
      phone = CINE.box(cam, { left: "150px", top: "230px", width: "780px", height: "1600px", borderRadius: "112px", background: "linear-gradient(135deg,#6B727D 0%,#2A2F37 18%,#4A515C 50%,#1D2128 82%,#5E6570 100%)", boxShadow: "0 40px 120px rgba(0,0,0,0.8)" });
      CINE.box(phone, { left: "4px", top: "4px", width: "772px", height: "1592px", borderRadius: "108px", background: "#030405", boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.06)" });
      scr = CINE.box(phone, { left: "18px", top: "18px", width: SW + "px", height: SH + "px", borderRadius: "94px", overflow: "hidden", background: "#000" }); scr.id = "pantalla";
      CINE.box(phone, { left: "280px", top: "48px", width: "220px", height: "64px", borderRadius: "32px", background: "#000", zIndex: 5 });   // isla dinámica
      CINE.box(phone, { left: "452px", top: "68px", width: "24px", height: "24px", borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, #2A3550, #05070C 70%)", zIndex: 6 });
      CINE.box(phone, { left: "18px", top: "18px", width: SW + "px", height: SH + "px", borderRadius: "94px", zIndex: 7, pointerEvents: "none",
        background: "linear-gradient(118deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 22%, transparent 38%, transparent 78%, rgba(255,255,255,0.04) 100%)", boxShadow: "inset 0 0 30px rgba(0,0,0,0.55)" });
      CINE.box(phone, { left: "260px", top: "1574px", width: "260px", height: "9px", borderRadius: "5px", background: "rgba(255,255,255,0.55)", zIndex: 8 });   // barra de inicio
      // mano: pulgar que abraza el borde izquierdo y tres dedos que asoman por la derecha (siluetas suaves con luz de borde fría)
      hand = lib.svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible" }, cam);
      const dg = lib.svg("defs", {}, hand), gr = lib.svg("linearGradient", { id: "piel", x1: 0, y1: 0, x2: 1, y2: 0 }, dg);
      lib.svg("stop", { offset: "0", "stop-color": "#07090D" }, gr); lib.svg("stop", { offset: "0.7", "stop-color": "#11151C" }, gr); lib.svg("stop", { offset: "1", "stop-color": "#1A2029" }, gr);
      const sk = { fill: "url(#piel)", stroke: "rgba(140,190,255,0.18)", "stroke-width": 2.5 };
      lib.svg("path", Object.assign({ d: "M40 1960 C52 1720 80 1520 120 1400 C134 1352 176 1342 196 1380 C206 1420 200 1480 196 1540 C192 1640 214 1760 240 1960 Z" }, sk), hand);
      [[1050, 132], [1196, 140], [1350, 140]].forEach(([y, h]) => lib.svg("path", Object.assign({ d: `M1100 ${y} L962 ${y + 6} C926 ${y + 10} 910 ${y + h / 2} 922 ${y + h - 18} C930 ${y + h - 4} 950 ${y + h} 970 ${y + h} L1100 ${y + h - 4} Z` }, sk), hand));
      lib.svg("path", Object.assign({ d: "M1100 1000 L1100 1960 L870 1960 C900 1760 930 1560 960 1500 C990 1440 1040 1240 1100 1000 Z" }, sk), hand);
      thumb = lib.svg("path", Object.assign({ d: "M0 0 C-10 -60 -6 -150 30 -190 C60 -220 100 -200 104 -150 C110 -80 120 0 130 60 Z", opacity: 0 }, sk), hand);

      // ── pantallas ──────────────────────────────────────────────
      const ico = (p, x, y, s) => { const b = CINE.box(p, { left: x + "px", top: y + "px", width: s + "px", height: s + "px", borderRadius: "50%", background: "#10233F" }); shield(b, s * 0.19, s * 0.18, s * 0.62, C.cyan); return b; };

      const stamp = (p, y, sz = 54) => T(p, "", M, y, { width: CW + "px", height: "130px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.5)", textAlign: "center", font: disp(sz), lineHeight: "114px", whiteSpace: "nowrap", display: "none" });
      // el mensaje (de la parte 2) y, al final, el nuevo
      const ms = layer("mensaje", "#05070C"); HR.push(status(ms));
      CINE.box(ms, { left: "0", top: "100px", width: SW + "px", height: "170px", borderBottom: "2px solid rgba(255,255,255,0.08)" });
      T(ms, "‹", M, 130, { color: C.cyan, font: disp(70, 700) });
      center(ms, "+1 (809) 555-0142", 135, { color: C.light, font: mono(36, 800) });
      center(ms, "Número desconocido", 190, { color: C.red, font: mono(26, 700) });
      const bub = (y, txt) => { const b = CINE.box(ms, { left: M + "px", top: y + "px", width: CW - 64 + "px", borderRadius: "40px 40px 40px 10px", background: "#1C2433", padding: "40px 44px", boxShadow: `0 0 60px ${lib.rgba(C.red, 0.25)}` });
        T(b, txt, 0, 0, { position: "relative", color: C.light, font: disp(64, 900), lineHeight: "1.12", letterSpacing: "-1px" }); return b; };
      E.bub1 = bub(330, "Sabemos que llamaste al banco."); T(ms, "6:48 p. m.", M + 8, 640, { color: C.grey, font: mono(26, 600) });
      E.sinResp = center(ms, "Sin responder", 700, { color: C.grey, font: mono(28, 700), letterSpacing: "2px" });
      E.typing = T(ms, "● ● ●", M, 760, { width: "200px", height: "100px", borderRadius: "40px", background: "#1C2433", color: C.grey, textAlign: "center", font: mono(30, 800), lineHeight: "100px" });
      E.bub2 = bub(740, "Gracias por esperar."); E.bub2t = T(ms, "7:47 p. m.", M + 8, 960, { color: C.red, font: mono(26, 700) });
      // opción B: esperar al banco
      const es = layer("espera", "linear-gradient(180deg,#0A1628 0%,#04080F 70%)"); HR.push(status(es));
      pill(es, SW / 2 - 150, 110, 300, C.cyan, "OPCIÓN B", 30);
      center(es, "ESPERAR", 200, { color: C.light, font: disp(92), letterSpacing: "-2px" });
      center(es, "AL BANCO", 300, { color: C.cyan, font: disp(92), letterSpacing: "-2px" });
      const opt = (y, a, b) => { const c = card(es, y, 170, C.grey); T(c, a, 34, 26, { color: C.light, font: disp(44, 800) }); T(c, b, 34, 94, { color: C.grey, font: mono(28, 700) }); return c; };
      E.es1 = opt(470, "Bloquear mi línea", "✕ no lo hice"); E.es2 = opt(670, "Responder el mensaje", "✕ no respondí");
      // en llamada (primera: operadora · segunda: otra persona)
      const cl = layer("call", "linear-gradient(180deg,#081A26 0%,#04080F 70%)"); HR.push(status(cl));
      center(cl, "TU BANCO", 130, { color: C.light, font: disp(72), letterSpacing: "-1px" });
      center(cl, "✓ Línea oficial · Servicio al cliente", 228, { color: C.green, font: disp(32, 800), whiteSpace: "nowrap" });
      E.clTimer = center(cl, "00:00", 282, { color: C.green, font: mono(40, 700) });
      E.wave = CINE.box(cl, { left: "72px", top: "350px", width: "600px", height: "220px" }); E.bars = [];
      for (let i = 0; i < 24; i++) E.bars.push(CINE.box(E.wave, { left: i * 25 + "px", top: "110px", width: "14px", height: "10px", borderRadius: "7px", background: C.green }));
      E.waveLbl = center(cl, "Operadora", 580, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" });
      E.c1 = card(cl, 650, 150, C.cyan); T(E.c1, "✓ Investigación abierta", 34, 48, { color: C.green, font: disp(42, 800) });
      E.c2 = card(cl, 820, 150, C.accent); T(E.c2, "NÚMERO DE CASO", 34, 22, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" }); T(E.c2, "#7741-09", 34, 60, { color: C.accent, font: mono(56, 800) });
      E.c3 = card(cl, 650, 300, C.accent); T(E.c3, "INDICACIÓN DEL BANCO", 34, 26, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" });
      T(E.c3, "No contestes números desconocidos hasta mañana", 34, 76, { width: CW - 68 + "px", color: C.light, font: disp(46, 900), lineHeight: "1.12" });
      E.clStamp = stamp(cl, 1000, 58);
      // llamada terminada
      const cg = layer("colgada", "linear-gradient(180deg,#081A26 0%,#04080F 70%)"); HR.push(status(cg));
      center(cg, "Llamada finalizada", 160, { color: C.grey, font: mono(34, 800), letterSpacing: "2px" });
      ico(cg, SW / 2 - 90, 260, 180);
      center(cg, "TU BANCO", 480, { color: C.light, font: disp(84), letterSpacing: "-1px" });
      center(cg, "Servicio al cliente · caso #7741-09", 590, { color: C.grey, font: mono(30, 700) });
      center(cg, "04:57", 660, { color: C.green, font: mono(64, 800) });
      // pantalla bloqueada: la hora, y las notificaciones
      const rl = layer("reloj", "radial-gradient(80% 60% at 50% 30%, #12223D 0%, #04070D 75%)");
      E.rlH = center(rl, "7:20", 190, { color: C.light, font: disp(210, 800), letterSpacing: "-6px" });
      E.rlD = center(rl, "miércoles", 430, { color: C.grey, font: disp(44, 700) });
      E.rlN = CINE.box(rl, { left: M + "px", top: "560px", width: CW + "px", height: "200px", borderRadius: "36px", background: "rgba(30,40,60,0.92)", boxShadow: "0 10px 40px rgba(0,0,0,0.6)" });
      E.rlIco = T(E.rlN, "✉", 28, 50, { width: "100px", height: "100px", borderRadius: "24px", background: C.blue, color: "#fff", textAlign: "center", font: disp(60, 800), lineHeight: "100px" });
      E.rlA = T(E.rlN, "Correo · TU BANCO", 152, 34, { width: CW - 180 + "px", color: C.grey, font: mono(24, 700), whiteSpace: "nowrap" });
      E.rlB = T(E.rlN, "", 152, 74, { width: CW - 180 + "px", color: C.light, font: disp(36, 800), lineHeight: "1.15" });
      E.rlM = center(rl, "EL MISMO NÚMERO", 800, { color: C.red, font: disp(54, 900) });
      // el correo
      const co = layer("correo", "linear-gradient(180deg,#121A28 0%,#080C14 80%)");
      E.coH = status(co); HR.push(E.coH);
      T(co, "‹ Bandeja", M, 110, { color: C.blue, font: disp(36, 700) });
      CINE.box(co, { left: M + "px", top: "200px", width: "110px", height: "110px", borderRadius: "50%", background: "#10233F" });
      shield(co, M + 22, 220, 66, C.cyan);
      T(co, "TU BANCO", M + 136, 206, { color: C.light, font: disp(42, 900) });
      T(co, "notificaciones · 7:20 p. m.", M + 136, 262, { color: C.grey, font: mono(26, 600) });
      T(co, "Su recuperación de cuenta fue aprobada", M, 360, { width: CW + "px", color: C.light, font: disp(58, 900), lineHeight: "1.1", letterSpacing: "-1px" });
      T(co, "Hemos confirmado su solicitud. Ya puede ingresar con sus nuevas credenciales.", M, 540, { width: CW + "px", color: C.grey, font: disp(36, 600), lineHeight: "1.35" });
      CINE.box(co, { left: M + "px", top: "720px", width: CW + "px", height: "4px", background: "rgba(255,255,255,0.1)" });
      E.coSt = stamp(co, 800, 50);
      // la aplicación: entrar
      const ap = layer("app", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)"); HR.push(status(ap));
      ico(ap, SW / 2 - 90, 170, 180);
      center(ap, "TU BANCO", 380, { color: C.light, font: disp(76), letterSpacing: "-1px" });
      const fld = (y, a, b) => { const f = card(ap, y, 130, C.grey); T(f, a, 34, 16, { color: C.grey, font: mono(24, 700) }); return T(f, b, 34, 54, { color: C.light, font: mono(40, 700) }); };
      fld(520, "USUARIO", "j••••@••••");  E.apPw = fld(680, "CONTRASEÑA", "••••••••••");
      E.apBtn = T(ap, "Ingresar", M, 860, { width: CW + "px", height: "120px", borderRadius: "60px", background: C.blue, color: "#fff", textAlign: "center", font: disp(46, 800), lineHeight: "120px" });
      E.apErr = center(ap, "No pudimos iniciar sesión", 1010, { color: C.red, font: disp(40, 800) });
      // la contraseña cambió
      const cv = layer("clave", "linear-gradient(180deg,#3A0710 0%,#12030A 70%)"); HR.push(status(cv));
      lock(cv, SW / 2 - 100, 150, 200, C.red);
      center(cv, "CONTRASEÑA", 400, { color: C.light, font: disp(84), letterSpacing: "-2px" });
      center(cv, "CAMBIADA", 490, { color: C.red, font: disp(84), letterSpacing: "-2px" });
      E.cvC = card(cv, 640, 230, C.red);
      T(E.cvC, "Último cambio", 34, 30, { color: C.grey, font: mono(28, 700) }); T(E.cvC, "hace 3 minutos", 34, 76, { color: C.light, font: disp(52, 900) });
      T(E.cvC, "Dispositivo: desconocido", 34, 158, { color: C.red, font: mono(28, 700) });
      // llamo otra vez al número oficial
      const sa = layer("saliente", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)"); HR.push(status(sa));
      center(sa, "OTRA VEZ AL BANCO", 170, { color: C.light, font: disp(62), letterSpacing: "-1px", whiteSpace: "nowrap" });
      E.saRing = CINE.box(sa, { left: SW / 2 - 110 + "px", top: "300px", width: "220px", height: "220px", borderRadius: "50%", border: `3px solid ${lib.rgba(C.green, 0.6)}` });
      ico(sa, SW / 2 - 90, 320, 180);
      center(sa, "TU BANCO", 550, { color: C.light, font: disp(76), letterSpacing: "-1px" });
      center(sa, "✓ Número oficial", 650, { color: C.green, font: disp(40, 800) });
      center(sa, "+1 (809) 555-0100", 714, { color: C.grey, font: mono(34, 600) });
      E.saDots = center(sa, "Llamando", 800, { color: C.grey, font: mono(34, 700) });
      // historial de llamadas: ¿con quién hablé?
      const hi = layer("historial", "#05070C"); HR.push(status(hi));
      T(hi, "Recientes", M, 120, { color: C.light, font: disp(64, 900) });
      const row = (y, a, b, c, col) => { const r = CINE.box(hi, { left: M + "px", top: y + "px", width: CW + "px", height: "150px", borderBottom: "2px solid rgba(255,255,255,0.08)" });
        T(r, a, 0, 22, { color: col, font: disp(42, 800), whiteSpace: "nowrap" }); T(r, b, 0, 84, { color: C.grey, font: mono(26, 600) }); T(r, c, CW - 190, 50, { width: "190px", textAlign: "right", color: C.grey, font: mono(28, 700) }); return r; };
      row(250, "TU BANCO", "Servicio al cliente · 2:41", "7:44 p. m.", C.light);
      E.hiQ = row(400, "TU BANCO", "Servicio al cliente · 4:57", "6:50 p. m.", C.light);
      row(550, "+1 (809) 555-0142", "Seguridad · Fraude · 2:51", "6:42 p. m.", C.red);
      E.hiMark = center(hi, "¿CON QUIÉN HABLÉ?", 760, { color: C.accent, font: disp(58, 900) });
      // inserto 1: reviso mis cuentas (todo en orden)
      const sd = layer("saldo", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)"); HR.push(status(sd));
      ico(sd, M, 130, 110); T(sd, "TU BANCO", M + 136, 140, { color: C.light, font: disp(46, 900) }); T(sd, "Mis cuentas", M + 136, 196, { color: C.grey, font: mono(26, 700) });
      const acc = (y, a, b) => { const c = card(sd, y, 150, C.grey); T(c, a, 34, 26, { color: C.light, font: disp(40, 800), whiteSpace: "nowrap" });
        T(c, b, 34, 86, { color: C.grey, font: mono(26, 700) }); T(c, "✓", CW - 100, 36, { width: "60px", textAlign: "center", color: C.green, font: disp(60, 900) }); return c; };
      E.sd1 = acc(330, "Cuenta de ahorros", "••4821 · sin movimientos"); E.sd2 = acc(510, "Cuenta corriente", "••1093 · sin movimientos"); E.sd3 = acc(690, "Tarjeta de crédito", "••7710 · sin movimientos");
      E.sdOk = pill(sd, M, 900, CW, C.green, "✓ TODO EN ORDEN", 34); E.sdOk.style.height = "90px"; E.sdOk.style.lineHeight = "86px"; E.sdOk.style.borderRadius = "45px";
      // inserto 2: el código de recuperación va a otro correo
      const cd = layer("codigo", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)"); HR.push(status(cd));
      lock(cd, SW / 2 - 70, 130, 140, C.cyan);
      center(cd, "RECUPERAR ACCESO", 300, { color: C.light, font: disp(60), letterSpacing: "-1px", whiteSpace: "nowrap" });
      E.cdBtn = T(cd, "Enviar código a mi correo", M, 420, { width: CW + "px", height: "120px", borderRadius: "60px", background: C.blue, color: "#fff", textAlign: "center", font: disp(40, 800), lineHeight: "120px", whiteSpace: "nowrap" });
      E.cdWait = center(cd, "", 590, { color: C.grey, font: mono(32, 700) });
      E.cdC = card(cd, 670, 210, C.red); T(E.cdC, "CÓDIGO ENVIADO A", 34, 28, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" });
      T(E.cdC, "m•••••@•••••.com", 34, 76, { color: C.red, font: mono(52, 800), whiteSpace: "nowrap" }); T(E.cdC, "Correo no reconocido", 34, 150, { color: C.grey, font: mono(26, 700) });
      E.cdSt = stamp(cd, 940, 50);
      // inserto 3: el banco no tiene registro de mi llamada (en la llamada con la otra persona)
      E.c4 = card(cl, 650, 220, C.cyan); E.c4a = T(E.c4, "", 34, 28, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" });
      E.c4b = T(E.c4, "", 34, 80, { width: CW - 68 + "px", color: C.light, font: disp(46, 900), lineHeight: "1.12" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "tel" ? "block" : "none";
      if (sh[2] !== "tel") return;
      const sc = sh[3], ck = sh[4], [s0, s1, fx, fy, px, py, rot] = CAM[ck], tn = CINE.tc(t), ins = CINE.INS, u = lib.P(tn, sh[0], sh[1] - sh[0]);
      const s = s0 + (s1 - s0) * lib.ease.inOutCubic(u);
      const ra = CINE.alertK(t);
      const hk = ck === "mesa" || ck === "fija" ? 0 : (ck === "sacude" ? 2.2 : 1) * (1 + ra * 2);
      let jx = (Math.sin(tn * 1.7) * 4 + Math.sin(tn * 5.3) * 1.5) * hk, jy = (Math.cos(tn * 1.3) * 4 + Math.sin(tn * 4.1) * 1.2) * hk, jr = Math.sin(tn * 0.9) * 0.4 * hk;
      if (sc === "aviso" && t >= 63.7 && ((t - 63.7) % 1.0) < 0.45) { jx += Math.sin(t * 160) * 6; jr += Math.sin(t * 140) * 0.6; }   // vibra
      cam.style.transformOrigin = `${fx}px ${fy}px`;
      cam.style.transform = `translate(${(px - fx + jx).toFixed(1)}px,${(py - fy + jy).toFixed(1)}px) scale(${s.toFixed(4)}) rotate(${(rot + jr).toFixed(2)}deg)`;
      table.style.display = ck === "mesa" ? "block" : "none";
      hand.style.display = ck === "mesa" ? "none" : "block";
      hook.style.display = ck === "mesa" ? "block" : "none";
      if (ck === "mesa") { hookA.style.opacity = lib.P(t, 0.3, 0.2).toFixed(2); hookB.style.opacity = lib.P(t, 2.0, 0.2).toFixed(2);
        hookB.style.transform = `translateX(${(t > 2.0 && t < 2.3 ? Math.sin(t * 90) * 10 : 0).toFixed(1)}px)`; }
      const redScreen = ["clave"].includes(sc) || (sc === "codigo" && tn >= 60.1) || (sc === "registro" && tn >= 83.6) || (sc === "aviso" && t >= 64.7) || sc === "noexiste" && t >= 56.7 || sc === "correo" && t >= 38.0 || sc === "mensaje" && t >= 67.3;
      glowRed.style.opacity = Math.max(ra * (0.65 + 0.35 * Math.sin(tn * 22)), redScreen ? 0.4 + 0.1 * Math.sin(tn * 6) : 0).toFixed(3);
      glowBlue.style.opacity = redScreen ? 0.2 : (0.85 + 0.1 * Math.sin(tn * 2.3)).toFixed(3);
      phone.style.boxShadow = `0 40px 120px rgba(0,0,0,0.8), 0 0 ${(80 + ra * 80).toFixed(0)}px ${lib.rgba(redScreen || ra > 0.1 ? C.red : C.blue, 0.25 + ra * 0.3)}`;
      const key = { caso: "call", consejo: "call", caso2: "call", noexiste: "call", registro: "call", aviso: "reloj" }[sc] || sc;
      for (const n in L) L[n].style.display = n === key ? "block" : "none";
      const hh = CINE.hora(t); HR.forEach((n) => (n.textContent = hh));
      if (key === "mensaje") { const fin = t >= 66.0;
        E.sinResp.style.display = fin ? "none" : "block"; E.typing.style.display = fin && t >= 66.4 && t < 67.37 ? "block" : "none"; E.typing.style.opacity = (0.5 + 0.5 * Math.sin(t * 9)).toFixed(2);
        if (fin) { pop(E.bub2, t, 67.37, 0.3); pop(E.bub2t, t, 67.6); } else { E.bub2.style.display = E.bub2t.style.display = "none"; } }
      if (key === "espera") { pop(E.es1, t, 10.2); pop(E.es2, t, 11.9); }
      if (key === "call") {
        const second = sc === "caso2" || sc === "noexiste" || sc === "registro", rg = sc === "registro";
        E.clTimer.textContent = CINE.mmss(rg ? Math.floor((58.4 - 48.6 + ins.lt) * 1.3) : CINE.callSecs(t)); E.waveLbl.textContent = second ? "Operador · otra persona" : "Operadora";
        const talk = rg ? tn >= 81.16 && tn < 84.89 : (t >= 20.74 && t < 25.32) || (t >= 54.73 && t < 58.23), f = Math.floor(tn * 20);
        E.bars.forEach((b, i) => { const h = 10 + (talk ? (0.25 + 0.75 * lib.hash(i, f)) * 180 * (0.6 + 0.4 * Math.sin(i * 0.5 + t * 3)) : 4 * lib.hash(i, f));
          b.style.height = h.toFixed(0) + "px"; b.style.top = (110 - h / 2).toFixed(0) + "px"; b.style.background = (sc === "noexiste" && t >= 56.7) || (rg && tn >= 83.6) ? C.red : C.green; });
        [E.c1, E.c2, E.c3, E.c4, E.clStamp].forEach((n) => (n.style.display = "none")); E.c2.style.opacity = 1; E.clStamp.style.top = "1000px";
        if (rg) { const res = tn >= 82.6; E.c4.style.borderColor = res ? C.red : lib.rgba(C.cyan, 0.85);
          E.c4a.textContent = res ? "LLAMADAS REGISTRADAS HOY" : "REVISANDO EL SISTEMA";
          E.c4b.textContent = res ? "0 llamadas con usted" : "Buscando llamada de las 6:50" + ".".repeat(1 + Math.floor(tn * 2) % 3);
          E.c4b.style.color = res ? C.red : C.light; pop(E.c4, tn, 78.1);
          fit(E.clStamp, "SIN REGISTRO", 58); pop(E.clStamp, tn, 83.6, 0.25); E.clStamp.style.top = "900px";
          if (tn >= 83.6) E.clStamp.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(tn, 83.6, 0.25))).toFixed(3)})`; }
        if (sc === "caso") { pop(E.c1, t, 15.5); pop(E.c2, t, 17.3); }
        if (sc === "consejo") pop(E.c3, t, 21.8);
        if (sc === "caso2") pop(E.c2, t, 52.0);
        if (sc === "noexiste") { E.c2.style.display = "block"; E.c2.style.opacity = t >= 56.7 ? 0.35 : 1; fit(E.clStamp, "CASO INEXISTENTE", 58); pop(E.clStamp, t, 56.7, 0.25);
          if (t >= 56.7) E.clStamp.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(t, 56.7, 0.25))).toFixed(3)})`; }
        E.waveLbl.style.color = talk ? C.light : C.grey;
      }
      if (key === "reloj") { const av = sc === "aviso";
        E.rlH.textContent = av ? "7:47" : hh;
        E.rlIco.textContent = av ? "💬" : "✉"; E.rlIco.style.background = av ? C.red : C.blue;
        E.rlA.textContent = av ? "+1 (809) 555-0142" : "Correo · TU BANCO"; E.rlB.textContent = av ? "Nuevo mensaje" : "Su recuperación de cuenta fue aprobada";
        pop(E.rlN, t, av ? 64.7 : ins ? 999 : 33.4, 0.45); E.rlM.style.display = av && t >= 65.8 ? "block" : "none"; }
      if (key === "correo") { fit(E.coSt, "YO NO APROBÉ NADA", 58); pop(E.coSt, t, 38.0, 0.25); if (t >= 38.0) E.coSt.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(t, 38.0, 0.25))).toFixed(3)})`; }
      if (key === "app") { const go = t >= 40.8, err = t >= 42.2;
        E.apBtn.textContent = err ? "Ingresar" : go ? "Ingresando" + ".".repeat(1 + Math.floor(t * 3) % 3) : "Ingresar";
        E.apBtn.style.background = err ? "#3A4A60" : C.blue; pop(E.apErr, t, 42.2, 0.25);
        if (err) E.apErr.style.transform += ` translateX(${(t < 42.6 ? Math.sin(t * 80) * 10 : 0).toFixed(1)}px)`; }
      if (key === "clave") pop(E.cvC, t, 44.6);
      if (key === "saliente") { const p = (t * 1.1) % 1; E.saRing.style.transform = `scale(${(1 + p * 0.5).toFixed(3)})`; E.saRing.style.opacity = (1 - p).toFixed(2);
        E.saDots.textContent = "Llamando" + ".".repeat(1 + Math.floor(t * 2) % 3); }
      if (key === "saldo") { pop(E.sd1, tn, 34.6); pop(E.sd2, tn, 35.9); pop(E.sd3, tn, 36.5); pop(E.sdOk, tn, 37.4, 0.4); }
      if (key === "codigo") { const sent = tn >= 55.0, waiting = tn >= 56.0 && tn < 58.8;
        E.cdBtn.textContent = sent ? "Código enviado" : "Enviar código a mi correo"; E.cdBtn.style.background = sent ? "#3A4A60" : C.blue;
        E.cdBtn.style.transform = tn >= 54.9 && tn < 55.1 ? "scale(0.96)" : "none";
        E.cdWait.textContent = waiting ? "Esperando el código" + ".".repeat(1 + Math.floor(tn * 2) % 3) : tn >= 58.8 ? "No me llegó a mí" : "";
        E.cdWait.style.color = tn >= 58.8 ? C.red : C.grey;
        pop(E.cdC, tn, 58.8); fit(E.cdSt, "ESE CORREO NO ES MÍO", 54); pop(E.cdSt, tn, 60.1, 0.25);
        if (tn >= 60.1) E.cdSt.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(tn, 60.1, 0.25))).toFixed(3)})`; }
      if (key === "historial") { E.hiQ.style.background = t >= 60.2 ? lib.rgba(C.accent, 0.10 + 0.06 * Math.sin(t * 6)) : "none"; pop(E.hiMark, t, 60.6); }
    } });
})();
