import React from "react";
import { CharacterLayer } from "../avatar2d/Character";
import { Pose } from "../avatar2d/types";

// Estudio "letras" (formato v3, pedido de Jorge 29-nov-2026): sin oficina ni mesa.
// Fondo de color que cambia en cada frase y, detrás del personaje, las palabras de lo que dice
// en tipografía gigante: filas que desfilan en direcciones opuestas, alternando relleno y contorno.
export const W = 1080;
export const H = 1920;
const CHAR_Y = 560;

const PALETA = [
  { bg: "#FFD23F", ink: "#14110A", acc: "#FF3B5C" },
  { bg: "#FF3B5C", ink: "#1A0508", acc: "#FFD23F" },
  { bg: "#22D3EE", ink: "#06202A", acc: "#FF3B5C" },
  { bg: "#7B2FF7", ink: "#F4EEFF", acc: "#FFD23F" },
  { bg: "#FF8A3D", ink: "#1E0C02", acc: "#FFFFFF" },
  { bg: "#2BD576", ink: "#05210F", acc: "#14110A" },
];

const limpiar = (s: string) => s.toUpperCase().replace(/[¿?¡!.,:;«»"“”…()]/g, "").replace(/\s+/g, " ").trim();

export const StudioLetras: React.FC<{ pose: Pose; frame: number; energia?: number; texto?: string; idx?: number; enFrase?: number }> = ({
  pose, frame, energia = 0, texto = "", idx = 0, enFrase = 0,
}) => {
  const c = PALETA[idx % PALETA.length];
  const palabras = limpiar(texto).split(" ").filter((w) => w.length > 2);
  const base = palabras.length ? palabras : ["JORGE", "ALMONTE"];
  // 5 filas con las palabras de la frase, cada una desplazada
  const filas = Array.from({ length: 5 }).map((_, r) => {
    const rot = base.slice(r % base.length).concat(base.slice(0, r % base.length));
    return (rot.join(" • ") + " • ").repeat(4);
  });
  // entrada de la frase: las letras "caen" y se asientan
  const entra = Math.min(1, enFrase / 8);
  const pulso = 1 + energia * 0.04;
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H, background: c.bg, overflow: "hidden" }}>
      {/* rayas diagonales sutiles */}
      <div style={{ position: "absolute", inset: -200, opacity: 0.08,
        background: `repeating-linear-gradient(135deg, ${c.ink} 0 6px, transparent 6px 46px)`, transform: `translateX(${(frame * 1.5) % 52}px)` }} />
      {/* tipografía gigante detrás del personaje */}
      {filas.map((txt, r) => {
        const dir = r % 2 === 0 ? -1 : 1;
        const vel = 4 + r * 0.8;
        const x = dir * ((frame * vel) % 1600) - (dir > 0 ? 1600 : 0);
        const relleno = r % 2 === 0;
        return (
          <div key={r} style={{
            position: "absolute", top: 230 + r * 300, left: 0, whiteSpace: "nowrap",
            fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontSize: 270, lineHeight: 1, letterSpacing: -6,
            color: relleno ? c.ink : "transparent", WebkitTextStroke: relleno ? undefined : `8px ${c.ink}`,
            opacity: (relleno ? 0.9 : 0.55) * entra,
            transform: `translateX(${x}px) translateY(${(1 - entra) * (r % 2 ? -80 : 80)}px) scale(${pulso})`, transformOrigin: "left center",
          }}>{txt}</div>
        );
      })}
      {/* halo detrás del personaje para separarlo de las letras */}
      <div style={{ position: "absolute", left: 140, top: 820, width: 800, height: 800, borderRadius: "50%",
        background: `radial-gradient(circle, ${c.bg} 30%, ${c.bg}00 70%)` }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(0 ${CHAR_Y})`}>
          <CharacterLayer pose={pose} layer="body" />
          <CharacterLayer pose={pose} layer="arms" />
        </g>
      </svg>
      {/* franja inferior de marca */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: c.ink }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, height: 14, background: c.acc }} />
    </div>
  );
};
