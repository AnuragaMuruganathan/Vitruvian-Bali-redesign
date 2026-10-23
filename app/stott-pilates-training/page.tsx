import type { Metadata } from "next";
import Image from "next/image";
import { courses, trainers } from "@/data/site";
import { Carousel } from "@/components/Carousel";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";
import { enquireHref, trainingSlides } from "@/components/home/Training";

export const metadata: Metadata = {
  title: "STOTT PILATES® Instructor Training",
  description:
    "Become a STOTT PILATES® certified instructor in Bali. Intensive Mat-Plus, Intensive Reformer and Cadillac, Chair & Barrels courses.",
};

export default function TrainingPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Become a <span className="text-accent-deep">certified</span> instructor
          </>
        }
        line="STOTT PILATES® instructor training in Bali. Begin your journey or advance your skills with world-class Instructor Trainers, on Merrithew® equipment."
        actions={
          <>
            <a href={enquireHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              <WhatsAppIcon className="size-5" /> Enquire now
            </a>
            <Image
              src="/media/brand/partnership-logos.png"
              alt="STOTT PILATES® Academy in partnership with Vitruvian Bali"
              width={704}
              height={90}
              className="h-auto w-[14rem] self-center"
            />
          </>
        }
        media={<Carousel slides={trainingSlides} sizes="(min-width: 1024px) 40vw, 100vw" className="tile absolute inset-0" eager />}
      />

      <section aria-labelledby="pathway" className="bg-cream pb-[var(--pad-y)]">
        <div className="wrap">
          <h2 id="pathway" className="sr-only">
            Course pathway
          </h2>
          <ol className="grid gap-1 md:grid-cols-3">
            {courses.map((c, i) => (
              <li key={c.code}>
                <Reveal delay={0.08 * i} className="tile flex h-full flex-col gap-4 bg-sand/70 p-6">
                  <span className="flex items-baseline justify-between">
                    <span className="display text-[clamp(2.5rem,4vw,3.5rem)] text-accent-deep">{c.code}</span>
                    <span className="text-[0.95rem] tabular-nums text-ink/70">Step {i + 1}</span>
                  </span>
                  <h3 className="h-card">{c.name}</h3>
                  <p className="text-ink/75">{c.line}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-ink/70">Next intake dates and fees on request. Message us and we’ll send the full course pack.</p>
        </div>
      </section>

      <section aria-labelledby="trainers-title" className="section bg-sand">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 id="trainers-title" className="display h-section lg:col-span-4">
            Your <span className="text-accent-deep">trainers</span>
          </h2>
          <div className="grid gap-1 md:grid-cols-2 lg:col-span-8">
            {trainers.map((t, i) => (
              <Reveal key={t.name} delay={0.1 * i} className="tile flex flex-col gap-5 bg-cream p-6">
                <div className="flex items-center gap-4">
                  <Image src={t.photo} alt={t.name} width={72} height={72} className="size-[4.5rem] rounded-full object-cover" />
                  <div>
                    <h3 className="text-[1.35rem] font-medium uppercase leading-tight tracking-[0.05em]">{t.name}</h3>
                    <p className="text-ink/70">{t.based}</p>
                  </div>
                </div>
                <p className="text-ink/80">{t.line}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {t.quals.map((q) => (
                    <li key={q} className="rounded-full border border-ink/15 px-3 py-1 text-[0.95rem] text-ink/85">
                      {q}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
