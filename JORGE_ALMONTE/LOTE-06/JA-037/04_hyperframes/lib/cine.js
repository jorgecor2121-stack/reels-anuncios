// Planos de «La llamada · Parte 4: El verdadero número» (primera persona en el banco + el protagonista + el monitor de la ejecutiva): [inicio, fin, tipo, pantalla, cámara]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.4, "mon", "teaser"],
    [3.4, 7.0, "tel", "mensaje", "mano"],
    [7.0, 10.4, "tel", "reloj", "cerca"],
    [10.4, 15.9, "tel", "turno", "mano"],
    [15.9, 18.8, "pj", "espera"],
    [18.8, 21.0, "tel", "llamado", "empuje"],
    [21.0, 27.5, "mon", "resumen"],
    [27.5, 32.9, "mon", "busca"],
    [32.9, 37.7, "mon", "resultado"],
    [37.7, 40.5, "pj", "pregunta"],
    [40.5, 44.0, "mon", "interna"],
    [44.0, 48.2, "pj", "helado"],
    [48.2, 52.6, "tel", "marcar", "escritorio"],
    [52.6, 54.5, "tel", "aviso", "escritorio"],
    [54.5, 60.7, "tel", "mensaje2", "escritorioCerca"],
    [60.7, 61.45, "pj", "mirada"],
    [61.45, 61.7, "negro", "corte"],
    [61.7, 73, "negro", "cta"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  const alertK = (t) => { const a = lastAlert(t); return t - a >= 0 ? Math.max(0, 1 - (t - a) / 2.2) : 0; };
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const hora = (t) => (t < 7 ? "7:47" : t < 10.4 ? "8:02" : t < 18.8 ? "8:09" : t < 48.2 ? "8:31" : "8:34");
  const warp = (t) => t, tc = (t) => t;
  return { box, txt, SHOTS, shotAt, lastAlert, alertK, mmss, hora, warp, tc, INS: null };
})();
