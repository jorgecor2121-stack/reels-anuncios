// Planos de «La llamada · Parte 3: La recuperación de cuenta» (primera persona + el protagonista en primeros planos): [inicio, fin, tipo, pantalla, cámara]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.3, "tel", "mensaje", "mesa"],
    [3.3, 7.0, "tel", "mensaje", "mano"],
    [7.0, 13.4, "tel", "espera", "cerca"],
    [13.4, 15.2, "pj", "escucha"],
    [15.2, 20.6, "tel", "caso", "mano"],
    [20.6, 25.5, "tel", "consejo", "cerca"],
    [25.5, 28.0, "tel", "colgada", "mano"],
    [28.0, 32.0, "pj", "alivio"],
    [32.0, 34.5, "tel", "reloj", "mano"],
    [34.5, 39.9, "tel", "correo", "empuje"],
    [39.9, 42.9, "tel", "app", "mano"],
    [42.9, 46.4, "tel", "clave", "sacude"],
    [46.4, 49.0, "tel", "saliente", "cerca"],
    [49.0, 51.3, "pj", "pregunta"],
    [51.3, 54.6, "tel", "caso2", "mano"],
    [54.6, 58.6, "tel", "noexiste", "sacude"],
    [58.6, 61.6, "pj", "helado"],
    [61.6, 63.7, "tel", "historial", "cerca"],
    [63.7, 66.9, "tel", "aviso", "mano"],
    [66.9, 69.4, "tel", "mensaje", "fija"],
    [69.4, 70.25, "pj", "mirada"],
    [70.25, 70.6, "negro", "corte"],
    [70.6, 81, "negro", "cta"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  const callSecs = (t) => (t < 30 ? 190 + Math.floor(t * 1.2) : Math.max(0, Math.floor((t - 48.6) * 1.3)));
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const hora = (t) => (t < 13.4 ? "6:48" : t < 25.5 ? "6:52" : t < 32 ? "6:55" : t < 39.9 ? "7:20" : t < 46.4 ? "7:21" : t < 63.7 ? "7:44" : "7:47");
  return { box, txt, SHOTS, shotAt, lastAlert, callSecs, mmss, hora };
})();
