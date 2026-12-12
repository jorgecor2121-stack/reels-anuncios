// Parte 4 · primera persona: voy en persona al banco (opción A); todas las pantallas son de un banco ficticio (sin logos reales)
(function () {
  const { lib, C, FONT, W, H } = REEL;
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const SW = 744, SH = 1564;                         // pantalla (origen en la página: 168, 248)
  // cámara: [escala inicial, final, foco x, foco y (mundo), destino x, y (página), giro]
  const CAM = { mesa: [0.55, 0.58, 540, 1030, 540, 1180, -7], mano: [1.0, 1.03, 540, 960, 540, 960, 0], cerca: [1.06, 1.13, 540, 800, 540, 830, 0],
    sacude: [1.02, 1.06, 540, 900, 540, 900, 0], boton: [1.0, 1.3, 540, 1203, 540, 1000, 0], empuje: [1.0, 1.15, 540, 760, 540, 790, 0],
    numero: [1.3, 1.42, 540, 905, 540, 860, 0], fija: [1.04, 1.04, 540, 860, 540, 880, 0],
    escritorio: [0.6, 0.64, 540, 1030, 540, 1060, 6], escritorioCerca: [0.86, 0.96, 540, 760, 540, 820, 4] };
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
      // ── pantallas ──────────────────────────────────────────────
      const ico = (p, x, y, s) => { const b = CINE.box(p, { left: x + "px", top: y + "px", width: s + "px", height: s + "px", borderRadius: "50%", background: "#10233F" }); shield(b, s * 0.19, s * 0.18, s * 0.62, C.cyan); return b; };
      const bubble = (p, y, txt, glow) => { const b = CINE.box(p, { left: M + "px", top: y + "px", width: CW - 64 + "px", borderRadius: "40px 40px 40px 10px", background: "#1C2433", padding: "40px 44px", boxShadow: `0 0 60px ${lib.rgba(glow, 0.25)}` });
        T(b, txt, 0, 0, { position: "relative", color: C.light, font: disp(64, 900), lineHeight: "1.12", letterSpacing: "-1px" }); return b; };
      const chatHead = (p) => { CINE.box(p, { left: "0", top: "100px", width: SW + "px", height: "170px", borderBottom: "2px solid rgba(255,255,255,0.08)" });
        T(p, "‹", M, 130, { color: C.cyan, font: disp(70, 700) });
        center(p, "+1 (809) 555-0142", 135, { color: C.light, font: mono(36, 800) }); center(p, "Número desconocido", 190, { color: C.red, font: mono(26, 700) }); };
      // 1) el último mensaje de la parte 3 (mi teléfono, anoche)
      const ms = layer("mensaje", "#05070C"); HR.push(status(ms)); chatHead(ms);
      bubble(ms, 330, "Gracias por esperar.", C.red); T(ms, "7:47 p. m.", M + 8, 540, { color: C.red, font: mono(26, 700) });
      E.msSeen = center(ms, "Visto · no respondí", 620, { color: C.grey, font: mono(28, 700), letterSpacing: "2px" });
      // 2) pantalla bloqueada: la mañana siguiente
      const rl = layer("reloj", "radial-gradient(80% 60% at 50% 30%, #2A3550 0%, #070A12 75%)");
      center(rl, "8:02", 190, { color: C.light, font: disp(210, 800), letterSpacing: "-6px" });
      center(rl, "jueves", 430, { color: C.grey, font: disp(44, 700) });
      E.rlN = CINE.box(rl, { left: M + "px", top: "560px", width: CW + "px", height: "200px", borderRadius: "36px", background: "rgba(30,40,60,0.92)", boxShadow: "0 10px 40px rgba(0,0,0,0.6)" });
      T(E.rlN, "📍", 28, 50, { width: "100px", height: "100px", borderRadius: "24px", background: C.accent, textAlign: "center", font: disp(56, 800), lineHeight: "100px" });
      T(E.rlN, "Mapas · llegaste", 152, 34, { width: CW - 180 + "px", color: C.grey, font: mono(24, 700), whiteSpace: "nowrap" });
      T(E.rlN, "Sucursal Centro · TU BANCO", 152, 74, { width: CW - 180 + "px", color: C.light, font: disp(36, 800), lineHeight: "1.15" });
      E.rlP = pill(rl, M, 820, CW, C.cyan, "OPCIÓN A · EN PERSONA", 30); E.rlP.style.height = "80px"; E.rlP.style.lineHeight = "76px"; E.rlP.style.borderRadius = "40px";
      // 3) el turno
      const tu = layer("turno", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)"); HR.push(status(tu));
      ico(tu, M, 130, 110); T(tu, "TU BANCO", M + 136, 140, { color: C.light, font: disp(46, 900) }); T(tu, "Sucursal Centro · turnos", M + 136, 196, { color: C.grey, font: mono(26, 700) });
      const tk = card(tu, 330, 420, C.accent);
      T(tk, "TU TURNO", 0, 40, { width: CW + "px", textAlign: "center", color: C.grey, font: mono(30, 700), letterSpacing: "4px" });
      E.tuN = T(tk, "A-047", 0, 96, { width: CW + "px", textAlign: "center", color: C.accent, font: disp(170, 900), letterSpacing: "-4px" });
      E.tuS = T(tk, "", 0, 320, { width: CW + "px", textAlign: "center", color: C.light, font: mono(32, 700) });
      E.tuNote = T(tu, "", M, 800, { width: CW + "px", textAlign: "center", color: C.grey, font: mono(28, 700) });
      // 4) me llaman al módulo
      const ll = layer("llamado", "linear-gradient(180deg,#0B2418 0%,#04100A 70%)"); HR.push(status(ll));
      center(ll, "ES TU TURNO", 170, { color: C.green, font: disp(80), letterSpacing: "-2px" });
      center(ll, "A-047", 300, { color: C.light, font: disp(170, 900), letterSpacing: "-4px" });
      E.llM = pill(ll, M, 560, CW, C.green, "→ MÓDULO 3 · EJECUTIVA", 32); E.llM.style.height = "90px"; E.llM.style.lineHeight = "86px"; E.llM.style.borderRadius = "45px";
      // 5) el teléfono de la ejecutiva, sobre su escritorio: va a marcar a seguridad
      const mk = layer("marcar", "#05070C"); HR.push(status(mk));
      center(mk, "Seguridad · Ext. 1200", 170, { color: C.light, font: disp(50, 800) });
      E.mkNum = center(mk, "", 260, { color: C.light, font: mono(80, 700), letterSpacing: "4px" });
      const keys = CINE.box(mk, { left: M + 60 + "px", top: "420px", width: CW - 120 + "px", height: "760px" }); E.keys = {};
      ["1","2","3","4","5","6","7","8","9","*","0","#"].forEach((k, n) => { E.keys[k] = T(keys, k, (n % 3) * 190, Math.floor(n / 3) * 190, { width: "150px", height: "150px", borderRadius: "50%", background: "#1C2433", color: C.light, textAlign: "center", font: disp(64, 700), lineHeight: "150px" }); });
      E.mkCall = circleBtn(mk, SW / 2 - 70, 1210, 140, C.green);
      // 6) su pantalla se ilumina: notificación
      const av = layer("aviso", "radial-gradient(80% 60% at 50% 30%, #2A1018 0%, #070A12 75%)");
      center(av, "8:34", 190, { color: C.light, font: disp(210, 800), letterSpacing: "-6px" });
      E.avN = CINE.box(av, { left: M + "px", top: "560px", width: CW + "px", height: "200px", borderRadius: "36px", background: "rgba(30,40,60,0.92)", boxShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 50px ${lib.rgba(C.red, 0.35)}` });
      T(E.avN, "💬", 28, 50, { width: "100px", height: "100px", borderRadius: "24px", background: C.red, textAlign: "center", font: disp(56, 800), lineHeight: "100px" });
      T(E.avN, "+1 (809) 555-0142", 152, 34, { width: CW - 180 + "px", color: C.grey, font: mono(24, 700), whiteSpace: "nowrap" });
      T(E.avN, "Nuevo mensaje", 152, 74, { width: CW - 180 + "px", color: C.light, font: disp(40, 800) });
      E.avM = center(av, "EL MISMO NÚMERO", 820, { color: C.red, font: disp(58, 900) });
      // 7) el mensaje en su teléfono
      const m2 = layer("mensaje2", "#05070C"); HR.push(status(m2)); chatHead(m2);
      E.m2typ = T(m2, "● ● ●", M, 330, { width: "200px", height: "100px", borderRadius: "40px", background: "#1C2433", color: C.grey, textAlign: "center", font: mono(30, 800), lineHeight: "100px" });
      E.m2b = bubble(m2, 330, "Él no es el dueño de la cuenta.", C.red); E.m2t = T(m2, "8:34 a. m.", M + 8, 640, { color: C.red, font: mono(26, 700) });
      E.m2st = T(m2, "", M, 760, { width: CW + "px", height: "130px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.5)", textAlign: "center", font: disp(54), lineHeight: "114px", whiteSpace: "nowrap" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "tel" ? "block" : "none";
      if (sh[2] !== "tel") return;
      const sc = sh[3], ck = sh[4], [s0, s1, fx, fy, px, py, rot] = CAM[ck], u = lib.P(t, sh[0], sh[1] - sh[0]);
      const s = s0 + (s1 - s0) * lib.ease.inOutCubic(u), ra = CINE.alertK(t), desk = ck.startsWith("escritorio");
      const hk = desk ? 0.15 : (ck === "sacude" ? 2.2 : 1) * (1 + ra * 2);
      let jx = (Math.sin(t * 1.7) * 4 + Math.sin(t * 5.3) * 1.5) * hk, jy = (Math.cos(t * 1.3) * 4 + Math.sin(t * 4.1) * 1.2) * hk, jr = Math.sin(t * 0.9) * 0.4 * hk;
      if (sc === "aviso" && t >= 52.8 && ((t - 52.8) % 0.9) < 0.4) { jx += Math.sin(t * 160) * 7; jr += Math.sin(t * 140) * 0.7; }   // vibra sobre el escritorio
      cam.style.transformOrigin = `${fx}px ${fy}px`;
      cam.style.transform = `translate(${(px - fx + jx).toFixed(1)}px,${(py - fy + jy).toFixed(1)}px) scale(${s.toFixed(4)}) rotate(${(rot + jr).toFixed(2)}deg)`;
      table.style.display = desk ? "block" : "none"; hand.style.display = desk ? "none" : "block"; hook.style.display = "none";
      const redScreen = sc === "aviso" && t >= 52.8 || sc === "mensaje2" || sc === "mensaje";
      glowRed.style.opacity = Math.max(ra * (0.65 + 0.35 * Math.sin(t * 22)), redScreen ? 0.35 + 0.1 * Math.sin(t * 6) : 0).toFixed(3);
      glowBlue.style.opacity = redScreen ? 0.2 : (0.85 + 0.1 * Math.sin(t * 2.3)).toFixed(3);
      phone.style.boxShadow = `0 40px 120px rgba(0,0,0,0.8), 0 0 ${(80 + ra * 80).toFixed(0)}px ${lib.rgba(redScreen || ra > 0.1 ? C.red : C.blue, 0.25 + ra * 0.3)}`;
      for (const n in L) L[n].style.display = n === sc ? "block" : "none";
      const hh = CINE.hora(t); HR.forEach((n) => (n.textContent = hh));
      if (sc === "mensaje") pop(E.msSeen, t, 5.0);
      if (sc === "reloj") { pop(E.rlN, t, 7.6, 0.45); pop(E.rlP, t, 10.56 - 0.9); }
      if (sc === "turno") { const n = t < 14.2 ? 6 : t < 15.1 ? 5 : 4;
        E.tuS.textContent = `Personas antes de ti: ${n}`; E.tuN.style.transform = t >= 13.0 && t < 13.4 ? `scale(${(1.08 - 0.08 * lib.P(t, 13.0, 0.4)).toFixed(3)})` : "none";
        E.tuNote.textContent = t >= 15.1 ? "Todos miran su teléfono…" : ""; }
      if (sc === "llamado") pop(E.llM, t, 19.13);
      if (sc === "marcar") { const num = "1200".slice(0, Math.max(0, Math.min(4, Math.floor((t - 49.2) / 0.5) + 1))); E.mkNum.textContent = num;
        for (const k in E.keys) { const hit = "1200"[num.length - 1] === k && (t - 49.2) % 0.5 < 0.18 && t < 51.2; E.keys[k].style.background = hit ? "#3A4A60" : "#1C2433"; }
        E.mkCall.style.transform = t >= 51.73 ? "scale(0.96)" : "none"; E.mkCall.style.opacity = t >= 51.73 ? 0.5 : 1; }
      if (sc === "aviso") { pop(E.avN, t, 52.8, 0.45); E.avM.style.display = t >= 55.9 ? "block" : "none"; }
      if (sc === "mensaje2") { const on = t >= 57.85; E.m2typ.style.display = on ? "none" : "block"; E.m2typ.style.opacity = (0.5 + 0.5 * Math.sin(t * 9)).toFixed(2);
        if (on) { pop(E.m2b, t, 57.85, 0.3); pop(E.m2t, t, 58.1); } else { E.m2b.style.display = E.m2t.style.display = "none"; }
        fit(E.m2st, "¿Y AHORA QUIÉN LE CREE?", 50); pop(E.m2st, t, 60.0, 0.25);
        if (t >= 60.0) E.m2st.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(t, 60.0, 0.25))).toFixed(3)})`; }
    } });
})();
