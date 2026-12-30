"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoveStoryBookProps {
  closedBookImage: string;
  openBookImage: string;
  tapPrompt: string;
  paragraphs: string[];
  // scripture: string;
}

export function LoveStoryBook({
  closedBookImage,
  openBookImage,
  tapPrompt,
  paragraphs,
  // scripture,
}: LoveStoryBookProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="group flex flex-col items-center focus:outline-none cursor-pointer"
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <img
                src={closedBookImage}
                alt="Closed linen love story book"
                className="w-56 sm:w-64 md:w-72 object-contain drop-shadow-[0_18px_36px_rgba(95,82,102,0.16)] transition-transform duration-300 group-hover:-translate-y-1"
              />
              <p className="mt-5 font-serif italic text-base tracking-wide text-lavender-deep">
                {tapPrompt}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <img
                src={openBookImage}
                alt="Open linen love story book"
                className="w-72 sm:w-96 md:w-[440px] object-contain drop-shadow-[0_18px_36px_rgba(95,82,102,0.14)]"
              />
              <p className="mt-3 text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground">
                Tap book to close
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Accordion-style reveal of the Love Story text */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="story-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden"
          >
            <div
              className="mx-auto mt-6 max-w-xl rounded-2xl border px-7 py-9 text-center sm:px-10 sm:py-11"
              style={{
                borderColor: "color-mix(in oklab, var(--lavender) 38%, transparent)",
                background:
                  "linear-gradient(135deg, rgba(156, 175, 136, 0.08) 0%, rgba(251, 248, 242, 0.92) 50%, rgba(184, 169, 217, 0.10) 100%)",
                boxShadow: "0 12px 34px rgba(107, 91, 142, 0.07)",
              }}
            >
              <div className="space-y-4 font-serif text-base sm:text-lg leading-relaxed text-[#463f39]">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="gold-line mx-auto my-6 w-20" />
              {/* <p className="font-serif italic text-sm tracking-wide text-sage-deep">
                {scripture}
              </p> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
