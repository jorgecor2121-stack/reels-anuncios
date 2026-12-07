// Planos de la parte 2: [inicio, fin, tipo, plano]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 2.6, "pantalla", "ganador"],
    [2.6, 4.6, "oficina", "cu"],
    [4.6, 7.8, "pantalla", "rastreo"],
    [7.8, 12.9, "pantalla", "mapa"],
    [12.9, 21.4, "pantalla", "perfil"],
    [21.4, 26.7, "sala", "puerta"],
    [26.7, 34.3, "sala", "laptop"],
    [34.3, 40.3, "pantalla", "cierre"],
    [40.3, 42.4, "oficina", "med"],
    [42.4, 48.3, "pantalla", "chat"],
    [48.3, 54.0, "oficina", "zoom"],
    [54.0, 62.5, "oficina", "final"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const POSES = [[0, "skeptic"], [2.6, "lookDown"], [3.7, "thinking"], [40.3, "tired"], [41.4, "base"], [48.3, "surprised"], [49.4, "lookLeft"],
    [51.0, "skeptic"], [52.8, "sad"], [54.0, "lookUp"], [55.4, "skeptic"], [57.9, "base"], [60.4, "blink"], [60.55, "base"]];
  const poseAt = (t) => { let p = POSES[0][1]; for (const [a, n] of POSES) if (t >= a) p = n; return p; };
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  return { box, txt, SHOTS, shotAt, poseAt, lastAlert };
})();
