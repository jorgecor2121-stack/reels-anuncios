// Capa de datos genérica: lee SPEC.items y arma notificaciones, chips, píldoras, tarjetas, cifras,
// sellos, barras, teléfono con chat y hoja de compartir. Todo entra con resorte y sale con fundido.
(function () {
  const { lib, C } = REEL;
  const FD = "Archivo, sans-serif", FM = "'JetBrains Mono', monospace";
  const RED = "#E01E37", YEL = "#FFC23D", SOFT = "#F3D9DC", GREY = "#9B7F84";
  const col = (c) => ({ red: RED, yellow: YEL, white: "#fff", soft: SOFT, grey: GREY }[c] || c || YEL);
  const box = (p, css, html) => { const n = lib.el("div", Object.assign({ position: "absolute", boxSizing: "border-box" }, css), p); if (html != null) n.innerHTML = html; return n; };
  const MONO = (px, c, w = 700) => ({ fontFamily: FM, fontSize: px + "px", fontWeight: w, letterSpacing: "0.14em", color: c, textTransform: "uppercase" });
  const els = [], live = [];
  const add = (n, it, from = 40) => { els.push({ n, tin: it.t, tout: it.out ?? 999, rot: it.rot || 0, from, cx: !!it.cx }); return n; };
  const END = () => REEL.DURATION + 1;

  const B = {
    notif(root, it) {
      return add(box(root, { left: "160px", top: (it.y || 598) + "px", width: "760px", padding: "22px 28px", background: "rgba(250,246,240,0.97)", borderRadius: "28px", boxShadow: "0 24px 60px rgba(0,0,0,.55)" },
        `<div style="display:flex;align-items:center;gap:14px;font:600 24px ${FD};color:#6B5A5D">
           <span style="width:40px;height:40px;border-radius:50%;background:${RED};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800">${(it.who || "C")[0]}</span>
           ${it.who || "Cliente"} · mensaje directo<span style="margin-left:auto;font-family:${FM};font-size:22px">${it.time || ""}</span></div>
         <div style="font:800 ${it.size || 46}px/1.2 ${FD};color:#1A0B0E;margin-top:12px">${it.txt}</div>`), it);
    },
    chip(root, it) {
      const c = col(it.col);
      return add(box(root, Object.assign({ left: it.x + "px", top: it.y + "px", padding: "8px 16px", border: `2px solid ${c}`, borderRadius: "8px", background: "rgba(20,5,8,0.92)", whiteSpace: "nowrap" }, MONO(it.size || 24, c)),
        `<span style="display:inline-block;width:12px;height:12px;background:${c};margin-right:12px;vertical-align:1px"></span>${it.txt}`), it);
    },
    pill(root, it) {
      it.cx = true;
      return add(box(root, Object.assign({ left: (it.x || 540) + "px", top: it.y + "px", padding: "8px 22px", background: col(it.col || "red"), borderRadius: "999px", whiteSpace: "nowrap", transform: "translateX(-50%)" }, MONO(26, it.col === "yellow" ? "#1A0B0E" : "#fff", 800)), it.txt), it);
    },
    card(root, it) {
      return add(box(root, { left: (it.x || 140) + "px", top: it.top + "px", width: (it.w || 800) + "px", height: it.h + "px", background: "rgba(24,7,11,0.94)", border: `2px solid ${it.border || "#5A1D26"}`, borderRadius: "22px", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }), it);
    },
    label(root, it) {
      return add(box(root, Object.assign({ left: it.x + "px", top: it.y + "px", width: it.w ? it.w + "px" : "auto", textAlign: it.align || "left", lineHeight: 1.35 }, MONO(it.size || 26, col(it.col || "soft"))), it.txt), it);
    },
    big(root, it) {
      return add(box(root, { left: (it.x ?? 140) + "px", top: it.y + "px", width: (it.w || 800) + "px", textAlign: it.align || "center", font: `900 ${it.size || 120}px/1.02 ${FD}`, color: col(it.col), letterSpacing: "-0.02em", whiteSpace: it.wrap ? "normal" : "nowrap", textTransform: it.upper ? "uppercase" : "none" }, it.txt), it);
    },
    text(root, it) {
      return add(box(root, { left: (it.x ?? 140) + "px", top: it.y + "px", width: (it.w || 800) + "px", textAlign: it.align || "center", font: `${it.weight || 700} ${it.size || 40}px/1.25 ${FD}`, color: col(it.col || "white") }, it.txt), it);
    },
    stamp(root, it) {
      const c = col(it.col || "red");
      return add(box(root, { left: it.x + "px", top: it.y + "px", padding: "10px 22px", border: `5px solid ${c}`, borderRadius: "12px", color: c, font: `900 ${it.size || 46}px ${FD}`, whiteSpace: "nowrap", background: "rgba(20,5,8,0.85)", textTransform: "uppercase" }, it.txt), it);
    },
    note(root, it) {
      it.cx = true;
      return add(box(root, Object.assign({ left: "540px", top: (it.y || 1546) + "px", transform: "translateX(-50%)", whiteSpace: "nowrap", opacity: 0.8 }, MONO(20, GREY, 600)), it.txt || "Simulación · cifras de ejemplo"), it);
    },
    bars(root, it) {
      it.rows.forEach((r, i) => {
        const y = it.y + i * 130, c = col(r.col);
        add(box(root, Object.assign({ left: "190px", top: y + "px" }, MONO(26, "#fff", 800)), r.name), Object.assign({}, it, { t: r.t - 0.1 }));
        const tr = add(box(root, { left: "190px", top: y + 44 + "px", width: "560px", height: "46px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden" }), Object.assign({}, it, { t: r.t - 0.1 }));
        const fill = box(tr, { left: "0", top: "0", height: "46px", width: "0px", background: c, borderRadius: "10px" });
        add(box(root, { left: "770px", top: y + 40 + "px", font: `900 52px ${FD}`, color: c, whiteSpace: "nowrap" }, r.val), Object.assign({}, it, { t: r.t + 0.3 }));
        live.push((t) => { fill.style.width = (r.w * lib.ease.outExpo(lib.P(t, r.t, 0.9))).toFixed(1) + "px"; });
      });
    },
    phone(root, it) {
      const top = it.top || 580, h = it.h || 860;
      const ph = add(box(root, { left: "300px", top: top + "px", width: "480px", height: h + "px", background: "#0B0B0D", borderRadius: "64px", padding: "16px", boxShadow: "0 40px 90px rgba(0,0,0,.7), inset 0 0 0 3px #2A2A2E" }), it, 120);
      const sc = box(ph, { left: "16px", top: "16px", right: "16px", bottom: "16px", background: it.dark ? "#1E1418" : "#F6F1EA", borderRadius: "50px", overflow: "hidden" });
      box(sc, { left: "50%", top: "14px", width: "120px", height: "32px", background: "#0B0B0D", borderRadius: "20px", transform: "translateX(-50%)" });
      if (it.status) box(sc, Object.assign({ left: "34px", top: "18px" }, MONO(18, it.dark ? "#fff" : "#1A0B0E", 700)), it.status);
      box(sc, { left: "0", right: "0", top: "60px", padding: "14px 24px", borderBottom: `1px solid ${it.dark ? "#3A2A2E" : "#E2D9CF"}`, font: `800 28px ${FD}`, color: it.dark ? "#fff" : "#1A0B0E" },
        `<span style="display:inline-block;width:46px;height:46px;border-radius:50%;background:${RED};vertical-align:middle;margin-right:12px"></span>${it.header || "Tu negocio"}<div style="font:600 18px ${FM};color:${it.sub2col || "#2E9E5B"};margin:4px 0 0 58px">${it.sub2 || "EN LÍNEA"}</div>`);
      const out = it.out ?? 999;
      for (const b of it.bubbles || []) {
        const mine = !!b.mine;
        add(box(sc, { top: b.y + "px", [mine ? "right" : "left"]: "18px", maxWidth: "350px", padding: "16px 20px", borderRadius: mine ? "22px 22px 6px 22px" : "22px 22px 22px 6px", background: mine ? RED : (it.dark ? "#3A2A2E" : "#fff"), color: mine || it.dark ? "#fff" : "#1A0B0E", font: `700 ${b.size || 26}px/1.25 ${FD}`, boxShadow: "0 4px 12px rgba(0,0,0,.08)", outline: b.err ? `4px solid ${YEL}` : "none", outlineOffset: "4px" },
          b.txt + (b.sub ? `<div style="font:500 16px ${FM};opacity:.65;margin-top:6px">${b.sub}</div>` : "")), { t: b.t, out: b.out ?? out }, 20);
      }
      for (const o of it.opts || []) add(box(sc, { top: o.y + "px", right: "18px", width: "350px", padding: "14px 18px", borderRadius: "16px", background: "#fff", border: `3px solid ${RED}`, color: RED, font: `800 25px ${FD}` }, o.txt), { t: o.t, out }, 16);
      for (const d of it.dots || []) add(box(sc, { top: d.y + "px", [d.mine === false ? "left" : "right"]: "18px", padding: "16px 22px", borderRadius: "22px", background: "#E9DFD4", font: `800 30px ${FD}`, color: "#7A6A6D", letterSpacing: "0.2em" }, "•••"), { t: d.t, out: d.out }, 10);
      for (const m of it.marks || []) add(box(sc, { left: m.x + "px", top: m.y + "px", width: "54px", height: "54px", borderRadius: "50%", background: YEL, color: "#1A0B0E", font: `900 32px ${FD}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(0,0,0,.35)" }, m.txt), { t: m.t, out }, 10);
    },
    share(root, it) {
      const sp = add(box(root, { left: "300px", top: "560px", width: "480px", height: "880px", background: "#0B0B0D", borderRadius: "64px", padding: "16px", boxShadow: "0 40px 90px rgba(0,0,0,.7), inset 0 0 0 3px #2A2A2E" }), { t: it.t, out: END() }, 120);
      const ss = box(sp, { left: "16px", top: "16px", right: "16px", bottom: "16px", background: "#2A0F14", borderRadius: "50px", overflow: "hidden" });
      box(ss, { left: "50%", top: "14px", width: "120px", height: "32px", background: "#0B0B0D", borderRadius: "20px", transform: "translateX(-50%)" });
      box(ss, { left: "60px", right: "60px", top: "90px", height: "300px", borderRadius: "24px", background: "radial-gradient(circle at 50% 30%, #7A2A1A, #1A0508)", border: "2px solid #5A1D26" },
        `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%);font:900 64px ${FD};color:#fff">▶</div><div style="position:absolute;left:0;right:0;top:170px;text-align:center;font:800 24px ${FD};color:#fff;padding:0 20px">${it.title || ""}</div>`);
      const sheet = box(ss, { left: "0", right: "0", bottom: "0", height: "400px", background: "#141014", borderRadius: "34px 34px 0 0", padding: "28px 30px" });
      box(sheet, Object.assign({ position: "relative" }, MONO(20, "#9B8F92")), it.head || "Enviar a");
      it.who.forEach((w, i) => {
        const n = box(sheet, { position: "relative", marginTop: "16px", padding: "16px 18px", borderRadius: "16px", border: "3px solid transparent", color: "#fff", font: `700 27px ${FD}`, display: "flex", alignItems: "center", gap: "16px", whiteSpace: "nowrap" },
          `<span style="width:46px;height:46px;flex:none;border-radius:50%;background:#3A3236;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800">${w[0]}</span>${w}`);
        if (i === (it.hi ?? 1)) live.push((t) => { const on = t >= it.hiAt; n.style.borderColor = on ? YEL : "transparent"; n.style.background = on ? "rgba(255,194,61,0.12)" : "transparent";
          n.firstChild.style.background = on ? YEL : "#3A3236"; n.firstChild.style.color = on ? "#1A0B0E" : "#fff"; });
      });
      B.pill(root, { t: it.sentAt, out: END(), y: 520, txt: it.sent || "ENVIADO ✓", col: "yellow" });
    },
    html(root, it) { return add(box(root, it.css, it.html), it); },
  };

  REEL.scene({ id: "datos", start: 0, end: REEL.DURATION, z: 10,
    mount(root) { for (const it of SPEC.items) B[it.k](root, it); },
    render(lt, t) {
      for (const e of els) {
        const vis = t >= e.tin && t < e.tout + 0.3;
        e.n.style.display = vis ? "block" : "none";
        if (!vis) continue;
        const u = lib.P(t, e.tin, 0.55), sp = lib.ease.spring(u, 0.5, 1.4);
        const a = lib.P(t, e.tin, 0.14) * (1 - lib.P(t, e.tout, 0.25));
        const y = (1 - lib.ease.outCubic(u)) * e.from - lib.P(t, e.tout, 0.25) * 30;
        e.n.style.opacity = a.toFixed(3);
        e.n.style.transform = `${e.cx ? "translateX(-50%) " : ""}translateY(${y.toFixed(1)}px) scale(${(0.86 + 0.14 * sp).toFixed(4)}) rotate(${e.rot}deg)`;
      }
      for (const f of live) f(t);
    } });
})();
