// Negro: llamada cortada (con mi reflejo en la pantalla apagada), corte seco final y fondo del cierre A/B
(function () {
  const { lib, C, FONT, W } = REEL;
  let root, red, refl, fin, frame;
  REEL.scene({ id: "negro", start: 0, end: 200, warp: true, z: 40,
    mount(r) {
      root = r;
      CINE.box(r, { inset: "0", background: "#000" });
      red = CINE.box(r, { inset: "0", background: `radial-gradient(70% 45% at 50% 45%, ${lib.rgba(C.red, 0.22)}, transparent 70%)`, opacity: 0 });
      // mi reflejo en el vidrio negro del teléfono (única vez que aparece el personaje)
      refl = lib.el("img", { position: "absolute", left: "190px", top: "520px", width: "700px", height: "700px", opacity: 0,
        filter: "grayscale(1) brightness(0.55) contrast(1.3) sepia(1) hue-rotate(180deg) saturate(2.2) blur(1.5px)" }, r);
      refl.src = "assets/personaje/worried.png";
      frame = CINE.box(r, { left: "150px", top: "230px", width: "780px", height: "1600px", borderRadius: "92px", border: "3px solid rgba(60,80,110,0.25)",
        background: "linear-gradient(125deg, rgba(255,255,255,0.05) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.03) 100%)" });
      fin = CINE.txt(r, "Llamada finalizada", { left: "0", top: "300px", width: W + "px", textAlign: "center", color: C.grey, font: `700 36px ${FONT.mono}`, letterSpacing: "2px" });
    },
    render(lt, t) {
      const sh = CINE.shotAt(t);
      root.style.display = sh[2] === "negro" ? "block" : "none";
      if (sh[2] !== "negro") return;
      const rf = sh[3] === "reflejo";
      refl.style.display = fin.style.display = frame.style.display = rf ? "block" : "none";
      if (rf) { refl.style.opacity = (0.32 * lib.ease.inOutCubic(lib.P(t, 53.9, 1.2))).toFixed(3);
        refl.style.transform = `scale(${(1 + 0.03 * lib.P(t, 53.55, 2.4)).toFixed(4)})`;
        fin.textContent = "Llamada finalizada · " + CINE.mmss(CINE.callSecs(t)); fin.style.opacity = t < 54.3 ? (Math.floor(t * 8) % 2 ? 1 : 0.3) : 0.8; }
      red.style.opacity = sh[3] === "corte" ? 0.9 : sh[3] === "cta" ? (0.5 + 0.2 * Math.sin(t * 2)).toFixed(2) : 0;
    } });
})();
