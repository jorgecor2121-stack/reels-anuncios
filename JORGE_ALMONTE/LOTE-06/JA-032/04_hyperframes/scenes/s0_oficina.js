// Oficina de noche, piso 23: ciudad, escritorios vacíos, pasillo, monitor y el personaje iluminado por la pantalla
(function () {
  const { lib, C, W, H } = REEL;
  let door404, dPanel, dIn, dLeak, dFloor, shade, key, warmKey, redKey, lastPose = "", root, world, poses = {}, glow, redGlow, hall, hallLight, warmRim, monitorScreen, charWrap, keysGlow, dust = [];
  const CH = { x: 300, y: 690, w: 480 };
  const CAM = {
    wide: [1.0, 540, 900, 1.08], med: [1.75, 540, 930, 1.06], medL: [1.75, 470, 930, 1.05], cu: [2.7, 540, 860, 1.06],
    ecu: [3.7, 540, 830, 1.05], zoom: [1.9, 520, 880, 2.0], final: [1.2, 540, 700, 1.04], detras: [1.35, 400, 790, 1.12] };
  REEL.scene({ id: "oficina", start: 0, end: 71, z: 0,
    mount(r) {
      root = r;
      world = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "0 0" });
      // cielo y ciudad
      const { ctx } = lib.canvasLayer(world);
      const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, "#02040A"); g.addColorStop(1, "#0B1830");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const r1 = lib.rng(23);
      for (let layer = 0; layer < 3; layer++) {
        let x = -20;
        while (x < W) {
          const bw = 50 + r1() * 110, bh = 180 + r1() * (420 - layer * 90), top = 1060 - bh - layer * 40;
          ctx.fillStyle = ["#050A14", "#07101F", "#0A1528"][layer]; ctx.fillRect(x, top, bw, 1100 - top);
          for (let wy = top + 14; wy < 1040; wy += 22) for (let wx = x + 8; wx < x + bw - 10; wx += 16)
            if (r1() < 0.16 - layer * 0.03) { ctx.fillStyle = r1() < 0.7 ? "rgba(255,214,150,0.55)" : "rgba(150,200,255,0.5)"; ctx.fillRect(wx, wy, 6, 9); }
          x += bw + 6;
        }
      }
      // ventanal (marcos)
      ctx.fillStyle = "#020306";
      for (let i = 0; i <= 6; i++) ctx.fillRect(i * 180 - 6, 0, 12, 1100);
      ctx.fillRect(0, 380, W, 10);
      // techo y piso
      ctx.fillStyle = "#04070D"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 150); ctx.lineTo(0, 150); ctx.fill();
      for (let i = 0; i < 4; i++) { ctx.fillStyle = "rgba(120,150,190,0.08)"; ctx.fillRect(140 + i * 220, 40 + i * 8, 140, 14); }
      const fl = ctx.createLinearGradient(0, 1060, 0, H); fl.addColorStop(0, "#081120"); fl.addColorStop(1, "#020408");
      ctx.fillStyle = fl; ctx.fillRect(0, 1060, W, H - 1060);
      // escritorios vacíos con monitores apagados (fondo)
      [[40, 1000, 0.55], [820, 990, 0.6], [600, 1010, 0.45]].forEach(([x, y, s]) => {
        ctx.fillStyle = "#03060B"; ctx.fillRect(x, y + 60 * s, 260 * s, 18 * s); ctx.fillRect(x + 20 * s, y + 78 * s, 10 * s, 120 * s); ctx.fillRect(x + 220 * s, y + 78 * s, 10 * s, 120 * s);
        ctx.fillStyle = "#060B15"; ctx.fillRect(x + 60 * s, y - 60 * s, 140 * s, 100 * s);
        ctx.strokeStyle = "rgba(89,216,255,0.12)"; ctx.lineWidth = 2; ctx.strokeRect(x + 60 * s, y - 60 * s, 140 * s, 100 * s);
        ctx.fillStyle = "#04080F"; ctx.beginPath(); ctx.ellipse(x + 130 * s, y + 40 * s, 50 * s, 70 * s, 0, 0, 6.28); ctx.fill();
      });
      // pasillo (puerta a la izquierda)
      hall = CINE.box(world, { left: "0", top: "640px", width: "150px", height: "470px", background: "#010204", borderRight: "6px solid #0A1220" });
      hallLight = CINE.box(world, { left: "0", top: "640px", width: "150px", height: "470px", opacity: 0,
        background: `linear-gradient(90deg, ${lib.rgba(C.warm, 0.95)}, ${lib.rgba(C.warm, 0.55)})` });
      warmRim = CINE.box(world, { left: "0", top: "500px", width: "700px", height: "1000px", opacity: 0,
        background: `radial-gradient(60% 50% at 0% 45%, ${lib.rgba(C.warm, 0.35)}, transparent 70%)`, mixBlendMode: "screen" });
      // la puerta de la Sala 404, detrás de su silla (solo aparece al final)
      door404 = CINE.box(world, { left: "150px", top: "500px", width: "260px", height: "600px", opacity: 0 });
      CINE.box(door404, { left: "-14px", top: "-14px", width: "288px", height: "614px", border: "14px solid #0D141F", background: "#000" });
      dIn = CINE.box(door404, { left: "0", top: "0", width: "260px", height: "600px", background: "radial-gradient(60% 40% at 50% 45%, rgba(255,59,78,0.22), #000 75%)" });
      dLeak = CINE.box(door404, { left: "0", top: "0", width: "6px", height: "600px", background: "rgba(255,90,100,0.9)", boxShadow: "0 0 24px rgba(255,59,78,0.9)", opacity: 0 });
      dPanel = CINE.box(door404, { left: "0", top: "0", width: "260px", height: "600px", background: "linear-gradient(90deg,#151D2A,#0C121B)", border: "2px solid #1E2A3C", transformOrigin: "0 50%" });
      CINE.box(dPanel, { left: "216px", top: "300px", width: "16px", height: "52px", borderRadius: "6px", background: "#3D4A5E" });
      [40, 330].forEach((y) => CINE.box(dPanel, { left: "28px", top: y + "px", width: "204px", height: "230px", border: "2px solid #1B2535" }));
      CINE.txt(door404, "SALA 404", { left: "40px", top: "-74px", width: "180px", height: "46px", borderRadius: "6px", background: "#141C28", color: "#6C7D98", textAlign: "center", lineHeight: "46px", font: `800 26px ${REEL.FONT.mono}`, letterSpacing: "3px" });
      dFloor = CINE.box(world, { left: "120px", top: "1080px", width: "420px", height: "60px", opacity: 0, background: "radial-gradient(50% 50% at 30% 0%, rgba(255,59,78,0.35), transparent 70%)" });
      // personaje (todas las poses, se muestra una)
      charWrap = CINE.box(world, { left: CH.x + "px", top: CH.y + "px", width: CH.w + "px", height: CH.w + "px", transformOrigin: "50% 100%" });
      ["lookDown", "surprised", "sad", "skeptic", "turnLeft", "oops", "thinking", "ohNo", "base", "lookLeft", "lookRight", "lookUp", "tired", "blink"].forEach((p) => {
        const im = lib.el("img", { position: "absolute", left: "0", top: "0", width: CH.w + "px", height: CH.w + "px", display: "none" }, charWrap);
        im.src = `assets/personaje/${p}.png`; poses[p] = im; });
      charWrap.style.isolation = "isolate";
      const mk = (bg, blend) => CINE.box(charWrap, { left: "0", top: "0", width: CH.w + "px", height: CH.w + "px", background: bg, mixBlendMode: blend,
        webkitMaskSize: "100% 100%", maskSize: "100% 100%" });
      shade = mk("linear-gradient(100deg, #1E3358 0%, #5A7DB8 45%, #EAF2FF 100%)", "multiply");
      key = mk("radial-gradient(55% 60% at 75% 35%, rgba(150,205,255,0.75), transparent 72%)", "screen");
      warmKey = mk(`radial-gradient(60% 75% at 0% 40%, rgba(255,138,42,0.9), transparent 65%)`, "screen");
      redKey = mk(`radial-gradient(70% 70% at 70% 40%, ${lib.rgba(C.red, 0.8)}, transparent 75%)`, "screen");
      // luz del monitor sobre él (fría) y luz de alerta (roja)
      glow = CINE.box(world, { left: "150px", top: "560px", width: "900px", height: "800px", mixBlendMode: "screen",
        background: `radial-gradient(45% 45% at 70% 45%, ${lib.rgba("#3C8DFF", 0.35)}, transparent 70%)` });
      redGlow = CINE.box(world, { left: "150px", top: "560px", width: "900px", height: "800px", mixBlendMode: "screen", opacity: 0,
        background: `radial-gradient(50% 50% at 70% 45%, ${lib.rgba(C.red, 0.55)}, transparent 70%)` });
      // escritorio, teclado, taza
      const desk = CINE.box(world, { left: "120px", top: "1120px", width: "860px", height: "420px", background: "linear-gradient(180deg,#0E1A2C 0%,#04070C 40%)", borderTop: "4px solid #1C2C44" });
      keysGlow = CINE.box(desk, { left: "290px", top: "26px", width: "300px", height: "56px", borderRadius: "10px", background: "#0A1424", boxShadow: "0 0 30px rgba(89,216,255,0.35)", border: "2px solid rgba(89,216,255,0.4)" });
      for (let i = 0; i < 3; i++) CINE.box(keysGlow, { left: "16px", top: 8 + i * 15 + "px", width: "268px", height: "8px", borderRadius: "3px", background: "rgba(89,216,255,0.25)" });
      CINE.box(desk, { left: "120px", top: "-40px", width: "70px", height: "80px", borderRadius: "8px 8px 14px 14px", background: "#0B1220", border: "3px solid #1A2840" });
      // monitor de frente-derecha (lo vemos de lado: su luz le pega en la cara)
      const mon = CINE.box(world, { left: "690px", top: "870px", width: "300px", height: "230px", transform: "perspective(600px) rotateY(-38deg)", transformOrigin: "100% 50%" });
      monitorScreen = CINE.box(mon, { left: "0", top: "0", width: "300px", height: "190px", borderRadius: "10px", background: "#0B1D36", border: "8px solid #05080E", boxShadow: "0 0 60px rgba(60,141,255,0.55)" });
      CINE.box(mon, { left: "135px", top: "190px", width: "30px", height: "50px", background: "#05080E" });
      // partículas de polvo en la luz
      const r2 = lib.rng(7);
      for (let i = 0; i < 26; i++) dust.push({ n: CINE.box(world, { left: "0", top: "0", width: "4px", height: "4px", borderRadius: "50%", background: "rgba(170,210,255,0.6)" }),
        x: 380 + r2() * 520, y: 700 + r2() * 500, sp: 4 + r2() * 10, ph: r2() * 6.28 });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "oficina" ? "block" : "none";
      if (sh[2] !== "oficina") return;
      const k = sh[3], [s0, fx, fy, grow] = CAM[k], u = lib.P(t, sh[0], sh[1] - sh[0]);
      let s = s0 * (1 + (grow - 1) * lib.ease.inOutCubic(u));
      if (k === "zoom") s = s0 + (3.9 - s0) * lib.ease.inOutCubic(u);
      const shake = (k === "cu" || k === "ecu" || k === "zoom") ? 1 : 0.4;
      const jx = Math.sin(t * 1.7) * 3 * shake + Math.sin(t * 4.3) * 1.2 * shake, jy = Math.cos(t * 1.3) * 3 * shake;
      world.style.transform = `translate(${(540 - fx * s + jx).toFixed(1)}px,${(820 - fy * s + jy).toFixed(1)}px) scale(${s.toFixed(4)})`;
      const p = CINE.poseAt(t);
      for (const n in poses) poses[n].style.display = n === p ? "block" : "none";
      if (p !== lastPose) { const u = `url(assets/personaje/${p}.png)`; [shade, key, warmKey, redKey].forEach((m) => { m.style.webkitMaskImage = u; m.style.maskImage = u; }); lastPose = p; }
      const breath = 1 + Math.sin(t * 1.6) * 0.006;
      charWrap.style.transform = `scale(1,${breath.toFixed(4)})`;
      // luz: parpadeo frío del monitor, rojo con cada alerta, cálida del pasillo al final
      const a = CINE.lastAlert(t), ra = Math.max(0, 1 - (t - a) / 1.6) * (t - a >= 0 ? 1 : 0);
      const flick = 0.85 + 0.1 * Math.sin(t * 13) * Math.sin(t * 3.1);
      glow.style.opacity = flick.toFixed(3);
      redGlow.style.opacity = (ra * (0.6 + 0.4 * Math.sin(t * 30))).toFixed(3);
      const hallOn = t >= REEL_CONFIG.HALL ? lib.ease.outCubic(lib.P(t, REEL_CONFIG.HALL, 0.5)) * (t < REEL_CONFIG.HALL + 0.55 ? (Math.sin(t * 60) > 0 ? 1 : 0.3) : 1) : 0;
      hallLight.style.opacity = hallOn.toFixed(3); warmRim.style.opacity = (hallOn * (k === "final" ? 0.6 : 1)).toFixed(3);
      const dark = k === "final" ? 0.55 : 0.8;
      charWrap.style.filter = `brightness(${(dark * flick * 1.15).toFixed(3)}) saturate(0.85) contrast(1.12) drop-shadow(8px -2px 16px rgba(60,141,255,0.35))`;
      key.style.opacity = flick.toFixed(3); warmKey.style.opacity = (hallOn * 0.65).toFixed(3); redKey.style.opacity = (ra * (0.6 + 0.4 * Math.sin(t * 30))).toFixed(3);
      monitorScreen.style.background = ra > 0.05 ? lib.mix("#0B1D36", "#5A0E18", ra) : "#0B1D36";
      // Sala 404: surge de la sombra detrás de él y la puerta se abre despacio
      const dOn = k === "detras" ? lib.ease.inOutCubic(lib.P(t, 54.0, 1.2)) : 0, op = lib.ease.inOutCubic(lib.P(t, 55.6, 3.4));
      door404.style.opacity = dOn.toFixed(3); dFloor.style.opacity = (dOn * op).toFixed(3);
      dPanel.style.transform = `perspective(1200px) rotateY(${(-62 * op).toFixed(1)}deg)`;
      dLeak.style.opacity = (op > 0.01 && op < 0.15 ? 1 : 0).toString();
      if (k === "detras") { charWrap.style.filter = `brightness(${(0.55 * flick).toFixed(3)}) saturate(0.7) contrast(1.15)`; glow.style.opacity = (0.6 * flick).toFixed(3); }
      dust.forEach((d) => { d.n.style.transform = `translate(${(d.x + Math.sin(t * 0.4 + d.ph) * 30).toFixed(1)}px,${(d.y - ((t * d.sp) % 400)).toFixed(1)}px)`; d.n.style.opacity = (0.3 + 0.3 * Math.sin(t + d.ph)).toFixed(2); });
    } });
})();
