import Image from "next/image";
import type { ReactNode } from "react";

/** Compact page header for inner routes. Content always clears the fixed header. */
export function PageHero({
  title,
  line,
  actions,
  image,
  media,
}: {
  title: ReactNode;
  line: string;
  actions?: ReactNode;
  image?: { src: string; alt: string; position?: string };
  media?: ReactNode;
}) {
  const side = image || media;
  return (
    <section className="bg-cream pb-[calc(var(--pad-y)*0.6)] pt-[calc(var(--header-h)+var(--pad-y))]">
      <div className={`wrap grid gap-8 ${side ? "lg:grid-cols-12 lg:items-stretch lg:gap-10" : ""}`}>
        <div className={`flex flex-col justify-end ${side ? "lg:col-span-7" : ""}`}>
          <h1 className="display fade-up text-[clamp(2.6rem,min(6vw,10vh),5.75rem)]">{title}</h1>
          <p className="lead fade-up mt-5 max-w-2xl text-ink/75" style={{ animationDelay: "0.12s" }}>
            {line}
          </p>
          {actions && (
            <div className="fade-up mt-7 flex flex-wrap gap-3" style={{ animationDelay: "0.22s" }}>
              {actions}
            </div>
          )}
        </div>
        {image && (
          <div className="tile fade-up relative min-h-[16rem] overflow-hidden lg:col-span-5 lg:min-h-[clamp(18rem,42vh,26rem)]" style={{ animationDelay: "0.18s" }}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "center" }}
            />
          </div>
        )}
        {media && !image && <div className="fade-up relative min-h-[16rem] lg:col-span-5 lg:min-h-[clamp(18rem,42vh,26rem)]">{media}</div>}
      </div>
    </section>
  );
}
