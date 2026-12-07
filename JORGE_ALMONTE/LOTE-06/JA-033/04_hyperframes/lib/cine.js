// Planos del corto: [inicio, fin, tipo, plano]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 2.3, "cuarto", "wide"],
    [2.3, 4.4, "telefono", "ventas"],
    [4.4, 6.2, "cuarto", "cu"],
    [6.2, 8.0, "telefono", "alerta"],
    [8.0, 16.2, "pantalla", "anuncio"],
    [16.2, 19.8, "pantalla", "publicar"],
    [19.8, 22.3, "pantalla", "respuestas"],
    [22.3, 25.9, "pantalla", "sistema"],
    [25.9, 28.1, "cuarto", "wide"],
    [28.1, 30.4, "cuarto", "amanecer"],
    [30.4, 32.5, "telefono", "espera"],
    [32.5, 37.0, "pantalla", "cola"],
    [37.0, 39.3, "cuarto", "cu"],
    [39.3, 41.5, "cuarto", "ecu"],
    [41.5, 45.7, "titulo", "frase"],
    [45.7, 51.9, "pantalla", "ruta"],
    [51.9, 62.5, "cuarto", "final"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const POSES = [[0, "blink"], [4.4, "surpriseBack"], [5.2, "surprised"], [25.9, "blink"], [28.1, "tired"], [29.0, "phoneLook"],
    [37.0, "ohNo"], [38.2, "facepalmTurn"], [39.3, "thinking"], [40.3, "thinkUp"],
    [51.9, "base"], [52.4, "youTilt"], [55.4, "smart"], [58.2, "proud"], [60.2, "base"], [61.4, "blink"], [61.55, "base"]];
  const poseAt = (t) => { let p = POSES[0][1]; for (const [a, n] of POSES) if (t >= a) p = n; return p; };
  // cuánto amaneció (0 noche → 1 mañana)
  const dawn = (t) => t < 28.1 ? 0 : lib.ease.inOutCubic(lib.P(t, 28.1, 2.0));
  const asleep = (t) => t < 4.4 || (t >= 25.9 && t < 28.1);
  return { box, txt, SHOTS, shotAt, poseAt, dawn, asleep };
})();
