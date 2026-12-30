"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface EnvelopeProps {
  onOpenStart?: () => void;
  onOpen: () => void;
}

type Phase = "idle" | "playing" | "fading";

export function Envelope({ onOpenStart, onOpen }: EnvelopeProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenClick = () => {
    if (phase !== "idle") return;
    onOpenStart?.();
    setPhase("playing");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(onOpen);
      });
    });
  };

  const handleVideoEnded = () => {
    setPhase("fading");
    setTimeout(onOpen, 900);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" style={{ backgroundColor: "#ECE8DC" }}>
      {/* Intro transition video provided in /public/into-transition.mp4 */}
      <video
        ref={videoRef}
        src="/into-transition.mp4"
        className="absolute inset-0 h-full w-full object-cover object-center"
        playsInline
        preload="auto"
        onEnded={handleVideoEnded}
        onError={onOpen}
      />

      {/* Soft scrim while idle so the button reads clearly without hiding the embossed seal */}
      <AnimatePresence>
        {phase === "idle" && (
          <motion.div
            key="scrim"
            className="absolute inset-0 bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>

      {/* Open Invitation button */}
      <AnimatePresence>
        {phase === "idle" && (
          <motion.div
            key="btn"
            className="absolute inset-x-0 bottom-14 flex flex-col items-center gap-3 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <motion.button
              onClick={handleOpenClick}
              className="relative overflow-hidden rounded-full px-10 py-4 text-sm uppercase tracking-[0.3em] text-ivory cursor-pointer"
              style={{
                background:
                  "linear-gradient(135deg, var(--lavender-deep) 0%, var(--lavender) 52%, var(--lilac-deep) 100%)",
                boxShadow: "0 8px 30px rgba(107, 91, 142, 0.38)",
                fontFamily: "var(--font-sans)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 12px 40px rgba(107, 91, 142, 0.48)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.span
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.2), transparent)",
                }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
              />
              <span className="relative z-10">Open Invitation</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth fade into the embossed ivory card */}
      <AnimatePresence>
        {phase === "fading" && (
          <motion.div
            key="fadeout"
            className="absolute inset-0"
            style={{ backgroundColor: "#EADCCC" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

