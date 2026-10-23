"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Slide = { src: string; alt: string };

/** Auto-advancing crossfade between photos, with dot controls. The caller positions the frame. */
export function Carousel({
  slides,
  sizes,
  className = "",
  eager = false,
}: {
  slides: Slide[];
  sizes: string;
  className?: string;
  /** Load the first photo eagerly when the carousel sits above the fold. */
  eager?: boolean;
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), 4800);
    return () => clearTimeout(t);
  }, [i, paused, reduce, slides.length]);

  return (
    <div
      className={`overflow-hidden bg-sand ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slides[i].src}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 5.5, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image
            src={slides[i].src}
            alt={slides[i].alt}
            fill
            sizes={sizes}
            loading={eager && i === 0 ? "eager" : undefined}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-ink-deep/35 px-2 backdrop-blur">
        {slides.map((s, k) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setI(k)}
            aria-label={`Show photo ${k + 1} of ${slides.length}`}
            aria-current={k === i}
            className="grid size-9 cursor-pointer place-items-center"
          >
            <span className={`h-1.5 rounded-full bg-cream transition-[width,opacity] duration-500 ${k === i ? "w-6" : "w-1.5 opacity-60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
