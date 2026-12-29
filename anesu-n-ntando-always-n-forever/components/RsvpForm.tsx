"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please share your full name").max(100),
  attendance: z.enum(["accept", "decline"]),
  partnerName: z.string().trim().max(100).optional().or(z.literal("")),
  contact: z.string().trim().min(5, "Email or phone required").max(150),
  dietary: z.string().trim().max(300).optional().or(z.literal("")),
  song: z.string().trim().max(150).optional().or(z.literal("")),
});

type FormErrors = Record<string, string>;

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
      <div
        className="mx-auto max-w-xl rounded-xl border px-8 py-14 text-center"
        style={{
          borderColor: "color-mix(in oklab, var(--lavender) 45%, transparent)",
          background:
            "linear-gradient(135deg, rgba(156, 175, 136, 0.10) 0%, rgba(251, 248, 242, 0.9) 55%, rgba(200, 162, 200, 0.10) 100%)",
        }}
      >
        <p className="script text-4xl text-wax">With gratitude</p>
        <div className="gold-line mx-auto my-5 w-16" />
        <p className="text-base text-foreground/80">
          Thank you for your response. Your RSVP has been received and a confirmation
          has been sent to the couple.
        </p>
      </div>
    );
  }

  const field =
    "w-full border-0 border-b border-border bg-transparent px-1 py-3 text-base transition-colors focus:border-lavender-deep/70 focus:outline-none placeholder:text-muted-foreground/60 disabled:opacity-50";
  const label =
    "block text-[0.7rem] tracking-[0.3em] uppercase text-muted-foreground mb-1";

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-2xl space-y-8" noValidate>
      {/* Full name */}
      <div>
        <label className={label}>Full Name *</label>
        <input name="fullName" className={field} placeholder="Your name" disabled={loading} />
        {errors.fullName && (
          <p className="mt-1 text-xs text-destructive">{errors.fullName}</p>
        )}
      </div>

      {/* Attendance toggle */}
      <div>
        <label className={label}>Attendance *</label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          {(["accept", "decline"] as const).map((v) => {
            const isSelected = attendance === v;
            const isAccept = v === "accept";
            return (
              <button
                type="button"
                key={v}
                onClick={() => setAttendance(v)}
                disabled={loading}
                aria-pressed={isSelected}
                className="flex-1 rounded-full border px-5 py-3 text-[0.7rem] tracking-[0.28em] uppercase transition-colors duration-200 cursor-pointer disabled:opacity-50"
                style={
                  isSelected
                    ? isAccept
                      ? {
                          borderColor: "var(--sage-deep)",
                          backgroundColor: "rgba(156, 175, 136, 0.16)",
                          color: "var(--foreground)",
                        }
                      : {
                          borderColor: "var(--lilac-deep)",
                          backgroundColor: "rgba(200, 162, 200, 0.16)",
                          color: "var(--foreground)",
                        }
                    : {
                        borderColor: "var(--border)",
                        backgroundColor: "transparent",
                        color: "var(--muted-foreground)",
                      }
                }
              >
                {isAccept ? "Joyfully Accept" : "Regretfully Decline"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact */}
      <div>
        <label className={label}>Email or Phone *</label>
        <input
          name="contact"
          className={field}
          placeholder="you@example.com or +263…"
          disabled={loading}
        />
        {errors.contact && (
          <p className="mt-1 text-xs text-destructive">{errors.contact}</p>
        )}
      </div>

      {attendance === "accept" && (
        <>
          {/* Partner / Plus One */}
          <div>
            <label className={label}>Partner / Plus One (If Indicated)</label>
            <input
              name="partnerName"
              className={field}
              placeholder="Plus-one full name (optional)"
              disabled={loading}
            />
          </div>

          {/* Dietary */}
          <div>
            <label className={label}>Dietary Requirements</label>
            <input
              name="dietary"
              className={field}
              placeholder="Allergies or preferences (optional)"
              disabled={loading}
            />
          </div>

          {/* Song request */}
          <div>
            <label className={label}>Song Request</label>
            <input
              name="song"
              className={field}
              placeholder="A song to make you dance (optional)"
              disabled={loading}
            />
          </div>
        </>
      )}

      {/* Submit */}
      <div className="pt-6 text-center">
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
  );
}

