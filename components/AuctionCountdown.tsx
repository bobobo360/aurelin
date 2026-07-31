"use client";

import { useEffect, useState } from "react";

interface AuctionCountdownProps {
  /** ISO datetime string the countdown targets */
  target: string;
  /** Visual style: light for dark backgrounds, dark for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
}

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function remainingUntil(target: string): Remaining {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
  };
}

export default function AuctionCountdown({
  target,
  tone = "dark",
  className,
}: AuctionCountdownProps) {
  // Render placeholders until mounted to avoid a server/client hydration mismatch.
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- SSR-safe clock init: numbers must only render after mount
    setRemaining(remainingUntil(target));
    const timer = setInterval(() => setRemaining(remainingUntil(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  const units: { label: string; value: number | null }[] = [
    { label: "Days", value: remaining?.days ?? null },
    { label: "Hours", value: remaining?.hours ?? null },
    { label: "Minutes", value: remaining?.minutes ?? null },
    { label: "Seconds", value: remaining?.seconds ?? null },
  ];

  const numberColor = tone === "light" ? "text-ivory" : "text-charcoal";
  const labelColor = tone === "light" ? "text-ivory/50" : "text-charcoal/50";
  const dividerColor = tone === "light" ? "text-ivory/30" : "text-charcoal/25";

  return (
    <div className={`flex items-start gap-4 md:gap-6 ${className ?? ""}`}>
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-start gap-4 md:gap-6">
          {i > 0 && (
            <span className={`pt-1 font-serif text-2xl md:text-3xl ${dividerColor}`}>:</span>
          )}
          <div className="text-center">
            <p
              className={`font-serif text-3xl tabular-nums transition-opacity duration-500 md:text-4xl ${numberColor} ${
                remaining ? "opacity-100" : "opacity-30"
              }`}
            >
              {unit.value === null ? "--" : String(unit.value).padStart(2, "0")}
            </p>
            <p className={`mt-1 text-[0.6rem] uppercase tracking-[0.2em] ${labelColor}`}>
              {unit.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
