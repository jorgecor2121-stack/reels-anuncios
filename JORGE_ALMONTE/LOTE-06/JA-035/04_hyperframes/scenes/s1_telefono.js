// Parte 2 · primera persona: llamo al número oficial; todas las pantallas son de un banco ficticio (sin logos reales)
(function () {
  const { lib, C, FONT, W, H } = REEL;
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const SW = 744, SH = 1564;                         // pantalla (origen en la página: 168, 248)
  // cámara: [escala inicial, final, foco x, foco y (mundo), destino x, y (página), giro]
  const CAM = { mesa: [0.55, 0.58, 540, 1030, 540, 1180, -7], mano: [1.0, 1.03, 540, 960, 540, 960, 0], cerca: [1.06, 1.13, 540, 800, 540, 830, 0],
    sacude: [1.02, 1.06, 540, 900, 540, 900, 0], boton: [1.0, 1.3, 540, 1203, 540, 1000, 0], empuje: [1.0, 1.15, 540, 760, 540, 790, 0],
    numero: [1.3, 1.42, 540, 905, 540, 860, 0], fija: [1.04, 1.04, 540, 860, 540, 880, 0] };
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
      hookA = T(hook, "UNA LLAMADA.", 0, 0, { width: "864px", textAlign: "center", color: C.light, font: disp(104), letterSpacing: "-2px", whiteSpace: "nowrap" });
      hookB = T(hook, "TU CUENTA EN PELIGRO", 0, 140, { width: "864px", textAlign: "center", color: C.red, font: disp(62), letterSpacing: "-1px", whiteSpace: "nowrap", textShadow: `0 0 40px ${lib.rgba(C.red, 0.55)}` });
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
      const ico = (p, x, y, s) => { const b = CINE.box(p, { left: x + "px", top: y + "px", width: s + "px", height: s + "px", borderRadius: "50%", background: "#10233F" }); shield(b, s * 0.19, s * 0.18, s * 0.62, C.cyan); return b; };
      // llamada recién terminada (la de la parte 1)
      const fi = layer("finalizada", "linear-gradient(180deg,#1A0710 0%,#05060B 70%)");
      E.fiHora = status(fi);
      center(fi, "Llamada finalizada", 160, { color: C.red, font: mono(34, 800), letterSpacing: "2px" });
      center(fi, "TU BANCO", 300, { color: C.light, font: disp(84), letterSpacing: "-1px" });
      center(fi, "Seguridad · Fraude", 410, { color: C.grey, font: disp(40, 700) });
      center(fi, "+1 (809) 555-0142", 474, { color: C.grey, font: mono(34, 600) });
      center(fi, "02:51", 560, { color: C.red, font: mono(64, 800) });
      // marcar el número oficial (el de la tarjeta)
      const tk = layer("teclado", "linear-gradient(180deg,#0A1628 0%,#04080F 70%)");
      E.tkHora = status(tk);
      pill(tk, SW / 2 - 150, 110, 300, C.accent, "OPCIÓN C", 30);
      center(tk, "Número oficial · detrás de mi tarjeta", 200, { color: C.grey, font: mono(26, 700) });
      E.tkNum = center(tk, "", 250, { color: C.light, font: mono(66, 800), letterSpacing: "1px", whiteSpace: "nowrap" });
      E.keys = {};
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].forEach((k, i) => { const x = 112 + (i % 3) * 200, y = 400 + Math.floor(i / 3) * 170;
        E.keys[k] = T(tk, k, x, y, { width: "120px", height: "120px", borderRadius: "50%", background: "rgba(255,255,255,0.10)", color: C.light, textAlign: "center", font: disp(56, 700), lineHeight: "120px" }); });
      // llamada saliente al número oficial
      const sa = layer("saliente", "linear-gradient(180deg,#0B1A30 0%,#050A14 70%)");
      E.saHora = status(sa);
      pill(sa, SW / 2 - 150, 110, 300, C.accent, "OPCIÓN C", 30);
      center(sa, "LLAMANDO AL BANCO", 200, { color: C.light, font: disp(62), letterSpacing: "-1px", whiteSpace: "nowrap" });
      E.saRing = CINE.box(sa, { left: SW / 2 - 110 + "px", top: "330px", width: "220px", height: "220px", borderRadius: "50%", border: `3px solid ${lib.rgba(C.green, 0.6)}` });
      ico(sa, SW / 2 - 90, 350, 180);
      center(sa, "TU BANCO", 580, { color: C.light, font: disp(76), letterSpacing: "-1px" });
      center(sa, "✓ Número oficial", 680, { color: C.green, font: disp(40, 800) });
      center(sa, "+1 (809) 555-0100", 744, { color: C.grey, font: mono(34, 600) });
      E.saDots = center(sa, "Llamando", 830, { color: C.grey, font: mono(34, 700) });
      circleBtn(sa, SW / 2 - 75, 900, 150, C.red, "");
      // en llamada con el banco de verdad (verificación, silencio, respuestas)
      const cl = layer("call", "linear-gradient(180deg,#081A26 0%,#04080F 70%)");
      E.clHora = status(cl);
      center(cl, "TU BANCO", 130, { color: C.light, font: disp(72), letterSpacing: "-1px" });
      center(cl, "✓ Línea oficial · Servicio al cliente", 228, { color: C.green, font: disp(32, 800), whiteSpace: "nowrap" });
      E.clTimer = center(cl, "00:00", 282, { color: C.green, font: mono(40, 700) });
      E.wave = CINE.box(cl, { left: "72px", top: "350px", width: "600px", height: "220px" }); E.bars = [];
      for (let i = 0; i < 24; i++) E.bars.push(CINE.box(E.wave, { left: i * 25 + "px", top: "110px", width: "14px", height: "10px", borderRadius: "7px", background: C.green }));
      E.waveLbl = center(cl, "Operadora", 580, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" });
      const vc = (y, col) => card(cl, y, 150, col);
      E.v1 = vc(650, C.cyan); E.v1a = T(E.v1, "Verificando identidad…", 34, 48, { color: C.light, font: disp(42, 800) });
      E.v2 = vc(820, C.accent); T(E.v2, "REPORTE", 34, 22, { color: C.grey, font: mono(26, 700), letterSpacing: "2px" }); T(E.v2, "Llamada sospechosa · 6:42", 34, 64, { color: C.light, font: disp(42, 800), whiteSpace: "nowrap" });
      E.v3 = vc(650, C.red); T(E.v3, "TRANSFERENCIA −RD$85,000", 34, 22, { color: C.red, font: mono(28, 800) }); T(E.v3, "En revisión…", 34, 66, { color: C.light, font: disp(44, 800) });
      E.sil = center(cl, "· · ·", 840, { color: C.grey, font: mono(80, 800) });
      E.stamp = T(cl, "", SW / 2 - 320, 860, { width: "640px", height: "130px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.45)", textAlign: "center", font: disp(54), lineHeight: "114px", whiteSpace: "nowrap" });
      E.hang = circleBtn(cl, SW / 2 - 75, 1080, 150, C.red, ""); E.hang.style.display = "none";
      // solicitud de acceso desde un dispositivo nuevo
      const dv = layer("dispositivo", "linear-gradient(180deg,#3A0710 0%,#12030A 70%)");
      E.dvHora = status(dv);
      warn(dv, SW / 2 - 90, 140, 180, C.red);
      center(dv, "DISPOSITIVO", 350, { color: C.light, font: disp(84), letterSpacing: "-2px" });
      center(dv, "NUEVO", 440, { color: C.red, font: disp(84), letterSpacing: "-2px" });
      E.dvC = card(dv, 580, 270, C.red);
      T(E.dvC, "Solicitud de acceso", 34, 30, { color: C.light, font: disp(44, 800) });
      [["Dispositivo", "desconocido"], ["Hora", "6:47 p. m."]].forEach(([k, v], i) => {
        T(E.dvC, k, 34, 112 + i * 64, { color: C.grey, font: mono(30, 600) }); T(E.dvC, v, 0, 112 + i * 64, { width: SW - 120 + "px", textAlign: "right", color: C.red, font: mono(30, 800) }); });
      E.dvS = T(dv, "ACCESO SOSPECHOSO", SW / 2 - 320, 900, { width: "640px", height: "130px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.4)", textAlign: "center", font: disp(56), lineHeight: "114px", whiteSpace: "nowrap" });
      // mis dispositivos: yo no cambié de teléfono
      const mi = layer("mio", "#060C18");
      E.miHora = status(mi);
      T(mi, "Mis dispositivos", 56, 130, { color: C.light, font: disp(56, 800) });
      const dvc = (y, col, a, b, c) => { const k = card(mi, y, 170, col); T(k, a, 34, 30, { color: C.light, font: disp(42, 800), whiteSpace: "nowrap" }); T(k, b, 34, 96, { color: c, font: mono(28, 700) }); return k; };
      dvc(240, C.green, "📱 Este teléfono", "✓ el mío · desde 2024", C.green);
      E.miNew = dvc(440, C.red, "❓ Dispositivo nuevo", "✕ no lo reconozco", C.red);
      E.miBtn = T(mi, "BLOQUEAR TODO", 70, 700, { width: SW - 140 + "px", height: "120px", borderRadius: "60px", background: C.red, color: "#fff", textAlign: "center", font: disp(52), lineHeight: "120px" });
      // acceso suspendido (alivio)
      const su = layer("suspendido", "radial-gradient(80% 55% at 50% 35%, #0E2A44 0%, #04070C 75%)");
      E.suHora = status(su);
      lock(su, SW / 2 - 100, 160, 200, C.cyan);
      center(su, "Acceso", 400, { color: C.light, font: disp(88), letterSpacing: "-2px" });
      center(su, "suspendido", 496, { color: C.cyan, font: disp(88), letterSpacing: "-2px" });
      center(su, "temporalmente", 600, { color: C.grey, font: disp(44, 700) });
      E.suC = card(su, 720, 170, C.cyan);
      T(E.suC, "Por tu seguridad, nadie puede", 0, 34, { width: SW - 80 + "px", textAlign: "center", color: C.light, font: disp(36, 700) });
      T(E.suC, "entrar a tu cuenta ahora.", 0, 88, { width: SW - 80 + "px", textAlign: "center", color: C.light, font: disp(36, 700) });
      // la notificación de recuperación
      E.notif = CINE.box(su, { left: "28px", top: "110px", width: SW - 56 + "px", height: "200px", borderRadius: "34px", background: "rgba(22,30,46,0.97)", border: `3px solid ${C.red}`, boxShadow: "0 20px 60px rgba(0,0,0,0.7)" });
      ico(E.notif, 26, 46, 100);
      T(E.notif, "TU BANCO · ahora", 150, 34, { color: C.grey, font: mono(26, 700) });
      T(E.notif, "Recuperación de cuenta", 150, 74, { color: C.light, font: disp(40, 800), whiteSpace: "nowrap" });
      T(E.notif, "en proceso", 150, 126, { color: C.red, font: disp(40, 800) });
      E.rec = CINE.box(su, { inset: "0", background: "linear-gradient(180deg,#3A0710 0%,#12030A 75%)" });
      warn(E.rec, SW / 2 - 90, 150, 180, C.red);
      center(E.rec, "RECUPERACIÓN", 370, { color: C.light, font: disp(76), letterSpacing: "-2px" });
      center(E.rec, "DE CUENTA", 452, { color: C.light, font: disp(76), letterSpacing: "-2px" });
      center(E.rec, "EN PROCESO", 534, { color: C.red, font: disp(76), letterSpacing: "-2px" });
      E.recP = pill(E.rec, SW / 2 - 250, 690, 500, C.red, "RECUPERACIÓN SOLICITADA", 28);
      // mi número debajo
      const mn = layer("minumero", "linear-gradient(180deg,#2A0710 0%,#08040A 75%)");
      E.mnHora = status(mn);
      center(mn, "Recuperación de cuenta", 150, { color: C.light, font: disp(50, 800) });
      E.mnSt = center(mn, "Estado: en proceso", 230, { color: C.red, font: mono(32, 800) });
      center(mn, "Número de contacto", 380, { color: C.grey, font: mono(30, 700), letterSpacing: "2px" });
      E.mnBox = T(mn, "+1 (809) •••-••47", 50, 440, { width: SW - 100 + "px", height: "150px", borderRadius: "26px", border: `5px solid ${C.red}`, color: C.light, textAlign: "center", font: mono(62, 800), lineHeight: "140px", whiteSpace: "nowrap" });
      E.mnMio = center(mn, "← es MI número", 620, { color: C.red, font: disp(52, 900) });
      // vuelve a sonar: el mismo número
      const en = layer("entrante", "linear-gradient(180deg,#1A0A12 0%,#050A14 70%)");
      E.enHora = status(en);
      center(en, "llamada entrante…", 150, { color: C.grey, font: mono(30, 600), letterSpacing: "2px" });
      E.enRing = CINE.box(en, { left: SW / 2 - 110 + "px", top: "230px", width: "220px", height: "220px", borderRadius: "50%", border: `3px solid ${lib.rgba(C.red, 0.6)}` });
      ico(en, SW / 2 - 90, 250, 180);
      center(en, "TU BANCO", 480, { color: C.light, font: disp(84), letterSpacing: "-1px" });
      center(en, "Seguridad · Fraude", 590, { color: C.grey, font: disp(40, 700) });
      E.enNum = center(en, "+1 (809) 555-0142", 650, { color: C.grey, font: mono(38, 800) });
      E.enMismo = center(en, "EL MISMO NÚMERO", 720, { color: C.red, font: disp(46, 900) });
      circleBtn(en, 120, 830, 140, C.red, "Rechazar"); E.acc = circleBtn(en, SW - 260, 830, 140, C.green, "Aceptar");
      // el mensaje
      const ms = layer("mensaje", "#05070C");
      E.msHora = status(ms);
      CINE.box(ms, { left: "0", top: "100px", width: SW + "px", height: "170px", borderBottom: "2px solid rgba(255,255,255,0.08)" });
      T(ms, "‹", 40, 130, { color: C.cyan, font: disp(70, 700) });
      center(ms, "+1 (809) 555-0142", 135, { color: C.light, font: mono(36, 800) });
      center(ms, "Número desconocido", 190, { color: C.red, font: mono(26, 700) });
      E.typing = T(ms, "● ● ●", 50, 420, { width: "200px", height: "100px", borderRadius: "40px", background: "#1C2433", color: C.grey, textAlign: "center", font: mono(30, 800), lineHeight: "100px" });
      E.bub = CINE.box(ms, { left: "40px", top: "400px", width: "600px", borderRadius: "40px 40px 40px 10px", background: "#1C2433", padding: "40px 44px", boxShadow: `0 0 60px ${lib.rgba(C.red, 0.25)}` });
      T(E.bub, "Sabemos que llamaste al banco.", 0, 0, { position: "relative", color: C.light, font: disp(66, 900), lineHeight: "1.12", letterSpacing: "-1px" });
      E.bubT = T(ms, "6:48 p. m.", 50, 720, { color: C.grey, font: mono(26, 600) });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "tel" ? "block" : "none";
      if (sh[2] !== "tel") return;
      const sc = sh[3], ck = sh[4], [s0, s1, fx, fy, px, py, rot] = CAM[ck], u = lib.P(t, sh[0], sh[1] - sh[0]);
      const s = s0 + (s1 - s0) * lib.ease.inOutCubic(u);
      const a = CINE.lastAlert(t), ra = t - a >= 0 ? Math.max(0, 1 - (t - a) / 2.2) : 0;
      const hk = ck === "mesa" || ck === "fija" ? 0 : (ck === "sacude" ? 2.2 : 1) * (1 + ra * 2);
      let jx = (Math.sin(t * 1.7) * 4 + Math.sin(t * 5.3) * 1.5) * hk, jy = (Math.cos(t * 1.3) * 4 + Math.sin(t * 4.1) * 1.2) * hk, jr = Math.sin(t * 0.9) * 0.4 * hk;
      if (sc === "entrante" && (t % 1.0) < 0.45) { jx += Math.sin(t * 160) * 6; jr += Math.sin(t * 140) * 0.6; }   // vibra otra vez
      cam.style.transformOrigin = `${fx}px ${fy}px`;
      cam.style.transform = `translate(${(px - fx + jx).toFixed(1)}px,${(py - fy + jy).toFixed(1)}px) scale(${s.toFixed(4)}) rotate(${(rot + jr).toFixed(2)}deg)`;
      table.style.display = ck === "mesa" ? "block" : "none";
      hand.style.display = ck === "mesa" ? "none" : "block";
      hook.style.display = ck === "mesa" ? "block" : "none";
      if (ck === "mesa") { hookA.style.opacity = lib.P(t, 0.3, 0.2).toFixed(2); hookB.style.opacity = lib.P(t, 2.0, 0.2).toFixed(2);
        hookB.style.transform = `translateX(${(t > 2.0 && t < 2.3 ? Math.sin(t * 90) * 10 : 0).toFixed(1)}px)`; }
      const redScreen = ["dispositivo", "minumero", "finalizada"].includes(sc) || (sc === "recuperacion" && t >= 50.8) || (sc === "entrante");
      glowRed.style.opacity = Math.max(ra * (0.65 + 0.35 * Math.sin(t * 22)), redScreen ? 0.4 + 0.1 * Math.sin(t * 6) : 0).toFixed(3);
      glowBlue.style.opacity = redScreen ? 0.2 : (0.85 + 0.1 * Math.sin(t * 2.3)).toFixed(3);
      phone.style.boxShadow = `0 40px 120px rgba(0,0,0,0.8), 0 0 ${(80 + ra * 80).toFixed(0)}px ${lib.rgba(redScreen || ra > 0.1 ? C.red : C.blue, 0.25 + ra * 0.3)}`;
      const key = { oficial: "call", verif: "call", nooficial: "call", silencio: "call", norec: "call", recuperacion: "suspendido" }[sc] || sc;
      for (const n in L) L[n].style.display = n === key ? "block" : "none";
      scr.style.filter = "none";
      const hh = CINE.hora(t);
      [E.fiHora, E.tkHora, E.saHora, E.clHora, E.dvHora, E.miHora, E.suHora, E.mnHora, E.enHora, E.msHora].forEach((n) => (n.textContent = hh));
      if (key === "teclado") {   // marco 1 809 555 0100
        const num = "18095550100", n = Math.min(num.length, Math.max(0, Math.floor((t - 3.6) / 0.27))), typed = num.slice(0, n);
        E.tkNum.textContent = typed.replace(/^(\d)(\d{0,3})(\d{0,3})(\d{0,4}).*/, (m, a, b, c, d) => [a, b, c, d].filter(Boolean).join(" "));
        const last = n > 0 ? num[n - 1] : null, fresh = (t - 3.6) / 0.27 - n < 0.5 && n > 0;
        for (const k in E.keys) E.keys[k].style.background = fresh && k === last ? lib.rgba(C.green, 0.7) : "rgba(255,255,255,0.10)";
      }
      if (key === "saliente") { const p = (t * 1.1) % 1; E.saRing.style.transform = `scale(${(1 + p * 0.5).toFixed(3)})`; E.saRing.style.opacity = (1 - p).toFixed(2);
        E.saDots.textContent = "Llamando" + ".".repeat(1 + Math.floor(t * 2) % 3); }
      if (key === "call") {
        E.clTimer.textContent = CINE.mmss(CINE.callSecs(t));
        const talk = (t >= 22.57 && t < 25.69) || (t >= 35.03 && t < 39.11) || (t >= 62.66 && t < 66.1), f = Math.floor(t * 20);
        E.bars.forEach((b, i) => { const h = 10 + (talk ? (0.25 + 0.75 * lib.hash(i, f)) * 180 * (0.6 + 0.4 * Math.sin(i * 0.5 + t * 3)) : 4 * lib.hash(i, f));
          b.style.height = h.toFixed(0) + "px"; b.style.top = (110 - h / 2).toFixed(0) + "px"; b.style.background = sc === "norec" ? C.red : C.green; });
        [E.v1, E.v2, E.v3, E.sil, E.stamp].forEach((n) => (n.style.display = "none"));
        if (sc === "verif") { pop(E.v1, t, 16.9); E.v1a.textContent = t >= 18.1 ? "✓ Identidad verificada" : "Verificando identidad…"; E.v1a.style.color = t >= 18.1 ? C.green : C.light; pop(E.v2, t, 20.1); }
        if (sc === "nooficial") { E.stamp.textContent = "LLAMADA NO OFICIAL"; pop(E.stamp, t, 24.8, 0.25); if (t >= 24.8) E.stamp.style.transform = `rotate(-6deg) scale(${(1.5 - 0.5 * lib.ease.outExpo(lib.P(t, 24.8, 0.25))).toFixed(3)})`; }
        if (sc === "silencio") { pop(E.v3, t, 29.1); E.sil.style.display = t >= 30.4 && t < 33.0 ? "block" : "none"; E.sil.style.opacity = (0.4 + 0.6 * Math.abs(Math.sin(t * 2))).toFixed(2); }
        if (sc === "norec") { E.stamp.textContent = "SOLICITUD NO RECONOCIDA"; E.stamp.style.fontSize = "46px"; pop(E.stamp, t, 64.8, 0.25); if (t >= 64.8) E.stamp.style.transform = `rotate(-6deg) scale(${(1.5 - 0.5 * lib.ease.outExpo(lib.P(t, 64.8, 0.25))).toFixed(3)})`; }
        else E.stamp.style.fontSize = "54px";
        E.waveLbl.style.color = talk ? C.light : C.grey;
      }
      if (key === "dispositivo") { pop(E.dvC, t, 36.2); pop(E.dvS, t, 38.0, 0.25); if (t >= 38.0) E.dvS.style.transform = `rotate(-6deg) scale(${(1.5 - 0.5 * lib.ease.outExpo(lib.P(t, 38.0, 0.25))).toFixed(3)})`; }
      if (key === "mio") { pop(E.miNew, t, 40.0); pop(E.miBtn, t, 41.6); E.miBtn.style.boxShadow = t >= 42.2 ? `0 0 ${(30 + 20 * Math.sin(t * 10)).toFixed(0)}px ${lib.rgba(C.red, 0.8)}` : "none"; }
      if (key === "suspendido") {
        pop(E.suC, t, 45.2);
        const rec = sc === "recuperacion";
        E.notif.style.display = rec && t >= 49.5 && t < 50.8 ? "block" : "none";
        if (rec) { const k = lib.ease.outBack(lib.P(t, 49.5, 0.45)); E.notif.style.transform = `translateY(${((1 - k) * -300).toFixed(0)}px)`; }
        E.rec.style.display = rec && t >= 50.8 ? "block" : "none";
        if (rec && t >= 50.8) { E.rec.style.opacity = lib.P(t, 50.8, 0.08).toFixed(2); pop(E.recP, t, 52.4); }
      }
      if (key === "minumero") { E.mnBox.style.boxShadow = t >= 55.4 ? `0 0 ${(30 + 30 * Math.sin(t * 8)).toFixed(0)}px ${lib.rgba(C.red, 0.7)}` : "none"; pop(E.mnMio, t, 55.4);
        E.mnSt.style.opacity = Math.floor(t * 2) % 2 ? 1 : 0.5; }
      if (key === "entrante") { const p = (t * 1.2) % 1; E.enRing.style.transform = `scale(${(1 + p * 0.5).toFixed(3)})`; E.enRing.style.opacity = (1 - p).toFixed(2);
        E.enMismo.style.display = t >= 70.5 ? "block" : "none"; E.enNum.style.color = t >= 70.5 ? C.red : C.grey; E.acc.style.transform = `scale(${(1 + 0.06 * Math.sin(t * 8)).toFixed(3)})`; }
      if (key === "mensaje") { E.typing.style.display = t >= 72.5 && t < 74.4 ? "block" : "none"; E.typing.style.opacity = (0.5 + 0.5 * Math.sin(t * 9)).toFixed(2);
        pop(E.bub, t, 74.4, 0.3); pop(E.bubT, t, 74.6); }
    } });
})();
