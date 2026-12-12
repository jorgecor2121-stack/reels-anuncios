(function () {
  const CFG = window.REEL_CONFIG;
  const { W, H, DURATION, FPS, BPM, C, FONT } = CFG;
  const BEAT = 60 / BPM, BAR = BEAT * 4;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const P = (t, t0, d) => clamp((t - t0) / d);
  const ease = {
    linear: (u) => u,
    outCubic: (u) => 1 - Math.pow(1 - u, 3),
    inCubic: (u) => u * u * u,
    inOutCubic: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
    outExpo: (u) => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)),
    inExpo: (u) => (u <= 0 ? 0 : Math.pow(2, 10 * u - 10)),
    inOutExpo: (u) => u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2,
    outBack: (u, s = 1.70158) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2),
    outElastic: (u) => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
    outBounce: (u) => { const n = 7.5625, d = 2.75;
      if (u < 1 / d) return n * u * u; if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75;
      if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375; return n * (u -= 2.625 / d) * u + 0.984375; },
    // resorte: zeta 0.35 ≈ 30 % de rebote, 0.55 ≈ 12 %, 0.75 ≈ 3 %. Termina exacto en 1.
    spring: (u, zeta = 0.55, cycles = 1.6) => {
      if (u <= 0) return 0; if (u >= 1) return 1;
      const w = cycles * 2 * Math.PI, a = zeta * w / Math.sqrt(1 - zeta * zeta);
      const v = 1 - Math.exp(-a * u) * (Math.cos(w * u) + (a / w) * Math.sin(w * u));
      const tail = Math.exp(-a) * (Math.cos(w) + (a / w) * Math.sin(w));
      return v + tail * u * u * u;
    },
  };
  const E = (t, t0, d, fn = ease.inOutCubic) => fn(P(t, t0, d));
  const hexToRgb = (h) => { h = h.replace("#", ""); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgba = (c, a = 1) => { const [r, g, b] = typeof c === "string" ? hexToRgb(c) : c; return `rgba(${r},${g},${b},${a})`; };
  const mix = (c1, c2, u) => { const x = hexToRgb(c1), y = hexToRgb(c2); return rgba(x.map((v, i) => Math.round(lerp(v, y[i], clamp(u))))); };
  const rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, style = {}, parent = null) => { const n = document.createElement(tag); Object.assign(n.style, style); if (parent) parent.appendChild(n); return n; };
  const svg = (tag, attrs = {}, parent = null) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  const svgLayer = (p) => svg("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: "position:absolute;left:0;top:0;overflow:visible" }, p);
  const canvasLayer = (p) => { const cv = el("canvas", { position: "absolute", left: "0", top: "0", width: W + "px", height: H + "px" }, p); cv.width = W; cv.height = H; return { cv, ctx: cv.getContext("2d") }; };
  // motion blur direccional: const blur = motionBlur(nodo); blur(dx, dy)
  let defs = null, bid = 0;
  const motionBlur = (node) => {
    if (!defs) defs = svg("defs", {}, svg("svg", { width: 0, height: 0, style: "position:absolute" }, document.body));
    const id = "mb" + bid++, f = svg("filter", { id, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    const g = svg("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "0 0" }, f);
    return (dx = 0, dy = 0) => { dx = Math.abs(dx); dy = Math.abs(dy);
      if (dx < 0.05 && dy < 0.05) { node.style.filter = "none"; return; }
      g.setAttribute("stdDeviation", `${dx.toFixed(2)} ${dy.toFixed(2)}`); node.style.filter = `url(#${id})`; };
  };

  const scenes = [];
  const scene = (def) => scenes.push(def);

  // zona segura: el HUD y las guías de revisión usan estos márgenes
  const S = CFG.SAFE || { L: 108, R: 108, T: 150, B: 150 };
  const GUIAS = /[?&]guias/.test(location.search);   // solo se activa con `shoot.cjs --guias`; el render nunca las lleva

  // HUD técnico (opcional): vive dentro de la zona segura
  let hud = null;
  const buildHud = (root) => {
    if (!CFG.HUD) return;
    const h = el("div", { position: "absolute", inset: "0", pointerEvents: "none", zIndex: 1000, fontFamily: FONT.mono, fontSize: Math.round(W * 0.0176) + "px", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }, root);
    [[S.L, S.T, 1, 1], [W - S.R, S.T, -1, 1], [S.L, H - S.B, 1, -1], [W - S.R, H - S.B, -1, -1]].forEach(([x, y, sx, sy]) =>
      el("div", { position: "absolute", left: x + "px", top: y + "px", width: "30px", height: "30px", borderLeft: "2.5px solid currentColor", borderTop: "2.5px solid currentColor", transform: `scale(${sx},${sy})`, transformOrigin: "0 0" }, h));
    const tl = el("div", { position: "absolute", left: S.L + 46 + "px", top: S.T + 6 + "px", whiteSpace: "nowrap" }, h);
    tl.innerHTML = `<b>${CFG.BRAND || ""}</b><span style="opacity:.55;margin-left:22px">${CFG.SUBTITLE || ""}</span>`;
    const tr = el("div", { position: "absolute", right: S.R + 46 + "px", top: S.T + 6 + "px", fontWeight: 700 }, h);
    const bl = el("div", { position: "absolute", left: S.L + 46 + "px", bottom: S.B + 6 + "px", fontVariantNumeric: "tabular-nums", fontWeight: 700 }, h);
    const br = el("div", { position: "absolute", right: S.R + 46 + "px", bottom: S.B + 6 + "px", display: "flex", gap: "14px", alignItems: "center" }, h);
    el("span", { opacity: 0.55 }, br).textContent = `${BPM} BPM`;
    const beats = el("span", { display: "flex", gap: "5px" }, br);
    const sq = [0, 1, 2, 3].map(() => el("span", { display: "block", width: "12px", height: "12px", border: "2px solid currentColor", boxSizing: "border-box" }, beats));
    const bar = el("span", { fontWeight: 700 }, br);
    const prog = el("div", { position: "absolute", left: S.L + "px", bottom: S.B + 40 + "px", height: "2.5px", background: "currentColor" }, h);
    hud = { h, tr, bl, sq, bar, prog };
  };
  // guías de revisión: pintan en rojo los márgenes prohibidos
  const buildGuides = (root) => {
    if (!GUIAS) return;
    const g = el("div", { position: "absolute", inset: "0", pointerEvents: "none", zIndex: 2000 }, root);
    [[0, 0, W, S.T], [0, H - S.B, W, S.B], [0, S.T, S.L, H - S.T - S.B], [W - S.R, S.T, S.R, H - S.T - S.B]].forEach(([x, y, w, hh]) =>
      el("div", { position: "absolute", left: x + "px", top: y + "px", width: w + "px", height: hh + "px", background: "rgba(255,0,0,0.30)" }, g));
  };
  const pad = (n) => String(n).padStart(2, "0");
  const renderHud = (t, tone) => {
    if (!hud) return;
    const tt = Math.min(t, DURATION - 1e-6), f = Math.floor(tt * FPS + 1e-6);
    hud.bl.textContent = `00:00:${pad(Math.floor(f / FPS))}:${pad(f % FPS)}`;
    let sec = ""; for (const [t0, name] of CFG.SECTIONS || []) if (tt >= t0) sec = name;
    hud.tr.textContent = sec;
    const beat = Math.floor(tt / BEAT) % 4;
    hud.sq.forEach((q, i) => (q.style.background = i === beat ? "currentColor" : "transparent"));
    hud.bar.textContent = `COMPÁS ${Math.floor(tt / BAR) + 1}/${Math.ceil(DURATION / BAR)}`;
    hud.prog.style.width = ((W - S.L - S.R) * (tt / DURATION)).toFixed(1) + "px";
    hud.h.style.color = tone.color || (tone.tone === "light" ? C.dark : C.light);
    hud.h.style.opacity = tone.opacity == null ? 1 : tone.opacity;
  };

  const boot = () => {
    const root = document.getElementById("scenes");
    scenes.sort((a, b) => (a.z || 0) - (b.z || 0) || a.start - b.start);
    for (const s of scenes) {
      s.el = el("div", { position: "absolute", left: "0", top: "0", width: W + "px", height: H + "px", overflow: "hidden", display: "none" }, root);
      try { s.mount && s.mount(s.el); } catch (e) { s.broken = true; console.error("[REEL] mount", s.id, e); }
    }
    buildHud(document.getElementById("hud"));
    buildGuides(document.getElementById("hud"));
    render(0);
    const state = { t: 0 };
    const tl = gsap.timeline({ paused: true });
    tl.to(state, { t: DURATION, duration: DURATION, ease: "none", onUpdate: () => render(state.t) }, 0);
    return tl;
  };
  const render = (t) => {
    t = clamp(t, 0, DURATION);
    let tone = { tone: "dark" };
    for (const s of scenes) {
      const on = t >= s.start && (t < s.end || (s.end >= DURATION && t <= s.end));
      s.el.style.display = on ? "block" : "none";   // display, nunca visibility
      if (!on || s.broken) continue;
      const wp = s.warp && window.CINE && CINE.warp ? CINE.warp(t) : t;   // escenas con inserto: tiempo de la versión de 80 s
      const lt = wp - s.start;
      try { s.render(lt, wp, t); if (s.hud) { const hh = typeof s.hud === "function" ? s.hud(lt, t) : s.hud; if (hh) tone = hh; } }
      catch (e) { console.error("[REEL] render", s.id, lt, e); }
    }
    renderHud(t, tone);
  };
  window.REEL = { W, H, DURATION, FPS, BPM, BEAT, BAR, C, FONT, SAFE: S, scene, boot, render,
    lib: { clamp, lerp, P, E, ease, hexToRgb, rgba, mix, rng, hash, el, svg, svgLayer, canvasLayer, motionBlur } };
})();
