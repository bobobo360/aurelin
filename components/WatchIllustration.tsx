import { useId } from "react";

export type WatchView = "front" | "angle" | "back" | "macro" | "strap";

interface WatchIllustrationProps {
  dial: string;
  strap: string;
  view?: WatchView;
  className?: string;
  /** Render a soft radial backdrop behind the watch */
  backdrop?: boolean;
}

/* ---------------------------------------------------------------- helpers */

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function shade(hex: string, amount: number): string {
  const h = hex.replace("#", "");
  const c = (i: number) => {
    const v = parseInt(h.slice(i, i + 2), 16);
    const next = Math.min(255, Math.max(0, Math.round(v + amount)));
    return next.toString(16).padStart(2, "0");
  };
  return `#${c(0)}${c(2)}${c(4)}`;
}

const CX = 200;
const CY = 265;

/* ------------------------------------------------------------- component */

export default function WatchIllustration({
  dial,
  strap,
  view = "front",
  className,
  backdrop = false,
}: WatchIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  const darkDial = luminance(dial) < 0.45;
  const marker = darkDial ? "#E9E6DE" : "#3A382F";
  const handFill = darkDial ? url("handLight") : url("handDark");
  const dialText = darkDial ? "#D8D4C8" : "#6E6A5C";

  const strapDark = shade(strap, -36);
  const strapLight = shade(strap, 22);
  const stitch = luminance(strap) < 0.4 ? shade(strap, 70) : shade(strap, -60);

  /* ----- shared defs ----- */
  const defs = (
    <defs>
      <linearGradient id={id("steel")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E8E7E2" />
        <stop offset="0.45" stopColor="#C2C0B9" />
        <stop offset="0.75" stopColor="#9C9A92" />
        <stop offset="1" stopColor="#7C7A73" />
      </linearGradient>
      <linearGradient id={id("steelSoft")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#D9D7D1" />
        <stop offset="1" stopColor="#AEACA5" />
      </linearGradient>
      <radialGradient id={id("dialGrad")} cx="0.38" cy="0.32" r="0.95">
        <stop offset="0" stopColor={shade(dial, darkDial ? 26 : 10)} />
        <stop offset="0.7" stopColor={dial} />
        <stop offset="1" stopColor={shade(dial, darkDial ? -14 : -18)} />
      </radialGradient>
      <linearGradient id={id("strapGrad")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={strapDark} />
        <stop offset="0.18" stopColor={strap} />
        <stop offset="0.55" stopColor={strapLight} />
        <stop offset="0.85" stopColor={strap} />
        <stop offset="1" stopColor={strapDark} />
      </linearGradient>
      <linearGradient id={id("handDark")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4A483F" />
        <stop offset="1" stopColor="#26251F" />
      </linearGradient>
      <linearGradient id={id("handLight")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F4F2EA" />
        <stop offset="1" stopColor="#C9C5B8" />
      </linearGradient>
      <linearGradient id={id("sheen")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
        <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.05" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={id("backdrop")} cx="0.5" cy="0.42" r="0.75">
        <stop offset="0" stopColor="#EFEAE0" />
        <stop offset="1" stopColor="#E2DACB" />
      </radialGradient>
      <radialGradient id={id("plate")} cx="0.4" cy="0.35" r="1">
        <stop offset="0" stopColor="#D6D2C6" />
        <stop offset="1" stopColor="#ABA699" />
      </radialGradient>
      <linearGradient id={id("rotor")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5C5E50" />
        <stop offset="1" stopColor="#3E4037" />
      </linearGradient>
    </defs>
  );

  /* ----- building blocks ----- */

  const strapBands = (
    <g>
      {/* upper band */}
      <path d={`M 158 6 L 242 6 L 238 132 L 162 132 Z`} fill={url("strapGrad")} />
      <line x1="167" y1="16" x2="164" y2="126" stroke={stitch} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
      <line x1="233" y1="16" x2="236" y2="126" stroke={stitch} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
      {/* keeper */}
      <rect x="156" y="52" width="88" height="12" rx="3" fill={strapDark} opacity="0.9" />
      {/* lower band */}
      <path d={`M 162 398 L 238 398 L 243 524 L 157 524 Z`} fill={url("strapGrad")} />
      <line x1="164" y1="404" x2="167" y2="516" stroke={stitch} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
      <line x1="236" y1="404" x2="233" y2="516" stroke={stitch} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
      {/* buckle holes */}
      {[448, 470, 492].map((y) => (
        <ellipse key={y} cx="200" cy={y} rx="4.5" ry="4" fill={strapDark} />
      ))}
      {/* lugs */}
      <path d="M 160 122 L 240 122 L 232 152 L 168 152 Z" fill={url("steelSoft")} />
      <path d="M 168 378 L 232 378 L 240 408 L 160 408 Z" fill={url("steelSoft")} />
    </g>
  );

  const minuteTicks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const r1 = major ? 96 : 100;
    const r2 = 104;
    return (
      <line
        key={i}
        x1={CX + r1 * Math.sin(a)}
        y1={CY - r1 * Math.cos(a)}
        x2={CX + r2 * Math.sin(a)}
        y2={CY - r2 * Math.cos(a)}
        stroke={marker}
        strokeWidth={major ? 2 : 0.8}
        opacity={major ? 0.9 : 0.5}
      />
    );
  });

  const indices = Array.from({ length: 12 }, (_, i) => {
    if (i === 0) {
      // double baton at 12
      return (
        <g key={i}>
          <rect x={CX - 7} y={CY - 92} width="5" height="22" rx="1.5" fill={url("steel")} stroke={marker} strokeWidth="0.5" />
          <rect x={CX + 2} y={CY - 92} width="5" height="22" rx="1.5" fill={url("steel")} stroke={marker} strokeWidth="0.5" />
        </g>
      );
    }
    const a = (i * 30 * Math.PI) / 180;
    const rOuter = 92;
    const rInner = 70;
    const x1 = CX + rOuter * Math.sin(a);
    const y1 = CY - rOuter * Math.cos(a);
    const x2 = CX + rInner * Math.sin(a);
    const y2 = CY - rInner * Math.cos(a);
    // Solid steel: gradient strokes vanish on axis-aligned lines
    // (zero-area object bounding box), so 3/6/9/12 would disappear.
    return (
      <g key={i}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={darkDial ? "#8F8D86" : "#75736C"}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={darkDial ? "#E2E1DC" : "#C9C7C0"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    );
  });

  const hands = (
    <g>
      {/* hour hand → 10 o'clock */}
      <g transform={`rotate(-58 ${CX} ${CY})`}>
        <polygon
          points={`${CX - 4},${CY + 12} ${CX - 2.4},${CY - 58} ${CX},${CY - 66} ${CX + 2.4},${CY - 58} ${CX + 4},${CY + 12}`}
          fill={handFill}
        />
      </g>
      {/* minute hand → ~2 o'clock (10:09) */}
      <g transform={`rotate(56 ${CX} ${CY})`}>
        <polygon
          points={`${CX - 3.2},${CY + 14} ${CX - 1.8},${CY - 88} ${CX},${CY - 96} ${CX + 1.8},${CY - 88} ${CX + 3.2},${CY + 14}`}
          fill={handFill}
        />
      </g>
      {/* seconds → 31s */}
      <g transform={`rotate(186 ${CX} ${CY})`}>
        <line x1={CX} y1={CY + 22} x2={CX} y2={CY - 98} stroke={darkDial ? "#D8D4C8" : "#57544A"} strokeWidth="1.2" />
      </g>
      <circle cx={CX} cy={CY} r="5" fill={url("steel")} stroke={darkDial ? "#EDEAE2" : "#3A382F"} strokeWidth="0.6" />
    </g>
  );

  const caseAndDial = (
    <g>
      {/* case */}
      <circle cx={CX} cy={CY} r="132" fill={url("steel")} />
      <circle cx={CX} cy={CY} r="126" fill="none" stroke="#F2F1ED" strokeWidth="1" opacity="0.55" />
      {/* bezel */}
      <circle cx={CX} cy={CY} r="120" fill={url("steelSoft")} />
      {/* chapter ring */}
      <circle cx={CX} cy={CY} r="112" fill={shade(dial, darkDial ? -20 : -26)} />
      {/* dial */}
      <circle cx={CX} cy={CY} r="108" fill={url("dialGrad")} />
      {minuteTicks}
      {indices}
      {/* wordmark */}
      <text
        x={CX}
        y={CY - 34}
        textAnchor="middle"
        fontSize="13"
        letterSpacing="4.5"
        fill={dialText}
        style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
      >
        AURELIN
      </text>
      <text
        x={CX}
        y={CY + 46}
        textAnchor="middle"
        fontSize="7"
        letterSpacing="2.6"
        fill={dialText}
        opacity="0.85"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        AUTOMATIC
      </text>
      <text
        x={CX}
        y={CY + 58}
        textAnchor="middle"
        fontSize="6"
        letterSpacing="1.8"
        fill={dialText}
        opacity="0.6"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        50 M
      </text>
      {hands}
      {/* crystal sheen */}
      <path
        d={`M ${CX - 104} ${CY - 30} A 108 108 0 0 1 ${CX + 30} ${CY - 104} L ${CX - 40} ${CY - 40} Z`}
        fill={url("sheen")}
      />
      <ellipse cx={CX - 42} cy={CY - 52} rx="52" ry="30" fill="#FFFFFF" opacity="0.09" transform={`rotate(-38 ${CX - 42} ${CY - 52})`} />
      {/* crown */}
      <g>
        <rect x={CX + 130} y={CY - 11} width="14" height="22" rx="4" fill={url("steel")} />
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={CX + 133 + i * 3}
            y1={CY - 10}
            x2={CX + 133 + i * 3}
            y2={CY + 10}
            stroke="#7C7A73"
            strokeWidth="1"
            opacity="0.6"
          />
        ))}
      </g>
    </g>
  );

  const frontShadow = (
    <ellipse cx={CX} cy="538" rx="120" ry="10" fill="#332F29" opacity="0.10" />
  );

  /* ----- views ----- */

  let content: React.ReactNode;

  if (view === "front") {
    content = (
      <>
        {frontShadow}
        {strapBands}
        {caseAndDial}
      </>
    );
  } else if (view === "angle") {
    content = (
      <>
        <ellipse cx={CX + 14} cy="530" rx="140" ry="12" fill="#332F29" opacity="0.12" />
        <g transform={`translate(${CX} ${CY}) rotate(-14) scale(0.94 0.9) translate(${-CX} ${-CY})`}>
          {strapBands}
          {caseAndDial}
        </g>
      </>
    );
  } else if (view === "back") {
    content = (
      <>
        {frontShadow}
        {strapBands}
        <g>
          <circle cx={CX} cy={CY} r="132" fill={url("steel")} />
          <circle cx={CX} cy={CY} r="118" fill={url("steelSoft")} />
          {/* screw notches */}
          {Array.from({ length: 8 }, (_, i) => {
            const a = ((i * 45 + 22) * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={CX + 111 * Math.sin(a)}
                cy={CY - 111 * Math.cos(a)}
                r="4"
                fill="#8F8D86"
              />
            );
          })}
          {/* engraved ring text */}
          <path
            id={id("ringPath")}
            d={`M ${CX} ${CY - 97} A 97 97 0 1 1 ${CX - 0.01} ${CY - 97}`}
            fill="none"
          />
          <text fontSize="9" letterSpacing="2.4" fill="#6E6C66" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href={`#${id("ringPath")}`} startOffset="0">
              AURELIN · 316L STAINLESS STEEL · SAPPHIRE · 50 M · AUTOMATIC ·
            </textPath>
          </text>
          {/* exhibition window */}
          <circle cx={CX} cy={CY} r="84" fill={url("plate")} />
          <circle cx={CX} cy={CY} r="84" fill="none" stroke="#8F8D86" strokeWidth="3" />
          {/* bridges */}
          <path d={`M ${CX - 70} ${CY - 20} A 72 72 0 0 1 ${CX + 20} ${CY - 68} L ${CX + 10} ${CY - 30} Z`} fill="#BDB8AA" opacity="0.8" />
          {/* jewels */}
          <circle cx={CX - 34} cy={CY - 30} r="4" fill="#7A4A45" />
          <circle cx={CX + 40} cy={CY - 14} r="3.4" fill="#7A4A45" />
          <circle cx={CX + 6} cy={CY + 40} r="3" fill="#7A4A45" />
          {/* balance wheel */}
          <g opacity="0.95">
            <circle cx={CX - 36} cy={CY + 34} r="22" fill="none" stroke="#84806F" strokeWidth="4" />
            <line x1={CX - 54} y1={CY + 22} x2={CX - 18} y2={CY + 46} stroke="#84806F" strokeWidth="3" />
            <circle cx={CX - 36} cy={CY + 34} r="3" fill="#7A4A45" />
          </g>
          {/* gear train */}
          <circle cx={CX + 34} cy={CY + 26} r="16" fill="none" stroke="#9A9585" strokeWidth="3" strokeDasharray="3 3" />
          <circle cx={CX + 52} cy={CY + 2} r="10" fill="none" stroke="#9A9585" strokeWidth="2.4" strokeDasharray="2.4 2.4" />
          {/* rotor */}
          <path
            d={`M ${CX - 78} ${CY + 10} A 79 79 0 0 0 ${CX + 78} ${CY + 14} L ${CX + 10} ${CY} A 12 12 0 0 0 ${CX - 12} ${CY - 2} Z`}
            fill={url("rotor")}
            opacity="0.92"
          />
          <circle cx={CX} cy={CY} r="9" fill={url("steel")} />
          <text
            x={CX}
            y={CY + 52}
            textAnchor="middle"
            fontSize="8"
            letterSpacing="2.6"
            fill="#EDEAE0"
            opacity="0.9"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            AURELIN
          </text>
        </g>
      </>
    );
  } else if (view === "macro") {
    // crown & case flank close-up
    content = (
      <>
        <rect x="0" y="0" width="400" height="560" fill={url("backdrop")} />
        {/* case arc, mostly off-canvas to read as a macro crop */}
        <circle cx="-90" cy="280" r="330" fill={url("steel")} />
        <circle cx="-90" cy="280" r="318" fill={url("steelSoft")} />
        <circle cx="-90" cy="280" r="296" fill={shade(dial, darkDial ? -20 : -26)} />
        <circle cx="-90" cy="280" r="288" fill={url("dialGrad")} />
        {/* dial edge ticks */}
        {Array.from({ length: 14 }, (_, i) => {
          const a = ((i * 3.4 - 22) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={-90 + 268 * Math.cos(a)}
              y1={280 + 268 * Math.sin(a)}
              x2={-90 + 284 * Math.cos(a)}
              y2={280 + 284 * Math.sin(a)}
              stroke={marker}
              strokeWidth={i % 5 === 0 ? 4 : 2}
              opacity="0.75"
            />
          );
        })}
        {/* crown, large */}
        <g transform="translate(258 280)">
          <rect x="-6" y="-52" width="64" height="104" rx="18" fill={url("steel")} />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={2 + i * 6} y1="-46" x2={2 + i * 6} y2="46" stroke="#75736C" strokeWidth="2.4" opacity="0.55" />
          ))}
          <circle cx="26" cy="0" r="17" fill={url("steelSoft")} />
          <text
            x="26"
            y="4"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="1"
            fill="#57554E"
            style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
          >
            A
          </text>
        </g>
        {/* stem shadow */}
        <rect x="238" y="272" width="16" height="16" fill="#7C7A73" opacity="0.5" />
        <ellipse cx="180" cy="470" rx="170" ry="16" fill="#332F29" opacity="0.08" />
      </>
    );
  } else {
    // strap close-up
    content = (
      <>
        <rect x="0" y="0" width="400" height="560" fill={url("backdrop")} />
        <g transform="rotate(-16 200 280)">
          <rect x="118" y="-60" width="164" height="680" rx="30" fill={url("strapGrad")} />
          <line x1="136" y1="-40" x2="136" y2="620" stroke={stitch} strokeWidth="2.6" strokeDasharray="9 7" opacity="0.85" />
          <line x1="264" y1="-40" x2="264" y2="620" stroke={stitch} strokeWidth="2.6" strokeDasharray="9 7" opacity="0.85" />
          {/* grain */}
          {Array.from({ length: 22 }, (_, i) => (
            <line
              key={i}
              x1="140"
              y1={-30 + i * 30}
              x2="260"
              y2={-18 + i * 30}
              stroke={strapDark}
              strokeWidth="0.8"
              opacity="0.25"
            />
          ))}
          {/* buckle */}
          <rect x="112" y="150" width="176" height="86" rx="20" fill="none" stroke={url("steel")} strokeWidth="14" />
          <rect x="194" y="150" width="12" height="52" rx="5" fill={url("steel")} />
          {/* holes */}
          {[300, 352, 404].map((y) => (
            <ellipse key={y} cx="200" cy={y} rx="9" ry="8" fill={strapDark} />
          ))}
        </g>
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 400 560"
      className={className}
      role="img"
      aria-label="AURELIN watch illustration"
    >
      {defs}
      {backdrop && view !== "macro" && view !== "strap" && (
        <rect x="0" y="0" width="400" height="560" fill={url("backdrop")} />
      )}
      {content}
    </svg>
  );
}
