// Planos de la parte 2 (Sala 404): [inicio, fin, tipo, plano]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.4, "pantalla", "rastreo"],
    [3.4, 8.1, "oficina", "cu"],
    [8.1, 12.0, "pantalla", "origen"],
    [12.0, 14.0, "oficina", "ecu"],
    [14.0, 21.2, "pantalla", "usuario"],
    [21.2, 28.9, "pantalla", "bloqueo"],
    [28.9, 30.6, "oficina", "cu"],
    [30.6, 32.0, "pantalla", "reloj"],
    [32.0, 35.2, "pantalla", "mensaje"],
    [35.2, 37.6, "oficina", "zoom"],
    [37.6, 44.0, "pantalla", "mensaje"],
    [44.0, 47.6, "oficina", "med"],
    [47.6, 53.8, "cctv", "pasillo"],
    [53.8, 59.2, "oficina", "detras"],
    [59.2, 62.6, "negro", "texto"],
    [62.6, 71, "negro", "cta"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const POSES = [[0, "lookDown"], [3.4, "skeptic"], [5.2, "surprised"], [6.7, "blink"], [6.85, "surprised"], [12.0, "thinking"], [13.0, "skeptic"],
    [28.9, "surprised"], [29.8, "ohNo"], [35.2, "skeptic"], [36.4, "thinking"], [44.0, "base"], [45.4, "lookLeft"], [46.6, "turnLeft"],
    [53.8, "lookDown"], [56.0, "thinking"], [57.6, "lookDown"]];
  const poseAt = (t) => { let p = POSES[0][1]; for (const [a, n] of POSES) if (t >= a) p = n; return p; };
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  return { box, txt, SHOTS, shotAt, poseAt, lastAlert };
})();
