(function () {
  const { lib, C, W, H } = REEL;
  let bg, blobs = [];
  REEL.scene({ id: "fondo", start: 0, end: 23, z: -10,
    mount(root) {
      bg = lib.el("div", { position: "absolute", inset: "0", background: `radial-gradient(120% 80% at 50% 35%, ${C.purple} 0%, ${C.dark} 70%)` }, root);
      const r = lib.rng(11);
      for (let i = 0; i < 7; i++) {
        const d = 160 + r() * 260;
        blobs.push({ n: lib.el("div", { position: "absolute", left: "0", top: "0", width: d + "px", height: d + "px", borderRadius: "50%",
          background: i % 2 ? lib.rgba(C.pink, 0.07) : lib.rgba(C.accent, 0.05), filter: "blur(30px)" }, root),
          x: r() * W, y: r() * H, sp: 0.2 + r() * 0.4, ph: r() * 6.28, d });
      }
    },
    render(lt) {
      for (const b of blobs) {
        const x = b.x + Math.sin(lt * b.sp + b.ph) * 80 - b.d / 2, y = b.y + Math.cos(lt * b.sp * 0.8 + b.ph) * 120 - b.d / 2;
        b.n.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      }
    } });
})();
