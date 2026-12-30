"use client";

import { useEffect, useState } from "react";
import { weddingConfig } from "@/lib/wedding-config";

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const target = new Date(weddingConfig.date.countdownTargetIso).getTime();
  const diff = Number.isNaN(target) ? 0 : Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown({ framed = false }: { framed?: boolean }) {
  const { days, hours, minutes, seconds } = useCountdown();
  const items = [
    { label: "Days", value: days, accent: "var(--sage)", tint: "rgba(156, 175, 136, 0.09)" },
    { label: "Hours", value: hours, accent: "var(--lavender)", tint: "rgba(184, 169, 217, 0.10)" },
    { label: "Mins", value: minutes, accent: "var(--lilac)", tint: "rgba(200, 162, 200, 0.09)" },
    { label: "Secs", value: seconds, accent: "var(--sage)", tint: "rgba(156, 175, 136, 0.09)" },
  ];

  return (
    <div
      className={
        framed
          ? "grid grid-cols-4 gap-1.5 sm:gap-3 w-full max-w-[340px] sm:max-w-[400px] mx-auto"
          : "grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 w-full max-w-lg mx-auto"
      }
    >
      {items.map((it) => (
        <div
          key={it.label}
          className={
            framed
              ? "flex flex-col items-center rounded-sm border-t py-2 sm:py-3"
              : "flex flex-col items-center rounded-sm border-t backdrop-blur-sm py-4 sm:py-5 md:py-6"
          }
          style={{
            backgroundColor: framed
              ? `color-mix(in oklab, rgba(255,252,247,0.45) 75%, ${it.tint})`
              : `color-mix(in oklab, var(--ivory) 78%, ${it.tint})`,
            borderTopColor: `color-mix(in oklab, ${it.accent} 65%, transparent)`,
          }}
        >
          <span
            className={
              framed
                ? "font-display tabular-nums leading-none text-2xl sm:text-4xl"
                : "font-display tabular-nums leading-none text-3xl sm:text-4xl md:text-6xl"
            }
            style={{ color: "#5B6142" }}
          >
            {String(it.value).padStart(2, "0")}
          </span>
          <span
            className={
              framed
                ? "mt-1.5 tracking-[0.2em] uppercase text-[0.48rem] sm:text-[0.6rem]"
                : "mt-2 tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[0.55rem] sm:text-[0.65rem] md:text-xs"
            }
            style={{ color: "#5B6142" }}
          >
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}
