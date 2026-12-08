// Planos de «La llamada · Parte 1» en primera persona: [inicio, fin, tipo, pantalla, cámara]
window.CINE = (function () {
  const { lib } = REEL;
  const box = (p, css) => lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p);
  const txt = (p, t, css) => { const n = box(p, css); n.textContent = t; return n; };
  const SHOTS = [
    [0, 3.0, "tel", "entrante", "mesa"],
    [3.0, 6.9, "tel", "entrante", "mano"],
    [6.9, 9.6, "tel", "reloj", "cerca"],
    [9.6, 11.0, "tel", "entrante", "cerca"],
    [11.0, 14.2, "tel", "datos", "mano"],
    [14.2, 18.4, "tel", "app", "mano"],
    [18.4, 21.9, "tel", "alerta", "sacude"],
    [21.9, 25.3, "tel", "cuenta", "cerca"],
    [25.3, 27.4, "tel", "colgar", "boton"],
    [27.4, 30.0, "tel", "notif", "mano"],
    [30.0, 33.0, "tel", "transfer", "sacude"],
    [33.0, 34.6, "tel", "tension", "cerca"],
    [34.6, 40.0, "tel", "voz", "mano"],
    [40.0, 44.2, "tel", "saldo", "cerca"],
    [44.2, 49.6, "tel", "tension", "empuje"],
    [49.6, 53.55, "tel", "voz", "cerca"],
    [53.55, 55.9, "negro", "reflejo"],
    [55.9, 58.0, "tel", "login", "mano"],
    [58.0, 61.8, "tel", "expirada", "cerca"],
    [61.8, 65.9, "tel", "acceso", "empuje"],
    [65.9, 66.6, "negro", "corte"],
    [66.6, 77, "negro", "cta"],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  // reloj de la historia: la llamada corre ×4 (dura ~3 min en pantalla)
  const callSecs = (t) => Math.max(0, Math.floor((Math.min(t, 53.55) - 10.6) * 4));
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const hora = (t) => `6:${42 + Math.min(3, Math.floor(Math.max(0, t - 9.6) * 4 / 60))}`;
  const quedan = (t) => Math.max(0, 180 - Math.floor(Math.max(0, Math.min(t, 53.55) - 21.9) * 4));
  return { box, txt, SHOTS, shotAt, lastAlert, callSecs, mmss, hora, quedan };
})();
