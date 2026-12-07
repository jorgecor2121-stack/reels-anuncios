// Cámara de seguridad del pasillo: grano, timecode, puertas 401–404, sensor de movimiento, luz que se enciende
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, noise, nctx, cam, sensor, rec, tc, lightOn, zoneBox, doorGlow;
  REEL.scene({ id: "camara", start: 0, end: 67.5, z: 10,
    mount(r) {
      root = r;
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 40%", filter: "grayscale(0.6) sepia(0.3) hue-rotate(70deg) saturate(1.3) contrast(1.1)" });
      CINE.box(cam, { inset: "0", background: "#0A110C" });
      const s = lib.svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: "position:absolute;left:0;top:0" }, cam);
      const vx = 540, vy = 820;  // punto de fuga
      lib.svg("path", { d: `M0 0 L${W} 0 L${vx + 110} ${vy - 160} L${vx - 110} ${vy - 160} Z`, fill: "#1A2A20" }, s);
      lib.svg("path", { d: `M0 ${H} L${W} ${H} L${vx + 110} ${vy + 130} L${vx - 110} ${vy + 130} Z`, fill: "#223428" }, s);
      lib.svg("path", { d: `M0 0 L${vx - 110} ${vy - 160} L${vx - 110} ${vy + 130} L0 ${H} Z`, fill: "#142019" }, s);
      lib.svg("path", { d: `M${W} 0 L${vx + 110} ${vy - 160} L${vx + 110} ${vy + 130} L${W} ${H} Z`, fill: "#111C15" }, s);
      // luces de techo
      for (let i = 0; i < 4; i++) { const f = 1 - i * 0.24, w = 260 * f, y = 150 + (vy - 160 - 150) * (i / 4);
        lib.svg("rect", { x: vx - w / 2, y: y, width: w, height: 18 * f, fill: "#4A6A55" }, s); }
      // puertas (derecha) 401–403 y la 404 al fondo
      [[0.15, "401"], [0.4, "402"], [0.62, "403"]].forEach(([u, n]) => {
        const x1 = W - (W - vx - 110) * u, x2 = W - (W - vx - 110) * (u + 0.16);
        const y1t = (vy - 160) * u, y2t = (vy - 160) * (u + 0.16), y1b = H - (H - vy - 130) * u, y2b = H - (H - vy - 130) * (u + 0.16);
        lib.svg("path", { d: `M${x1} ${y1t + (y1b - y1t) * 0.25} L${x2} ${y2t + (y2b - y2t) * 0.25} L${x2} ${y2b} L${x1} ${y1b} Z`, fill: "#0A120D", stroke: "#2E4536", "stroke-width": 3 }, s);
        const t0 = lib.svg("text", { x: (x1 + x2) / 2, y: y1t + (y1b - y1t) * 0.2, fill: "#6F9A7E", "font-family": "JetBrains Mono", "font-size": 30 * (1 - u * 0.8), "text-anchor": "middle" }, s); t0.textContent = n; });
      lib.svg("rect", { x: vx - 70, y: vy - 120, width: 140, height: 250, fill: "#050906", stroke: "#2E4536", "stroke-width": 3 }, s);
      const t4 = lib.svg("text", { x: vx, y: vy - 132, fill: "#9FC2A8", "font-family": "JetBrains Mono", "font-size": 26, "text-anchor": "middle" }, s); t4.textContent = "404";
      doorGlow = lib.svg("rect", { x: vx - 70, y: vy - 120, width: 140, height: 250, fill: "#FFE0A0", opacity: 0 }, s);
      lightOn = CINE.box(cam, { inset: "0", background: "radial-gradient(60% 50% at 50% 40%, rgba(255,240,200,0.35), transparent 70%)", opacity: 0 });
      zoneBox = CINE.box(cam, { left: "300px", top: "560px", width: "480px", height: "600px", border: `5px dashed ${C.red}`, opacity: 0 });
      // ruido
      const cv = lib.el("canvas", { position: "absolute", left: "0", top: "0", width: W + "px", height: H + "px", opacity: 0.22, mixBlendMode: "screen" }, r);
      cv.width = 216; cv.height = 384; nctx = cv.getContext("2d"); noise = cv.getContext("2d").createImageData(216, 384);
      CINE.box(r, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.3) 0 3px, transparent 3px 6px)" });
      CINE.box(r, { inset: "0", boxShadow: "inset 0 0 260px rgba(0,0,0,0.95)" });
      const hud = { color: "#DFF5E6", font: `600 32px ${FONT.mono}`, letterSpacing: "2px", textShadow: "0 0 6px #000" };
      CINE.txt(r, "CAM 03 · PASILLO · PISO 23", Object.assign({ left: "120px", top: "190px" }, hud));
      rec = CINE.txt(r, "● REC", Object.assign({ right: "120px", top: "190px", color: C.red }, hud));
      tc = CINE.txt(r, "", Object.assign({ left: "120px", top: "1250px" }, hud));
      sensor = CINE.txt(r, "SENSOR DE MOVIMIENTO · ACTIVADO", { left: "108px", top: "1150px", width: "864px", padding: "20px 0", textAlign: "center", background: C.red, color: "#fff", font: `800 36px ${FONT.mono}`, letterSpacing: "2px", opacity: 0 });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "camara" ? "block" : "none";
      if (sh[2] !== "camara") return;
      const u = lib.P(t, sh[0], sh[1] - sh[0]);
      cam.style.transform = `scale(${(1.02 + 0.06 * u).toFixed(4)})`;
      const f = Math.floor(t * 30), rr = lib.rng(f + 1), d = noise.data;
      for (let i = 0; i < d.length; i += 4) { const v = rr() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      nctx.putImageData(noise, 0, 0);
      rec.style.opacity = Math.floor(t * 2) % 2 ? 1 : 0.2;
      const secs = Math.floor((t - 35.6) + 12);
      tc.textContent = `07/12/2026  00:03:${String(secs).padStart(2, "0")}`;
      const on = t >= 39.06;
      sensor.style.opacity = on ? (Math.floor(t * 4) % 2 ? 1 : 0.35) : 0;
      zoneBox.style.opacity = on ? (Math.floor(t * 4) % 2 ? 0.9 : 0.2) : 0;
      // la puerta 404 parpadea levemente con el sensor
      doorGlow.setAttribute("opacity", on ? (0.08 + 0.08 * Math.sin(t * 25)).toFixed(3) : 0);
      lightOn.style.opacity = 0;
    } });
})();
