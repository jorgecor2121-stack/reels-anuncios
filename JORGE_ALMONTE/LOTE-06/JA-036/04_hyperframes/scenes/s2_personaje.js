// El protagonista (mismo personaje, misma ropa) en primer plano, iluminado por la pantalla del teléfono: frío azul y rojo en las alertas
(function () {
  const { lib, C, W, H } = REEL;
  let root, world, poses = {}, wrap, cool, redK, rim, lastPose = "", glowRed;
  const POSES = { escucha: [[13.4, "thinking"], [14.4, "lookDown"]], alivio: [[28.0, "lookDown"], [29.0, "base"], [30.4, "blink"], [30.55, "base"]],
    pregunta: [[49.0, "skeptic"], [50.2, "thinking"]], helado: [[58.6, "surprised"], [60.2, "worried"]], mirada: [[69.4, "lookDown"], [69.85, "base"]], pregunta2: [[73.79, "skeptic"], [75.6, "thinking"]] };
  // [escala inicial, final, desplazamiento y]
  const CAM = { escucha: [1.0, 1.06, 0], alivio: [1.0, 1.08, 0], helado: [1.12, 1.2, -40], pregunta: [1.04, 1.1, -10], pregunta2: [1.0, 1.08, -10], mirada: [1.08, 1.12, -20] };
  REEL.scene({ id: "personaje", start: 0, end: 200, warp: true, z: 12,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "linear-gradient(180deg,#05090F 0%,#020306 100%)" });
      CINE.box(r, { left: "560px", top: "160px", width: "560px", height: "820px", background: "linear-gradient(180deg,#1C3156 0%,#3A3F66 70%)", filter: "blur(46px)", opacity: 0.45 });
      CINE.box(r, { left: "-160px", top: "900px", width: "420px", height: "420px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,170,90,0.28), transparent 65%)", filter: "blur(24px)" });
      world = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "540px 760px" });
      wrap = CINE.box(world, { left: "40px", top: "430px", width: "1000px", height: "1000px", isolation: "isolate" });
      ["thinking", "lookDown", "surprised", "worried", "skeptic", "base"].forEach((p) => {
        const im = lib.el("img", { position: "absolute", left: "0", top: "0", width: "1000px", height: "1000px", display: "none" }, wrap); im.src = `assets/personaje/${p}.png`; poses[p] = im; });
      const mk = (bg, blend) => CINE.box(wrap, { left: "0", top: "0", width: "1000px", height: "1000px", background: bg, mixBlendMode: blend, webkitMaskSize: "100% 100%", maskSize: "100% 100%" });
      cool = mk("linear-gradient(100deg, #1E3358 0%, #4F6FA8 50%, #DCE8FF 100%)", "multiply");
      rim = mk("radial-gradient(50% 55% at 60% 70%, rgba(120,190,255,0.8), transparent 70%)", "screen");   // luz de la pantalla desde abajo
      redK = mk(`radial-gradient(70% 70% at 30% 40%, ${lib.rgba(C.red, 0.85)}, transparent 75%)`, "screen");
      // el teléfono que sostiene (fuera de cuadro, abajo): su brillo
      glowRed = CINE.box(r, { left: "140px", top: "1300px", width: "800px", height: "500px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(89,160,255,0.45), transparent)", filter: "blur(10px)" });
      CINE.box(r, { inset: "0", boxShadow: "inset 0 0 260px rgba(0,0,0,0.95)" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "pj" ? "block" : "none";
      if (sh[2] !== "pj") return;
      t = CINE.tc(t);   // en los insertos, el tiempo nuevo
      const k = sh[3], [s0, s1, dy] = CAM[k], u = lib.P(t, sh[0], sh[1] - sh[0]), s = s0 + (s1 - s0) * lib.ease.inOutCubic(u);
      const fixed = k === "mirada", jx = fixed ? 0 : Math.sin(t * 1.4) * 3, jy = fixed ? 0 : Math.cos(t * 1.1) * 3;
      world.style.transform = `translate(${jx.toFixed(1)}px,${(dy + jy).toFixed(1)}px) scale(${s.toFixed(4)})`;
      let p = POSES[k][0][1]; for (const [a, n] of POSES[k]) if (t >= a) p = n;
      for (const n in poses) poses[n].style.display = n === p ? "block" : "none";
      if (p !== lastPose) { const m = `url(assets/personaje/${p}.png)`; [cool, rim, redK].forEach((x) => { x.style.webkitMaskImage = m; x.style.maskImage = m; }); lastPose = p; }
      const ra = CINE.INS ? 0 : CINE.alertK(t), flick = 0.88 + 0.08 * Math.sin(t * 11) * Math.sin(t * 2.7);
      const red = k === "helado" || k === "mirada" ? 0.55 : 0;
      wrap.style.filter = `brightness(${(0.72 * flick).toFixed(3)}) saturate(0.8) contrast(1.15)`;
      rim.style.opacity = flick.toFixed(3); redK.style.opacity = Math.max(red, ra).toFixed(3);
      wrap.style.transform = `scale(1,${(1 + Math.sin(t * 1.6) * 0.006).toFixed(4)})`;
    } });
})();
