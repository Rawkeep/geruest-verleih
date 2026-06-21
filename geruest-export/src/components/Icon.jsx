// Kleine, abhängigkeitsfreie Icon-Sammlung (Stroke-Style, 24×24).
const PATHS = {
  check: "M20 6 9 17l-5-5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  mail: "M4 4h16v16H4zM4 6l8 6 8-6",
  pin: "M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z|M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z|M12 7v5l3 2",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  truck: "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 18.5a2 2 0 1 0 0-.01M18.5 18.5a2 2 0 1 0 0-.01",
  ruler: "M3 17 17 3l4 4L7 21z|M7 11l2 2M11 7l2 2M11 15l2 2",
  cart: "M6 6h15l-1.5 9h-12zM6 6 5 2H2|M9 21a1 1 0 1 0 0-.01M18 21a1 1 0 1 0 0-.01",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M18 6 6 18M6 6l12 12",
  trash: "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14",
  star: "M12 2l3 6.5 7 .7-5.2 4.8 1.5 6.9L12 17.3 5.2 20.9l1.5-6.9L1.5 9.2l7-.7z",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z|M8.2 13.9 7 22l5-3 5 3-1.2-8.1",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2|M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11",
  leaf: "M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 12-9 12z|M4 20c4-6 7-8 11-9",
  euro: "M14 21a8 8 0 1 1 0-16M3 10h9M3 14h7",
  calendar: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4",
  whats: "M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 12z",
};

export default function Icon({ name, size = 22, stroke = 2, className, ...rest }) {
  const d = PATHS[name] || "";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {d.split("|").map((seg, i) => (
        <path key={i} d={seg} />
      ))}
    </svg>
  );
}

// Markenlogo (Gerüst-Stilisierung).
export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="9" fill="#0f1b2d" />
      <g stroke="#e8761a" strokeWidth="2.4" strokeLinecap="round">
        <path d="M12 10v28M24 10v28M36 10v28" />
        <path d="M10 17h28M10 26h28M10 35h28" stroke="#7d93b0" />
      </g>
      <path d="M10 38h28" stroke="#e8761a" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}
