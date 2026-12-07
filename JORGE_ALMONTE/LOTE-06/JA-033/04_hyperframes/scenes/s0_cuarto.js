// Cuarto-oficina en casa: ventana con ciudad, escritorio, laptop y celular. De noche duerme; luego amanece.
(function () {
  const { lib, C, W, H } = REEL;
  let root, world, night, day, poses = {}, lastPose = "", charWrap, shade, key, warmKey, redKey, glow, sun, phone, phoneGlow, zz = [], dust = [], moon, lamp;
  const CH = { x: 300, y: 690, w: 480 };
  const CAM = { wide: [1.0, 540, 900, 1.07], cu: [2.6, 540, 860, 1.06], ecu: [3.5, 540, 830, 1.05], amanecer: [1.35, 560, 900, 1.12], final: [1.22, 540, 720, 1.05] };
  const sky = (ctx, top, bot, lights, seed) => {
    const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r1 = lib.rng(seed);
    for (let layer = 0; layer < 3; layer++) { let x = -20;
      while (x < W) { const bw = 50 + r1() * 110, bh = 160 + r1() * (360 - layer * 80), tp = 1060 - bh - layer * 40;
        ctx.fillStyle = lights ? ["#050A14", "#07101F", "#0A1528"][layer] : ["#6B5A70", "#56506A", "#433F5A"][layer]; ctx.fillRect(x, tp, bw, 1100 - tp);
        for (let wy = tp + 14; wy < 1040; wy += 22) for (let wx = x + 8; wx < x + bw - 10; wx += 16)
          if (r1() < (lights ? 0.15 : 0.05)) { ctx.fillStyle = lights ? "rgba(255,214,150,0.55)" : "rgba(255,230,200,0.35)"; ctx.fillRect(wx, wy, 6, 9); }
        x += bw + 6; } }
    // pared alrededor de la ventana
    ctx.fillStyle = lights ? "#060A12" : "#3A2E33";
    ctx.fillRect(0, 0, W, 230); ctx.fillRect(0, 0, 90, 1100); ctx.fillRect(W - 90, 0, 90, 1100);
    ctx.fillStyle = lights ? "#020306" : "#2A2026"; ctx.fillRect(536, 230, 10, 830); ctx.fillRect(90, 640, W - 180, 10);
    const fl = ctx.createLinearGradient(0, 1060, 0, H); fl.addColorStop(0, lights ? "#0A1222" : "#4A3436"); fl.addColorStop(1, lights ? "#020408" : "#1A1012");
    ctx.fillStyle = fl; ctx.fillRect(0, 1060, W, H - 1060);
    // repisa con plantas y libros
    ctx.fillStyle = lights ? "#03060B" : "#24181B"; ctx.fillRect(110, 560, 300, 14);
    [[130, 40, "#1B2A3E"], [176, 52, "#23344B"], [226, 34, "#1A2638"]].forEach(([x, h, c]) => { ctx.fillStyle = lights ? c : "#5B3F3A"; ctx.fillRect(x, 560 - h, 36, h); });
    ctx.fillStyle = lights ? "#0E2A1E" : "#3F6A4A"; ctx.beginPath(); ctx.ellipse(340, 520, 40, 34, 0, 0, 6.28); ctx.fill();
  };
  REEL.scene({ id: "cuarto", start: 0, end: 62.5, z: 0,
    mount(r) {
      root = r;
      world = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "0 0" });
      night = lib.canvasLayer(world); sky(night.ctx, "#02040A", "#0B1830", true, 33);
      moon = CINE.box(world, { left: "820px", top: "470px", width: "80px", height: "90px", borderRadius: "50%", background: "#F2EBD8", boxShadow: "0 0 60px rgba(242,235,216,0.6)" });
      day = lib.canvasLayer(world); sky(day.ctx, "#F6A66A", "#FFD9A0", false, 33); day.cv.style.opacity = 0;
      sun = CINE.box(world, { left: "640px", top: "560px", width: "220px", height: "220px", borderRadius: "50%", opacity: 0,
        background: "radial-gradient(circle, #FFF4D6 0%, #FFC46B 45%, rgba(255,160,80,0) 70%)" });
      // lámpara de escritorio (izquierda)
      lamp = CINE.box(world, { left: "60px", top: "700px", width: "520px", height: "700px", mixBlendMode: "screen", background: "radial-gradient(40% 40% at 30% 50%, rgba(255,184,102,0.22), transparent 70%)" });
      // personaje
      charWrap = CINE.box(world, { left: CH.x + "px", top: CH.y + "px", width: CH.w + "px", height: CH.w + "px", transformOrigin: "50% 100%", isolation: "isolate" });
      ["blink", "dreamy", "surprised", "surpriseBack", "phoneLook", "ohNo", "facepalmTurn", "tired", "thinking", "thinkUp", "smart", "proud", "base", "youTilt", "lookDown", "sad"].forEach((p) => {
        const im = lib.el("img", { position: "absolute", left: "0", top: "0", width: CH.w + "px", height: CH.w + "px", display: "none" }, charWrap);
        im.src = `assets/personaje/${p}.png`; poses[p] = im; });
      const mk = (bg, blend) => CINE.box(charWrap, { left: "0", top: "0", width: CH.w + "px", height: CH.w + "px", background: bg, mixBlendMode: blend, webkitMaskSize: "100% 100%", maskSize: "100% 100%" });
      shade = mk("linear-gradient(100deg, #1E3358 0%, #5A7DB8 45%, #EAF2FF 100%)", "multiply");
      key = mk("radial-gradient(55% 60% at 75% 35%, rgba(150,205,255,0.7), transparent 72%)", "screen");
      warmKey = mk("radial-gradient(70% 80% at 80% 30%, rgba(255,170,90,0.85), transparent 70%)", "screen");
      redKey = mk(`radial-gradient(70% 70% at 75% 45%, ${lib.rgba(C.red, 0.8)}, transparent 75%)`, "screen");
      glow = CINE.box(world, { left: "150px", top: "560px", width: "900px", height: "800px", mixBlendMode: "screen", background: `radial-gradient(45% 45% at 70% 45%, ${lib.rgba("#3C8DFF", 0.32)}, transparent 70%)` });
      // Zzz
      for (let i = 0; i < 3; i++) zz.push(CINE.txt(world, "Z", { left: "0", top: "0", color: "#BFD8FF", font: `900 ${44 + i * 14}px ${REEL.FONT.display}`, textShadow: "0 0 18px rgba(150,200,255,0.8)" }));
      // escritorio, laptop (de espaldas, a la derecha) y celular
      const desk = CINE.box(world, { left: "100px", top: "1120px", width: "880px", height: "420px", background: "linear-gradient(180deg,#152238 0%,#05080E 45%)", borderTop: "4px solid #24344E" });
      CINE.box(desk, { left: "70px", top: "-50px", width: "74px", height: "84px", borderRadius: "8px 8px 16px 16px", background: "#0E1626", border: "3px solid #22324C" });
      const lap = CINE.box(world, { left: "650px", top: "930px", width: "330px", height: "200px", transform: "perspective(700px) rotateY(-34deg)", transformOrigin: "100% 50%", borderRadius: "12px 12px 4px 4px", background: "#1C2433", border: "6px solid #0A0E16", boxShadow: "0 0 70px rgba(60,141,255,0.45)" });
      CINE.box(lap, { left: "135px", top: "78px", width: "34px", height: "34px", borderRadius: "50%", background: "rgba(220,230,255,0.25)" });
      phone = CINE.box(world, { left: "250px", top: "1150px", width: "110px", height: "56px", borderRadius: "10px", background: "#0A0F18", border: "3px solid #222C3C", transform: "perspective(400px) rotateX(55deg)" });
      phoneGlow = CINE.box(world, { left: "155px", top: "1040px", width: "300px", height: "260px", mixBlendMode: "screen", opacity: 0, background: `radial-gradient(45% 45% at 50% 50%, ${lib.rgba(C.green, 0.7)}, transparent 70%)` });
      const r2 = lib.rng(11);
      for (let i = 0; i < 24; i++) dust.push({ n: CINE.box(world, { left: "0", top: "0", width: "4px", height: "4px", borderRadius: "50%", background: "rgba(220,220,255,0.6)" }), x: 380 + r2() * 520, y: 700 + r2() * 500, sp: 4 + r2() * 10, ph: r2() * 6.28 });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "cuarto" ? "block" : "none";
      if (sh[2] !== "cuarto") return;
      const k = sh[3], [s0, fx, fy, grow] = CAM[k], u = lib.P(t, sh[0], sh[1] - sh[0]);
      const s = s0 * (1 + (grow - 1) * lib.ease.inOutCubic(u));
      const shake = (k === "cu" || k === "ecu") ? 1 : 0.4;
      const jx = Math.sin(t * 1.7) * 3 * shake + Math.sin(t * 4.3) * 1.2 * shake, jy = Math.cos(t * 1.3) * 3 * shake;
      world.style.transform = `translate(${(540 - fx * s + jx).toFixed(1)}px,${(820 - fy * s + jy).toFixed(1)}px) scale(${s.toFixed(4)})`;
      const d = CINE.dawn(t), sleep = CINE.asleep(t);
      day.cv.style.opacity = d.toFixed(3); moon.style.opacity = (1 - d).toFixed(3);
      sun.style.opacity = d.toFixed(3); sun.style.transform = `translateY(${(80 * (1 - d) - 30 * lib.P(t, 30, 32)).toFixed(1)}px)`;
      // pose
      const p = CINE.poseAt(t);
      for (const n in poses) poses[n].style.display = n === p ? "block" : "none";
      if (p !== lastPose) { const m = `url(assets/personaje/${p}.png)`; [shade, key, warmKey, redKey].forEach((x) => { x.style.webkitMaskImage = m; x.style.maskImage = m; }); lastPose = p; }
      const breath = 1 + Math.sin(t * (sleep ? 0.9 : 1.6)) * (sleep ? 0.012 : 0.006);
      const wake = t >= 4.4 && t < 5.0 ? lib.ease.outBack(lib.P(t, 4.4, 0.35)) : 1;
      charWrap.style.transform = sleep ? `translateY(26px) rotate(-7deg) scale(1,${breath.toFixed(4)})` : `translateY(${((1 - wake) * 26).toFixed(1)}px) rotate(${((1 - wake) * -7).toFixed(2)}deg) scale(1,${breath.toFixed(4)})`;
      zz.forEach((z, i) => { const c = ((t * 0.6 + i / 3) % 1); z.style.display = sleep ? "block" : "none";
        z.style.transform = `translate(${(640 + c * 90 + i * 10).toFixed(1)}px,${(700 - c * 220).toFixed(1)}px)`; z.style.opacity = (Math.sin(c * Math.PI) * 0.9).toFixed(2); });
      // luz: fría de noche, cálida de día, roja al despertar
      const flick = 0.85 + 0.1 * Math.sin(t * 13) * Math.sin(t * 3.1);
      const red = (t >= 4.4 && t < 6.2) ? 0.6 + 0.4 * Math.sin(t * 22) : (t >= 37 && t < 39.3 ? 0.35 : 0);
      glow.style.opacity = ((1 - d) * flick).toFixed(3);
      key.style.opacity = ((1 - d) * flick).toFixed(3); warmKey.style.opacity = (d * 0.85).toFixed(3); redKey.style.opacity = red.toFixed(3);
      shade.style.opacity = (1 - d * 0.7).toFixed(3); lamp.style.opacity = (1 - d).toFixed(3);
      const br = (0.8 + d * 0.32) * (d > 0.5 ? 1 : flick * 1.12);
      charWrap.style.filter = `brightness(${br.toFixed(3)}) saturate(${(0.85 + d * 0.15).toFixed(2)}) contrast(1.1) drop-shadow(8px -2px 16px ${d > 0.5 ? "rgba(255,170,90,0.35)" : "rgba(60,141,255,0.35)"})`;
      // celular: se ilumina con cada venta (noche) y con cada mensaje (mañana)
      let ping = 0; [...REEL_CONFIG.PINGS, ...REEL_CONFIG.WAITS].forEach((a) => { if (t >= a) ping = Math.max(ping, 1 - (t - a) / 0.8); });
      const morningOn = t >= 28.9 && t < 33 ? 0.6 : 0;
      phoneGlow.style.opacity = Math.max(ping, morningOn).toFixed(3);
      phoneGlow.style.background = `radial-gradient(45% 45% at 50% 50%, ${lib.rgba(t > 28 ? C.red : C.green, 0.7)}, transparent 70%)`;
      phone.style.background = ping > 0.05 || morningOn ? (t > 28 ? "#5A1620" : "#145A3A") : "#0A0F18";
      dust.forEach((q) => { q.n.style.transform = `translate(${(q.x + Math.sin(t * 0.4 + q.ph) * 30).toFixed(1)}px,${(q.y - ((t * q.sp) % 400)).toFixed(1)}px)`; q.n.style.opacity = ((0.3 + 0.3 * Math.sin(t + q.ph)) * (0.6 + d * 0.6)).toFixed(2); });
    } });
})();
