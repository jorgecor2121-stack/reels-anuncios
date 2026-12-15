// Escenario único: restaurante de noche, arco con luz cálida, bolsa de delivery al centro, reloj y neón.
(function () {
  const { lib, C } = REEL;
  let set, hh, mh, neon, bag;
  const VPY = 960;
  REEL.scene({ id: "set", start: 0, end: 29, z: 0,
    mount(root) {
      set = lib.el("div", { position: "absolute", inset: "0", transformOrigin: "540px 980px" }, root);
      let floor = "";
      const zs = []; for (let z = 1; z < 3.6; z *= 1.16) zs.push(z);
      const yOf = (z) => VPY + 960 / z;
      for (let j = 0; j < zs.length - 1; j++) {
        const y0 = yOf(zs[j]), y1 = yOf(zs[j + 1]);
        for (let k = -9; k < 9; k++) {
          const X0 = 540 + k * 190, X1 = X0 + 190;
          const xa = (X, y) => 540 + (X - 540) * (y - VPY) / 960;
          const col = (j + k + 100) % 2 ? "#2B0D13" : "#140508";
          floor += `<polygon points="${xa(X0, y0)},${y0} ${xa(X1, y0)},${y0} ${xa(X1, y1)},${y1} ${xa(X0, y1)},${y1}" fill="${col}"/>`;
        }
      }
      let bottles = "";
      [[190, 52, "#E01E37"], [238, 70, "#FFC23D"], [282, 46, "#7A1020"], [800, 60, "#FFC23D"], [846, 44, "#E01E37"], [890, 66, "#5A1A22"]].forEach(([x, h, c]) => {
        bottles += `<rect x="${x - 15}" y="${1110 - h}" width="30" height="${h}" rx="7" fill="${c}"/><rect x="${x - 7}" y="${1110 - h - 16}" width="14" height="18" rx="3" fill="${c}" opacity=".8"/>`;
      });
      set.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12060A"/><stop offset="1" stop-color="#3A1219"/></linearGradient>
          <pattern id="brick" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 30H120M60 0V30M0 30V60M120 30V60" stroke="#000" stroke-opacity=".28" stroke-width="3" fill="none"/></pattern>
          <radialGradient id="glow" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#FFB45C" stop-opacity=".55"/><stop offset=".6" stop-color="#7A2A1A" stop-opacity=".25"/><stop offset="1" stop-color="#1A0508" stop-opacity="0"/></radialGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
          <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A1A1E"/><stop offset="1" stop-color="#22090C"/></linearGradient>
          <filter id="neonf" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
        </defs>
        <rect width="1080" height="1260" fill="url(#wall)"/><rect width="1080" height="1260" fill="url(#brick)"/>
        ${floor}
        <rect y="1240" width="1080" height="30" fill="#000" opacity=".5"/>
        <path d="M300 1150 V760 A240 240 0 0 1 780 760 V1150 Z" fill="#0E0406"/>
        <path d="M300 1150 V760 A240 240 0 0 1 780 760 V1150 Z" fill="url(#glow)"/>
        <path d="M300 1150 V760 A240 240 0 0 1 780 760 V1150" fill="none" stroke="#6B3420" stroke-width="16"/>
        <polygon points="470,0 610,0 800,1250 280,1250" fill="url(#beam)"/>
        <rect x="120" y="1108" width="840" height="24" rx="6" fill="#7A3326"/>
        <rect x="130" y="1130" width="820" height="130" fill="url(#counter)"/>
        ${bottles}
        <g id="bag">
          <ellipse cx="545" cy="1112" rx="170" ry="16" fill="#000" opacity=".45"/>
          <path d="M470 828 C470 770 610 770 610 828" fill="none" stroke="#8E1022" stroke-width="16" stroke-linecap="round"/>
          <polygon points="395,860 665,860 705,825 435,825" fill="#FF4A5E"/>
          <polygon points="665,860 705,825 705,1085 665,1120" fill="#9E1128"/>
          <rect x="395" y="860" width="270" height="260" rx="10" fill="#E01E37"/>
          <path d="M405 888 H655" stroke="#9E1128" stroke-width="4" stroke-dasharray="10 6"/>
          <rect x="428" y="950" width="204" height="62" rx="10" fill="#fff"/>
          <text x="530" y="992" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="29" fill="#E01E37" letter-spacing="2">DELIVERY</text>
          <rect x="470" y="1040" width="120" height="10" rx="5" fill="#9E1128"/>
        </g>
        <g transform="translate(190 470)">
          <circle r="74" fill="#1B1012"/><circle r="64" fill="#F3EFE6"/>
          ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-58" width="6" height="${i % 3 ? 10 : 16}" fill="#1B1012" transform="rotate(${i * 30})"/>`).join("")}
          <rect id="hh" x="-5" y="-36" width="10" height="40" rx="5" fill="#1B1012"/>
          <rect id="mh" x="-3" y="-52" width="6" height="56" rx="3" fill="#E01E37"/>
          <circle r="7" fill="#1B1012"/>
        </g>
        <g id="neon" filter="url(#neonf)">
          <rect x="772" y="430" width="180" height="76" rx="14" fill="none" stroke="#FF3B57" stroke-width="5"/>
          <text x="862" y="482" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="34" fill="#FFE1E6" stroke="#FF3B57" stroke-width="2" letter-spacing="2">ABIERTO</text>
        </g>
        <rect width="1080" height="1920" fill="url(#vig)"/>
      </svg>`;
      hh = set.querySelector("#hh"); mh = set.querySelector("#mh"); neon = set.querySelector("#neon"); bag = set.querySelector("#bag");
    },
    render(lt, t) {
      // hora de la historia: 10:52 p. m. → 8:04 a. m. (el reloj gira al decir «Lo vi a la mañana siguiente»)
      const m0 = 22 * 60 + 52, m1 = 32 * 60 + 4;
      const mins = lib.lerp(m0, m1, lib.E(t, 5.04, 1.0, lib.ease.inOutCubic));
      hh.setAttribute("transform", `rotate(${((mins / 60) % 12) * 30})`);
      mh.setAttribute("transform", `rotate(${(mins % 60) * 6})`);
      const night = t < 5.04 || t > 10.2;
      neon.style.opacity = night ? (0.85 + 0.15 * Math.sin(t * 9)) : 0.18;
      // la bolsa se va «a otro sitio»
      const gone = lib.E(t, 8.56, 0.6, lib.ease.inCubic) * (1 - lib.E(t, 16.36, 0.6, lib.ease.outBack));
      bag.setAttribute("transform", `translate(${gone * 700} 0)`);
      // cuando entran las tarjetas, el escenario se desenfoca y oscurece
      const b = lib.E(t, 7.0, 0.45);
      const zoom = 1 + 0.04 * lib.P(t, 0, 29);
      set.style.filter = b > 0.01 ? `blur(${(b * 14).toFixed(1)}px) brightness(${(1 - b * 0.45).toFixed(2)})` : "none";
      set.style.transform = `scale(${zoom.toFixed(4)})`;
    } });
})();
