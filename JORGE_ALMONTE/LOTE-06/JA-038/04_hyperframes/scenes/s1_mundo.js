// «La IA puede crear un negocio, pero no puede hacer esto por ti»: fondo negro, personajes blancos minimalistas.
// Todo se dibuja desde cero en cada cuadro a partir de t (SVG en texto).
(function () {
  const { lib, FONT } = REEL;
  const { clamp, lerp, E, ease, hash } = lib;
  const WH = "#F2F2F0", Y = "#FFD23F", R = "#FF4D5E", G = "#5E6675", D = "#050506";
  const f = (n) => (+n).toFixed(1);
  const pop = (t, t0, d = 0.38) => ({ k: t < t0 ? 0 : ease.outBack(clamp((t - t0) / d), 2.2), o: clamp((t - t0) / 0.15) });
  const G_ = (x, y, k, o, inner) => k <= 0.001 || o <= 0.001 ? "" : `<g opacity="${f(o)}" transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(3)}) translate(${f(-x)} ${f(-y)})">${inner}</g>`;
  const at = (t, t0, x, y, inner, d) => { const p = pop(t, t0, d); return G_(x, y, p.k, p.o, inner); };
  const stroke = (c, w) => `stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

  // ── piezas ──
  function person(x, y, s, opt = {}) {
    const c = opt.c || WH, L = 66 * s, sh = y - 132 * s;
    const aL = (opt.aL ?? 14) * Math.PI / 180, aR = (opt.aR ?? 14) * Math.PI / 180;
    const sw = opt.walk != null ? Math.sin(opt.walk) * 20 * s : 0;
    const bob = opt.walk != null ? Math.abs(Math.cos(opt.walk)) * 4 * s : 0;
    const yy = y - bob;
    return `<g ${stroke(c, 7 * s)}>
      <line x1="${f(x)}" y1="${f(yy - 148 * s)}" x2="${f(x)}" y2="${f(yy - 70 * s)}"/>
      <line x1="${f(x)}" y1="${f(yy - 70 * s)}" x2="${f(x - 24 * s + sw)}" y2="${f(y)}"/>
      <line x1="${f(x)}" y1="${f(yy - 70 * s)}" x2="${f(x + 24 * s - sw)}" y2="${f(y)}"/>
      <line x1="${f(x)}" y1="${f(sh - bob)}" x2="${f(x - Math.sin(aL) * L)}" y2="${f(sh - bob + Math.cos(aL) * L)}"/>
      <line x1="${f(x)}" y1="${f(sh - bob)}" x2="${f(x + Math.sin(aR) * L)}" y2="${f(sh - bob + Math.cos(aR) * L)}"/>
    </g><circle cx="${f(x)}" cy="${f(yy - 178 * s)}" r="${f(27 * s)}" fill="${c}"/>`;
  }
  function laptop(x, y, s, on = 0, label = "") {
    let g = `<rect x="${f(x - 60 * s)}" y="${f(y - 92 * s)}" width="${f(120 * s)}" height="${f(80 * s)}" rx="${f(7 * s)}" ${stroke(WH, 6 * s)} fill="${on > 0 ? `rgba(255,210,63,${(0.28 * on).toFixed(2)})` : D}"/>
      <line x1="${f(x - 78 * s)}" y1="${f(y)}" x2="${f(x + 78 * s)}" y2="${f(y)}" ${stroke(WH, 8 * s)}/>`;
    if (on > 0) g = `<g filter="url(#gl)">${g}</g>`;
    if (label) g += `<text x="${f(x)}" y="${f(y - 40 * s)}" text-anchor="middle" font-family='${FONT.display}' font-weight="900" font-size="${f(34 * s)}" fill="${WH}" opacity="${f(on)}">${label}</text>`;
    return g;
  }
  function desk(x1, x2, y) { return `<g ${stroke(WH, 6)}><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1 + 14}" y1="${y}" x2="${x1 + 14}" y2="${y + 100}"/><line x1="${x2 - 14}" y1="${y}" x2="${x2 - 14}" y2="${y + 100}"/></g>`; }
  function store(x, y, s, d = 1, c = WH) {
    const P = `M${f(x - 90 * s)} ${f(y)} L${f(x - 90 * s)} ${f(y - 118 * s)} L${f(x + 90 * s)} ${f(y - 118 * s)} L${f(x + 90 * s)} ${f(y)} Z
      M${f(x - 104 * s)} ${f(y - 118 * s)} L${f(x - 84 * s)} ${f(y - 168 * s)} L${f(x + 84 * s)} ${f(y - 168 * s)} L${f(x + 104 * s)} ${f(y - 118 * s)}
      M${f(x - 104 * s)} ${f(y - 118 * s)} Q${f(x - 78 * s)} ${f(y - 98 * s)} ${f(x - 52 * s)} ${f(y - 118 * s)} Q${f(x - 26 * s)} ${f(y - 98 * s)} ${f(x)} ${f(y - 118 * s)} Q${f(x + 26 * s)} ${f(y - 98 * s)} ${f(x + 52 * s)} ${f(y - 118 * s)} Q${f(x + 78 * s)} ${f(y - 98 * s)} ${f(x + 104 * s)} ${f(y - 118 * s)}
      M${f(x + 30 * s)} ${f(y)} L${f(x + 30 * s)} ${f(y - 66 * s)} L${f(x + 66 * s)} ${f(y - 66 * s)} L${f(x + 66 * s)} ${f(y)}
      M${f(x - 66 * s)} ${f(y - 66 * s)} L${f(x - 10 * s)} ${f(y - 66 * s)} L${f(x - 10 * s)} ${f(y - 30 * s)} L${f(x - 66 * s)} ${f(y - 30 * s)} Z`;
    return `<path d="${P}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1 - d).toFixed(3)}" ${stroke(c, 6 * s)}/>`;
  }
  function robot(x, y, s, arm = 0) {
    const ax = x + 38 * s, ay = y - 128 * s, a = (40 + arm) * Math.PI / 180;
    return `<g ${stroke(WH, 6 * s)}>
      <rect x="${f(x - 32 * s)}" y="${f(y - 214 * s)}" width="${f(64 * s)}" height="${f(50 * s)}" rx="${f(8 * s)}"/>
      <line x1="${f(x)}" y1="${f(y - 214 * s)}" x2="${f(x)}" y2="${f(y - 238 * s)}"/>
      <rect x="${f(x - 38 * s)}" y="${f(y - 154 * s)}" width="${f(76 * s)}" height="${f(88 * s)}" rx="${f(6 * s)}"/>
      <line x1="${f(x - 18 * s)}" y1="${f(y - 66 * s)}" x2="${f(x - 18 * s)}" y2="${f(y)}"/><line x1="${f(x + 18 * s)}" y1="${f(y - 66 * s)}" x2="${f(x + 18 * s)}" y2="${f(y)}"/>
      <line x1="${f(x - 38 * s)}" y1="${f(ay)}" x2="${f(x - 62 * s)}" y2="${f(ay + 50 * s)}"/>
      <line x1="${f(ax)}" y1="${f(ay)}" x2="${f(ax + Math.sin(a) * 62 * s)}" y2="${f(ay - Math.cos(a) * 62 * s + 40 * s)}"/>
    </g><circle cx="${f(x)}" cy="${f(y - 244 * s)}" r="${f(7 * s)}" fill="${Y}"/>
      <circle cx="${f(x - 13 * s)}" cy="${f(y - 190 * s)}" r="${f(6 * s)}" fill="${Y}"/><circle cx="${f(x + 13 * s)}" cy="${f(y - 190 * s)}" r="${f(6 * s)}" fill="${Y}"/>`;
  }
  function camera(x, y, s) {
    return `<g ${stroke(WH, 6 * s)}><rect x="${f(x - 55 * s)}" y="${f(y - 36 * s)}" width="${f(110 * s)}" height="${f(72 * s)}" rx="${f(10 * s)}"/>
      <path d="M${f(x - 22 * s)} ${f(y - 36 * s)} L${f(x - 12 * s)} ${f(y - 52 * s)} L${f(x + 12 * s)} ${f(y - 52 * s)} L${f(x + 22 * s)} ${f(y - 36 * s)}"/>
      <circle cx="${f(x)}" cy="${f(y)}" r="${f(22 * s)}"/></g><circle cx="${f(x + 38 * s)}" cy="${f(y - 22 * s)}" r="${f(5 * s)}" fill="${R}"/>`;
  }
  function page(x, y, s) {
    return `<g ${stroke(WH, 5 * s)}><rect x="${f(x - 70 * s)}" y="${f(y - 55 * s)}" width="${f(140 * s)}" height="${f(110 * s)}" rx="${f(8 * s)}"/>
      <line x1="${f(x - 70 * s)}" y1="${f(y - 30 * s)}" x2="${f(x + 70 * s)}" y2="${f(y - 30 * s)}"/>
      <line x1="${f(x - 48 * s)}" y1="${f(y - 2 * s)}" x2="${f(x + 40 * s)}" y2="${f(y - 2 * s)}"/><line x1="${f(x - 48 * s)}" y1="${f(y + 20 * s)}" x2="${f(x + 10 * s)}" y2="${f(y + 20 * s)}"/></g>
      ${[0, 1, 2].map((i) => `<circle cx="${f(x - 56 * s + i * 13 * s)}" cy="${f(y - 43 * s)}" r="${f(3.5 * s)}" fill="${WH}"/>`).join("")}`;
  }
  function product(x, y, s, kind = 0) {
    if (kind === 1) return `<g filter="url(#gl)"><circle cx="${f(x)}" cy="${f(y)}" r="${f(38 * s)}" fill="${Y}"/></g>
      <path d="M${f(x)} ${f(y - 20 * s)} L${f(x + 6 * s)} ${f(y - 6 * s)} L${f(x + 21 * s)} ${f(y - 6 * s)} L${f(x + 9 * s)} ${f(y + 4 * s)} L${f(x + 14 * s)} ${f(y + 20 * s)} L${f(x)} ${f(y + 10 * s)} L${f(x - 14 * s)} ${f(y + 20 * s)} L${f(x - 9 * s)} ${f(y + 4 * s)} L${f(x - 21 * s)} ${f(y - 6 * s)} L${f(x - 6 * s)} ${f(y - 6 * s)} Z" fill="${D}"/>`;
    return `<g ${stroke(WH, 5 * s)}><path d="M${f(x)} ${f(y - 40 * s)} L${f(x + 40 * s)} ${f(y - 20 * s)} L${f(x + 40 * s)} ${f(y + 24 * s)} L${f(x)} ${f(y + 44 * s)} L${f(x - 40 * s)} ${f(y + 24 * s)} L${f(x - 40 * s)} ${f(y - 20 * s)} Z
      M${f(x - 40 * s)} ${f(y - 20 * s)} L${f(x)} ${f(y)} L${f(x + 40 * s)} ${f(y - 20 * s)} M${f(x)} ${f(y)} L${f(x)} ${f(y + 44 * s)}"/></g>`;
  }
  function ad(x, y, s) {
    return `<g ${stroke(WH, 5 * s)}><rect x="${f(x - 70 * s)}" y="${f(y - 48 * s)}" width="${f(140 * s)}" height="${f(96 * s)}" rx="${f(8 * s)}"/>
      <path d="M${f(x - 36 * s)} ${f(y - 10 * s)} L${f(x - 10 * s)} ${f(y - 10 * s)} L${f(x + 24 * s)} ${f(y - 30 * s)} L${f(x + 24 * s)} ${f(y + 30 * s)} L${f(x - 10 * s)} ${f(y + 10 * s)} L${f(x - 36 * s)} ${f(y + 10 * s)} Z"/>
      <line x1="${f(x + 38 * s)}" y1="${f(y - 18 * s)}" x2="${f(x + 50 * s)}" y2="${f(y - 26 * s)}"/><line x1="${f(x + 38 * s)}" y1="${f(y + 18 * s)}" x2="${f(x + 50 * s)}" y2="${f(y + 26 * s)}"/></g>`;
  }
  function phone(x, y, s) {
    return `<g ${stroke(WH, 5 * s)}><rect x="${f(x - 40 * s)}" y="${f(y - 72 * s)}" width="${f(80 * s)}" height="${f(144 * s)}" rx="${f(14 * s)}"/>
      <rect x="${f(x - 26 * s)}" y="${f(y - 50 * s)}" width="${f(52 * s)}" height="${f(52 * s)}" rx="${f(4 * s)}"/></g>
      <path d="M${f(x - 14 * s)} ${f(y + 22 * s)} a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(14 * s)} 0 a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(14 * s)} 0 q0 ${f(10 * s)} ${f(-14 * s)} ${f(20 * s)} q${f(-14 * s)} ${f(-10 * s)} ${f(-14 * s)} ${f(-20 * s)}" fill="${R}"/>`;
  }
  function coin(x, y, s) {
    return `<g filter="url(#gl)"><circle cx="${f(x)}" cy="${f(y)}" r="${f(40 * s)}" fill="${Y}"/></g>
      <text x="${f(x)}" y="${f(y + 17 * s)}" text-anchor="middle" font-family='${FONT.display}' font-weight="900" font-size="${f(50 * s)}" fill="${D}">$</text>`;
  }
  function bubble(x, y, s, ch, c = WH) {
    return `<path d="M${f(x - 46 * s)} ${f(y - 40 * s)} h${f(92 * s)} a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(14 * s)} ${f(14 * s)} v${f(46 * s)} a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(-14 * s)} ${f(14 * s)} h${f(-50 * s)} l${f(-22 * s)} ${f(22 * s)} l${f(4 * s)} ${f(-22 * s)} h${f(-24 * s)} a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(-14 * s)} ${f(-14 * s)} v${f(-46 * s)} a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(14 * s)} ${f(-14 * s)} z" ${stroke(c, 5 * s)} fill="${D}"/>
      <text x="${f(x)}" y="${f(y + 18 * s)}" text-anchor="middle" font-family='${FONT.display}' font-weight="900" font-size="${f(52 * s)}" fill="${c}">${ch}</text>`;
  }
  function bulb(x, y, s) {
    return `<g filter="url(#gl)"><circle cx="${f(x)}" cy="${f(y)}" r="${f(30 * s)}" fill="${Y}"/></g>
      <g ${stroke(WH, 5 * s)}><line x1="${f(x - 14 * s)}" y1="${f(y + 40 * s)}" x2="${f(x + 14 * s)}" y2="${f(y + 40 * s)}"/><line x1="${f(x - 10 * s)}" y1="${f(y + 52 * s)}" x2="${f(x + 10 * s)}" y2="${f(y + 52 * s)}"/></g>
      ${[0, 1, 2, 3, 4].map((i) => { const a = (-150 + i * 30) * Math.PI / 180; return `<line x1="${f(x + Math.cos(a) * 44 * s)}" y1="${f(y + Math.sin(a) * 44 * s)}" x2="${f(x + Math.cos(a) * 62 * s)}" y2="${f(y + Math.sin(a) * 62 * s)}" ${stroke(Y, 5 * s)}/>`; }).join("")}`;
  }
  const link = (x1, y1, x2, y2, d, c = WH, o = 0.5) => d <= 0 ? "" :
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(lerp(x1, x2, d))}" y2="${f(lerp(y1, y2, d))}" ${stroke(c, 4)} stroke-dasharray="2 14" opacity="${o}"/>`;
  const dot = (x1, y1, x2, y2, u, c = Y) => u <= 0 || u >= 1 ? "" : `<circle cx="${f(lerp(x1, x2, u))}" cy="${f(lerp(y1, y2, u))}" r="9" fill="${c}" filter="url(#gl)"/>`;
  const ring = (x, y, t, t0, c = Y, r0 = 40, r1 = 130) => { const u = clamp((t - t0) / 0.7); return u <= 0 || u >= 1 ? "" : `<circle cx="${x}" cy="${y}" r="${f(lerp(r0, r1, ease.outCubic(u)))}" ${stroke(c, 5)} opacity="${f(1 - u)}"/>`; };

  // ── los rótulos grandes (HTML, para que la revisión de zona segura los vea) ──
  const H = [
    { a: 0, b: 3.6, z: 118, top: 300, l: [["UN NEGOCIO", WH, 0], ["CON IA", Y, 0.12]] },
    { a: 3.6, b: 7.25, z: 92, top: 260, l: [["SIN SABER…", WH, 3.65], ["PROGRAMAR", G, 4.09, 4.45], ["DISEÑAR", G, 5.03, 5.35], ["EDITAR", G, 5.91, 6.25]] },
    { a: 7.25, b: 13.9, z: 112, top: 280, l: [["CREAR", WH, 7.57], ["PUBLICAR", WH, 10.25], ["VENDER", Y, 13.03]] },
    { a: 13.9, b: 15.6, z: 124, top: 300, l: [["EL", WH, 14.0], ["PROBLEMA", R, 14.82]] },
    { a: 15.6, b: 22.25, z: 100, top: 280, l: [["MUCHAS", WH, 15.95], ["HERRAMIENTAS", WH, 17.52], ["POCAS VENTAS", R, 20.38]] },
    { a: 22.25, b: 26.2, z: 112, top: 300, l: [["LA IA", WH, 22.5], ["CONSTRUYE", Y, 24.78]] },
    { a: 26.2, b: 31.05, z: 92, top: 280, l: [["EL PROBLEMA", WH, 26.38], ["NO ERA LA", WH, 27.3], ["HERRAMIENTA", R, 28.04]] },
    { a: 43.1, b: 47.15, z: 100, top: 300, l: [["APRENDER IA", WH, 43.91], ["IMPORTANTE ✓", G, 46.11]] },
    { a: 47.15, b: 52.35, z: 100, top: 280, l: [["ENTENDER", WH, 48.78], ["PERSONAS", Y, 49.48], ["VALE MÁS", WH, 50.9]] },
    { a: 52.35, b: 58.3, z: 92, top: 280, l: [["LA HERRAMIENTA", WH, 52.6], ["NO ES", WH, 55.3], ["EL NEGOCIO", Y, 57.07]] },
    { a: 58.3, b: 99, z: 118, top: 560, l: [["¿QUÉ", WH, 58.5], ["CREARÍAS", WH, 59.19], ["CON IA?", Y, 60.07]] },
  ];
  const SPLIT = { a: 31.05, b: 43.1, l: [["GENERAR", "CONTENIDO", WH, 31.9, 108], ["RESOLVER", "PROBLEMAS", Y, 37.39, 572]] };

  let svgEl, world, head, headKey = -1, lines = [], split, sl = [], cta, tag;
  REEL.scene({ id: "mundo", start: 0, end: 200, z: 10,
    mount(root) {
      lib.el("div", { position: "absolute", inset: "0", background: `radial-gradient(ellipse at 50% 62%, #121318 0%, ${D} 62%)` }, root);
      svgEl = lib.svgLayer(root);
      svgEl.innerHTML = `<defs><filter id="gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g id="world"></g>`;
      world = svgEl.querySelector("#world");
      head = CINE.box(root, { left: "108px", width: "864px", top: "280px", textAlign: "center" });
      split = CINE.box(root, { left: "0", top: "300px", width: "1080px", height: "200px" });
      sl = SPLIT.l.map(([a, b, c, t0, x]) => { const d = CINE.box(split, { left: x + "px", width: "400px", top: "0", textAlign: "center", font: `900 62px ${FONT.display}`, fontStretch: "85%", lineHeight: "1.02", color: c }); d.innerHTML = `${a}<br>${b}`; return d; });
      cta = CINE.box(root, { left: "220px", width: "640px", whiteSpace: "nowrap", top: "1010px", height: "92px", borderRadius: "46px", border: `4px solid ${Y}`, color: Y, font: `800 44px ${FONT.display}`, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: "0.02em" });
      cta.textContent = "COMÉNTALO ABAJO";
      tag = CINE.txt(root, "EJEMPLO ILUSTRATIVO · REFLEXIÓN", { left: "108px", width: "864px", top: "170px", textAlign: "center", font: `600 22px ${FONT.mono}`, letterSpacing: "0.18em", color: "rgba(242,242,240,0.38)" });
    },
    render(lt, t) {
      const o = [];
      // cámara: deriva lenta y constante
      const segs = [0, 7.25, 13.9, 15.6, 22.25, 31.05, 43.1, 58.3, 64.5];
      let sa = 0, sb = 64.5; for (let i = 0; i < segs.length - 1; i++) if (t >= segs[i]) { sa = segs[i]; sb = segs[i + 1]; }
      const zk = 1 + 0.045 * clamp((t - sa) / (sb - sa));
      const fade = Math.min(clamp((t - sa) / 0.16), clamp((sb - t) / 0.16));

      if (t < 7.25) {                                                   // 1 · el gancho: todo lo que la IA le da
        const cx = 540, cy = 1250;
        const arms = t < 3.6 ? 14 + 100 * E(t, 2.6, 0.4, ease.outBack) : 114 - 80 * E(t, 3.7, 0.5);
        const items = [[0.4, 250, 880, (x, y) => laptop(x, y + 40, 1.15, 1)], [0.95, 830, 880, (x, y) => store(x, y + 70, 0.9)], [1.5, 240, 1180, (x, y) => camera(x, y, 1.1)], [2.05, 850, 1220, (x, y) => robot(x, y + 40, 0.8, Math.sin(t * 6) * 18)]];
        items.forEach(([t0, x, y]) => { o.push(link(cx, cy - 140, x, y, E(t, t0 + 0.2, 0.5, ease.outCubic))); o.push(dot(cx, cy - 140, x, y, ((t - t0 - 0.7) % 1.4) / 1.4)); });
        items.forEach(([t0, x, y, fn]) => o.push(at(t, t0, x, y, fn(x, y))));
        o.push(ring(cx, cy - 140, t, 0.05, Y, 30, 220));
        o.push(person(cx, cy, 1.35, { aL: arms, aR: arms }));
      } else if (t < 13.9) {                                            // 2 · crear, publicar, vender
        o.push(desk(300, 560, 1150));
        o.push(person(220, 1250, 1.25, { aL: 14, aR: 70 + 8 * Math.sin(t * 9) }));
        o.push(laptop(440, 1150, 1.05, 0.4 + 0.6 * E(t, 7.4, 0.3)));
        const L = [[8.0, 680, 800, page], [9.35, 880, 800, (x, y, s) => product(x, y, s)], [10.63, 680, 1030, ad], [12.29, 880, 1050, phone]];
        L.forEach(([t0, x, y]) => { o.push(link(440, 1080, x, y, E(t, t0 - 0.15, 0.3))); o.push(dot(440, 1080, x, y, (t - t0 + 0.15) / 0.5)); });
        L.forEach(([t0, x, y, fn]) => o.push(at(t, t0, x, y, fn(x, y, 1.05))));
        o.push(at(t, 13.03, 880, 1180, coin(880, 1180, 0.8)));
        o.push(ring(880, 1180, t, 13.03));
      } else if (t < 15.6) {                                            // 3a · «pero aquí viene el problema»
        o.push(person(540, 1250, 1.2, { aL: 30 + 10 * Math.sin(t * 3), aR: 30 + 10 * Math.sin(t * 3) }));
        o.push(at(t, 14.82, 540, 940, bubble(540, 940, 1.2, "!", R)));
        o.push(ring(540, 960, t, 14.82, R));
      } else if (t < 22.25) {                                           // 3b · miles con las mismas herramientas
        const n = t < 16.14 ? 1 : t < 16.58 ? 3 : 7;
        const xs = n === 1 ? [540] : n === 3 ? [340, 540, 740] : [175, 297, 419, 540, 661, 783, 905];
        const s = n === 7 ? 0.7 : n === 3 ? 0.9 : 1.1;
        xs.forEach((x, i) => {
          const t0 = n === 1 ? 15.7 : n === 3 ? 16.14 : 16.58 + i * 0.03;
          o.push(at(t, t0, x, 1180, person(x, 1180, s, { aL: 50, aR: 50 }) + laptop(x, 1180 - 30 * s, s * 0.7, 0.5)));
          o.push(at(t, 17.52 + i * 0.07, x, 900, store(x, 900, s * 0.62)));
        });
        if (t > 19.2) for (let k = 0; k < 4; k++) {                    // los clientes pasan de largo
          const x = lerp(1180, -160, clamp((t - 19.25 - k * 0.42) / 3.0));
          o.push(`<g opacity="0.75">${person(x, 1330, 0.55, { c: G, walk: t * 9 + k, aL: 20, aR: 20 })}</g>`);
        }
      } else if (t < 31.05) {                                           // 4 · la IA construye… el cliente decide
        const rob = 1 - 0.65 * E(t, 26.0, 0.5);
        o.push(`<g opacity="${f(rob)}">${robot(210, 1250, 1.05, t < 25.6 ? Math.sin(t * 14) * 35 : 0)}</g>`);
        o.push(store(620, 1250, 1.55, E(t, 22.5, 3.1, ease.inOutCubic)));
        if (t < 25.6) o.push(`<circle cx="${f(620 + 140 * Math.cos(t * 3))}" cy="${f(1100 + 80 * Math.sin(t * 5))}" r="8" fill="${Y}" filter="url(#gl)"/>`);
        o.push(at(t, 26.0, 395, 1250, person(395, 1250, 1.0, { aL: 14, aR: t < 26.9 ? 80 : 30 })));
        const sw = E(t, 28.65, 0.25);
        if (sw < 1) o.push(at(t, 26.5, 620, 1165, `<g opacity="${f(1 - sw)}">${product(620, 1165, 1.0)}</g>`));
        o.push(at(t, 28.95, 620, 1165, product(620, 1165, 1.05, 1)));
        // el cliente: llega, mira, se va… vuelve y compra
        let cx = 1180;
        if (t >= 26.9 && t < 28.6) cx = lerp(1180, 870, E(t, 26.9, 0.7)) + (t > 27.9 ? lerp(0, 330, E(t, 27.95, 0.6, ease.inCubic)) : 0);
        if (t >= 29.15) cx = lerp(1180, 860, E(t, 29.15, 0.6));
        const walking = (t > 26.9 && t < 27.6) || (t > 27.95 && t < 28.6) || (t > 29.15 && t < 29.75);
        if (cx < 1150) o.push(person(cx, 1250, 0.95, { c: "#BFC6D2", walk: walking ? t * 10 : null, aL: 14, aR: 14 }));
        if (t > 27.6 && t < 28.0) o.push(bubble(cx, 990, 0.9, "?", "#BFC6D2"));
        o.push(at(t, 29.9, 860, 960, coin(860, 960, 1.0)));
        o.push(ring(860, 960, t, 29.9));
      } else if (t < 43.1) {                                            // 5 · generar contenido vs. resolver problemas
        o.push(`<line x1="540" y1="${f(lerp(1330, 700, E(t, 31.1, 0.5)))}" x2="540" y2="1330" ${stroke(WH, 3)} opacity="0.35"/>`);
        const dim = 1 - 0.6 * E(t, 39.69, 0.6);
        let L = `${person(200, 1250, 0.95, { aL: 20, aR: 64 + 8 * Math.sin(t * 11) })}${laptop(345, 1250, 0.8, 0.5)}`;
        const n = Math.max(0, Math.min(46, Math.floor((t - 31.9) * 7)));
        for (let i = 0; i < n; i++) {                                    // la pila de publicaciones
          const col = i % 5, row = Math.floor(i / 5), hx = 180 + col * 66 + (hash(i, 3) - 0.5) * 16, hy = 1130 - row * 48 - Math.max(0, 1 - (t - 31.9 - i / 7) * 5) * -90;
          const fall = clamp((t - 31.9 - i / 7) / 0.2);
          L += `<rect x="${f(hx - 26)}" y="${f(lerp(1060, hy, fall) - 20)}" width="52" height="40" rx="5" ${stroke(hash(i, 9) > 0.8 ? Y : WH, 3.5)} opacity="${f(0.4 + 0.6 * fall)}" transform="rotate(${f((hash(i, 5) - 0.5) * 14)} ${f(hx)} ${f(hy)})"/>`;
        }
        o.push(`<g opacity="${f(dim)}">${L}</g>`);
        o.push(at(t, 35.53, 690, 1250, person(690, 1250, 0.95, { aL: 14, aR: t > 41.9 ? 70 : 30 })));
        o.push(at(t, 35.75, 900, 1250, person(900, 1250, 0.95, { c: "#BFC6D2", aL: t > 41.9 ? 70 : 14, aR: 14 })));
        if (t < 38.6) o.push(at(t, 37.27, 900, 990, bubble(900, 990, 0.9, "?", "#BFC6D2")));
        o.push(at(t, 38.6, 690, 990, bulb(690, 990, 0.95)));
        o.push(at(t, 39.69, 795, 1150, product(795, 1150, 0.85, 1)));
        o.push(at(t, 41.99, 795, 880, coin(795, 880, 1.05)));
        o.push(ring(795, 880, t, 41.99));
      } else if (t < 58.3) {                                            // 6 · aprender IA… y entender personas
        const off = E(t, 47.3, 0.5);
        o.push(`<g opacity="${f(1 - 0.85 * off)}">${desk(500, 720, 1150)}${laptop(610, 1150, 1.1, t < 47.3 ? E(t, 43.9, 0.4) : 1 - off, "IA")}</g>`);
        const px = lerp(380, 400, off);
        o.push(person(px, 1250, 1.15, { aL: 14, aR: t < 47.3 ? 68 : lerp(68, 30, off) + (t > 55.3 ? 30 * E(t, 55.3, 0.5) : 0) }));
        o.push(at(t, 46.11, 610, 960, `<circle cx="610" cy="960" r="34" fill="${D}" ${stroke(WH, 5)}/><path d="M594 960 L606 972 L628 948" ${stroke(WH, 6)}/>`));
        o.push(at(t, 48.78, 760, 1250, person(760, 1250, 1.15, { c: "#BFC6D2", aL: t > 55.3 ? 14 + 30 * E(t, 55.3, 0.5) : 14, aR: 14 })));
        o.push(at(t, 50.52, 580, 1110, product(580, 1110, 0.9, 1)));
        if (t > 55.3) o.push(`<path d="M${f(px + 50)} 1180 Q580 1215 712 1180" ${stroke(Y, 5)} opacity="${f(E(t, 55.3, 0.6))}"/>`);
      } else {                                                          // 7 · la pregunta
        o.push(person(540, 1320, 0.8, { aL: 14, aR: 150 }));
        [[440, 1180, 58.7], [640, 1150, 59.3]].forEach(([x, y, t0]) => o.push(at(t, t0, x, y, `<circle cx="${x}" cy="${y}" r="16" fill="${G}"/>`)));
      }
      world.setAttribute("transform", `translate(540 1050) scale(${zk.toFixed(4)}) translate(-540 -1050)`);
      world.setAttribute("opacity", fade.toFixed(3));
      world.innerHTML = o.join("");

      // rótulos
      let hi = -1; H.forEach((b, i) => { if (t >= b.a && t < b.b) hi = i; });
      if (hi !== headKey) {
        head.innerHTML = ""; lines = [];
        if (hi >= 0) { const b = H[hi]; head.style.top = b.top + "px";
          b.l.forEach(([s, c, t0, st]) => { const d = lib.el("div", { position: "relative", display: "block", margin: "0 auto", width: "fit-content", font: `900 ${b.z}px ${FONT.display}`, fontStretch: "85%", lineHeight: "1.04", color: c, letterSpacing: "-0.01em" }, head); d.textContent = s;
            const k = st ? lib.el("div", { position: "absolute", left: "-6px", top: "52%", height: "10px", background: R, width: "0" }, d) : null; lines.push({ d, t0, st, k }); }); }
        headKey = hi;
      }
      const hb = hi >= 0 ? H[hi] : null;
      lines.forEach(({ d, t0, st, k }) => { const p = pop(t, t0, 0.32); d.style.opacity = p.o * (hb ? Math.min(1, clamp((hb.b - t) / 0.16)) : 1); d.style.transform = `scale(${(0.6 + 0.4 * p.k).toFixed(3)})`;
        if (k) k.style.width = `calc(${(100 * E(t, st, 0.22, ease.outCubic)).toFixed(1)}% + 12px)`; });
      split.style.display = t >= SPLIT.a && t < SPLIT.b ? "block" : "none";
      SPLIT.l.forEach(([, , , t0], i) => { const p = pop(t, t0, 0.32); sl[i].style.opacity = p.o * Math.min(1, clamp((SPLIT.b - t) / 0.16)) * (i === 0 ? 1 - 0.55 * E(t, 39.69, 0.6) : 1); sl[i].style.transform = `scale(${(0.6 + 0.4 * p.k).toFixed(3)})`; });
      const cp = pop(t, 61.11, 0.4); cta.style.opacity = cp.o; cta.style.transform = `scale(${(0.6 + 0.4 * cp.k).toFixed(3)})`;
      tag.style.opacity = t < 58.3 ? 1 : 0;
    } });
})();
