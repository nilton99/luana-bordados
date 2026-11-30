// Elementos decorativos bordados em SVG/CSS (sem imagens geradas, sem bibliotecas 3D).
import { useEffect, useId, useRef } from "react";

const PETALAS = [0, 72, 144, 216, 288];

/** Flor em ponto cheio: pétalas preenchidas por fios diagonais com sombra de relevo. */
export function EmbroideredFlower({ className = "", petal = "var(--rose)", center = "var(--gold)", leaf = "var(--sage)", ...rest }: { className?: string; petal?: string; center?: string; leaf?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" {...rest}>
      <defs>
        <pattern id={`fio-${id}`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="3" height="3" style={{ fill: petal }} />
          <line x1="0" y1="0" x2="0" y2="3" stroke="color-mix(in oklab, white 45%, transparent)" strokeWidth="0.9" />
        </pattern>
        <pattern id={`folha-${id}`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
          <rect width="3" height="3" style={{ fill: leaf }} />
          <line x1="0" y1="0" x2="0" y2="3" stroke="color-mix(in oklab, white 35%, transparent)" strokeWidth="0.8" />
        </pattern>
        <filter id={`relevo-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.6" dy="1.4" stdDeviation="1.1" floodColor="var(--walnut)" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter={`url(#relevo-${id})`}>
        <path d="M60 64 C 40 90, 22 96, 10 112" fill="none" stroke={leaf} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 2.5" />
        <path d="M30 96 C 18 86, 14 76, 20 70 C 30 74, 34 86, 30 96 Z" fill={`url(#folha-${id})`} />
        {PETALAS.map((r) => <ellipse key={r} cx="60" cy="38" rx="13" ry="22" fill={`url(#fio-${id})`} transform={`rotate(${r} 60 60)`} />)}
        <circle cx="60" cy="60" r="9" fill={center} />
        {[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cx="60" cy="54" r="1.6" fill="var(--walnut)" opacity="0.55" transform={`rotate(${r} 60 60)`} />)}
      </g>
    </svg>
  );
}

/** Carretel de linha com fios enrolados. */
export function Spool({ className = "", color = "var(--primary)", ...rest }: { className?: string; color?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden="true" {...rest}>
      <defs>
        <pattern id={`linha-${id}`} width="60" height="2.6" patternUnits="userSpaceOnUse">
          <rect width="60" height="2.6" style={{ fill: color }} />
          <rect width="60" height="0.9" fill="color-mix(in oklab, white 30%, transparent)" />
        </pattern>
        <linearGradient id={`madeira-${id}`} x1="0" x2="1"><stop offset="0" stopColor="oklch(0.6 0.07 58)" /><stop offset=".5" stopColor="oklch(0.78 0.07 70)" /><stop offset="1" stopColor="oklch(0.58 0.07 55)" /></linearGradient>
        <filter id={`sombra-${id}`}><feDropShadow dx="1" dy="3" stdDeviation="2" floodColor="var(--walnut)" floodOpacity="0.35" /></filter>
      </defs>
      <g filter={`url(#sombra-${id})`}>
        <rect x="6" y="2" width="48" height="10" rx="3" fill={`url(#madeira-${id})`} />
        <rect x="12" y="12" width="36" height="66" fill={`url(#linha-${id})`} />
        <rect x="12" y="12" width="36" height="66" fill="none" stroke="color-mix(in oklab, var(--walnut) 20%, transparent)" />
        <rect x="6" y="78" width="48" height="10" rx="3" fill={`url(#madeira-${id})`} />
      </g>
    </svg>
  );
}

/** Agulha com fio solto desenhado em pontos. */
export function NeedleThread({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} aria-hidden="true" fill="none">
      <path d="M6 100 C 50 20, 90 120, 140 60 S 190 30, 204 18" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="7 5" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: "0.025 0.012" }} />
      <g transform="rotate(-38 200 20)">
        <rect x="170" y="17.5" width="52" height="4" rx="2" fill="oklch(0.85 0.01 250)" />
        <ellipse cx="214" cy="19.5" rx="4.5" ry="1.2" fill="var(--linen)" />
        <path d="M170 17.5 L160 19.5 L170 21.5 Z" fill="oklch(0.78 0.01 250)" />
      </g>
    </svg>
  );
}

/** Divisor em pesponto com pequeno coração ao centro. */
export function StitchDivider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 24" className={className} aria-hidden="true" fill="none" preserveAspectRatio="none">
      <path d="M0 12 H180" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="6 5" />
      <path d="M200 19 C 188 11, 186 4, 193 4 C 197 4, 199 7, 200 9 C 201 7, 203 4, 207 4 C 214 4, 212 11, 200 19 Z" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="3 2.5" />
      <path d="M220 12 H400" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="6 5" />
    </svg>
  );
}

/**
 * Linha de bordado que acompanha a rolagem: a costura é revelada progressivamente
 * do topo ao rodapé. Fica atrás do conteúdo e não recebe cliques.
 */
export function ScrollThread() {
  const revela = useRef<SVGPathElement>(null);
  useEffect(() => {
    const path = revela.current;
    if (!path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { path.style.strokeDashoffset = "0"; return; }
    let raf = 0;
    const atualizar = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, (window.scrollY + window.innerHeight * 0.4) / (max + window.innerHeight * 0.4)) : 1;
      path.style.strokeDashoffset = String(1 - p);
    };
    const agendar = () => { if (!raf) raf = requestAnimationFrame(atualizar); };
    atualizar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => { window.removeEventListener("scroll", agendar); window.removeEventListener("resize", agendar); cancelAnimationFrame(raf); };
  }, []);
  const d = "M50 0 C 90 60, 10 110, 40 180 S 95 300, 60 380 S 5 500, 45 590 S 92 700, 55 790 S 8 900, 50 1000";
  return (
    <svg className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden h-full w-16 md:block xl:w-24" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <mask id="costura-revelada" maskUnits="userSpaceOnUse">
          <path ref={revela} d={d} fill="none" stroke="white" strokeWidth="30" pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" />
        </mask>
      </defs>
      <path d={d} fill="none" stroke="color-mix(in oklab, var(--primary) 12%, transparent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray="7 6" />
      <path d={d} fill="none" mask="url(#costura-revelada)" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" strokeDasharray="9 6" opacity="0.75" />
    </svg>
  );
}
