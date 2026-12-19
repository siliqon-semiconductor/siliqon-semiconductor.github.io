import { mark, word, sub } from "./logo-paths";

type Part = { w: number; h: number; ink: string; accent: string };

function Shape({ part, x = 0, y = 0, s = 1 }: { part: Part; x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill="currentColor" fillRule="evenodd" d={part.ink} />
      {part.accent ? <path fill="var(--logo-accent)" fillRule="evenodd" d={part.accent} /> : null}
    </g>
  );
}

/** The hexagonal S mark on its own. */
export function LogoMark({ className, title = "Siliqon" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${mark.w} ${mark.h}`} role="img" aria-label={title}>
      <Shape part={mark} />
    </svg>
  );
}

/** Mark + "Siliqon" wordmark, sized for navigation bars. */
export function LogoCompact({ className }: { className?: string }) {
  const s = word.h / mark.h;
  const mw = mark.w * s;
  const gap = 95;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${mw + gap + word.w} ${word.h}`}
      role="img"
      aria-label="Siliqon Semiconductors"
    >
      <Shape part={mark} s={s} />
      <Shape part={word} x={mw + gap} />
    </svg>
  );
}

/** Full horizontal lockup: mark, wordmark and the "Semiconductors" line. */
export function LogoLockup({ className }: { className?: string }) {
  const stackH = sub.y + sub.h - word.y;
  const s = stackH / mark.h;
  const mw = mark.w * s;
  const gap = 110;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${mw + gap + word.w} ${stackH}`}
      role="img"
      aria-label="Siliqon Semiconductors"
    >
      <Shape part={mark} s={s} />
      <Shape part={word} x={mw + gap} />
      <Shape part={sub} x={mw + gap + (sub.x - word.x)} y={sub.y - word.y} />
    </svg>
  );
}
