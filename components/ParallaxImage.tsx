"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * A cover image that drifts slightly inside its (overflow-hidden) frame on scroll.
 * The caller positions the frame (e.g. "absolute inset-0" or "relative h-96").
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  className = "",
  position = "center",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0 scale-[1.14] motion-reduce:transform-none!" style={{ y }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
    </div>
  );
}
