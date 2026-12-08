// Íconos pixel simples en SVG (24x24, trazo cuadrado para mantener el estilo retro)
const paths = {
  home:   "M3 11 12 3l9 8v10h-6v-6H9v6H3z",
  map:    "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",
  robot:  "M7 8h10v9H7zM12 4v4M9 12h1M14 12h1M5 11v3M19 11v3M9 20h6",
  spike:  "M3 20l3-10 3 10 3-14 3 14 3-10 3 10z",
  chip:   "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  medal:  "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8 13l-2 8 6-3 6 3-2-8",
  trophy: "M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v2a3 3 0 0 0 4 3M17 6h4v2a3 3 0 0 1-4 3M12 15v4M8 21h8",
  image:  "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9h.01",
  info:   "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7h.01",
  user:   "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  menu:   "M4 6h16M4 12h16M4 18h16",
  close:  "M5 5l14 14M19 5L5 19",
};

export default function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
