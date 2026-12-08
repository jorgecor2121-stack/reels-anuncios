// Cámara de seguridad del pasillo, piso 23: blanco y negro, plano fijo, vacío… hasta la alerta de movimiento
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, view, ts, rec, alertBox, noise, nctx, nimg, lamps = [];
  REEL.scene({ id: "cctv", start: 0, end: 71, z: 11,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "#000" });
      view = CINE.box(r, { left: "0", top: "260px", width: W + "px", height: "1300px", overflow: "hidden", filter: "grayscale(1) contrast(1.25) brightness(0.9)" });
      const sv = lib.svg("svg", { width: W, height: 1300, viewBox: `0 0 ${W} 1300`, style: "position:absolute;left:0;top:0" }, view);
      // pasillo en perspectiva de un punto (cámara alta en la esquina)
      const vx = 610, vy = 520;
      lib.svg("rect", { x: 0, y: 0, width: W, height: 1300, fill: "#1A1D22" }, sv);
      lib.svg("path", { d: `M0 1300 L${vx - 90} ${vy + 120} L${vx + 90} ${vy + 120} L${W} 1300 Z`, fill: "#2C3036" }, sv);    // piso
      lib.svg("path", { d: `M0 0 L${vx - 90} ${vy - 110} L${vx + 90} ${vy - 110} L${W} 0 Z`, fill: "#121418" }, sv);          // techo
      lib.svg("path", { d: `M0 0 L${vx - 90} ${vy - 110} L${vx - 90} ${vy + 120} L0 1300 Z`, fill: "#22262C" }, sv);          // pared izq.
      lib.svg("path", { d: `M${W} 0 L${vx + 90} ${vy - 110} L${vx + 90} ${vy + 120} L${W} 1300 Z`, fill: "#1E2228" }, sv);    // pared der.
      lib.svg("rect", { x: vx - 90, y: vy - 110, width: 180, height: 230, fill: "#0C0E11" }, sv);                                // fondo oscuro
      lib.svg("rect", { x: vx - 30, y: vy - 40, width: 60, height: 160, fill: "#191C21", stroke: "#2A2E35", "stroke-width": 3 }, sv); // puerta del fondo
      // puertas laterales
      [[0.25, -1], [0.55, -1], [0.3, 1], [0.6, 1]].forEach(([d, side]) => {
        const k1 = d, k2 = d + 0.12, X = (k) => side < 0 ? (vx - 90) * k : W - (W - vx - 90) * k, Yt = (k) => (vy - 110) * k, Yb = (k) => 1300 - (1300 - vy - 120) * k;
        const x1 = X(k1), x2 = X(k2), top1 = Yt(k1) + (Yb(k1) - Yt(k1)) * 0.3, top2 = Yt(k2) + (Yb(k2) - Yt(k2)) * 0.3;
        lib.svg("path", { d: `M${x1} ${top1} L${x2} ${top2} L${x2} ${Yb(k2)} L${x1} ${Yb(k1)} Z`, fill: "#141619", stroke: "#33373E", "stroke-width": 3 }, sv);
      });
      // luces del techo
      [0.15, 0.4, 0.62, 0.8].forEach((k) => { const y = (vy - 110) * k + 10, w = 300 * (1 - k) + 30;
        lamps.push(lib.svg("rect", { x: vx - w / 2 + (1 - k) * -60, y, width: w, height: 16 * (1 - k) + 4, fill: "#E8E8E8", opacity: 0.85 }, sv)); });
      const lg = CINE.box(view, { inset: "0", background: "radial-gradient(60% 40% at 50% 60%, rgba(255,255,255,0.08), transparent 70%)" });
      // ruido de video
      const cv = lib.el("canvas", { position: "absolute", left: "0", top: "0", width: W + "px", height: "1300px", opacity: 0.18, mixBlendMode: "screen" }, view);
      cv.width = 216; cv.height = 260; nctx = cv.getContext("2d"); nimg = nctx.createImageData(216, 260);
      CINE.box(view, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 3px, transparent 3px 6px)" });
      CINE.box(view, { inset: "0", boxShadow: "inset 0 0 200px rgba(0,0,0,0.95)" });
      // rótulos de la cámara (dentro de la zona segura)
      CINE.txt(r, "CAM 07 · PASILLO · PISO 23", { left: "130px", top: "300px", color: "#E6E6E6", font: `700 32px ${FONT.mono}`, letterSpacing: "2px", textShadow: "0 0 6px #000" });
      rec = CINE.txt(r, "● REC", { right: "130px", top: "300px", color: C.red, font: `800 32px ${FONT.mono}` });
      ts = CINE.txt(r, "", { left: "130px", top: "350px", color: "#E6E6E6", font: `700 32px ${FONT.mono}`, letterSpacing: "2px", textShadow: "0 0 6px #000" });
      alertBox = CINE.box(r, { left: "130px", top: "1120px", width: "820px", height: "190px", borderRadius: "12px", background: "rgba(40,4,8,0.9)", border: `4px solid ${C.red}` });
      CINE.txt(alertBox, "⚠ MOVIMIENTO DETECTADO", { left: "0", top: "28px", width: "820px", textAlign: "center", color: C.red, font: `900 46px ${FONT.display}`, whiteSpace: "nowrap" });
      CINE.txt(alertBox, "ZONA: DETRÁS DEL PUESTO 1", { left: "0", top: "112px", width: "820px", textAlign: "center", color: "#fff", font: `700 32px ${FONT.mono}` });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "cctv" ? "block" : "none";
      if (sh[2] !== "cctv") return;
      const f = Math.floor(t * 24), rr = lib.rng(f + 7), d = nimg.data;
      for (let i = 0; i < d.length; i += 4) { const v = rr() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      nctx.putImageData(nimg, 0, 0);
      const sec = 4 + Math.floor(t - 47.6), fr = Math.floor((t * 30) % 30);
      ts.textContent = `08-12-2026  12:11:${String(sec).padStart(2, "0")}:${String(fr).padStart(2, "0")}`;
      rec.style.opacity = Math.floor(t * 2) % 2 ? 1 : 0.2;
      // un parpadeo de interferencia con «pero entonces»
      const gl = t >= 51.4 && t < 51.75; view.style.transform = gl ? `translateX(${(Math.sin(t * 120) * 18).toFixed(1)}px) skewX(${(Math.sin(t * 70) * 3).toFixed(1)}deg)` : "none";
      lamps.forEach((l, i) => l.setAttribute("opacity", i === 1 && t > 50.2 && Math.sin(t * 37) > 0.6 ? 0.3 : 0.85));
      alertBox.style.display = t >= 53.2 ? "block" : "none";
      if (t >= 53.2) alertBox.style.opacity = Math.floor(t * 6) % 2 ? 1 : 0.55;
    } });
})();
