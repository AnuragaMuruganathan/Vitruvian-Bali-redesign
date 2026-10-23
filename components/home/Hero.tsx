"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { groupClass } from "@/data/site";
import { BookButton } from "../Booking";
import { WhatsAppIcon } from "../icons";

const lines = ["The best Pilates", "& Rehab studio"];
const facts = ["STOTT PILATES® certified", `${groupClass.size} per class`, "Merrithew® equipment", "Sanur · Gatot Subroto"];

/** Decorative background photos, crossfaded. No controls by design. */
const photos = [
  { src: "/media/studio/klook-ready.jpg", position: "60% 40%" },
  { src: "/media/studio/side-stretch.jpg", position: "55% 50%" },
  { src: "/media/studio/klook-wide.jpg", position: "70% 50%" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setActive((v) => (v + 1) % photos.length), 6000);
    return () => clearTimeout(t);
  }, [active, reduce]);

  return (
    <section ref={root} aria-label="Introduction" className="relative isolate h-[100svh] min-h-[34rem] overflow-hidden bg-ink text-cream">
      <motion.div
        className="absolute inset-0 -z-10 origin-top will-change-transform motion-reduce:transform-none!"
        style={{ y: mediaY, scale: mediaScale }}
      >
        {photos.map((p, k) => (
          <motion.div
            key={p.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: k === active ? 1 : 0, scale: k === active ? 1 : 1.06 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: "linear" } }}
          >
            <Image
              src={p.src}
              alt=""
              fill
              sizes="100vw"
              preload={k === 0}
              className="object-cover"
              style={{ objectPosition: p.position }}
            />
          </motion.div>
        ))}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(26,44,51,0.55)_0%,rgba(26,44,51,0.15)_35%,rgba(26,44,51,0.82)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,44,51,0.72)_0%,rgba(26,44,51,0.35)_50%,transparent_80%)]" />

      <div className="flex h-full flex-col pt-[var(--header-h)]">
        <motion.div
          className="wrap flex flex-1 flex-col justify-end pb-[clamp(1.5rem,5vh,3.5rem)] motion-reduce:transform-none! motion-reduce:opacity-100!"
          style={{ y: copyY, opacity: copyOpacity }}
        >
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 xl:col-span-9">
              <h1 className="display h-hero xl:whitespace-nowrap">
                {lines.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <span className="rise" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                      {line}
                    </span>
                  </span>
                ))}
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="rise text-mint" style={{ animationDelay: "0.39s" }}>
                    in Bali
                  </span>
                </span>
              </h1>
              <p className="lead fade-up mt-5 max-w-xl text-cream/85" style={{ animationDelay: "0.6s" }}>
                Experience STOTT PILATES® excellence at our studios in Sanur &amp; Gatot Subroto.
              </p>
              <div className="fade-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "0.72s" }}>
                <BookButton className="btn btn-light">
                  <WhatsAppIcon className="size-5" /> Book on WhatsApp
                </BookButton>
                <Link href="/#classes" className="btn btn-line text-cream">
                  Explore classes <ArrowDown className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            <div
              className="fade-up hidden rounded-[var(--radius)] border border-cream/20 bg-cream/10 p-6 backdrop-blur-md lg:col-span-4 lg:block xl:col-span-3 xl:col-start-10"
              style={{ animationDelay: "0.85s" }}
            >
              <p className="text-[1.05rem] uppercase tracking-[0.14em] text-cream/80">Group reformer class</p>
              <p className="display mt-3 text-[3.25rem]">
                <span className="mr-1.5 align-top text-[1.1rem] tracking-[0.12em]">IDR</span>
                {groupClass.price}
              </p>
              <p className="mt-2 text-cream/80">
                {groupClass.duration} · {groupClass.size}
              </p>
              <Link
                href="/schedule"
                className="mt-5 flex min-h-11 items-center justify-between border-t border-cream/20 pt-4 text-[0.875rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-mint"
              >
                Weekly schedule <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-cream/15 bg-ink-deep/30 backdrop-blur-sm">
          <ul className="wrap grid grid-cols-2 gap-y-2 py-3 lg:grid-cols-4 lg:py-4">
            {facts.map((fact, i) => (
              <li
                key={fact}
                className={`flex items-center justify-center text-center text-[0.75rem] uppercase tracking-[0.08em] text-cream/85 sm:text-[0.875rem] sm:tracking-[0.16em] ${i > 0 ? "lg:border-l lg:border-cream/15" : ""}`}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
