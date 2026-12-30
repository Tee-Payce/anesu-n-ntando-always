"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PhotoItem {
  src: string;
  label: string;
}

interface PhotoCarouselProps {
  photos: PhotoItem[];
  coupleName: string;
  monogram: string;
}

/**
 * Returns the shortest signed circular offset from `active` to `index`
 * in [-floor(len/2), ceil(len/2) - 1].
 */
function getCircularOffset(index: number, active: number, length: number): number {
  let diff = (index - active) % length;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

function OrnateOvalOverlay() {
  const gradientId = useId();
  const strokeUrl = `url(#${gradientId})`;

  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 sm:-inset-5 h-[calc(100%+2rem)] w-[calc(100%+2rem)] sm:h-[calc(100%+2.5rem)] sm:w-[calc(100%+2.5rem)]"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cfc5b7" />
          <stop offset="30%" stopColor="#f4eee5" />
          <stop offset="55%" stopColor="#d9cfc1" />
          <stop offset="80%" stopColor="#fbf8f2" />
          <stop offset="100%" stopColor="#c4b8a8" />
        </linearGradient>
      </defs>

      {/* Outer hairline oval */}
      <ellipse
        cx="180"
        cy="240"
        rx="168"
        ry="226"
        stroke="#cbbfae"
        strokeWidth="1.2"
        opacity="0.78"
      />

      {/* Beaded / pearl inner oval */}
      <ellipse
        cx="180"
        cy="240"
        rx="161"
        ry="219"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeDasharray="1.5 7.5"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Top crest flourish */}
      <g transform="translate(180 13)">
        <path
          d="M-34 5 C-18 5 -12 -6 0 -10 C12 -6 18 5 34 5"
          stroke={strokeUrl}
          strokeWidth="1.3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-18 8 C-10 2 -6 0 0 -2 C6 0 10 2 18 8"
          stroke={strokeUrl}
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        <circle cx="0" cy="-9" r="3" fill={strokeUrl} />
        <circle cx="-35" cy="5" r="1.8" fill={strokeUrl} />
        <circle cx="35" cy="5" r="1.8" fill={strokeUrl} />
      </g>

      {/* Bottom crest flourish */}
      <g transform="translate(180 467) scale(1 -1)">
        <path
          d="M-34 5 C-18 5 -12 -6 0 -10 C12 -6 18 5 34 5"
          stroke={strokeUrl}
          strokeWidth="1.3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-18 8 C-10 2 -6 0 0 -2 C6 0 10 2 18 8"
          stroke={strokeUrl}
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        <circle cx="0" cy="-9" r="3" fill={strokeUrl} />
        <circle cx="-35" cy="5" r="1.8" fill={strokeUrl} />
        <circle cx="35" cy="5" r="1.8" fill={strokeUrl} />
      </g>

      {/* Left delicate scroll */}
      <g transform="translate(11 240)">
        <path
          d="M4 -24 C-3 -14 -5 -6 -7 0 C-5 6 -3 14 4 24"
          stroke={strokeUrl}
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="-7" cy="0" r="2.6" fill={strokeUrl} />
        <circle cx="4" cy="-25" r="1.6" fill={strokeUrl} />
        <circle cx="4" cy="25" r="1.6" fill={strokeUrl} />
      </g>

      {/* Right delicate scroll */}
      <g transform="translate(349 240) scale(-1 1)">
        <path
          d="M4 -24 C-3 -14 -5 -6 -7 0 C-5 6 -3 14 4 24"
          stroke={strokeUrl}
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="-7" cy="0" r="2.6" fill={strokeUrl} />
        <circle cx="4" cy="-25" r="1.6" fill={strokeUrl} />
        <circle cx="4" cy="25" r="1.6" fill={strokeUrl} />
      </g>
    </svg>
  );
}

export function PhotoCarousel({ photos, coupleName, monogram }: PhotoCarouselProps) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slideStep, setSlideStep] = useState(360);
  const stageRef = useRef<HTMLDivElement>(null);

  const count = photos.length;

  useEffect(() => {
    const updateStep = () => {
      const w = stageRef.current?.clientWidth ?? window.innerWidth;
      if (w < 640) setSlideStep(Math.max(150, Math.min(w * 0.44, 210)));
      else if (w < 1024) setSlideStep(295);
      else setSlideStep(365);
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActive((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActive((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Auto-advance horizontally
  useEffect(() => {
    if (isPaused || count <= 1) return;
    const id = setInterval(goNext, 4500);
    return () => clearInterval(id);
  }, [isPaused, count, goNext]);

  const handlePanEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  if (count === 0) return null;

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Carousel Stage */}
      <motion.div
        ref={stageRef}
        onPanEnd={handlePanEnd}
        className="relative mx-auto flex h-[390px] sm:h-[510px] md:h-[550px] w-full max-w-6xl items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        {photos.map((photo, i) => {
          const offset = getCircularOffset(i, active, count);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 1 || (count >= 4 && absOffset === 2);

          const targetX = offset * slideStep;
          const targetScale = isCenter ? 1 : absOffset === 1 ? 0.7 : 0.52;
          const targetOpacity = isCenter ? 1 : absOffset === 1 ? 0.5 : 0;

          return (
            <motion.button
              key={i}
              type="button"
              onClick={() => {
                if (!isCenter) setActive(i);
              }}
              aria-label={isCenter ? photo.label : `View ${photo.label}`}
              aria-current={isCenter ? "true" : undefined}
              initial={false}
              animate={{
                x: targetX,
                scale: targetScale,
                opacity: isVisible ? targetOpacity : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 170,
                damping: 26,
                mass: 0.9,
              }}
              className={`absolute flex items-center justify-center focus:outline-none ${
                isCenter ? "z-20 cursor-grab active:cursor-grabbing" : "z-10 cursor-pointer"
              }`}
              style={{
                pointerEvents: absOffset <= 1 ? "auto" : "none",
              }}
            >
              {/* Large portrait oval frame */}
              <div className="relative h-[300px] w-[225px] sm:h-[420px] sm:w-[310px] md:h-[460px] md:w-[340px]">
                {/* Outer ornate SVG filigree border & pole crests */}
                <OrnateOvalOverlay />

                {/* Sculpted ivory pearl bezel */}
                <div
                  className="h-full w-full rounded-full p-[9px] sm:p-[11px]"
                  style={{
                    background:
                      "linear-gradient(135deg, #fdfbf7 0%, #f1eadf 34%, #faf7f1 56%, #e7ddd0 78%, #d7ccbc 100%)",
                    boxShadow: isCenter
                      ? "0 24px 56px rgba(124, 111, 96, 0.22), inset 0 1px 2px rgba(255,255,255,0.92), inset 0 -2px 6px rgba(140,126,110,0.22)"
                      : "0 12px 28px rgba(124, 111, 96, 0.14), inset 0 1px 2px rgba(255,255,255,0.8)",
                  }}
                >
                  {/* Warm ivory cameo mat */}
                  <div className="h-full w-full rounded-full bg-ivory p-[5px] sm:p-[6px]">
                    {/* Delicate inner ivory pinstripe */}
                    <div
                      className="h-full w-full rounded-full p-[3px]"
                      style={{
                        border: "1px solid rgba(203,191,174,0.72)",
                      }}
                    >
                      {/* Oval-clipped photo or monogram placeholder */}
                      <div className="relative h-full w-full overflow-hidden rounded-full bg-ivory">
                        {photo.src ? (
                          <img
                            src={photo.src}
                            alt={`${coupleName} — ${photo.label}`}
                            draggable={false}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full flex-col items-center justify-center px-6 text-center"
                            style={{
                              background:
                                "radial-gradient(circle at 38% 30%, #fbf7ef 0%, #f0e6d6 68%, #e5d6c0 100%)",
                            }}
                          >
                            <span className="font-display italic text-5xl sm:text-6xl text-gold">
                              {monogram}
                            </span>
                            <div className="gold-line my-4 w-14" />
                            <span className="text-[0.68rem] uppercase tracking-[0.35em] text-muted-foreground">
                              {photo.label}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}

        {/* Left / Right navigation arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-30 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-gold/60 bg-ivory/85 text-gold backdrop-blur-sm shadow-md transition hover:bg-gold hover:text-ivory cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-30 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-gold/60 bg-ivory/85 text-gold backdrop-blur-sm shadow-md transition hover:bg-gold hover:text-ivory cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </motion.div>

      {/* Active Frame Caption & Pagination */}
      <div className="mt-4 flex flex-col items-center gap-4">
        <p className="font-display italic text-xl text-foreground/85 min-h-[1.75rem]">
          {photos[active]?.label}
        </p>

        {count > 1 && (
          <div className="flex items-center justify-center gap-2.5">
            {photos.map((photo, i) => {
              const isCurrent = i === active;
              const activeTint =
                i % 3 === 0 ? "var(--sage-deep)" : i % 3 === 1 ? "var(--lavender-deep)" : "var(--lilac-deep)";
              const idleTint =
                i % 3 === 0
                  ? "rgba(156, 175, 136, 0.45)"
                  : i % 3 === 1
                    ? "rgba(184, 169, 217, 0.48)"
                    : "rgba(200, 162, 200, 0.48)";
              return (
                <button
                  key={photo.label + i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to ${photo.label}`}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: isCurrent ? "1.75rem" : "0.5rem",
                    backgroundColor: isCurrent ? activeTint : idleTint,
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
