"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin } from "lucide-react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Envelope } from "@/components/Envelope";
import { Countdown } from "@/components/Countdown";
import { RsvpForm } from "@/components/RsvpForm";
import { MusicPlayer } from "@/components/MusicPlayer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Toaster } from "@/components/ui/sonner";
// import FloatingCupid from "@/components/FloatingCupid";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { weddingConfig } from "@/lib/wedding-config";

function SectionHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && (
        <p className="mb-3 text-[0.9rem] tracking-[0.5em] uppercase text-gold">{eyebrow}</p>
      )}
      <h2 className="font-display text-4xl md:text-5xl italic text-foreground">{title}</h2>
      <div className="gold-line mx-auto mt-6 w-24" />
    </div>
  );
}

export function HomePage() {
  const [phase, setPhase] = useState<"loading" | "envelope" | "site">("loading");

  return (
    <>
      {/* <FloatingCupid /> */}
      <Toaster position="top-center" />

      <AnimatePresence>
        {phase === "loading" && (
          <LoadingScreen onComplete={() => setPhase("envelope")} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "envelope" && (
          <Envelope onOpen={() => setPhase("site")} />
        )}
      </AnimatePresence>

      {phase === "site" && (
        <>
          <MusicPlayer autoPlay />
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="min-h-screen text-foreground"
            style={{
              backgroundColor: "var(--background)",
              backgroundImage:
                "radial-gradient(ellipse 75% 420px at 12% 20%, rgba(156, 175, 136, 0.11), transparent 70%), radial-gradient(ellipse 70% 440px at 88% 36%, rgba(184, 169, 217, 0.13), transparent 70%), radial-gradient(ellipse 68% 420px at 18% 58%, rgba(200, 162, 200, 0.10), transparent 70%), radial-gradient(ellipse 72% 460px at 86% 78%, rgba(156, 175, 136, 0.10), transparent 70%), radial-gradient(ellipse 65% 380px at 50% 94%, rgba(184, 169, 217, 0.11), transparent 72%)",
            }}
          >
            {/* HERO — Framed with user-provided /first-card.png embossed card background */}
            <section
              className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-0 sm:px-6 sm:py-10"
              style={{
                background:
                  "radial-gradient(circle at 12% 18%, rgba(156, 175, 136, 0.16), transparent 46%), radial-gradient(circle at 88% 22%, rgba(184, 169, 217, 0.16), transparent 46%), radial-gradient(circle at 82% 86%, rgba(200, 162, 200, 0.12), transparent 44%), linear-gradient(180deg, #EDE1D3 0%, #EADCCC 65%, var(--background) 100%)",
              }}
            >
              <div className="relative flex w-full max-w-[460px] md:max-w-[500px] aspect-[607/1075] items-center justify-center sm:shadow-[0_24px_70px_rgba(90,70,45,0.16)]">
                <img
                  src="/first-card.png"
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />

                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-[21%] py-[20%] text-center text-foreground">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="mb-1 text-[0.42rem] sm:text-[0.48rem] tracking-[0.45em] uppercase w-50"
                    style={{ color: "#7A6A55" }}
                  >
                    {/* {weddingConfig.date.eyebrow} */}
                    I have found the one whom my soul loves.
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 1.2 }}
                    className="font-display italic text-md sm:text-md md:text-[1.6rem] leading-tight"
                    style={{ color: "#3B3A2E" }}
                  >
                    {weddingConfig.couple.fullNames.partnerOne}
                    <span className="mx-2 text-lg sm:text-md" style={{ color: "#5B6142" }}>
                      &amp;
                    </span>
                    {weddingConfig.couple.fullNames.partnerTwo}
                  </motion.h1>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.1, duration: 1 }}
                    className="gold-line my-5 w-28 sm:w-36"
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3, duration: 1 }}
                    className="font-serif text-sm sm:text-base font-semibold italic"
                    style={{ color: "#4A4A3A" }}
                  >
                    {weddingConfig.story.heading}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="mt-1 space-y-3 font-serif text-[0.62rem] sm:text-[0.72rem] leading-relaxed"
                    style={{ color: "#4A4A3A" }}
                  >
                    {weddingConfig.story.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 1 }}
                    className="mt-1 font-semibold text-[0.45rem] tracking-[0.4em] uppercase w-40"
                    style={{ color: "#7A7A6A" }}
                  >
                    {weddingConfig.story.scripture}
                  </motion.p>
                </div>
              </div>
            </section>

            {/* COUNTDOWN & SCHEDULE */}
            <section className="mx-auto max-w-4xl px-6 py-8">
              <div className="mt-8 w-full text-center mb-5">
                <p className="mb-4 text-[0.7rem] tracking-[0.5em] uppercase text-gold">
                  Counting the days
                </p>
                <p className="text-[0.7rem] tracking-[0.5em] uppercase text-gold">to</p>
                <p className="mt-1 font-display text-3xl italic text-foreground">
                  {weddingConfig.date.display}
                </p>
              </div>
              <div className="flex justify-center">
                <Countdown />
              </div>
              <div className="mt-5 flex justify-center">
                <img
                  src="/center-piece.png"
                  alt="String lights decoration"
                  className="w-full object-contain mb-10"
                />
              </div>

              <SectionHeading eyebrow={weddingConfig.date.eyebrow} title="Schedule of the Day" />

              <div className="relative mx-auto max-w-sm">
                {weddingConfig.schedule.map((s, i, arr) => (
                  <div key={s.label} className="flex flex-col items-center text-center">
                    <p
                      className="text-[0.65rem] tracking-[0.4em] uppercase mb-1"
                      style={{ color: "var(--gold)" }}
                    >
                      {s.time}
                    </p>
                    <p
                      className="font-display text-2xl italic mb-1"
                      style={{ color: "var(--foreground)" }}
                    >
                      {s.label}
                    </p>
                    <p className="text-sm text-muted-foreground max-w-[18rem]">{s.desc}</p>
                    {i < arr.length - 1 && (
                      <div className="flex flex-col items-center my-2">
                        <div
                          className="w-px h-8"
                          style={{
                            background:
                              "linear-gradient(to bottom, var(--sage), color-mix(in oklab, var(--lavender) 55%, transparent))",
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="my-1 h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              i % 2 === 0 ? "var(--lavender)" : "var(--lilac)",
                          }}
                        />
                        <div
                          className="w-px h-8"
                          style={{
                            background:
                              "linear-gradient(to bottom, color-mix(in oklab, var(--lilac) 55%, transparent), var(--sage))",
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-center">
                <img
                  src="/lav-flower.png"
                  alt="Floral decoration"
                  className="w-full max-w-md object-contain"
                />
              </div>
            </section>

            {/* LOCATION */}
            <section className="mx-auto text-center max-w-4xl px-6">
              <SectionHeading
                eyebrow={weddingConfig.venue.eyebrow}
                title={weddingConfig.venue.title}
              />
              <div className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center sm:max-w-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(184, 169, 217, 0.22) 0%, rgba(200, 162, 200, 0.14) 45%, rgba(156, 175, 136, 0.10) 75%, transparent 100%)",
                  }}
                />
                <img
                  src="/venue-badge.png"
                  alt="Ornate venue badge"
                  className="relative z-[1] h-full w-full object-contain"
                />
                <div className="absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center px-10 text-center">
                  <p className="text-[0.65rem] tracking-[0.5em] uppercase text-gold">Location</p>
                  <div className="gold-line mx-auto my-4 w-16" />
                  <p className="font-display italic text-xl md:text-2xl text-wax leading-tight">
                    {weddingConfig.venue.name}
                  </p>
                  <p className="mt-2 font-serif text-sm md:text-sm italic text-foreground/75 w-50">
                    {weddingConfig.venue.addressLine1}
                  </p>
                  <p className="mt-1 font-serif text-sm md:text-sm italic text-foreground/75">
                    {weddingConfig.venue.addressLine2}
                  </p>
                </div>
              </div>
              <a
                href={weddingConfig.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 mx-auto inline-flex items-center gap-2 rounded-full border border-gold/70 bg-transparent px-7 py-2.5 text-[0.65rem] tracking-[0.35em] uppercase text-foreground transition-colors duration-200 hover:bg-gold hover:text-ivory"
              >
                <MapPin className="h-3.5 w-3.5 text-gold transition-colors duration-200 group-hover:text-ivory" />
                <span>Open in Maps</span>
              </a>
            </section>

            {/* DRESS CODE */}
            <section className="py-12">
              <div className="mx-auto max-w-4xl px-6">
                <SectionHeading
                  eyebrow={weddingConfig.attire.eyebrow}
                  title={weddingConfig.attire.title}
                />
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                  <div
                    className="border-l-2 pl-6"
                    style={{ borderColor: "var(--lavender)" }}
                  >
                    <p className="font-display italic text-3xl text-wax">Ladies</p>
                    <p className="mt-3 font-serif text-lg text-foreground/85">
                      {weddingConfig.attire.ladies}
                    </p>
                  </div>
                  <div
                    className="border-l-2 pl-6"
                    style={{ borderColor: "var(--sage)" }}
                  >
                    <p className="font-display italic text-3xl text-wax">Gentlemen</p>
                    <p className="mt-3 font-serif text-lg text-foreground/85">
                      {weddingConfig.attire.gentlemen}
                    </p>
                  </div>
                </div>

                {/* Wedding Theme Colors */}
                <div className="mt-14 text-center">
                  <p className="text-[0.7rem] tracking-[0.45em] uppercase text-gold">
                    Wedding Palette
                  </p>
                  <div className="gold-line mx-auto mt-3 mb-8 w-20" />
                  <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-12">
                    {weddingConfig.attire.colors.map((color) => (
                      <div
                        key={color.name}
                        className="flex flex-col items-center"
                      >
                        {/* Outer hairline ring */}
                        <div className="relative rounded-full border border-gold/45 p-2 shadow-[0_8px_28px_rgba(180,140,40,0.14)]">
                          {/* Subtle top & bottom accent dots */}
                          <span
                            className="pointer-events-none absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
                            style={{ backgroundColor: "var(--gold)" }}
                          />
                          <span
                            className="pointer-events-none absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
                            style={{ backgroundColor: "var(--gold)" }}
                          />

                          {/* Metallic gold bezel */}
                          <div
                            className="rounded-full p-[5px]"
                            style={{
                              background:
                                "linear-gradient(135deg, #c9a84c 0%, #f5e6a3 38%, #c9a84c 62%, #8b6914 100%)",
                              boxShadow:
                                "inset 0 0 0 1px rgba(255,235,150,0.45), 0 2px 10px rgba(90,70,45,0.15)",
                            }}
                          >
                            {/* Ivory inner mat */}
                            <div className="rounded-full bg-ivory p-[3px]">
                              {/* Color swatch circle */}
                              <div
                                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full"
                                role="img"
                                aria-label={color.name}
                                style={{
                                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 56%), ${color.hex}`,
                                  boxShadow: "inset 0 -6px 14px rgba(0,0,0,0.12)",
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        <p className="mt-4 font-display italic text-xl text-foreground">
                          {color.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-12 flex justify-center">
                  <div className="relative w-full max-w-lg">
                    <div
                      className="absolute inset-x-4 bottom-0 rounded-3xl bg-white"
                      style={{ top: "50%" }}
                    />
                    <img
                      src="/dress-code-3.png"
                      alt="Dress code illustration"
                      className="relative w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* PHOTOGRAPHS */}
            <section className="mx-auto max-w-6xl px-0 sm:px-6 py-10 text-center">
              <div className="px-6 sm:px-0">
                <SectionHeading eyebrow="Memories" title="Our Forever Begins Now" />
              </div>
              <div className="mt-6">
                <PhotoCarousel
                  photos={weddingConfig.photos}
                  coupleName={weddingConfig.couple.shortNames}
                  monogram={weddingConfig.couple.monogram}
                />
              </div>
            </section>

            {/* RSVP */}
            <section id="rsvp" className="py-12">
              <div className="mx-auto max-w-3xl px-6">
                <SectionHeading eyebrow="Kindly Respond" title="RSVP" />
                <p className="mb-4 text-center font-serif text-md text-foreground/80">
                  Nothing would make us happier than celebrating this day surrounded by our favorite people. Please let us know whether you will be able to join us by {" "}
                  <span className="text-gold">{weddingConfig.date.rsvpDeadline}</span>.
                </p>
                {/* <p className="mb-4 text-center text-sm italic text-muted-foreground">
                  Each invitation includes named guests. Where a plus-one is included, this will be
                  indicated on your invitation.
                </p> */}
                <p className="mb-10 text-center text-sm italic text-muted-foreground">
                  If you are unable to attend, we would still love to hear from you. Please let us
                  know by filling out the RSVP form, as this helps us with our planning.{" "}
                  <strong className="font-medium text-foreground/85">
                    Please be aware the wedding is strictly by invitation.
                  </strong>
                </p>
                <RsvpForm />
              </div>
            </section>

            {/* GIFTS */}
            <section className="mx-auto max-w-3xl px-6 py-12 text-center">
              <div className="flex justify-center">
                <img
                  src="/envelope5.png"
                  alt="Embroidered gift envelope"
                  className="w-full max-w-md object-contain"
                />
              </div>
              <SectionHeading eyebrow="With Gratitude" title="Gifts" />
              <p className="font-serif text-lg italic text-foreground/80">
                {weddingConfig.gifts.intro}
              </p>
              <Accordion
                type="single"
                collapsible
                className="mt-8 w-full max-w-sm mx-auto text-left"
              >
                {weddingConfig.gifts.accounts.map((group, groupIdx) => (
                  <AccordionItem
                    key={group.id}
                    value={group.id}
                    className="border-border"
                  >
                    <AccordionTrigger className="font-serif text-lg italic hover:text-sage-deep hover:no-underline">
                      {group.title}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      {group.entries.map((fields, entryIdx) => {
                        const accentColor =
                          (groupIdx + entryIdx) % 3 === 0
                            ? "var(--sage)"
                            : (groupIdx + entryIdx) % 3 === 1
                              ? "var(--lavender)"
                              : "var(--lilac)";
                        return (
                          <div
                            key={entryIdx}
                            className="font-serif rounded-lg border-l-2 bg-white/85 p-4 text-base text-foreground/80 space-y-1 shadow-[0_4px_20px_rgba(107,91,142,0.06)]"
                            style={{ borderLeftColor: accentColor }}
                          >
                            {fields.map((field) => {
                              const isUrl = /^https?:\/\//i.test(field.value.trim());
                              return (
                                <p key={field.label}>
                                  <span className="text-gold">{field.label}:</span>{" "}
                                  {isUrl ? (
                                    <a
                                      href={field.value.trim()}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="italic underline decoration-lavender underline-offset-4 transition-colors hover:text-lavender-deep"
                                    >
                                      Click here to send gift
                                    </a>
                                  ) : (
                                    field.value
                                  )}
                                </p>
                              );
                            })}
                          </div>
                        );
                      })}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* MESSAGE */}
            <section className="px-6 py-8">
              <div
                className="mx-auto max-w-3xl rounded-2xl border px-8 py-12 text-center"
                style={{
                  borderColor: "color-mix(in oklab, var(--lavender) 32%, transparent)",
                  background:
                    "linear-gradient(135deg, rgba(156, 175, 136, 0.09) 0%, rgba(251, 248, 242, 0.85) 50%, rgba(200, 162, 200, 0.09) 100%)",
                }}
              >
                <p className="font-display italic text-3xl text-wax">
                  {weddingConfig.message.title}
                </p>
                <div className="gold-line mx-auto my-4 w-16" />
                <p className="font-serif italic text-foreground/80">
                  {weddingConfig.message.body}
                </p>
              </div>
            </section>

            {/* FAQ */}
            <section className="mx-auto max-w-3xl px-6 py-24">
              <SectionHeading eyebrow="Good to Know" title="Frequently Asked" />
              <Accordion type="single" collapsible className="w-full">
                {weddingConfig.faq.map((item, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-border">
                    <AccordionTrigger className="text-left font-serif text-lg italic hover:text-gold hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="font-serif text-base text-foreground/80">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* FOOTER */}
            <footer
              className="border-t py-16 text-center text-primary-foreground"
              style={{
                borderColor: "color-mix(in oklab, var(--lavender) 30%, transparent)",
                background:
                  "linear-gradient(135deg, #2d332a 0%, #2a2930 52%, #332a38 100%)",
              }}
            >
              <p className="font-display italic text-5xl" style={{ color: "var(--gold-soft)" }}>
                {weddingConfig.couple.shortNames}
              </p>
              <div className="gold-line mx-auto my-5 w-28" />
              <p
                className="text-xs tracking-[0.5em] uppercase px-8"
                style={{ color: "rgba(236, 232, 245, 0.78)" }}
              >
                {weddingConfig.date.footerWords}
              </p>
            </footer>
          </motion.main>
        </>
      )}
    </>
  );
}

