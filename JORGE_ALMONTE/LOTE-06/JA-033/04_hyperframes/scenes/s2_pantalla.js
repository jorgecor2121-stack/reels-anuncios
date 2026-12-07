// Planos de pantalla: estudio de anuncios con IA, publicaciones, respuestas, sistema, cola de espera y la ruta correcta
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, P = {};
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const panel = (p, y, h, color, title) => {
    const n = CINE.box(p, { left: "108px", top: y + "px", width: "864px", height: h + "px", borderRadius: "22px", background: "rgba(7,16,30,0.96)", border: `3px solid ${lib.rgba(color, 0.8)}`, boxShadow: `0 0 50px ${lib.rgba(color, 0.3)}`, overflow: "hidden" });
    const b = CINE.box(n, { left: "0", top: "0", width: "100%", height: "66px", background: lib.rgba(color, 0.14), borderBottom: `2px solid ${lib.rgba(color, 0.4)}` });
    [0, 1, 2].forEach((i) => CINE.box(b, { left: 24 + i * 30 + "px", top: "24px", width: "18px", height: "18px", borderRadius: "50%", background: ["#FF5F57", "#FEBC2E", "#28C840"][i] }));
    CINE.txt(b, title, { left: "130px", top: "0", lineHeight: "66px", color: color, font: mono(24, 700), letterSpacing: "2px" });
    return n; };
  const node = (p, x, y, w, icon, label, col) => {
    const n = CINE.box(p, { left: x + "px", top: y + "px", width: w + "px", height: "112px", borderRadius: "22px", background: lib.rgba(col, 0.12), border: `3px solid ${col}` });
    CINE.txt(n, icon, { left: "22px", top: "22px", font: `56px ${FONT.emoji}` });
    CINE.txt(n, label, { left: "100px", top: "0", width: w - 110 + "px", lineHeight: "106px", color: "#fff", font: disp(36, 800), whiteSpace: "nowrap" });
    return n; };
  const pop = (n, t, a, d = 0.35) => { const on = t >= a; n.style.display = on ? "block" : "none"; if (!on) return 0;
    const e = lib.ease.outBack(lib.P(t, a, d)); n.style.opacity = Math.min(1, e * 1.2).toFixed(2); n.style.transform = `scale(${(0.7 + 0.3 * e).toFixed(3)})`; return e; };
  REEL.scene({ id: "pantalla", start: 0, end: 62.5, z: 10,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "radial-gradient(90% 70% at 50% 40%, #0B1A30 0%, #02050A 75%)" });
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%" });
      // A) estudio de anuncios con IA: foto de celular → anuncio
      P.anuncio = panel(cam, 250, 1000, C.cyan, "ESTUDIO DE ANUNCIOS · IA");
      const st = CINE.box(P.anuncio, { left: "142px", top: "110px", width: "580px", height: "720px", borderRadius: "18px", overflow: "hidden" });
      P.foto = CINE.box(st, { inset: "0", background: "linear-gradient(160deg,#8C8F95,#5E6167)" });
      P.ad = CINE.box(st, { inset: "0", background: "linear-gradient(170deg,#2B1408 0%,#8A3B12 55%,#F0A04B 100%)" });
      // producto (bolsa de café) — el mismo objeto en la foto y en el anuncio
      const prod = (p, tilt, glow) => { const g = CINE.box(p, { left: "180px", top: "200px", width: "220px", height: "300px", transform: `rotate(${tilt}deg)` });
        CINE.box(g, { inset: "0", borderRadius: "16px 16px 24px 24px", background: "linear-gradient(90deg,#3A2416,#5A3A24 50%,#3A2416)", boxShadow: glow ? "0 30px 60px rgba(0,0,0,0.5), 0 0 60px rgba(255,190,110,0.5)" : "0 6px 12px rgba(0,0,0,0.5)" });
        CINE.box(g, { left: "30px", top: "90px", width: "160px", height: "110px", borderRadius: "10px", background: "#F3E6D0" });
        CINE.txt(g, "CAFÉ", { left: "30px", top: "112px", width: "160px", textAlign: "center", color: "#3A2416", font: disp(40) });
        CINE.txt(g, "de la casa", { left: "30px", top: "158px", width: "160px", textAlign: "center", color: "#8A3B12", font: `italic 26px ${FONT.serif}` });
        return g; };
      prod(P.foto, -9, false);
      CINE.txt(P.foto, "IMG_2041.jpg · foto con el celular", { left: "20px", bottom: "20px", color: "rgba(255,255,255,0.8)", font: mono(22, 600) });
      prod(P.ad, 0, true);
      CINE.txt(P.ad, "Tu mañana", { left: "0", top: "36px", width: "580px", textAlign: "center", color: "#FFE3B8", font: `italic 64px ${FONT.serif}` });
      CINE.txt(P.ad, "EMPIEZA AQUÍ", { left: "0", top: "106px", width: "580px", textAlign: "center", color: "#fff", font: disp(62) });
      CINE.txt(P.ad, "Pedir ahora →", { left: "150px", top: "560px", width: "280px", height: "84px", borderRadius: "42px", background: C.accent, color: "#1A0E05", textAlign: "center", lineHeight: "84px", font: disp(34, 900) });
      CINE.txt(P.ad, "Ejemplo de anuncio", { left: "0", top: "668px", width: "580px", textAlign: "center", color: "rgba(255,255,255,0.75)", font: mono(20, 600) });
      P.scan = CINE.box(st, { left: "0", top: "0", width: "580px", height: "8px", background: C.cyan, boxShadow: `0 0 40px 12px ${lib.rgba(C.cyan, 0.7)}` });
      P.spark = CINE.txt(P.anuncio, "✨ Creado con IA", { left: "250px", top: "860px", width: "364px", height: "76px", borderRadius: "38px", background: lib.rgba(C.cyan, 0.15), border: `2px solid ${C.cyan}`, textAlign: "center", lineHeight: "72px", color: C.cyan, font: disp(34, 800) });
      P.sin = [["🎨", "Sin diseñadores"], ["📷", "Sin estudio"]].map(([i, l], k) => {
        const n = CINE.box(cam, { left: 108 + k * 444 + "px", top: "1275px", width: "420px", height: "100px", borderRadius: "50px", background: "#130A0E", border: `3px solid ${C.red}` });
        CINE.txt(n, i, { left: "26px", top: "18px", font: `50px ${FONT.emoji}` });
        CINE.txt(n, l, { left: "96px", top: "0", lineHeight: "96px", color: "#fff", font: disp(36, 800) });
        CINE.box(n, { left: "18px", top: "46px", width: "72px", height: "6px", background: C.red, transform: "rotate(-35deg)" });
        return n; });
      // B) publicaciones automáticas
      P.publicar = panel(cam, 300, 980, C.green, "PUBLICACIONES");
      P.toggle = CINE.box(P.publicar, { left: "40px", top: "100px", width: "784px", height: "100px", borderRadius: "20px", background: "rgba(255,255,255,0.04)" });
      CINE.txt(P.toggle, "Publicar en automático", { left: "30px", top: "0", lineHeight: "100px", color: "#fff", font: disp(40, 800) });
      P.sw = CINE.box(P.toggle, { left: "640px", top: "22px", width: "110px", height: "56px", borderRadius: "28px", background: "#2A3344" });
      P.knob = CINE.box(P.sw, { left: "6px", top: "6px", width: "44px", height: "44px", borderRadius: "50%", background: "#fff" });
      P.days = ["L", "M", "M", "J", "V", "S", "D"].map((d, i) => CINE.txt(P.publicar, d, { left: 40 + i * 112 + "px", top: "230px", width: "100px", textAlign: "center", color: C.grey, font: mono(28, 700) }));
      const tints = ["#F0A04B", "#59D8FF", "#35E08A", "#FF7AA8", "#FFD23F", "#9B8CFF"];
      P.tiles = [];
      for (let rI = 0; rI < 3; rI++) for (let cI = 0; cI < 7; cI++) {
        const n = CINE.box(P.publicar, { left: 40 + cI * 112 + "px", top: 280 + rI * 200 + "px", width: "100px", height: "180px", borderRadius: "14px", background: "rgba(255,255,255,0.05)", border: "2px dashed rgba(255,255,255,0.12)" });
        const f = CINE.box(n, { inset: "8px", borderRadius: "10px", background: `linear-gradient(160deg, ${tints[(rI * 7 + cI) % 6]}, #1A2236)` });
        CINE.txt(f, "✓", { right: "8px", bottom: "6px", width: "36px", height: "36px", borderRadius: "50%", background: C.green, color: "#062012", textAlign: "center", lineHeight: "36px", font: disp(24, 900) });
        P.tiles.push(f); }
      // C) respuestas automáticas
      P.respuestas = panel(cam, 300, 980, C.cyan, "MENSAJES · RESPUESTA AUTOMÁTICA");
      P.bub = [["c", "¿Cuánto tarda el envío?"], ["b", "¡Hola! 👋 Llega en 24 a 48 horas."], ["c", "¿Tienen otros colores?"], ["b", "Sí: negro, blanco y verde 🙌"]].map(([w, s], i) => {
        const me = w === "b";
        const n = CINE.txt(P.respuestas, s, { [me ? "right" : "left"]: "34px", top: 110 + i * 190 + "px", maxWidth: "640px", padding: "26px 34px", borderRadius: me ? "34px 34px 8px 34px" : "34px 34px 34px 8px",
          background: me ? C.blue : "rgba(255,255,255,0.1)", color: "#fff", font: disp(38, 700) });
        if (me) CINE.txt(n, "⚡ automática", { right: "6px", top: "100%", marginTop: "8px", color: C.cyan, font: mono(20, 700) });
        return n; });
      P.typing = CINE.txt(P.respuestas, "• • •", { right: "34px", top: "0", padding: "18px 34px", borderRadius: "30px", background: "rgba(47,123,255,0.5)", color: "#fff", font: disp(36, 900) });
      // D) el sistema completo
      P.sistema = panel(cam, 260, 1080, C.green, "SISTEMA DE VENTAS · 24/7");
      P.flow = [["📣", "Anuncio"], ["💬", "Mensaje"], ["🛒", "Pedido"], ["💳", "Pago"]].map(([i, l], k) => node(P.sistema, 192, 110 + k * 210, 480, i, l, C.green));
      P.links = [0, 1, 2].map((k) => CINE.box(P.sistema, { left: "426px", top: 222 + k * 210 + "px", width: "12px", height: "98px", borderRadius: "6px", background: lib.rgba(C.green, 0.25) }));
      P.dots = [0, 1, 2, 3, 4].map(() => CINE.box(P.sistema, { left: "418px", top: "0", width: "28px", height: "28px", borderRadius: "50%", background: C.green, boxShadow: `0 0 24px ${C.green}` }));
      P.owner = CINE.box(P.sistema, { left: "122px", top: "940px", width: "620px", height: "100px", borderRadius: "50px", background: "rgba(127,147,176,0.15)", border: `3px solid ${C.grey}` });
      CINE.txt(P.owner, "💤", { left: "26px", top: "18px", font: `54px ${FONT.emoji}` });
      CINE.txt(P.owner, "Dueño: desconectado", { left: "104px", top: "0", lineHeight: "94px", color: C.light, font: disp(38, 800) });
      // E) la cola: vende, pero hay preguntas sin respuesta
      P.cola = panel(cam, 260, 1080, C.red, "BANDEJA DE MENSAJES · 8:06 A. M.");
      P.ok = [0, 1].map((k) => { const n = CINE.box(P.cola, { left: "30px", top: 100 + k * 120 + "px", width: "804px", height: "104px", borderRadius: "16px", background: "rgba(53,224,138,0.1)", borderLeft: `8px solid ${C.green}` });
        CINE.txt(n, "🛒  Pedido completado", { left: "24px", top: "0", lineHeight: "104px", color: "#fff", font: disp(36, 800) });
        CINE.txt(n, "VENDIDO ✓", { right: "24px", top: "0", lineHeight: "104px", color: C.green, font: mono(26, 800) }); return n; });
      P.q = ["¿Hacen envíos a Santiago?", "¿Cambian si no me queda?", "¿Me pueden llamar?", "¿Puedo pagar en la entrega?", "Quiero un pedido grande"].map((s, k) => {
        const n = CINE.box(P.cola, { left: "30px", top: 360 + k * 120 + "px", width: "804px", height: "104px", borderRadius: "16px", background: "rgba(255,59,78,0.1)", borderLeft: `8px solid ${C.red}` });
        CINE.txt(n, s, { left: "24px", top: "14px", color: "#fff", font: disp(34, 800), whiteSpace: "nowrap" });
        const tm = CINE.txt(n, "", { left: "24px", top: "60px", color: "#FF8A96", font: mono(22, 700) }); n._tm = tm; n._h = 6 - k; return n; });
      P.bot = CINE.box(P.cola, { left: "130px", top: "970px", width: "604px", height: "86px", borderRadius: "43px", background: "#1A0E12", border: `2px solid ${C.red}` });
      CINE.txt(P.bot, "🤖  «No sé responder esto»", { left: "0", top: "0", width: "604px", textAlign: "center", lineHeight: "82px", color: "#FFB3BC", font: disp(34, 800) });
      // F) la ruta correcta
      P.ruta = panel(cam, 250, 1100, C.accent, "SISTEMA CON CRITERIO");
      P.r1 = node(P.ruta, 192, 100, 480, "💬", "Mensaje", C.cyan);
      P.r2 = node(P.ruta, 192, 320, 480, "🤖", "Asistente IA", C.blue);
      P.rl = CINE.box(P.ruta, { left: "192px", top: "432px", width: "480px", height: "160px" });
      const sv = lib.svg("svg", { width: 480, height: 160, viewBox: "0 0 480 160", style: "overflow:visible" }, P.rl);
      P.pathL = lib.svg("path", { d: "M240 0 C240 80 30 60 30 160", fill: "none", stroke: C.green, "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": 400 }, sv);
      P.pathR = lib.svg("path", { d: "M240 0 C240 80 450 60 450 160", fill: "none", stroke: C.accent, "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": 400 }, sv);
      P.link1 = CINE.box(P.ruta, { left: "426px", top: "212px", width: "12px", height: "108px", borderRadius: "6px", background: C.cyan });
      const side = (x, col, a, b, c) => { const n = CINE.box(P.ruta, { left: x + "px", top: "600px", width: "390px", height: "420px", borderRadius: "24px", background: lib.rgba(col, 0.1), border: `3px solid ${col}` });
        CINE.txt(n, a, { left: "0", top: "26px", width: "390px", textAlign: "center", color: col, font: mono(24, 800), letterSpacing: "2px" });
        CINE.txt(n, b, { left: "20px", top: "80px", width: "350px", textAlign: "center", color: "#fff", font: disp(40, 900), lineHeight: "1.1" });
        return n; };
      P.solo = side(30, C.green, "PREGUNTA FRECUENTE", "Responde solo ✓");
      [["Horario", 0], ["Envíos", 1], ["Precios", 2]].forEach(([s, k]) => CINE.txt(P.solo, s, { left: "60px", top: 220 + k * 62 + "px", width: "270px", height: "50px", borderRadius: "25px", background: "rgba(53,224,138,0.18)", textAlign: "center", lineHeight: "50px", color: C.green, font: mono(24, 700) }));
      P.tu = side(444, C.accent, "CASO ESPECIAL", "Te avisa a ti 🔔");
      const av = CINE.box(P.tu, { left: "105px", top: "196px", width: "180px", height: "180px", borderRadius: "50%", overflow: "hidden", background: "#2A2216", border: `4px solid ${C.accent}` });
      lib.el("img", { position: "absolute", left: "-60px", top: "-6px", width: "300px", height: "300px" }, av).src = "assets/personaje/base.png";
      P.ring = CINE.box(P.tu, { left: "95px", top: "186px", width: "200px", height: "200px", borderRadius: "50%", border: `4px solid ${C.accent}` });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "pantalla" ? "block" : "none";
      if (sh[2] !== "pantalla") return;
      const k = sh[3], u = lib.P(t, sh[0], sh[1] - sh[0]);
      cam.style.transform = `scale(${(1.0 + 0.05 * lib.ease.inOutCubic(u)).toFixed(4)}) translate(${(Math.sin(t * 1.5) * 3).toFixed(1)}px,${(Math.cos(t * 1.1) * 3).toFixed(1)}px)`;
      ["anuncio", "publicar", "respuestas", "sistema", "cola", "ruta"].forEach((n) => { P[n].style.display = n === k ? "block" : "none"; });
      P.sin.forEach((n) => (n.style.display = "none"));
      const enter = lib.ease.outExpo(lib.P(t, sh[0], 0.5));
      P[k].style.transform = `translateY(${((1 - enter) * 80).toFixed(1)}px)`; P[k].style.opacity = enter.toFixed(2);
      if (k === "anuncio") {
        const sc = lib.ease.inOutCubic(lib.P(t, 10.5, 1.6));   // «crear anuncios»
        P.ad.style.clipPath = `inset(0 0 ${((1 - sc) * 100).toFixed(1)}% 0)`;
        P.scan.style.display = sc > 0 && sc < 1 ? "block" : "none"; P.scan.style.top = (sc * 720 - 4).toFixed(1) + "px";
        pop(P.spark, t, 12.06);
        pop(P.sin[0], t, 13.18); pop(P.sin[1], t, 14.62);
      }
      if (k === "publicar") {
        const on = lib.ease.outBack(lib.P(t, 16.8, 0.3));
        P.knob.style.transform = `translateX(${(on * 54).toFixed(1)}px)`; P.sw.style.background = on > 0.5 ? C.green : "#2A3344";
        P.tiles.forEach((f, i) => pop(f, t, 17.1 + i * 0.11, 0.25));
      }
      if (k === "respuestas") {
        const at = [19.9, 20.55, 21.0, 21.55];
        P.bub.forEach((b, i) => pop(b, t, at[i], 0.3));
        const ty = (t >= 20.2 && t < 20.55) || (t >= 21.25 && t < 21.55);
        P.typing.style.display = ty ? "block" : "none"; P.typing.style.top = (t < 20.55 ? 300 : 680) + "px";
      }
      if (k === "sistema") {
        P.flow.forEach((n, i) => pop(n, t, 22.35 + i * 0.35));
        P.links.forEach((l, i) => (l.style.opacity = t >= 22.6 + i * 0.35 ? 1 : 0));
        P.dots.forEach((d, i) => { const c = ((t - 23.6) * 0.8 + i / 5) % 1; d.style.display = t >= 23.6 ? "block" : "none"; d.style.top = (208 + c * 640).toFixed(1) + "px"; });
        pop(P.owner, t, 25.1);
      }
      if (k === "cola") {
        P.ok.forEach((n, i) => pop(n, t, 32.6 + i * 0.3));
        P.q.forEach((n, i) => { const e = pop(n, t, 34.36 + i * 0.32);
          const secs = Math.floor((n._h * 3600 + 734 + (t - 32.5) * 1) % 86400);
          n._tm.textContent = `SIN RESPUESTA · esperando ${String(Math.floor(secs / 3600)).padStart(2, "0")}:${String(Math.floor(secs / 60) % 60).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
          if (e) n.style.transform += ` translateX(${(Math.sin(t * 40 + i) * (t > 36 ? 2 : 0)).toFixed(1)}px)`; });
        pop(P.bot, t, 37.3 - 0.1);
      }
      if (k === "ruta") {
        pop(P.r1, t, 45.8); pop(P.r2, t, 46.6);
        P.link1.style.opacity = t >= 46.4 ? 1 : 0;
        P.pathL.setAttribute("stroke-dashoffset", (400 * (1 - lib.ease.outCubic(lib.P(t, 47.6, 0.6)))).toFixed(1));
        P.pathR.setAttribute("stroke-dashoffset", (400 * (1 - lib.ease.outCubic(lib.P(t, 49.3, 0.6)))).toFixed(1));
        pop(P.solo, t, 48.2); pop(P.tu, t, 49.85);
        const rr = lib.P(t, 50.4, 0.9) % 1; P.ring.style.transform = `scale(${(1 + ((t - 50.4) % 0.9) / 0.9 * 0.35).toFixed(3)})`; P.ring.style.opacity = t >= 50.4 ? (1 - ((t - 50.4) % 0.9) / 0.9).toFixed(2) : 0;
      }
    } });
})();
