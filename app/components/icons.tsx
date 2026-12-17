/** Small stroke glyphs for the interface (24px grid, currentColor). Brand marks live in /public/icons. */
type IconProps = { size?: number; className?: string };

function Glyph({ size = 20, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Glyph {...p} className={p.className ?? "icon-arrow"}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Glyph>
);
export const ArrowLeft = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </Glyph>
);
export const Download = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </Glyph>
);
export const Phone = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </Glyph>
);
export const Mail = (p: IconProps) => (
  <Glyph {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Glyph>
);
export const Users = (p: IconProps) => (
  <Glyph {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" />
  </Glyph>
);
export const FileText = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </Glyph>
);
export const Layers = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m12 3 9 5-9 5-9-5z" />
    <path d="m3 13 9 5 9-5" />
  </Glyph>
);
export const Gauge = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M12 14l4-4" />
    <path d="M3.5 18a9 9 0 1 1 17 0" />
  </Glyph>
);
export const Sparkle = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
  </Glyph>
);
export const Cap = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m2 9 10-5 10 5-10 5z" />
    <path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6" />
  </Glyph>
);
export const Trophy = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6" />
  </Glyph>
);
export const Copy = (p: IconProps) => (
  <Glyph {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Glyph>
);
export const Check = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m5 12 5 5L20 7" />
  </Glyph>
);
export const Close = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Glyph>
);
export const Menu = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 8h16M4 16h16" />
  </Glyph>
);
export const Expand = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
  </Glyph>
);
export const External = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </Glyph>
);
