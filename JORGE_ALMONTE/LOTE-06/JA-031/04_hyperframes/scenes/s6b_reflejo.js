// Reflejo en el monitor: «Acceso desde: Sala 404» y, en el reflejo, la luz del pasillo que se enciende detrás de él
(function () {
  const { lib, C, FONT, W, H } = REEL;
  let root, cam, big, rgbR, rgbC, door, face, sub;
  REEL.scene({ id: "reflejo", start: 0, end: 67.5, z: 10,
    mount(r) {
      root = r;
      cam = CINE.box(r, { left: "0", top: "0", width: W + "px", height: H + "px", transformOrigin: "50% 45%" });
      CINE.box(cam, { inset: "0", background: "radial-gradient(80% 60% at 50% 40%, #0A1628, #010306 80%)" });
      // reflejo: puerta del pasillo y su cara (invertida, tenue)
      door = CINE.box(cam, { left: "700px", top: "520px", width: "220px", height: "620px", background: "#FFC47A", opacity: 0, filter: "blur(10px)" });
      face = lib.el("img", { position: "absolute", left: "140px", top: "560px", width: "820px", height: "820px", opacity: 0.22, transform: "scaleX(-1)", filter: "blur(2px) brightness(0.8) saturate(0.4)" }, cam);
      face.src = "assets/personaje/surprised.png";
      // interfaz encima del reflejo
      CINE.txt(cam, "ACCESO DESDE:", { left: "150px", top: "300px", color: C.grey, font: `700 44px ${FONT.mono}`, letterSpacing: "4px" });
      CINE.txt(cam, "Estación de trabajo", { left: "150px", top: "370px", color: C.light, font: `600 40px ${FONT.mono}` });
      const mk = (col, mix) => CINE.txt(cam, "SALA 404", { left: "0", top: "430px", width: "1080px", textAlign: "center", color: col, font: `900 160px ${FONT.display}`, letterSpacing: "-4px", mixBlendMode: mix });
      rgbR = mk(C.red, "screen"); rgbC = mk(C.cyan, "screen"); big = mk(C.light, "normal");
      sub = CINE.txt(cam, "IP: 10.23.4.04 · NO REGISTRADA", { left: "0", top: "690px", width: "1080px", textAlign: "center", color: C.red, font: `700 36px ${FONT.mono}`, letterSpacing: "2px" });
      CINE.box(r, { inset: "0", background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 5px)" });
      CINE.box(r, { inset: "0", background: "linear-gradient(120deg, rgba(255,255,255,0.06) 0%, transparent 40%)" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "reflejo" ? "block" : "none";
      if (sh[2] !== "reflejo") return;
      const u = lib.P(t, sh[0], sh[1] - sh[0]);
      cam.style.transform = `scale(${(1 + 0.05 * lib.ease.inOutCubic(u)).toFixed(4)})`;
      const f = Math.floor(t * 30), gl = lib.hash(f, 3) < 0.25 ? 1 : 0;
      const dx = gl ? (lib.hash(f, 7) - 0.5) * 40 : 4, dy = gl ? (lib.hash(f, 9) - 0.5) * 16 : 0;
      rgbR.style.transform = `translate(${dx}px,${dy}px)`; rgbC.style.transform = `translate(${-dx}px,${-dy}px)`;
      big.style.opacity = lib.P(t, 44.3, 0.15); rgbR.style.opacity = rgbC.style.opacity = lib.P(t, 44.3, 0.15) * 0.9;
      sub.style.opacity = lib.P(t, 45.4, 0.2);
      // la luz del pasillo se enciende en el reflejo (parpadeo de tubo)
      const on = t >= 44.6 ? (t < 45.1 ? (Math.sin(t * 70) > 0.2 ? 1 : 0.15) : 1) : 0;
      door.style.opacity = (0.5 * on).toFixed(2);
      face.style.opacity = (0.18 + 0.1 * on).toFixed(2);
    } });
})();
