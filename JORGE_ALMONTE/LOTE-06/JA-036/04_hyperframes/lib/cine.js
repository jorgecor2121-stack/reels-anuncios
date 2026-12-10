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
  // 1:45 — tres momentos nuevos insertados en la versión de 80 s: [inicio nuevo, fin nuevo, tiempo viejo donde se inserta, id]
  const INSERTS = [[31.6, 39.0, 31.6, "saldo"], [53.7, 61.69, 46.3, "codigo"], [73.79, 84.96, 58.4, "registro"]];
  const INS_SHOTS = {
    saldo: [[31.6, 33.3, "tel", "reloj", "cerca"], [33.3, 39.0, "tel", "saldo", "mano"]],
    codigo: [[53.7, 60.0, "tel", "codigo", "mano"], [60.0, 61.69, "tel", "codigo", "sacude"]],
    registro: [[73.79, 77.2, "pj", "pregunta2"], [77.2, 81.1, "tel", "registro", "cerca"], [81.1, 84.96, "tel", "registro", "sacude"]] };
  const INS_ALERTS = { saldo: [], codigo: [60.1], registro: [83.6] };
  const INS_HORA = { saldo: "7:05", codigo: "7:23", registro: "7:46" };
  const st = { ins: null };
  const warp = (tn) => { let sh = 0; st.ins = null;
    for (const [a, b, o, id] of INSERTS) { if (tn >= b) sh = b - o; else if (tn >= a) { st.ins = { id, tn, lt: tn - a }; return o; } }
    return tn - sh; };
  const fwd = (to) => { let sh = 0; for (const [a, b, o] of INSERTS) if (to >= o) sh = b - o; return to + sh; };   // tiempo viejo → nuevo
  const shotAt = (t) => { if (st.ins) { const L = INS_SHOTS[st.ins.id]; return L.find((s) => st.ins.tn >= s[0] && st.ins.tn < s[1]) || L[L.length - 1]; }
    return SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1]; };
  const lastAlert = (t) => { let a = -99; for (const x of REEL_CONFIG.ALERTS) if (t >= x) a = x; return a; };
  const alertK = (t) => { if (st.ins) { let a = -99; for (const x of INS_ALERTS[st.ins.id]) if (st.ins.tn >= x) a = x; return a < 0 ? 0 : Math.max(0, 1 - (st.ins.tn - a) / 2.2); }
    const a = lastAlert(t); return t - a >= 0 ? Math.max(0, 1 - (t - a) / 2.2) : 0; };
  const tc = (t) => (st.ins ? st.ins.tn : t);
  const callSecs = (t) => (t < 30 ? 190 + Math.floor(t * 1.2) : Math.max(0, Math.floor((t - 48.6) * 1.3)));
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const hora = (t) => st.ins ? INS_HORA[st.ins.id] : (t < 13.4 ? "6:48" : t < 25.5 ? "6:52" : t < 32 ? "6:55" : t < 39.9 ? "7:20" : t < 46.4 ? "7:21" : t < 63.7 ? "7:44" : "7:47");
  return { box, txt, SHOTS, shotAt, lastAlert, alertK, tc, callSecs, mmss, hora, warp, fwd, st, get INS() { return st.ins; } };
})();
