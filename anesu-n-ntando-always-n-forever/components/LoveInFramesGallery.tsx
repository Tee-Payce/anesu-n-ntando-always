"use client";

export interface GalleryFrameItem {
  src: string;
  alt: string;
  shape: "arch" | "oval" | "landscape" | "circle" | "portrait";
}

interface LoveInFramesGalleryProps {
  items: GalleryFrameItem[];
}

function IvoryFrame({
  src,
  alt,
  shape,
  className = "",
}: GalleryFrameItem & { className?: string }) {
  const radiusClass =
    shape === "arch"
      ? "rounded-t-full rounded-b-[20px]"
      : shape === "oval" || shape === "circle"
        ? "rounded-full"
        : shape === "landscape"
          ? "rounded-[28px]"
          : "rounded-[20px]";

  const aspectClass =
    shape === "arch"
      ? "aspect-[3/4]"
      : shape === "oval"
        ? "aspect-[3/4]"
        : shape === "circle"
          ? "aspect-square"
          : shape === "landscape"
            ? "aspect-[16/10] sm:aspect-[16/9]"
            : "aspect-[4/5]";

  return (
    <figure className={`group relative flex flex-col items-center ${className}`}>
      {/* Outer hairline taupe ring matching carousel SVG border */}
      <div
        className={`relative w-full p-[5px] sm:p-[7px] transition-transform duration-500 ease-out group-hover:-translate-y-1 ${radiusClass}`}
        style={{
          border: "1px solid rgba(203, 191, 174, 0.78)",
          boxShadow: "0 16px 40px rgba(124, 111, 96, 0.12)",
        }}
      >
        {/* Subtle beaded pearl inner halo */}
        <div
          className={`w-full p-[3px] sm:p-[4px] ${radiusClass}`}
          style={{
            border: "1.5px dotted rgba(255, 255, 255, 0.95)",
          }}
        >
          {/* Sculpted ivory pearl bezel rim */}
          <div
            className={`w-full p-[6px] sm:p-[9px] ${radiusClass}`}
            style={{
              background:
                "linear-gradient(135deg, #fdfbf7 0%, #f1eadf 34%, #faf7f1 56%, #e7ddd0 78%, #d7ccbc 100%)",
              boxShadow:
                "0 12px 30px rgba(124, 111, 96, 0.16), inset 0 1px 2px rgba(255,255,255,0.92), inset 0 -2px 5px rgba(140,126,110,0.20)",
            }}
          >
            {/* Warm ivory cameo mat */}
            <div className={`w-full bg-ivory p-[3px] sm:p-[5px] ${radiusClass}`}>
              {/* Fine inner taupe pinstripe */}
              <div
                className={`w-full p-[2px] ${radiusClass}`}
                style={{
                  border: "1px solid rgba(203, 191, 174, 0.72)",
                }}
              >
                {/* Clipped photograph */}
                <div
                  className={`relative w-full overflow-hidden bg-ivory ${aspectClass} ${radiusClass}`}
                >
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delicate pearl pole accents for arch / oval / circle frames */}
        {(shape === "arch" || shape === "oval" || shape === "circle") && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-[#cbbfae] bg-[#faf7f1]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full border border-[#cbbfae] bg-[#faf7f1]"
            />
          </>
        )}
      </div>
    </figure>
  );
}

export function LoveInFramesGallery({ items }: LoveInFramesGalleryProps) {
  if (items.length === 0) return null;

  const [first, second, third, fourth, fifth, ...rest] = items;

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Row 1: Two side-by-side staggered frames (arch + oval) even on mobile */}
      <div className="grid grid-cols-12 items-start gap-4 sm:gap-8">
        {first && (
          <div className="col-span-6 sm:col-span-6">
            <IvoryFrame {...first} />
          </div>
        )}
        {second && (
          <div className="col-span-6 mt-8 sm:col-span-6 sm:mt-16">
            <IvoryFrame {...second} />
          </div>
        )}
      </div>

      {/* Row 2: Wide centerpiece frame */}
      {third && (
        <div className="mx-auto mt-6 w-[94%] sm:mt-10 sm:w-[86%]">
          <IvoryFrame {...third} />
        </div>
      )}

      {/* Row 3: Two side-by-side contrasting frames (circle medallion + portrait) */}
      {(fourth || fifth) && (
        <div className="mt-6 grid grid-cols-12 items-center gap-4 sm:mt-10 sm:gap-8">
          {fourth && (
            <div className="col-span-5 sm:col-span-5">
              <IvoryFrame {...fourth} />
            </div>
          )}
          {fifth && (
            <div className="col-span-7 sm:col-span-7">
              <IvoryFrame {...fifth} />
            </div>
          )}
        </div>
      )}

      {/* Any extra frames added later in config */}
      {rest.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:mt-8 sm:gap-8">
          {rest.map((item) => (
            <IvoryFrame key={item.src + item.alt} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}
