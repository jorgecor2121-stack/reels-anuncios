// Escenario único parametrizable (SPEC.set): pared de ladrillo, piso de damero, arco con luz cálida,
// mostrador, reloj, neón y un objeto protagonista al centro.
(function () {
  const { lib } = REEL;
  const S = SPEC.set;
  const VPY = 960;
  const OBJ = {
    bolsa: (l) => `<ellipse cx="545" cy="1112" rx="170" ry="16" fill="#000" opacity=".45"/>
      <path d="M470 828 C470 770 610 770 610 828" fill="none" stroke="#8E1022" stroke-width="16" stroke-linecap="round"/>
      <polygon points="395,860 665,860 705,825 435,825" fill="#FF4A5E"/><polygon points="665,860 705,825 705,1085 665,1120" fill="#9E1128"/>
      <rect x="395" y="860" width="270" height="260" rx="10" fill="#E01E37"/>
      <rect x="428" y="950" width="204" height="62" rx="10" fill="#fff"/>
      <text x="530" y="992" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="29" fill="#E01E37" letter-spacing="2">${l}</text>`,
    telefono: (l) => `<ellipse cx="540" cy="1112" rx="150" ry="14" fill="#000" opacity=".5"/>
      <rect x="470" y="1060" width="140" height="52" rx="10" fill="#3A1A1E"/>
      <rect x="415" y="700" width="250" height="400" rx="40" fill="#0B0B0D" stroke="#2E2E33" stroke-width="5"/>
      <rect x="430" y="715" width="220" height="370" rx="30" fill="#1E1418"/>
      <rect x="505" y="726" width="70" height="16" rx="8" fill="#0B0B0D"/>
      <rect x="450" y="780" width="150" height="40" rx="14" fill="#F6F1EA" opacity=".9"/>
      <rect x="490" y="835" width="140" height="40" rx="14" fill="#E01E37"/>
      <rect x="450" y="890" width="120" height="40" rx="14" fill="#F6F1EA" opacity=".9"/>
      <rect x="450" y="945" width="160" height="40" rx="14" fill="#F6F1EA" opacity=".9"/>
      <circle cx="652" cy="712" r="30" fill="#E01E37" stroke="#1A0B0E" stroke-width="5"/>
      <text x="652" y="723" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="30" fill="#fff">${l}</text>`,
    vestido: (l) => `<rect x="536" y="640" width="8" height="40" fill="#C9B8A0"/>
      <path d="M540 640 q-22 0 -22 -20 q0 -20 22 -20" fill="none" stroke="#C9B8A0" stroke-width="7"/>
      <path d="M470 700 L610 700 L540 676 Z" fill="none" stroke="#C9B8A0" stroke-width="7" stroke-linejoin="round"/>
      <path d="M492 704 Q540 740 588 704 L600 790 Q590 820 604 850 L660 1060 Q540 1100 420 1060 L476 850 Q490 820 480 790 Z" fill="#E01E37"/>
      <path d="M480 860 Q540 880 600 860" stroke="#9E1128" stroke-width="10" fill="none"/>
      <path d="M520 870 L470 1060 M560 870 L610 1060" stroke="#B5142D" stroke-width="5" opacity=".6"/>
      <ellipse cx="540" cy="1112" rx="140" ry="14" fill="#000" opacity=".45"/>
      <g transform="translate(612 760) rotate(10)"><rect width="120" height="64" rx="8" fill="#fff"/><circle cx="16" cy="32" r="6" fill="#1A0B0E"/>
      <text x="68" y="42" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="24" fill="#E01E37">${l}</text></g>`,
    catalogo: (l) => `<ellipse cx="540" cy="1112" rx="220" ry="16" fill="#000" opacity=".45"/>
      <polygon points="540,1100 330,1070 350,830 540,860" fill="#F3EDE2"/><polygon points="540,1100 750,1070 730,830 540,860" fill="#FBF7EF"/>
      <polygon points="540,1108 322,1078 330,1070 540,1100 750,1070 758,1078" fill="#9E1128"/>
      ${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${372 + c * 78}" y="${872 + r * 64}" width="62" height="48" rx="6" fill="${(r + c) % 2 ? "#FFC23D" : "#E01E37"}" opacity=".85"/><rect x="${572 + c * 78}" y="${872 + r * 64}" width="62" height="48" rx="6" fill="${(r + c) % 2 ? "#E01E37" : "#FFC23D"}" opacity=".85"/>`).join("")).join("")}
      <rect x="430" y="1030" width="220" height="50" rx="8" fill="#1A0B0E"/>
      <text x="540" y="1064" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="26" fill="#FFC23D" letter-spacing="3">${l}</text>`,
  };
  const arch = (cx, w, top, bottom) => `<path d="M${cx - w / 2} ${bottom} V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${top + w / 2} V${bottom} Z" fill="#0E0406"/>
      <path d="M${cx - w / 2} ${bottom} V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${top + w / 2} V${bottom} Z" fill="url(#glow)"/>
      <path d="M${cx - w / 2} ${bottom} V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${top + w / 2} V${bottom}" fill="none" stroke="#6B3420" stroke-width="16"/>`;
  // dos negocios iguales, uno al lado del otro (letrero arriba de cada puerta)
  const DOS = (a, b) => [[300, a], [780, b]].map(([cx, name]) => `
      ${arch(cx, 380, 640, 1150)}
      <rect x="${cx - 180}" y="560" width="360" height="70" rx="12" fill="${name === a ? "#E01E37" : "#F6F1EA"}"/>
      <text x="${cx}" y="607" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="36" fill="${name === a ? "#fff" : "#1A0B0E"}">${name}</text>
      <rect x="${cx - 90}" y="860" width="180" height="290" rx="10" fill="#2A0F14" stroke="#5A1D26" stroke-width="6"/>
      <circle cx="${cx + 60}" cy="1010" r="9" fill="#FFC23D"/>`).join("");

  let set, hh, mh, neon, obj;
  REEL.scene({ id: "set", start: 0, end: REEL.DURATION, z: 0,
    mount(root) {
      set = lib.el("div", { position: "absolute", inset: "0", transformOrigin: "540px 980px" }, root);
      if (S.foto) {
        // Fondo fotográfico generado con IA (scripts/fondo_ia.sh → assets/fondo.png), oscurecido para que
        // subtítulos y tarjetas se lean; el objeto ilustrado es opcional encima.
        set.innerHTML = `<img src="assets/fondo.png" style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover"/>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0"><defs>
          <linearGradient id="fosc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A0B0E" stop-opacity=".78"/>
          <stop offset=".32" stop-color="#1A0B0E" stop-opacity=".25"/><stop offset=".7" stop-color="#1A0B0E" stop-opacity=".2"/><stop offset="1" stop-color="#1A0B0E" stop-opacity=".85"/></linearGradient>
          <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
          <rect width="1080" height="1920" fill="#000" opacity="${S.oscuro ?? 0.25}"/><rect width="1080" height="1920" fill="url(#fosc)"/>
          <g id="obj">${S.obj ? OBJ[S.obj](S.label || "") : ""}</g><rect width="1080" height="1920" fill="url(#vig)"/></svg>`;
        obj = set.querySelector("#obj");
        return;
      }
      let floor = "";
      const zs = []; for (let z = 1; z < 3.6; z *= 1.16) zs.push(z);
      const yOf = (z) => VPY + 960 / z, xa = (X, y) => 540 + (X - 540) * (y - VPY) / 960;
      for (let j = 0; j < zs.length - 1; j++) {
        const y0 = yOf(zs[j]), y1 = yOf(zs[j + 1]);
        for (let k = -9; k < 9; k++) { const X0 = 540 + k * 190, X1 = X0 + 190;
          floor += `<polygon points="${xa(X0, y0)},${y0} ${xa(X1, y0)},${y0} ${xa(X1, y1)},${y1} ${xa(X0, y1)},${y1}" fill="${(j + k + 100) % 2 ? "#2B0D13" : "#140508"}"/>`; }
      }
      let bottles = "";
      if (!S.dos) [[190, 52, "#E01E37"], [238, 70, "#FFC23D"], [282, 46, "#7A1020"], [800, 60, "#FFC23D"], [846, 44, "#E01E37"], [890, 66, "#5A1A22"]].forEach(([x, h, c]) => {
        bottles += `<rect x="${x - 15}" y="${1110 - h}" width="30" height="${h}" rx="7" fill="${c}"/><rect x="${x - 7}" y="${1110 - h - 16}" width="14" height="18" rx="3" fill="${c}" opacity=".8"/>`; });
      const clock = S.clock ? `<g transform="translate(190 470)"><circle r="74" fill="#1B1012"/><circle r="64" fill="#F3EFE6"/>
          ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-58" width="6" height="${i % 3 ? 10 : 16}" fill="#1B1012" transform="rotate(${i * 30})"/>`).join("")}
          <rect id="hh" x="-5" y="-36" width="10" height="40" rx="5" fill="#1B1012"/><rect id="mh" x="-3" y="-52" width="6" height="56" rx="3" fill="#E01E37"/><circle r="7" fill="#1B1012"/></g>` : "";
      const sign = S.sign ? `<g id="neon" filter="url(#neonf)"><rect x="772" y="430" width="180" height="76" rx="14" fill="none" stroke="#FF3B57" stroke-width="5"/>
          <text x="862" y="482" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="${S.sign.length > 7 ? 28 : 34}" fill="#FFE1E6" stroke="#FF3B57" stroke-width="2" letter-spacing="2">${S.sign}</text></g>` : "";
      set.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0"><defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12060A"/><stop offset="1" stop-color="#3A1219"/></linearGradient>
          <pattern id="brick" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 30H120M60 0V30M0 30V60M120 30V60" stroke="#000" stroke-opacity=".28" stroke-width="3" fill="none"/></pattern>
          <radialGradient id="glow" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#FFB45C" stop-opacity=".55"/><stop offset=".6" stop-color="#7A2A1A" stop-opacity=".25"/><stop offset="1" stop-color="#1A0508" stop-opacity="0"/></radialGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
          <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A1A1E"/><stop offset="1" stop-color="#22090C"/></linearGradient>
          <filter id="neonf" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
        <rect width="1080" height="1260" fill="url(#wall)"/><rect width="1080" height="1260" fill="url(#brick)"/>${floor}
        <rect y="1240" width="1080" height="30" fill="#000" opacity=".5"/>
        ${S.dos ? DOS(S.dos[0], S.dos[1]) : arch(540, 480, 520, 1150)}
        ${S.dos ? `<polygon points="250,0 350,0 520,1250 80,1250" fill="url(#beam)"/><polygon points="730,0 830,0 1000,1250 560,1250" fill="url(#beam)"/>` : `<polygon points="470,0 610,0 800,1250 280,1250" fill="url(#beam)"/>`}
        ${S.dos ? "" : `<rect x="120" y="1108" width="840" height="24" rx="6" fill="#7A3326"/><rect x="130" y="1130" width="820" height="130" fill="url(#counter)"/>`}
        ${bottles}<g id="obj">${S.obj ? OBJ[S.obj](S.label || "") : ""}</g>${S.dos ? "" : clock}${sign}
        <rect width="1080" height="1920" fill="url(#vig)"/></svg>`;
      hh = set.querySelector("#hh"); mh = set.querySelector("#mh"); neon = set.querySelector("#neon"); obj = set.querySelector("#obj");
    },
    render(lt, t) {
      if (hh) { const c = S.clock, mins = lib.lerp(c[0], c[1], lib.E(t, c[2] || 0, 1.0, lib.ease.inOutCubic));
        hh.setAttribute("transform", `rotate(${((mins / 60) % 12) * 30})`); mh.setAttribute("transform", `rotate(${(mins % 60) * 6})`); }
      if (neon) { const off = S.signOff && t >= S.signOff[0] && t < S.signOff[1]; neon.style.opacity = off ? 0.18 : 0.85 + 0.15 * Math.sin(t * 9); }
      if (S.objOut) { const g = lib.E(t, S.objOut[0], 0.6, lib.ease.inCubic) * (1 - lib.E(t, S.objOut[1] || 999, 0.6, lib.ease.outBack)); obj.setAttribute("transform", `translate(${g * 700} 0)`); }
      if (S.wiggle) { const w = t >= S.wiggle[0] && t < S.wiggle[1] ? Math.sin(t * 40) * 4 : 0; obj.style.transform = `rotate(${w}deg)`; obj.style.transformOrigin = "540px 900px"; }
      let b = 0; for (const [a, z] of SPEC.blur) b = Math.max(b, lib.E(t, a, 0.45) * (1 - lib.E(t, z, 0.45)));
      set.style.filter = b > 0.01 ? `blur(${(b * 14).toFixed(1)}px) brightness(${(1 - b * 0.45).toFixed(2)})` : "none";
      set.style.transform = `scale(${(1 + 0.04 * lib.P(t, 0, REEL.DURATION)).toFixed(4)})`;
    } });
})();
