window.UI = (function () {
  const { lib, C, FONT } = REEL;
  const pop = (lt, t0, d = 0.5, z = 0.45) => lib.ease.spring(lib.P(lt, t0, d), z);
  const box = (parent, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), parent);
  const text = (parent, txt, css) => { const n = box(parent, css); n.textContent = txt; return n; };
  // poste de barbería: devuelve update(t)
  let pid = 0;
  const pole = (parent, x, y, w, h) => {
    const id = "pole" + pid++;
    const wrap = box(parent, { left: x + "px", top: y + "px", width: w + "px", height: h + 60 + "px" });
    const s = lib.svg("svg", { width: w, height: h + 60, viewBox: `0 0 ${w} ${h + 60}`, style: "position:absolute;left:0;top:0;overflow:visible" }, wrap);
    const defs = lib.svg("defs", {}, s);
    const cp = lib.svg("clipPath", { id }, defs);
    lib.svg("rect", { x: 0, y: 30, width: w, height: h, rx: w / 2 }, cp);
    lib.svg("rect", { x: 0, y: 30, width: w, height: h, rx: w / 2, fill: C.light }, s);
    const g = lib.svg("g", { "clip-path": `url(#${id})` }, s);
    const inner = lib.svg("g", {}, g);
    const per = w * 1.4;
    for (let i = -4; i < h / per + 4; i++) {
      lib.svg("path", { d: `M0 ${i * per} L${w} ${i * per - w * 0.9} L${w} ${i * per - w * 0.9 + per * 0.32} L0 ${i * per + per * 0.32}Z`, fill: C.pink }, inner);
      lib.svg("path", { d: `M0 ${i * per + per * 0.5} L${w} ${i * per + per * 0.5 - w * 0.9} L${w} ${i * per + per * 0.5 - w * 0.9 + per * 0.2} L0 ${i * per + per * 0.7}Z`, fill: "#5B3FD9" }, inner);
    }
    lib.svg("rect", { x: w * 0.18, y: 40, width: w * 0.16, height: h - 20, rx: w * 0.08, fill: "rgba(255,255,255,0.35)" }, s);
    lib.svg("rect", { x: -10, y: 0, width: w + 20, height: 40, rx: 20, fill: C.accent }, s);
    lib.svg("rect", { x: -10, y: h + 20, width: w + 20, height: 40, rx: 20, fill: C.accent }, s);
    return { wrap, update: (t) => inner.setAttribute("transform", `translate(0 ${((t * 150) % per).toFixed(2)})`) };
  };
  const avatar = (parent, x, y, d, bg, label, color) => {
    const a = box(parent, { left: x + "px", top: y + "px", width: d + "px", height: d + "px", borderRadius: "50%", background: bg,
      color: color || C.dark, font: `900 ${Math.round(d * 0.42)}px ${FONT.display}`, display: "flex", alignItems: "center", justifyContent: "center" });
    a.textContent = label; return a;
  };
  return { pop, box, text, pole, avatar };
})();
