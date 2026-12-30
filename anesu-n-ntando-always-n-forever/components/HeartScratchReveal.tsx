"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";

interface HeartScratchRevealProps {
  imageSrc: string;
  alt: string;
  prompt?: string;
}

// Smooth symmetric heart path centered in a 400 x 360 viewBox
const HEART_PATH =
  "M 200 326 C 194 321 48 222 48 124 C 48 64 96 28 148 28 C 176 28 193 42 200 62 C 207 42 224 28 252 28 C 304 28 352 64 352 124 C 352 222 206 321 200 326 Z";

export function HeartScratchReveal({
  imageSrc,
  alt,
  prompt = "Scratch gently to reveal",
}: HeartScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const clipId = useId();
  const ivoryGradId = useId();
  const bevelGradId = useId();
  const shadowId = useId();

  const paintFrostedOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const heartPath = new Path2D(HEART_PATH);

    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);

    // Clip directly inside the 400x360 canvas buffer so the frosted overlay
    // scales 1:1 with the SVG viewBox on every mobile and desktop screen size.
    ctx.clip(heartPath);

    // Base frosted ivory/pearl coating
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f8f4ee");
    grad.addColorStop(0.35, "#efe8dc");
    grad.addColorStop(0.68, "#f5f0e7");
    grad.addColorStop(1, "#e6ddd0");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft blurred lavender/sage pearlescent sheen
    const sheen1 = ctx.createRadialGradient(w * 0.3, h * 0.28, 10, w * 0.3, h * 0.28, w * 0.45);
    sheen1.addColorStop(0, "rgba(255,255,255,0.72)");
    sheen1.addColorStop(0.6, "rgba(184,169,217,0.16)");
    sheen1.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen1;
    ctx.fillRect(0, 0, w, h);

    const sheen2 = ctx.createRadialGradient(w * 0.72, h * 0.65, 10, w * 0.72, h * 0.65, w * 0.42);
    sheen2.addColorStop(0, "rgba(156,175,136,0.18)");
    sheen2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen2;
    ctx.fillRect(0, 0, w, h);

    // Subtle matte speckle texture
    ctx.fillStyle = "rgba(165, 152, 138, 0.14)";
    for (let i = 0; i < 420; i++) {
      const rx = ((i * 73) % 997) / 997;
      const ry = ((i * 191) % 991) / 991;
      const size = (i % 3) * 0.6 + 0.8;
      ctx.beginPath();
      ctx.arc(rx * w, ry * h, size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    paintFrostedOverlay();
  }, [paintFrostedOverlay]);

  const checkRevealProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    const heartPath = new Path2D(HEART_PATH);
    let transparent = 0;
    let total = 0;

    // Sample only pixels inside the heart path itself
    const step = 10;
    for (let y = 28; y <= 326; y += step) {
      for (let x = 48; x <= 352; x += step) {
        if (!ctx.isPointInPath(heartPath, x, y)) continue;
        const idx = (y * width + x) * 4 + 3;
        total++;
        if (data[idx] < 120) transparent++;
      }
    }

    if (total > 0 && transparent / total >= 0.45) {
      setRevealed(true);
    }
  }, []);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const eraseAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const brushSize = 46;
    const last = lastPointRef.current;
    if (last) {
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(0,0,0,1)";
      ctx.beginPath();
      ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = null;
    setHasInteracted(true);
    const pt = getCanvasPoint(e);
    if (pt) eraseAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    const pt = getCanvasPoint(e);
    if (!pt) return;
    eraseAt(pt.x, pt.y);
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 10 === 0) {
      checkRevealProgress();
    }
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  const handleReset = () => {
    setRevealed(false);
    setHasInteracted(false);
    strokeCountRef.current = 0;
    paintFrostedOverlay();
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[400/360] select-none">
        {/* Ornate ivory SVG frame matching the carousel oval borders */}
        <svg
          viewBox="0 0 400 360"
          className="block h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId}>
              <path d={HEART_PATH} />
            </clipPath>

            <linearGradient id={ivoryGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdfbf7" />
              <stop offset="35%" stopColor="#f1eadf" />
              <stop offset="65%" stopColor="#faf7f1" />
              <stop offset="100%" stopColor="#dfd5c6" />
            </linearGradient>

            <linearGradient id={bevelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8e0d4" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cdc2b2" />
            </linearGradient>

            <filter id={shadowId} x="-10%" y="-10%" width="120%" height="125%">
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="14"
                floodColor="#7c6f60"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          {/* Outer hairline filigree heart */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke={`url(#${ivoryGradId})`}
            strokeWidth="30"
            strokeLinejoin="round"
            filter={`url(#${shadowId})`}
          />
          <path
            d={HEART_PATH}
            fill="none"
            stroke="#cfc5b7"
            strokeWidth="31"
            strokeLinejoin="round"
            opacity="0.45"
          />

          {/* Sculpted ivory bezel rim */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke={`url(#${ivoryGradId})`}
            strokeWidth="26"
            strokeLinejoin="round"
          />

          {/* Beaded pearl inner ring */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeDasharray="1.5 8"
            strokeLinecap="round"
            opacity="0.95"
            transform="translate(200 180) scale(1.06) translate(-200 -180)"
          />

          {/* Delicate outer pinstripe */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke="#cbbfae"
            strokeWidth="1.2"
            transform="translate(200 180) scale(1.095) translate(-200 -180)"
          />

          {/* Inner ivory cameo mat & bevel */}
          <path
            d={HEART_PATH}
            fill="#f7f2ea"
            stroke={`url(#${bevelGradId})`}
            strokeWidth="10"
            strokeLinejoin="round"
          />

          {/* Bottom tip crest flourish */}
          <g transform="translate(200 342)">
            <path
              d="M-28 -4 C-15 -2 -8 4 0 9 C8 4 15 -2 28 -4"
              stroke="#d8cfc1"
              strokeWidth="1.3"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="0" cy="9" r="2.8" fill="#efe8dc" stroke="#c8beb0" strokeWidth="0.8" />
            <circle cx="-29" cy="-4" r="1.6" fill="#e6ded2" />
            <circle cx="29" cy="-4" r="1.6" fill="#e6ded2" />
          </g>

          {/* Top dip pearl accent */}
          <g transform="translate(200 48)">
            <circle cx="0" cy="-2" r="3" fill="#faf6ef" stroke="#cfc5b7" strokeWidth="0.9" />
            <circle cx="-9" cy="-5" r="1.5" fill="#e6ded2" />
            <circle cx="9" cy="-5" r="1.5" fill="#e6ded2" />
          </g>

          {/* Clipped image inside heart */}
          <g clipPath={`url(#${clipId})`}>
            <image
              href={imageSrc}
              x="44"
              y="24"
              width="312"
              height="306"
              preserveAspectRatio="xMidYMid slice"
              style={{
                filter: revealed ? "blur(0px)" : "blur(10px)",
                transition: "filter 0.7s ease",
              }}
            />
          </g>

          {/* Crisp inner hairline pinstripe */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Interactive frosted scratch canvas (clipped inside the canvas itself via Path2D) */}
        <canvas
          ref={canvasRef}
          width={400}
          height={360}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={alt}
          className={`absolute inset-0 block h-full w-full touch-none cursor-crosshair transition-opacity duration-700 ${
            revealed ? "pointer-events-none opacity-0" : "opacity-90"
          }`}
        />

        {/* Centered floating hint before first wipe */}
        {!hasInteracted && !revealed && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-12 pb-6 text-center">
            <Sparkles className="mb-2 h-4 w-4 text-lavender-deep/80" />
            <p className="font-serif italic text-base text-[#5a5047]">{prompt}</p>
          </div>
        )}
      </div>

      {/* Subtle reveal / replay controls */}
      <div className="mt-4 flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.3em] text-muted-foreground">
        {!revealed ? (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="border-b border-lavender/60 pb-0.5 transition-colors hover:text-foreground cursor-pointer"
          >
            Tap to reveal
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 border-b border-sage/60 pb-0.5 transition-colors hover:text-foreground cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Hide again
          </button>
        )}
      </div>
    </div>
  );
}
