"use client";

import { useState, useEffect, useId, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { weddingConfig } from "@/lib/wedding-config";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please share your full name").max(100),
  attendance: z.enum(["accept", "decline"]),
  partnerName: z.string().trim().max(100).optional().or(z.literal("")),
  contact: z.string().trim().min(5, "Email or phone required").max(150),
  dietary: z.string().trim().max(300).optional().or(z.literal("")),
  song: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(1000, "Message must be 1000 characters or fewer").optional().or(z.literal("")),
});

type FormErrors = Record<string, string>;

/**
 * Generates a closed SVG path with concave (inward-curved) notched corners
 * resembling classic embossed French stationery / boiserie molding.
 */
function buildNotchedRectPath(w: number, h: number, inset: number, r: number): string {
  const x1 = inset;
  const y1 = inset;
  const x2 = w - inset;
  const y2 = h - inset;
  const cr = Math.max(8, Math.min(r, (x2 - x1) / 4, (y2 - y1) / 4));

  return [
    `M ${x1 + cr} ${y1}`,
    `L ${x2 - cr} ${y1}`,
    `A ${cr} ${cr} 0 0 0 ${x2} ${y1 + cr}`,
    `L ${x2} ${y2 - cr}`,
    `A ${cr} ${cr} 0 0 0 ${x2 - cr} ${y2}`,
    `L ${x1 + cr} ${y2}`,
    `A ${cr} ${cr} 0 0 0 ${x1} ${y2 - cr}`,
    `L ${x1} ${y1 + cr}`,
    `A ${cr} ${cr} 0 0 0 ${x1 + cr} ${y1}`,
    "Z",
  ].join(" ");
}

function IvoryStationeryFrame({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const gradId = useId();
  const shadowId = useId();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        Math.abs(prev.w - rect.width) > 0.5 || Math.abs(prev.h - rect.height) > 0.5
          ? { w: rect.width, h: rect.height }
          : prev,
      );
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ready = size.w > 40 && size.h > 40;
  const outerR = size.w < 480 ? 34 : 46;
  const outerPath = ready ? buildNotchedRectPath(size.w, size.h, 2, outerR) : "";
  const midPath = ready ? buildNotchedRectPath(size.w, size.h, 8, Math.max(12, outerR - 2)) : "";
  const innerPath = ready ? buildNotchedRectPath(size.w, size.h, 11, Math.max(10, outerR - 3)) : "";

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[680px] px-7 py-14 sm:px-14 sm:py-16"
    >
      {/* Fallback panel before first ResizeObserver measurement */}
      {!ready && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-[#cfc4b6] bg-[#f2ebe1] shadow-[0_18px_50px_rgba(92,78,64,0.10)]"
        />
      )}

      {/* Precision SVG embossed notched ivory frame */}
      {ready && (
        <svg
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6f1ea" />
              <stop offset="50%" stopColor="#f1e9df" />
              <stop offset="100%" stopColor="#ede4d8" />
            </linearGradient>
            <filter id={shadowId} x="-5%" y="-5%" width="110%" height="112%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="14"
                floodColor="#6e5d4f"
                floodOpacity="0.11"
              />
            </filter>
          </defs>

          {/* Main ivory card body */}
          <path d={outerPath} fill={`url(#${gradId})`} filter={`url(#${shadowId})`} />

          {/* Outer hairline edge shadow */}
          <path d={outerPath} stroke="#c8bdb0" strokeWidth="1.25" />

          {/* Raised molding highlight */}
          <path
            d={midPath}
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeOpacity="0.88"
          />

          {/* Recessed molding groove */}
          <path d={midPath} stroke="#c2b5a7" strokeWidth="1.15" />

          {/* Fine inner hairline border */}
          <path d={innerPath} stroke="#d5cabd" strokeWidth="0.9" />
        </svg>
      )}

      {/* Subtle ambient warmth inside the card matching the site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 18% 20%, rgba(156, 175, 136, 0.08), transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(184, 169, 217, 0.09), transparent 55%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function RsvpForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [attendance, setAttendance] = useState<"accept" | "decline">("accept");

  // Warm up the serverless function before the user submits
  useEffect(() => {
    fetch("/api/rsvp", { method: "GET", headers: { "x-warmup": "1" } }).catch(() => {});
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const payload = {
      fullName: (fd.get("fullName") as string) ?? "",
      attendance,
      partnerName: (fd.get("partnerName") as string) ?? "",
      contact: (fd.get("contact") as string) ?? "",
      dietary: (fd.get("dietary") as string) ?? "",
      song: (fd.get("song") as string) ?? "",
      message: (fd.get("message") as string) ?? "",
    };

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      const errs: FormErrors = {};
      parsed.error.issues.forEach((i) => {
        errs[String(i.path[0])] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error ?? `Server error ${res.status}`);
      }

      setSubmitted(true);
      toast.success("Your RSVP has been received. Thank you!");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <IvoryStationeryFrame>
        <div className="py-10 text-center">
          <p className="text-[0.68rem] font-serif tracking-[0.38em] uppercase text-[#5c524a]">
            With Gratitude
          </p>
          <p className="mt-3 script text-5xl text-wax">Thank you</p>
          <div className="gold-line mx-auto my-6 w-20" />
          <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-[#463f39]">
            Your RSVP has been received and a confirmation has been sent to the couple.
            We cannot wait to celebrate with you.
          </p>
        </div>
      </IvoryStationeryFrame>
    );
  }

  const label =
    "mb-2 block font-serif text-[0.95rem] tracking-[0.02em] text-[#3f3833]";
  const field =
    "w-full rounded-[2px] border border-[#9f8688]/75 bg-transparent px-4 py-3 font-serif text-[0.95rem] text-[#3a332e] transition-colors placeholder:text-[#a2968b] focus:border-sage-deep focus:bg-white/35 focus:outline-none disabled:opacity-50";

  return (
    <IvoryStationeryFrame>
      <div className="mb-10 text-center">
        <p className="font-serif text-[0.68rem] tracking-[0.42em] uppercase text-[#5a5149]">
          Kindly Respond By
        </p>
        <p className="mt-2 font-serif text-[0.8rem] tracking-[0.32em] uppercase text-[#4a423b]">
          {weddingConfig.date.rsvpDeadline}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6" noValidate>
        {/* Full name */}
        <div>
          <label htmlFor="rsvp-fullName" className={label}>
            Full name *
          </label>
          <input
            id="rsvp-fullName"
            name="fullName"
            className={field}
            placeholder="Enter your full name"
            disabled={loading}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-destructive">{errors.fullName}</p>
          )}
        </div>

        {/* Contact */}
        <div>
          <label htmlFor="rsvp-contact" className={label}>
            Email or phone *
          </label>
          <input
            id="rsvp-contact"
            name="contact"
            className={field}
            placeholder="Enter your email or phone number"
            disabled={loading}
          />
          {errors.contact && (
            <p className="mt-1.5 text-xs text-destructive">{errors.contact}</p>
          )}
        </div>

        {/* Attendance radio boxes */}
        <div>
          <p className={label}>Will you be attending? *</p>
          <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(["accept", "decline"] as const).map((v) => {
              const isSelected = attendance === v;
              const isAccept = v === "accept";
              const accentBorder = isAccept ? "var(--sage-deep)" : "#6e3d52";
              const accentBg = isAccept
                ? "rgba(156, 175, 136, 0.14)"
                : "rgba(110, 61, 82, 0.08)";

              return (
                <button
                  type="button"
                  key={v}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setAttendance(v)}
                  disabled={loading}
                  className="flex flex-col items-center justify-center gap-2.5 rounded-[2px] border px-5 py-5 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                  style={{
                    borderColor: isSelected ? accentBorder : "rgba(159, 134, 136, 0.55)",
                    backgroundColor: isSelected ? accentBg : "transparent",
                  }}
                >
                  {/* Radio indicator circle */}
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: isSelected ? accentBorder : "rgba(159, 134, 136, 0.7)",
                    }}
                  >
                    {isSelected && (
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: accentBorder }}
                      />
                    )}
                  </span>

                  <span className="font-serif text-[0.95rem] text-[#3a332e]">
                    {isAccept ? "Joyfully Accept" : "Regretfully Decline"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {attendance === "accept" && (
          <>
            {/* Partner / Plus One */}
            <div>
              <label htmlFor="rsvp-partnerName" className={label}>
                Partner / Plus one (if indicated)
              </label>
              <input
                id="rsvp-partnerName"
                name="partnerName"
                className={field}
                placeholder="Enter plus-one full name (optional)"
                disabled={loading}
              />
            </div>

            {/* Dietary */}
            <div>
              <label htmlFor="rsvp-dietary" className={label}>
                Dietary requirements
              </label>
              <input
                id="rsvp-dietary"
                name="dietary"
                className={field}
                placeholder="Allergies or preferences (optional)"
                disabled={loading}
              />
            </div>

            {/* Song request */}
            <div>
              <label htmlFor="rsvp-song" className={label}>
                Song request
              </label>
              <input
                id="rsvp-song"
                name="song"
                className={field}
                placeholder="A song to make you dance (optional)"
                disabled={loading}
              />
            </div>
          </>
        )}

        {/* Message to the couple */}
        <div>
          <label htmlFor="rsvp-message" className={label}>
            Message to the couple
          </label>
          <textarea
            id="rsvp-message"
            name="message"
            rows={4}
            maxLength={1000}
            className={`${field} resize-y`}
            placeholder="Share your well wishes or a note for Anesu & Ntando (optional)"
            disabled={loading}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-4 text-center">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground bg-foreground px-11 py-3.5 text-[0.7rem] tracking-[0.35em] uppercase text-ivory transition-colors duration-200 cursor-pointer hover:bg-transparent hover:text-foreground disabled:opacity-55 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Sending…</span>
              </>
            ) : (
              "Send RSVP"
            )}
          </button>
        </div>
      </form>
    </IvoryStationeryFrame>
  );
}
