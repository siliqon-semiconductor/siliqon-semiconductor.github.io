/* Line icons drawn on a 24px grid with 30°-leaning details to match the brand geometry. */
const P = {
  satellite: "M5 11l4-4 3 3-4 4zM12 10l2-2M14 8l3-3 3 3-3 3-3-3zM8 14l-3 3M10 16a4 4 0 0 1-4 4M13.5 17.5a7.5 7.5 0 0 1-7 3.5",
  shield: "M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6zM9 12l2 2 4-4",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01M12 7h5M12 17h5",
  factory: "M3 20V10l5 3V10l5 3V7l8 4v9zM3 20h18M7 17h2M12 17h2M17 17h2",
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  robot: "M6 9h12v9H6zM12 5v4M12 5h.01M9 13h.01M15 13h.01M9 16h6M3 12v3M21 12v3",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  cube: "M12 3l8 4.6v8.8L12 21l-8-4.6V7.6zM12 12l8-4.4M12 12v9M12 12L4 7.6",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  layers: "M12 4l9 4.5-9 4.5-9-4.5zM3 13l9 4.5 9-4.5M3 17.5L12 22l9-4.5",
  atom: "M12 12h.01M12 3c2.5 0 4.5 4 4.5 9s-2 9-4.5 9-4.5-4-4.5-9 2-9 4.5-9zM4.2 7.5c1.2-2.2 5.7-1.7 10 .8s6.8 6.2 5.6 8.4-5.7 1.7-10-.8-6.8-6.2-5.6-8.4z",
  learn: "M3 9l9-5 9 5-9 5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5M21 9v6",
  key: "M14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM13 12.5l7 7M17 16.5l2-2M15 18.5l1.5-1.5",
  handshake: "M3 12l4-4 4 2 3-2 4 1 3 3M3 12l5 5 2-1 2 2 2-1 2 1 5-6M10 10l-2 3",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16M11 13v2h2v-2",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5",
  boot: "M12 3v8M7.5 5.8a8 8 0 1 0 9 0",
  fingerprint: "M7 10a5 5 0 0 1 10 0v2M5 14c.6-1 1-2.3 1-4M9 21c1-2 2-4.6 2-8M12 10v3c0 3-.8 6-2 8.5M15 13c0 3-.6 5.5-1.6 7.5M18 15.5c-.2 1.6-.6 3-1.1 4.3",
  dice: "M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01",
  cycle: "M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5",
  radar: "M12 12l6-6M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
  path: "M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6",
} as const;

export type IconName = keyof typeof P;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "icon"} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  );
}
export const ICON_PATHS = P;
