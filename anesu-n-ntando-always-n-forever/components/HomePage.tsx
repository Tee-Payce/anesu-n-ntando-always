"use client";

import { useRef, useState } from "react";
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
import { HeartScratchReveal } from "@/components/HeartScratchReveal";
import { LoveStoryBook } from "@/components/LoveStoryBook";
import { LoveInFramesGallery } from "@/components/LoveInFramesGallery";
import { weddingConfig } from "@/lib/wedding-config";

function WelcomeNamesGraphic({
  src,
  fallbackText,
}: {
  src: string;
  fallbackText: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mx-auto my-6 flex max-w-md flex-col items-center justify-center rounded-xl border border-lavender/35 bg-ivory/60 px-8 py-8">
        <p className="font-display italic text-4xl sm:text-5xl text-foreground">
          {fallbackText}
        </p>
        <p className="mt-2 text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground">
          Add public/names-pic.jpeg to display your calligraphy image
        </p>
      </div>
    );
  }

  return (
    <div className="my-6 flex justify-center">
      <img
        src={src}
        alt={fallbackText}
        onError={() => setFailed(true)}
        className="w-full max-w-md object-contain mix-blend-multiply"
      />
    </div>
  );
}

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
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => setMusicPlaying(false));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      startMusic();
    }
  };

  return (
    <>
      {/* Shared audio element — starts synchronously on envelope click for reliable autoplay */}
      <audio
        ref={audioRef}
        src="/background_music4.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* <FloatingCupid /> */}
      <Toaster position="top-center" />

      <AnimatePresence>
        {phase === "loading" && (
          <LoadingScreen onComplete={() => setPhase("envelope")} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "envelope" && (
          <Envelope onOpenStart={startMusic} onOpen={() => setPhase("site")} />
        )}
      </AnimatePresence>

      {phase === "site" && (
        <>
          <MusicPlayer playing={musicPlaying} onToggle={toggleMusic} />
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
                    className="mb-4 text-[0.58rem] sm:text-[0.65rem] tracking-[0.42em] uppercase"
                    style={{ color: "#7A6A55" }}
                  >
                    {weddingConfig.hero.eyebrow}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65, duration: 1.2 }}
                    className="font-display italic text-4xl sm:text-5xl leading-tight"
                    style={{ color: "#3B3A2E" }}
                  >
                    {weddingConfig.couple.shortNames}
                  </motion.h1>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.1, duration: 1 }}
                    className="gold-line my-6 w-28 sm:w-36"
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.35, duration: 1 }}
                    className="font-serif text-sm sm:text-base tracking-[0.18em] uppercase"
                    style={{ color: "#4A4A3A" }}
                  >
                    {weddingConfig.date.display}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 1 }}
                    className="mt-2 font-serif italic text-sm sm:text-base"
                    style={{ color: "#7A6A55" }}
                  >
                    {weddingConfig.hero.location}
                  </motion.p>
                </div>
              </div>
            </section>

            {/* COUNTDOWN — Framed with user-provided /countdown-frame.png */}
            <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-6">
              <div className="relative mx-auto flex w-full max-w-[460px] sm:max-w-[540px] aspect-[1018/991] items-center justify-center">
                <img
                  src={weddingConfig.countdown.frameImage}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_18px_40px_rgba(110,95,120,0.12)]"
                />
                <div className="relative z-10 flex w-full flex-col items-center justify-center px-[18%] py-[18%] text-center">
                  <p className="mb-1 text-[0.58rem] sm:text-[0.68rem] tracking-[0.42em] uppercase text-gold">
                    {weddingConfig.countdown.eyebrowTop}
                  </p>
                  <p className="text-[0.55rem] sm:text-[0.62rem] tracking-[0.42em] uppercase text-gold">
                    {weddingConfig.countdown.eyebrowMiddle}
                  </p>
                  <p className="mt-1.5 mb-5 font-display text-2xl sm:text-3xl italic text-foreground">
                    {weddingConfig.date.display}
                  </p>
                  <Countdown framed />
                </div>
              </div>
            </section>

            {/* WELCOME */}
            <section className="mx-auto max-w-3xl px-6 py-12 text-center">
              <SectionHeading

                title=""
                eyebrow={weddingConfig.welcome.eyebrow}
              />

              <WelcomeNamesGraphic
                src={weddingConfig.welcome.namesImage}
                fallbackText={weddingConfig.couple.shortNames}
              />

              <p className="mx-auto mt-2 max-w-lg font-serif text-base sm:text-lg leading-relaxed text-foreground/85">
                {weddingConfig.welcome.statement}
              </p>
              <p className="mt-3 font-display italic text-2xl sm:text-3xl text-sage-deep">
                on {weddingConfig.date.display}
              </p>

              <div className="gold-line mx-auto my-7 w-24" />

              <blockquote className="mx-auto max-w-md">
                <p className="font-serif italic text-base sm:text-lg text-foreground/80">
                  {weddingConfig.welcome.verse}
                </p>
                <cite className="mt-2 block not-italic text-[0.65rem] tracking-[0.4em] uppercase text-lavender-deep">
                  {weddingConfig.welcome.verseRef}
                </cite>
              </blockquote>


            </section>
            {/* LOVE IN FRAMES */}
            <section className="mx-auto max-w-4xl px-5 sm:px-6 pt-12 pb-20 text-center">
              <SectionHeading
                eyebrow={weddingConfig.loveInFrames.eyebrow}
                title={weddingConfig.loveInFrames.title}
              />
              <LoveInFramesGallery items={weddingConfig.loveInFrames.photos} />
            </section>

            {/* SCHEDULE / PROGRAM */}
            <section className="mx-auto max-w-4xl px-6 py-8">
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

            {/* HEART SCRATCH-TO-REVEAL */}
            <section className="mx-auto max-w-3xl px-6 py-12 text-center">
              <SectionHeading
                eyebrow={weddingConfig.heartReveal.eyebrow}
                title={weddingConfig.heartReveal.title}
              />
              <HeartScratchReveal
                imageSrc={weddingConfig.heartReveal.image}
                alt={weddingConfig.couple.shortNames}
                prompt={weddingConfig.heartReveal.prompt}
              />
            </section>



            {/* OUR LOVE STORY BOOK */}
            <section className="mx-auto max-w-3xl px-6 py-12 text-center">
              <SectionHeading
                eyebrow={weddingConfig.story.eyebrow}
                title={weddingConfig.story.heading}
              />
              <LoveStoryBook
                closedBookImage={weddingConfig.story.closedBookImage}
                openBookImage={weddingConfig.story.openBookImage}
                tapPrompt={weddingConfig.story.tapPrompt}
                paragraphs={weddingConfig.story.paragraphs}
              // scripture={weddingConfig.story.scripture}
              />
            </section>

            {/* PHOTOGRAPHS */}
            <section className="mx-auto max-w-6xl px-0 sm:px-6 py-10 text-center">
              <div className="px-6 sm:px-0">
                <SectionHeading eyebrow="Our Memories" title="From the Days We Met" />
              </div>
              <div className="mt-6">
                <PhotoCarousel
                  photos={weddingConfig.photos}
                  coupleName={weddingConfig.couple.shortNames}
                  monogram={weddingConfig.couple.monogram}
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
                    {/* <p className="font-display italic text-3xl text-wax">Ladies</p> */}
                    <p className="mt-3 font-serif text-lg text-foreground/85">
                      {weddingConfig.attire.ladies}
                    </p>
                  </div>
                  <div
                    className="border-l-2 pl-6"
                    style={{ borderColor: "var(--sage)" }}
                  >
                    {/* <p className="font-display italic text-3xl text-wax">Gentlemen</p> */}
                    <p className="mt-3 font-serif text-sm text-foreground/85">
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
                  <div className="flex flex-wrap items-start justify-center gap-5 sm:gap-8">
                    {weddingConfig.attire.colors.map((color) => (
                      <div
                        key={color.name}
                        className="flex flex-col items-center"
                      >
                        {/* Outer hairline ivory ring */}
                        <div className="relative rounded-full border border-[#cfc5b7] p-1.5 shadow-[0_6px_20px_rgba(124,111,96,0.12)]">
                          {/* Subtle top & bottom pearl accent dots */}
                          <span
                            className="pointer-events-none absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-[#cfc5b7] bg-[#faf7f1]"
                          />
                          <span
                            className="pointer-events-none absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-[#cfc5b7] bg-[#faf7f1]"
                          />

                          {/* Sculpted ivory pearl bezel */}
                          <div
                            className="rounded-full p-[4px]"
                            style={{
                              background:
                                "linear-gradient(135deg, #fdfbf7 0%, #f1eadf 36%, #faf7f1 60%, #e0d6c8 100%)",
                              boxShadow:
                                "inset 0 0 0 1px rgba(255,255,255,0.85), 0 2px 8px rgba(124,111,96,0.14)",
                            }}
                          >
                            {/* Ivory inner mat */}
                            <div className="rounded-full bg-ivory p-[2px]">
                              {/* Color swatch circle */}
                              <div
                                className="h-14 w-14 sm:h-16 sm:w-16 rounded-full"
                                role="img"
                                aria-label={color.name}
                                style={{
                                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 56%), ${color.hex}`,
                                  boxShadow:
                                    color.name.toLowerCase() === "ivory"
                                      ? "inset 0 0 0 1px rgba(190,178,162,0.55), inset 0 -4px 10px rgba(140,126,110,0.12)"
                                      : "inset 0 -5px 12px rgba(0,0,0,0.14)",
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 font-display italic text-lg text-foreground">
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
                      src="/dress-example.png"
                      alt="Dress code illustration"
                      className="relative w-full object-contain"
                    />
                  </div>
                </div>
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


            {/* GIFTS */}
            <section className="mx-auto max-w-3xl px-6 py-12 text-center">
              {/* <div className="flex justify-center">
                <img
                  src="/envelope5.png"
                  alt="Embroidered gift envelope"
                  className="w-full max-w-md object-contain"
                />
              </div> */}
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


            {/* MESSAGE */}
            <section className="px-6 py-8">
              <div className="mt-10 flex justify-center">
                <img
                  src={weddingConfig.welcome.centerPieceImage}
                  alt="Decorative floral centerpiece"
                  className="w-full max-w-xs sm:max-w-sm object-contain"
                />
              </div>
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

