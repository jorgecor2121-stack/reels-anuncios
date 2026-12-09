// Planos de «La llamada · Parte 2: El número oficial» (primera persona + el protagonista en primeros planos): [inicio, fin, tipo, pantalla, cámara]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.3, "tel", "finalizada", "mesa"],
    [3.3, 6.9, "tel", "teclado", "mano"],
    [6.9, 10.1, "tel", "saliente", "cerca"],
    [10.1, 13.0, "pj", "escucha"],
    [13.0, 16.5, "tel", "oficial", "mano"],
    [16.5, 22.4, "tel", "verif", "cerca"],
    [22.4, 26.0, "tel", "nooficial", "sacude"],
    [26.0, 28.2, "pj", "helado"],
    [28.2, 34.9, "tel", "silencio", "empuje"],
    [34.9, 39.4, "tel", "dispositivo", "sacude"],
    [39.4, 42.9, "tel", "mio", "mano"],
    [42.9, 48.2, "tel", "suspendido", "cerca"],
    [48.2, 53.6, "tel", "recuperacion", "sacude"],
    [53.6, 57.3, "tel", "minumero", "empuje"],
    [57.3, 60.0, "pj", "pregunta"],
    [60.0, 62.6, "tel", "oficial", "cerca"],
    [62.6, 66.5, "tel", "norec", "sacude"],
    [66.5, 70.3, "tel", "entrante", "mano"],
    [70.3, 72.0, "tel", "entrante", "numero"],
    [72.0, 75.9, "tel", "mensaje", "fija"],
    [75.9, 77.3, "pj", "mirada"],
    [77.3, 77.7, "negro", "corte"],
    [77.7, 89, "negro", "cta"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  const callSecs = (t) => Math.max(0, Math.floor((Math.min(t, 66.5) - 12.6) * 3));
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const hora = (t) => `6:${45 + Math.min(4, Math.floor(Math.max(0, t) / 22))}`;
  return { box, txt, SHOTS, shotAt, lastAlert, callSecs, mmss, hora };
})();
