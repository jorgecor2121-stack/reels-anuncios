// Planos del corto: [inicio, fin, tipo, cámara]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.3, "pantalla", "alerta"],
    [3.3, 6.0, "oficina", "cu"],
    [6.0, 11.9, "oficina", "wide"],
    [11.9, 14.6, "pantalla", "chat"],
    [14.6, 17.3, "oficina", "med"],
    [17.3, 19.2, "pantalla", "log"],
    [19.2, 21.0, "oficina", "cu"],
    [21.0, 22.9, "pantalla", "log"],
    [22.9, 24.6, "oficina", "ecu"],
    [24.6, 26.1, "pantalla", "log"],
    [26.1, 28.9, "oficina", "med"],
    [28.9, 33.0, "pantalla", "admin"],
    [33.0, 35.6, "oficina", "cu"],
    [35.6, 40.8, "camara", "cctv"],
    [40.8, 42.4, "oficina", "medL"],
    [42.4, 46.4, "reflejo", "404"],
    [46.4, 50.8, "oficina", "zoom"],
    [50.8, 60.8, "pantalla", "eleccion"],
    [60.8, 67.5, "oficina", "final"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  // pose del personaje según el tiempo
  const POSES = [[0, "lookDown"], [4.6, "surprised"], [6.0, "lookDown"], [8.6, "blink"], [8.75, "lookDown"], [10.2, "tired"], [14.6, "skeptic"], [15.4, "sad"],
    [19.2, "thinking"], [22.9, "ohNo"], [26.1, "oops"], [33.0, "ohNo"], [40.8, "turnLeft"], [46.4, "lookLeft"], [48.0, "surprised"], [49.6, "oops"],
    [60.8, "lookUp"], [62.0, "skeptic"], [63.9, "base"]];
  const poseAt = (t) => { let p = POSES[0][1]; for (const [a, n] of POSES) if (t >= a) p = n; return p; };
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  return { box, txt, SHOTS, shotAt, poseAt, lastAlert };
})();
