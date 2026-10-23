import type { Metadata } from "next";
import { prenatal, tiers } from "@/data/site";
import { BookButton } from "@/components/Booking";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Private & Duet Sessions",
  description: "One-to-one and duet STOTT PILATES® sessions with Junior, Senior and Specialist instructors in Bali.",
};

function PriceBlock({ title, single, unit, packs }: { title: string; single: string; unit: string; packs: [string, string][] }) {
  return (
    <div className="tile flex flex-col gap-3 bg-paper p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="label text-ink/70">{title}</h3>
        <p className="whitespace-nowrap text-[1.6rem] font-medium tabular-nums">
          <span className="mr-1 text-[0.85rem] tracking-[0.12em]">IDR</span>
          {single}
          <span className="ml-1 text-[0.95rem] text-ink/70">{unit}</span>
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-1 border-t border-ink/10 pt-3">
        {packs.map(([n, p]) => (
          <div key={n}>
            <dt className="whitespace-nowrap text-[0.9rem] text-ink/70">{n} pack</dt>
            <dd className="font-medium tabular-nums">{p}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function PrivateClassPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Private <span className="text-accent-deep">&amp;</span> duet
          </>
        }
        line="One-to-one or with a partner, 55 minutes, with the instructor level that fits your goals."
        actions={
          <BookButton what="a private session" className="btn btn-ink">
            <WhatsAppIcon className="size-5" /> Book a session
          </BookButton>
        }
        image={{ src: "/media/studio/training-2.jpg", alt: "Instructor giving a client one-to-one, hands-on cues on the reformer", position: "center 60%" }}
      />

      <section aria-label="Instructor levels and prices" className="bg-cream pb-[var(--pad-y)]">
        <div className="wrap flex flex-col gap-1">
          {tiers.map((t, i) => (
            <Reveal key={t.id} delay={0.05 * i}>
              <article id={t.id} className="tile grid gap-5 bg-sand/60 p-5 lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-6">
                <div className="lg:col-span-4">
                  <h2 className="h-card">{t.name}</h2>
                  <p className="mt-2 text-ink/75">{t.line}</p>
                  <p className="mt-3 text-[0.95rem] text-ink/70">{t.instructors.join(" · ")}</p>
                </div>
                <div className="grid gap-1 md:grid-cols-2 lg:col-span-6">
                  <PriceBlock title="Private" single={t.private.single} unit="/ session" packs={t.private.packs} />
                  <PriceBlock title="Duet" single={t.duet.single} unit="/ session" packs={t.duet.packs} />
                </div>
                <div className="lg:col-span-2">
                  <BookButton what={`a ${t.name} session`} className="btn btn-ink w-full">
                    Book
                  </BookButton>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal>
            <article id="pre-post-natal" className="tile grid gap-5 bg-ink p-5 text-cream lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-6">
              <div className="lg:col-span-4">
                <h2 className="h-card">Pre &amp; Post Natal</h2>
                <p className="mt-2 text-cream/75">{prenatal.line}</p>
              </div>
              <div className="grid gap-1 text-ink md:grid-cols-2 lg:col-span-6">
                {prenatal.options.map((o) => (
                  <PriceBlock key={o.tier} title={o.tier} single={o.single} unit={`/ ${prenatal.duration}`} packs={o.packs} />
                ))}
              </div>
              <div className="lg:col-span-2">
                <BookButton what="a Pre & Post Natal session" className="btn btn-light w-full">
                  Book
                </BookButton>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
