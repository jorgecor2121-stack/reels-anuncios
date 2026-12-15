// Capa de datos: notificación, chips, tarjetas «01 · 02 · 03», chat automático y hoja de compartir.
(function () {
  const { lib, C, FONT } = REEL;
  const FD = "Archivo, sans-serif", FMo = "'JetBrains Mono', monospace";
  const box = (p, css, html) => { const n = lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p); if (html != null) n.innerHTML = html; return n; };
  const MONO = (px, col, w = 700) => ({ fontFamily: FONT.mono, fontSize: px + "px", fontWeight: w, letterSpacing: "0.14em", color: col, textTransform: "uppercase" });
  const chip = (p, x, y, txt, col = C.yellow, extra = {}) => box(p, Object.assign({ left: x + "px", top: y + "px", padding: "8px 16px", border: `2px solid ${col}`, borderRadius: "8px", background: "rgba(20,5,8,0.92)", whiteSpace: "nowrap" }, MONO(24, col), extra), `<span style="display:inline-block;width:12px;height:12px;background:${col};margin-right:12px;vertical-align:1px"></span>${txt}`);
  const pill = (p, x, y, txt) => box(p, Object.assign({ left: x + "px", top: y + "px", padding: "8px 22px", background: C.red, borderRadius: "999px", whiteSpace: "nowrap", transform: "translateX(-50%)" }, MONO(26, "#fff", 800)), txt);
  const stamp = (p, x, y, txt, col) => box(p, { left: x + "px", top: y + "px", padding: "10px 22px", border: `5px solid ${col}`, borderRadius: "12px", color: col, font: `900 46px ${FD}`, letterSpacing: "0.02em", whiteSpace: "nowrap", background: "rgba(20,5,8,0.85)", textTransform: "uppercase" }, txt);
  const card = (p, top, h) => box(p, { left: "140px", top: top + "px", width: "800px", height: h + "px", background: "rgba(24,7,11,0.94)", border: "2px solid #5A1D26", borderRadius: "22px", boxShadow: "0 30px 80px rgba(0,0,0,.6)" });
  const els = [];
  const add = (n, tin, tout, rot = 0, from = 40) => { els.push({ n, tin, tout, rot, from }); return n; };

  REEL.scene({ id: "datos", start: 0, end: 29, z: 10,
    mount(root) {
      // ── 0 · la noche: la notificación que nadie contesta
      const nb = add(box(root, { left: "160px", top: "598px", width: "760px", padding: "22px 28px", background: "rgba(250,246,240,0.97)", borderRadius: "28px", boxShadow: "0 24px 60px rgba(0,0,0,.55)" },
        `<div style="display:flex;align-items:center;gap:14px;font:600 24px ${FD};color:#6B5A5D">
           <span style="width:40px;height:40px;border-radius:50%;background:${C.red};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800">C</span>
           Cliente · mensaje directo<span id="nbh" style="margin-left:auto;font-family:${FMo};font-size:22px">10:52 p. m.</span></div>
         <div style="font:800 50px ${FD};color:#1A0B0E;margin-top:12px">¿Todavía hay delivery?</div>`), 0.1, 7.0);
      this.nbh = nb.querySelector("#nbh");
      this.hora = add(chip(root, 112, 552, "10:52 P. M.", C.yellow), 2.66, 7.0);
      add(chip(root, 160, 790, "SIN RESPUESTA", C.red), 5.9, 7.0);
      this.visto = add(box(root, Object.assign({ left: "620px", top: "796px" }, MONO(22, C.soft, 600)), "Visto 8:04 a. m."), 5.3, 7.0);

      // ── 01 · pedido perdido
      add(card(root, 560, 330), 7.2, 10.1);
      add(pill(root, 540, 538, "01 · PEDIDO PERDIDO"), 7.2, 10.1);
      add(box(root, Object.assign({ left: "190px", top: "612px" }, MONO(26, C.soft)), "Tardé en contestar"), 7.25, 10.1);
      add(box(root, { left: "182px", top: "650px", font: `900 200px/1 ${FD}`, color: C.yellow, letterSpacing: "-0.03em" }, "9 h"), 7.3, 10.1);
      add(box(root, Object.assign({ left: "560px", top: "720px", lineHeight: "1.35" }, MONO(30, C.soft, 700)), "sin<br>respuesta"), 7.4, 10.1);
      add(stamp(root, 250, 930, "Pidió en otro sitio", C.red), 8.56, 10.1, -7);
      add(chip(root, 230, 1060, "PEDIDO PERDIDO · RD$650 (EJEMPLO)", C.yellow), 8.9, 10.1);

      // ── 02 · la regla
      add(card(root, 560, 400), 10.2, 16.2);
      add(pill(root, 540, 538, "02 · LA REGLA"), 10.2, 16.2);
      add(box(root, Object.assign({ left: "190px", top: "612px" }, MONO(24, C.soft)), "Tiempo de respuesta · ejemplo"), 10.25, 16.2);
      const row = (y, name, val, col, tin) => {
        add(box(root, Object.assign({ left: "190px", top: y + "px" }, MONO(26, "#fff", 800)), name), tin - 0.1, 16.2);
        const tr = add(box(root, { left: "190px", top: y + 44 + "px", width: "560px", height: "46px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden" }), tin - 0.1, 16.2);
        const fill = box(tr, { left: "0", top: "0", height: "46px", width: "0px", background: col, borderRadius: "10px" });
        add(box(root, { left: "770px", top: y + 40 + "px", font: `900 52px ${FD}`, color: col }, val), tin + 0.3, 16.2);
        return fill;
      };
      this.barA = { n: row(670, "Otro sitio", "2 min", C.yellow, 11.0), t: 11.0, w: 40 };
      this.barB = { n: row(800, "Yo", "9 h", C.red, 11.6), t: 11.6, w: 560 };
      add(stamp(root, 300, 1000, "✓ El primero gana", C.yellow), 13.6, 16.2, -6);
      add(box(root, { left: "140px", width: "800px", top: "1120px", textAlign: "center", font: `900 92px/1 ${FD}`, color: C.yellow, textTransform: "uppercase" }, "= el pedido"), 15.0, 16.2);

      // ── 03 · respuesta automática (teléfono con chat)
      add(pill(root, 540, 520, "03 · RESPUESTA AUTOMÁTICA"), 16.36, 24.85);
      const ph = add(box(root, { left: "300px", top: "580px", width: "480px", height: "860px", background: "#0B0B0D", borderRadius: "64px", padding: "16px", boxShadow: "0 40px 90px rgba(0,0,0,.7), inset 0 0 0 3px #2A2A2E" }), 16.36, 24.85, 0, 120);
      const sc = box(ph, { left: "16px", top: "16px", right: "16px", bottom: "16px", background: "#F6F1EA", borderRadius: "50px", overflow: "hidden" });
      box(sc, { left: "50%", top: "14px", width: "120px", height: "32px", background: "#0B0B0D", borderRadius: "20px", transform: "translateX(-50%)" });
      box(sc, { left: "0", right: "0", top: "60px", padding: "14px 24px", borderBottom: "1px solid #E2D9CF", font: `800 28px ${FD}`, color: "#1A0B0E" },
        `<span style="display:inline-block;width:46px;height:46px;border-radius:50%;background:${C.red};vertical-align:middle;margin-right:12px"></span>Tu restaurante<div style="font:600 18px ${FMo};color:#2E9E5B;margin:4px 0 0 58px">EN LÍNEA</div>`);
      const bub = (y, txt, mine, tin) => add(box(sc, { top: y + "px", [mine ? "right" : "left"]: "18px", maxWidth: "340px", padding: "16px 20px", borderRadius: mine ? "22px 22px 6px 22px" : "22px 22px 22px 6px", background: mine ? C.red : "#fff", color: mine ? "#fff" : "#1A0B0E", font: `700 26px/1.25 ${FD}`, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }, txt), tin, 24.85, 0, 20);
      bub(180, "¿Todavía hay delivery?<div style='font:500 16px JetBrains Mono;opacity:.55;margin-top:6px'>10:52 p. m.</div>", false, 16.5);
      this.dots = add(box(sc, { top: "300px", right: "18px", padding: "16px 22px", borderRadius: "22px", background: "#E9DFD4", font: `800 30px ${FD}`, color: "#7A6A6D", letterSpacing: "0.2em" }, "•••"), 16.9, 17.5, 0, 10);
      bub(300, "¡Sí! Te ayudo enseguida:<div style='font:500 16px JetBrains Mono;opacity:.7;margin-top:6px'>10:52 p. m. · automática</div>", true, 17.52);
      const opt = (y, txt, tin) => add(box(sc, { top: y + "px", right: "18px", width: "340px", padding: "14px 18px", borderRadius: "16px", background: "#fff", border: `3px solid ${C.red}`, color: C.red, font: `800 25px ${FD}` }, txt), tin, 24.85, 0, 16);
      opt(440, "✓ Ver el menú", 18.6);
      opt(512, "✓ Horario de hoy", 19.38);
      opt(584, "✓ Cómo pedir", 20.08);
      add(box(root, { left: "140px", width: "800px", top: "1452px", textAlign: "center", font: `900 84px/1 ${FD}`, color: C.yellow, whiteSpace: "nowrap" },
        `<span style="color:${C.red};text-decoration:line-through;text-decoration-thickness:8px;font-size:64px;opacity:.9">9 h</span>&nbsp;→&nbsp;3 s`), 21.6, 24.85);
      add(chip(root, 360, 1290, "YO: EN LA COCINA", C.yellow), 22.66, 24.85, -4);

      // ── cierre · hoja de compartir
      const sp = add(box(root, { left: "300px", top: "560px", width: "480px", height: "880px", background: "#0B0B0D", borderRadius: "64px", padding: "16px", boxShadow: "0 40px 90px rgba(0,0,0,.7), inset 0 0 0 3px #2A2A2E" }), 24.9, 30, 0, 120);
      const ss = box(sp, { left: "16px", top: "16px", right: "16px", bottom: "16px", background: "#2A0F14", borderRadius: "50px", overflow: "hidden" });
      box(ss, { left: "50%", top: "14px", width: "120px", height: "32px", background: "#0B0B0D", borderRadius: "20px", transform: "translateX(-50%)" });
      box(ss, { left: "60px", right: "60px", top: "90px", height: "300px", borderRadius: "24px", background: "radial-gradient(circle at 50% 30%, #7A2A1A, #1A0508)", border: "2px solid #5A1D26" },
        `<div style="position:absolute;left:50%;top:110px;transform:translateX(-50%);width:120px;height:110px;border-radius:10px;background:${C.red}"></div><div style="position:absolute;left:50%;top:150px;transform:translateX(-50%);padding:4px 8px;background:#fff;border-radius:5px;font:800 13px JetBrains Mono;color:${C.red};letter-spacing:1px">DELIVERY</div>`);
      const sheet = box(ss, { left: "0", right: "0", bottom: "0", height: "400px", background: "#141014", borderRadius: "34px 34px 0 0", padding: "28px 30px" });
      box(sheet, Object.assign({ position: "relative" }, MONO(20, "#9B8F92")), "Enviar a");
      const who = (txt, ini, hi) => box(sheet, { position: "relative", marginTop: "16px", padding: "16px 18px", borderRadius: "16px", border: `3px solid ${hi ? C.yellow : "transparent"}`, background: hi ? "rgba(255,194,61,0.10)" : "transparent", color: "#fff", font: `700 27px ${FD}`, display: "flex", alignItems: "center", gap: "16px" },
        `<span style="width:46px;height:46px;border-radius:50%;background:${hi ? C.yellow : "#3A3236"};color:${hi ? "#1A0B0E" : "#fff"};display:inline-flex;align-items:center;justify-content:center;font-weight:800">${ini}</span>${txt}`);
      who("Mamá", "M", false);
      this.hi = who("Dueño del restaurante", "R", false);
      who("Grupo amigos", "G", false);
      add(box(root, Object.assign({ left: "540px", top: "520px", padding: "12px 28px", background: C.yellow, borderRadius: "999px", transform: "translateX(-50%)", whiteSpace: "nowrap" }, MONO(28, "#1A0B0E", 800)), "ENVIADO ✓"), 27.0, 30);

      // aviso permanente de ejemplo
      add(box(root, Object.assign({ left: "540px", top: "1546px", transform: "translateX(-50%)", whiteSpace: "nowrap", opacity: 0.8 }, MONO(20, C.grey, 600)), "Simulación · cifras de ejemplo"), 7.2, 24.85);
    },
    render(lt, t) {
      for (const e of els) {
        const vis = t >= e.tin && t < e.tout + 0.3;
        e.n.style.display = vis ? "block" : "none";
        if (!vis) continue;
        const u = lib.P(t, e.tin, 0.55), sp = lib.ease.spring(u, 0.5, 1.4);
        const a = lib.P(t, e.tin, 0.14) * (1 - lib.P(t, e.tout, 0.25));
        const y = (1 - lib.ease.outCubic(u)) * e.from - lib.P(t, e.tout, 0.25) * 30;
        const base = e.n.style.transform.includes("translateX(-50%)") || e.n.dataset.cx ? "translateX(-50%) " : "";
        if (base) e.n.dataset.cx = "1";
        e.n.style.opacity = a.toFixed(3);
        e.n.style.transform = `${base}translateY(${y.toFixed(1)}px) scale(${(0.86 + 0.14 * sp).toFixed(4)}) rotate(${e.rot}deg)`;
      }
      const hv = t < 5.04 ? "10:52 P. M." : "8:04 A. M.";
      if (this.hora.dataset.v !== hv) { this.hora.lastChild.textContent = hv; this.hora.dataset.v = hv; }
      this.nbh.textContent = t < 5.04 ? "10:52 p. m." : "ayer";
      for (const b of [this.barA, this.barB]) b.n.style.width = (b.w * lib.ease.outExpo(lib.P(t, b.t, 0.9))).toFixed(1) + "px";
      const on = t >= 26.3;
      this.hi.style.borderColor = on ? C.yellow : "transparent";
      this.hi.style.background = on ? "rgba(255,194,61,0.12)" : "transparent";
      this.hi.firstChild.style.background = on ? C.yellow : "#3A3236";
      this.hi.firstChild.style.color = on ? "#1A0B0E" : "#fff";
    } });
})();
