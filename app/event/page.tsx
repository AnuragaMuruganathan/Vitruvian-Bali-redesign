import type { Metadata } from "next";
import Image from "next/image";
import { events, studios } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { InstagramIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Events",
  description: "Beach flows, sunrise sessions and Pilates pop-ups across Bali with Vitruvian Bali.",
};

const latest = events.find((e) => e.poster);

export default function EventPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Pilates <span className="text-accent-deep">beyond</span> the studio
          </>
        }
        line="Beach flows, sunrise sessions and pop-ups across Bali. New dates are announced first on Instagram."
        actions={
          <>
            <a href={studios.gatsu.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              <InstagramIcon className="size-5" /> {studios.gatsu.handle}
            </a>
            <a href={studios.sanur.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <InstagramIcon className="size-5" /> {studios.sanur.handle}
            </a>
          </>
        }
      />

      <section aria-labelledby="past-events" className="bg-cream pb-[var(--pad-y)]">
        <div className="wrap grid gap-6 lg:grid-cols-12">
          {latest && (
            <Reveal className="tile relative aspect-[4/5] w-full max-w-md self-start overflow-hidden bg-sand lg:col-span-5">
              <Image
                src={latest.poster!}
                alt={`${latest.title} at ${latest.venue} poster`}
                fill
                sizes="(min-width: 1024px) 36vw, (min-width: 448px) 28rem, 100vw"
                loading="eager"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-cream backdrop-blur">
                Past event · {latest.date}
              </span>
            </Reveal>
          )}
          <div className="lg:col-span-7">
            <h2 id="past-events" className="h-card">
              Past events
            </h2>
            <ul className="mt-3 border-t border-ink/12">
              {events.map((e) => (
                <li key={e.title} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-ink/12 py-3.5 sm:grid-cols-[7.5rem_1fr_auto]">
                  <span className="col-span-2 text-[0.95rem] tabular-nums text-ink/70 sm:col-span-1">{e.date}</span>
                  <span>
                    <span className="block text-[1.1rem] font-medium uppercase leading-tight tracking-[0.04em]">{e.title}</span>
                    <span className="text-[0.95rem] text-ink/70">
                      {e.venue} · {e.time}
                    </span>
                  </span>
                  <span className="text-[0.95rem] tabular-nums">IDR {e.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
