// uso: node tools/shoot.cjs <carpeta> <tiempos> [--guias]
// tiempos: "1,2.5,4" o rangos "inicio:fin:paso" (segundos). --guias pinta los márgenes prohibidos en rojo.
const fs = require("fs"), path = require("path"), os = require("os");
const { execFileSync } = require("child_process");
const first = (base, test) => { if (!fs.existsSync(base)) return null; for (const d of fs.readdirSync(base)) { const r = test(path.join(base, d)); if (r) return r; } return null; };
const pptr = first(path.join(os.homedir(), ".npm/_npx"), (d) => fs.existsSync(path.join(d, "node_modules/puppeteer-core")) && path.join(d, "node_modules/puppeteer-core"));
const chrome = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
if (!pptr || !chrome) throw new Error("Falta Chrome o puppeteer-core: corre `npx hyperframes doctor` y vuelve a intentar.");
(async () => {
  const puppeteer = require(pptr);
  const args = process.argv.slice(2), guias = args.includes("--guias"), pos = args.filter((a) => !a.startsWith("--"));
  const out = path.resolve(pos[0]), times = [];
  for (const tok of pos[1].split(",")) {
    if (tok.includes(":")) { const [a, b, s] = tok.split(":").map(Number); for (let t = a; t <= b + 1e-9; t += s) times.push(+t.toFixed(4)); }
    else times.push(Number(tok));
  }
  fs.mkdirSync(out, { recursive: true });
  const cfg = fs.readFileSync(path.resolve(__dirname, "../config.js"), "utf8");
  const W = +(cfg.match(/\bW:\s*(\d+)/) || [0, 1080])[1], H = +(cfg.match(/\bH:\s*(\d+)/) || [0, 1920])[1];
  const browser = await puppeteer.launch({ executablePath: chrome, args: ["--allow-file-access-from-files","--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error" || /REEL/.test(m.text())) errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto("file://" + path.resolve(__dirname, "../index.html") + (guias ? "?guias=1" : ""), { waitUntil: "load" });
  await page.evaluate(async () => { await document.fonts.ready; });
  const files = [], fuera = [];
  for (const t of times) {
    // mide la posición de cada texto visible en t y en el cuadro siguiente: si se movió, está en una entrada o salida y no cuenta
    const hits = await page.evaluate((t) => {
      const probe = (tt) => {
        REEL.render(tt); const res = [];
        const walker = document.createTreeWalker(document.getElementById("stage"), NodeFilter.SHOW_TEXT);
        for (let n; (n = walker.nextNode()); ) {
          const txt = n.textContent.trim(); if (!txt) continue;
          const el = n.parentElement; let op = 1;
          for (let a = el; a && a.id !== "stage"; a = a.parentElement) op *= parseFloat(getComputedStyle(a).opacity);
          if (op < 0.1 || getComputedStyle(el).visibility === "hidden") continue;
          const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) continue;
          res.push({ txt, l: r.left, t: r.top, r: r.right, b: r.bottom });
        }
        return res;
      };
      const a = probe(t), b = probe(t + 1 / 60), S = REEL.SAFE, W = REEL.W, H = REEL.H; REEL.render(t);
      const bad = [];
      a.forEach((x, i) => { const y = b[i]; if (!y || y.txt !== x.txt) return;
        if (Math.max(Math.abs(x.l - y.l), Math.abs(x.t - y.t), Math.abs(x.r - y.r), Math.abs(x.b - y.b)) > 1.5) return;
        if (x.l < S.L - 1 || x.r > W - S.R + 1 || x.t < S.T - 1 || x.b > H - S.B + 1) bad.push(`"${x.txt.slice(0, 28)}" [${Math.round(x.l)},${Math.round(x.t)} → ${Math.round(x.r)},${Math.round(x.b)}]`); });
      // dentro del teléfono: nada se sale de la pantalla (margen 20 px) y ningún texto queda cortado
      const scr = document.getElementById("pantalla");
      if (scr && scr.offsetParent !== null) {
        const R = scr.getBoundingClientRect(), k = R.width / scr.offsetWidth;
        for (const el of scr.querySelectorAll("*")) {
          if (el.offsetParent === null || el.closest("[data-libre]")) continue;
          let op = 1; for (let a2 = el; a2 && a2 !== scr; a2 = a2.parentElement) op *= parseFloat(getComputedStyle(a2).opacity);
          if (op < 0.5) continue;
          if (el.parentElement === scr) continue;
          const cs = getComputedStyle(el), leaf = el.childElementCount === 0 && el.textContent.trim();
          const visual = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0 || el.tagName === "svg";
          let r;
          if (leaf) { const rg = document.createRange(); rg.selectNodeContents(el); r = rg.getBoundingClientRect(); if (visual) { const q = el.getBoundingClientRect(); r = { left: Math.min(r.left, q.left), right: Math.max(r.right, q.right), top: Math.min(r.top, q.top), bottom: Math.max(r.bottom, q.bottom), width: 9, height: 9 }; } }
          else if (visual) r = el.getBoundingClientRect(); else continue;
          if (r.width < 2 || r.height < 2) continue;
          const m = 20 * k, name = (el.textContent || el.tagName).trim().slice(0, 26);
          if (r.left < R.left + m - 1 || r.right > R.right - m + 1 || r.top < R.top - 1 || r.bottom > R.bottom + 1) bad.push(`PANTALLA "${name}" se sale [${Math.round((r.left - R.left) / k)},${Math.round((r.top - R.top) / k)} → ${Math.round((r.right - R.left) / k)},${Math.round((r.bottom - R.top) / k)}]`);
          if (el.childElementCount === 0 && el.textContent.trim() && el.scrollWidth > el.clientWidth + 2) bad.push(`CORTADO "${name}" (${el.scrollWidth} > ${el.clientWidth})`);
        }
      }
      return [...new Set(bad)];
    }, t);
    hits.forEach((h) => fuera.push(`FUERA DE ZONA t=${t}: ${h}`));
    const f = path.join(out, `t${t.toFixed(4).padStart(7, "0")}.png`);
    await page.screenshot({ path: f, clip: { x: 0, y: 0, width: W, height: H } });
    files.push([t, f]);
  }
  console.log(`${files.length} capturas en ${out}`);
  console.log(fuera.length ? fuera.join("\n") : "zona segura: ok");
  console.log("errores:", errs.length ? errs.join("\n") : "ninguno");
  await browser.close();
  const py = "import sys\nfrom PIL import Image, ImageDraw\nit=[l.split('|') for l in sys.stdin.read().strip().split('\\n')]\nW,H=int(sys.argv[2]),int(sys.argv[3]);c=min(8 if H>W else 5,len(it));tw,th=W//5,H//5;r=(len(it)+c-1)//c\ns=Image.new('RGB',(c*tw,r*(th+20)),'#222');d=ImageDraw.Draw(s)\nfor i,(t,f) in enumerate(it):\n    x=(i%c)*tw;y=(i//c)*(th+20);s.paste(Image.open(f).convert('RGB').resize((tw,th)),(x,y+20));d.text((x+4,y+3),'t='+t,fill='white')\ns.save(sys.argv[1],quality=88)";
  try { execFileSync("python3", ["-c", py, path.join(out, "sheet.jpg"), String(W), String(H)], { input: files.map(([t, f]) => `${t.toFixed(4)}|${f}`).join("\n") }); console.log("hoja de contacto:", path.join(out, "sheet.jpg")); }
  catch (e) { console.log("(sin hoja de contacto: falta Pillow → python3 -m pip install pillow)"); }
})();
