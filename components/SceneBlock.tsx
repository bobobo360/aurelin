import { useId } from "react";

export type SceneVariant = "hero" | "sand" | "olive" | "charcoal" | "studio";

interface SceneBlockProps {
  variant?: SceneVariant;
  className?: string;
}

const PALETTES: Record<
  SceneVariant,
  { from: string; via: string; to: string; line: string; glow: string }
> = {
  hero: {
    from: "#EAE4D8",
    via: "#CFC5AE",
    to: "#6A6C5B",
    line: "#F5F2EB",
    glow: "#F7F3E8",
  },
  sand: {
    from: "#F0EADD",
    via: "#E3DAC8",
    to: "#C9BEA6",
    line: "#FAF9F6",
    glow: "#FBF8F1",
  },
  olive: {
    from: "#5C5E4F",
    via: "#4F5143",
    to: "#3A3C32",
    line: "#8B8D7B",
    glow: "#767863",
  },
  charcoal: {
    from: "#2E2E2A",
    via: "#252522",
    to: "#1C1C1A",
    line: "#4A4A44",
    glow: "#3C3C36",
  },
  studio: {
    from: "#F5F2EB",
    via: "#EAE4D8",
    to: "#D8D0C0",
    line: "#FFFFFF",
    glow: "#FFFDF8",
  },
};

/**
 * Decorative architectural backdrop — layered khaki gradients, a soft light
 * source, and thin drafting lines. Fills its parent (use on a `relative`
 * container); purely presentational.
 */
export default function SceneBlock({ variant = "sand", className }: SceneBlockProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const p = PALETTES[variant];

  return (
    <svg
      className={`absolute inset-0 h-full w-full ${className ?? ""}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.from} />
          <stop offset="0.55" stopColor={p.via} />
          <stop offset="1" stopColor={p.to} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.3" cy="0.22" r="0.85">
          <stop offset="0" stopColor={p.glow} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={p.glow} stopOpacity="0.18" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${uid}-weave`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M 0 6 L 6 0" stroke={p.line} strokeWidth="0.4" opacity="0.14" />
        </pattern>
      </defs>

      <rect width="1440" height="900" fill={`url(#${uid}-base)`} />
      <rect width="1440" height="900" fill={`url(#${uid}-glow)`} />
      <rect width="1440" height="900" fill={`url(#${uid}-weave)`} />

      {/* architectural drafting lines */}
      <g stroke={p.line} fill="none" opacity="0.22">
        <circle cx="1180" cy="140" r="420" strokeWidth="1" />
        <circle cx="1180" cy="140" r="300" strokeWidth="0.7" />
        <path d="M -80 760 Q 480 560 1520 700" strokeWidth="1" />
        <line x1="220" y1="0" x2="220" y2="900" strokeWidth="0.6" />
        <line x1="0" y1="620" x2="1440" y2="620" strokeWidth="0.5" />
      </g>
    </svg>
  );
}
