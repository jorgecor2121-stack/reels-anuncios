(function () {
  const { lib, C, FONT } = REEL;
  let big, pole, pin, lab1, lab2, dot, dotBlur, path, xmark, xlen = 0;
  REEL.scene({ id: "s3", start: 5.5, end: 8.0,
    mount(root) {
      big = UI.text(root, "SE VA", { left: "0", top: "200px", width: "1080px", textAlign: "center", color: C.pink, font: `900 280px ${FONT.display}`, letterSpacing: "-6px" });
      pole = UI.pole(root, 210, 720, 120, 300);
      lab1 = UI.text(root, "TU BARBERÍA", { left: "120px", top: "1140px", width: "300px", textAlign: "center", color: C.soft, font: `600 30px ${FONT.mono}` });
      pin = UI.box(root, { left: "690px", top: "700px", width: "200px", height: "280px" });
      const ps = lib.svg("svg", { width: 200, height: 280, viewBox: "0 0 200 280" }, pin);
      lib.svg("path", { d: "M100 270 C60 200 10 150 10 95 A90 90 0 1 1 190 95 C190 150 140 200 100 270Z", fill: C.pink }, ps);
      lib.svg("circle", { cx: 100, cy: 95, r: 38, fill: C.dark }, ps);
      lab2 = UI.text(root, "LA DE LA ESQUINA", { left: "590px", top: "1140px", width: "400px", textAlign: "center", color: C.light, font: `700 32px ${FONT.mono}` });
      const s = lib.svgLayer(root);
      path = lib.svg("path", { d: "M330 760 Q 540 520 760 780", fill: "none", stroke: lib.rgba(C.light, 0.5), "stroke-width": 8, "stroke-dasharray": "4 22", "stroke-linecap": "round" }, s);
      xmark = lib.svg("path", { d: "M170 760 L370 1000 M370 760 L170 1000", fill: "none", stroke: C.accent, "stroke-width": 34, "stroke-linecap": "round" }, s);
      dot = UI.text(root, "🙋", { left: "0", top: "0", width: "120px", height: "120px", fontSize: "96px", lineHeight: "120px", textAlign: "center", fontFamily: REEL.FONT.emoji });
      dotBlur = lib.motionBlur(dot);
    },
    render(lt) {
      const t = lt + 5.5;
      const bs = UI.pop(t, 5.68, 0.45, 0.35);
      big.style.transform = `scale(${(0.3 + 0.7 * bs).toFixed(3)})`; big.style.opacity = t < 5.68 ? 0 : 1;
      big.style.fontVariationSettings = `"wdth" ${(125 - 25 * lib.P(t, 5.68, 0.5)).toFixed(1)}`;
      pole.update(t);
      const pe = lib.ease.outExpo(lib.P(t, 5.5, 0.4));
      pole.wrap.style.transform = `translateX(${(-(1 - pe) * 500).toFixed(1)}px)`;
      const pi = UI.pop(t, 6.15, 0.5, 0.4);
      pin.style.transform = `translateY(${((1 - pi) * -300).toFixed(1)}px) scale(${(1 + 0.06 * Math.sin(Math.max(0, t - 6.7) * 8)).toFixed(3)})`; pin.style.opacity = t < 6.15 ? 0 : 1;
      lab1.style.opacity = pe; lab2.style.opacity = lib.P(t, 6.24, 0.2);
      const u = lib.ease.inOutCubic(lib.P(t, 5.85, 0.8));
      const x = (1 - u) * (1 - u) * 330 + 2 * (1 - u) * u * 540 + u * u * 760, y = (1 - u) * (1 - u) * 760 + 2 * (1 - u) * u * 520 + u * u * 780;
      dot.style.transform = `translate(${(x - 60).toFixed(1)}px,${(y - 140).toFixed(1)}px)`;
      dot.style.opacity = t < 5.75 ? 0 : 1 - lib.P(t, 6.65, 0.2);
      const v = t > 5.85 && t < 6.65 ? Math.sin(Math.PI * (t - 5.85) / 0.8) : 0;
      dotBlur(v * 14, v * 4);
      path.style.opacity = lib.P(t, 5.85, 0.3);
      if (!xlen) xlen = 2 * Math.hypot(200, 240) + 10;
      xmark.setAttribute("stroke-dasharray", xlen); xmark.setAttribute("stroke-dashoffset", (xlen * (1 - lib.ease.outCubic(lib.P(t, 6.9, 0.35)))).toFixed(1));
      xmark.style.opacity = t < 6.9 ? 0 : 1;
    } });
})();
