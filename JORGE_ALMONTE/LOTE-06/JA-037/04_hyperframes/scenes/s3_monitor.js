// El monitor de la ejecutiva (sistema interno de un banco ficticio, sin logos reales), visto por encima de su hombro; y el gancho del segundo 0
(function () {
  const { lib, C, FONT, W, H } = REEL;
  const mono = (sz, w = 600) => `${w} ${sz}px ${FONT.mono}`, disp = (sz, w = 900) => `${w} ${sz}px ${FONT.display}`;
  const IW = 820, IH = 990, M = 44;
  let root, world, mon, scr, red, hook, hA, hB, L = {}, E = {};
  const T = (p, t, x, y, css) => CINE.txt(p, t, Object.assign({ left: x + "px", top: y + "px" }, css));
  const layer = (n) => (L[n] = CINE.box(scr, { left: "0", top: "70px", width: IW + "px", height: IH - 70 + "px", display: "none" }));
  const pop = (n, t, t0, d = 0.35) => { const on = t >= t0; n.style.display = on ? "block" : "none"; if (!on) return;
    const k = lib.ease.outBack(lib.P(t, t0, d)); n.style.opacity = lib.P(t, t0, 0.12).toFixed(2); n.style.transform = `translateY(${((1 - k) * 24).toFixed(1)}px)`; };
  const row = (p, y, a, b, col) => { const r = CINE.box(p, { left: M + "px", top: y + "px", width: IW - 2 * M + "px", height: "110px", borderRadius: "16px", background: "rgba(20,32,52,0.9)", border: `2px solid ${lib.rgba(col, 0.6)}` });
    T(r, a, 24, 14, { color: C.grey, font: mono(22, 700), letterSpacing: "2px", whiteSpace: "nowrap" }); const v = T(r, b, 24, 48, { color: col, font: disp(38, 800), whiteSpace: "nowrap" }); r.v = v; return r; };
  const stamp = (p, y, txt) => T(p, txt, M, y, { width: IW - 2 * M + "px", height: "120px", border: `8px solid ${C.red}`, borderRadius: "16px", color: C.red, background: "rgba(0,0,0,0.55)", textAlign: "center", font: disp(58), lineHeight: "104px", whiteSpace: "nowrap" });
  REEL.scene({ id: "monitor", start: 0, end: 200, z: 14,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "linear-gradient(180deg,#0A1220 0%,#04070D 70%)" });
      CINE.box(r, { left: "-100px", top: "80px", width: "1280px", height: "260px", background: "linear-gradient(90deg,transparent,rgba(190,215,255,0.16),transparent)", filter: "blur(40px)" });   // tubos de luz de la oficina
      world = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "540px 820px" });
      mon = CINE.box(world, { left: "100px", top: "320px", width: "880px", height: "1050px", borderRadius: "26px", background: "linear-gradient(160deg,#2A2F37,#101318)", boxShadow: "0 40px 120px rgba(0,0,0,0.85)" });
      scr = CINE.box(mon, { left: "30px", top: "30px", width: IW + "px", height: IH + "px", borderRadius: "10px", overflow: "hidden", background: "linear-gradient(180deg,#0C1830 0%,#060C18 100%)" });
      CINE.box(world, { left: "430px", top: "1370px", width: "220px", height: "110px", background: "linear-gradient(180deg,#1A1E25,#0A0C10)" });   // pie del monitor
      const bar = CINE.box(scr, { left: "0", top: "0", width: IW + "px", height: "70px", background: "#0F2340", borderBottom: "2px solid rgba(89,216,255,0.25)" });
      T(bar, "TU BANCO · Sistema interno · Módulo 3", M, 20, { color: C.cyan, font: mono(24, 700), whiteSpace: "nowrap" });
      CINE.box(scr, { left: "0", top: "0", width: IW + "px", height: IH + "px", pointerEvents: "none", zIndex: 9, background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 5px)" });
      // reporte del cliente
      const re = layer("resumen");
      T(re, "REPORTE DEL CLIENTE", M, 40, { color: C.light, font: disp(50, 900), letterSpacing: "-1px" });
      E.r1 = row(re, 150, "LLAMADA · AYER 6:42 P. M.", "«Seguridad · Fraude»", C.light);
      E.r2 = row(re, 280, "CORREO · AYER 7:20 P. M.", "Recuperación no pedida", C.light);
      E.r3 = row(re, 410, "ACCESO", "Contraseña cambiada", C.light);
      E.r4 = row(re, 540, "CASO", "#7741-09 · NO EXISTE", C.red);
      // búsqueda del número
      const bu = layer("busca");
      T(bu, "BUSCAR NÚMERO", M, 40, { color: C.light, font: disp(50, 900), letterSpacing: "-1px" });
      const fld = CINE.box(bu, { left: M + "px", top: "150px", width: IW - 2 * M + "px", height: "120px", borderRadius: "16px", background: "#050A14", border: `3px solid ${C.cyan}` });
      E.buTxt = T(fld, "", 28, 30, { color: C.light, font: mono(48, 700), whiteSpace: "nowrap" });
      E.buSt = T(bu, "", M, 320, { color: C.grey, font: mono(32, 700) });
      E.buBar = CINE.box(bu, { left: M + "px", top: "390px", width: "0px", height: "12px", borderRadius: "6px", background: C.cyan });
      // resultado
      const rs = layer("resultado");
      T(rs, "RESULTADO", M, 40, { color: C.light, font: disp(50, 900), letterSpacing: "-1px" });
      E.s1 = row(rs, 150, "NÚMERO", "+1 (809) 555-0142", C.light);
      E.s2 = row(rs, 280, "TITULAR", "—", C.light);
      E.s3 = row(rs, 410, "TIPO", "EXTENSIÓN", C.accent);
      E.sSt = stamp(rs, 600, "NO ES UNA PERSONA");
      // línea interna
      const it = layer("interna");
      T(it, "RESULTADO", M, 40, { color: C.light, font: disp(50, 900), letterSpacing: "-1px" });
      row(it, 150, "NÚMERO", "+1 (809) 555-0142", C.light);
      E.i2 = row(it, 280, "TIPO", "Extensión 4471", C.accent);
      E.i3 = row(it, 410, "UBICACIÓN", "Red interna · este banco", C.red);
      E.iSt = stamp(it, 600, "LÍNEA INTERNA");
      red = CINE.box(r, { inset: "0", background: `radial-gradient(60% 45% at 50% 50%, ${lib.rgba(C.red, 0.45)}, transparent 72%)`, opacity: 0 });
      CINE.box(r, { left: "640px", top: "1250px", width: "700px", height: "900px", borderRadius: "50%", background: "radial-gradient(closest-side, #020306 60%, transparent)", filter: "blur(18px)" });   // hombro de la ejecutiva
      // gancho del segundo 0: el giro de esta parte, en un destello
      hook = CINE.box(r, { left: "108px", top: "230px", width: "864px", height: "300px", zIndex: 20 });
      hA = T(hook, "UNA LLAMADA.", 0, 0, { width: "864px", textAlign: "center", color: C.light, font: disp(104), letterSpacing: "-2px", whiteSpace: "nowrap", textShadow: "0 6px 30px rgba(0,0,0,0.9)" });
      hB = T(hook, "DESDE ADENTRO", 0, 130, { width: "864px", textAlign: "center", color: C.red, font: disp(88), letterSpacing: "-2px", whiteSpace: "nowrap", textShadow: `0 0 40px ${lib.rgba(C.red, 0.6)}, 0 6px 30px rgba(0,0,0,0.9)` });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "mon" ? "block" : "none";
      if (sh[2] !== "mon") return;
      const sc = sh[3], tz = sc === "teaser", key = tz ? "interna" : sc, u = lib.P(t, sh[0], sh[1] - sh[0]), ra = CINE.alertK(t);
      const s = (tz ? 0.97 : 1.0) + (tz ? -0.04 : 0.07) * lib.ease.inOutCubic(u);
      const g = tz && Math.floor(t * 14) % 3 === 0 ? (lib.hash(Math.floor(t * 30)) - 0.5) * 36 : 0, hk = 1 + ra * 2;
      world.style.transform = `translate(${(g + Math.sin(t * 1.3) * 3 * hk).toFixed(1)}px,${(tz ? 250 : 0) + Math.cos(t * 1.1) * 3 * hk}px) scale(${s.toFixed(4)}) perspective(1600px) rotateY(-4deg)`;
      for (const n in L) L[n].style.display = n === key ? "block" : "none";
      hook.style.display = tz ? "block" : "none";
      const alarm = tz || (sc === "resultado" && t >= 36.4) || (sc === "interna" && t >= 41.8);
      red.style.opacity = Math.max(ra * (0.6 + 0.4 * Math.sin(t * 22)), alarm ? 0.35 + 0.12 * Math.sin(t * 7) : 0).toFixed(3);
      if (tz) { hA.style.opacity = lib.P(t, 0.15, 0.15).toFixed(2); hB.style.opacity = lib.P(t, 0.9, 0.12).toFixed(2);
        hB.style.transform = `translateX(${(t > 0.9 && t < 1.3 ? Math.sin(t * 90) * 12 : 0).toFixed(1)}px)`;
        E.i2.style.display = E.i3.style.display = "block"; E.i3.style.opacity = 1; E.i3.style.transform = "none"; E.iSt.style.display = "block"; E.iSt.style.opacity = Math.floor(t * 8) % 2 ? 1 : 0.55; E.iSt.style.transform = "rotate(-3deg)"; return; }
      if (key === "resumen") { pop(E.r1, t, 22.3); pop(E.r2, t, 23.2); pop(E.r3, t, 24.0); pop(E.r4, t, 25.9); }
      if (key === "busca") { const N = "+1 (809) 555-0142", n = Math.max(0, Math.min(N.length, Math.floor((t - 28.4) / 0.1)));
        E.buTxt.textContent = N.slice(0, n) + (t < 30.3 && Math.floor(t * 3) % 2 ? "|" : "");
        E.buSt.textContent = t >= 30.3 ? "Buscando" + ".".repeat(1 + Math.floor(t * 2) % 3) : "";
        E.buBar.style.width = t >= 30.3 ? (Math.min(1, lib.ease.outCubic(lib.P(t, 30.3, 2.2))) * 0.92 * (IW - 2 * M)).toFixed(0) + "px" : "0px"; }
      if (key === "resultado") { pop(E.s1, t, 33.2); pop(E.s2, t, 34.3); pop(E.s3, t, 36.4, 0.3);
        E.sSt.style.display = "none"; pop(E.sSt, t, 35.5, 0.25); if (t >= 35.5) E.sSt.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(t, 35.5, 0.25))).toFixed(3)})`; }
      if (key === "interna") { E.i2.style.display = E.i3.style.display = "block"; E.i2.style.opacity = E.i3.style.opacity = 1; E.i3.style.transform = E.i2.style.transform = "none";
        pop(E.i3, t, 41.0); E.iSt.style.opacity = 1; pop(E.iSt, t, 41.8, 0.25);
        if (t >= 41.8) E.iSt.style.transform = `rotate(-3deg) scale(${(1.3 - 0.3 * lib.ease.outExpo(lib.P(t, 41.8, 0.25))).toFixed(3)})`; }
    } });
})();
