import type { Metadata } from "next";
import { classes, groupClass } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ScheduleBoard } from "@/components/ScheduleBoard";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "Weekly reformer group class timetable for Vitruvian Bali's Sanur and Gatot Subroto studios.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero
        title={
          <>
            Class <span className="text-accent-deep">schedule</span>
          </>
        }
        line={`Reformer group classes, IDR ${groupClass.price} each, for ${groupClass.size}. Pick a studio, choose a slot, and book it on WhatsApp.`}
      />
      <section aria-label="Weekly timetable" className="bg-cream pb-[var(--pad-y)]">
        <div className="wrap">
          <ScheduleBoard />
        </div>
      </section>
      <section aria-labelledby="class-guide" className="section bg-sand">
        <div className="wrap grid gap-6 lg:grid-cols-12">
          <h2 id="class-guide" className="display h-section lg:col-span-4">
            Class guide
          </h2>
          <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {classes.map(({ name, line }) => (
              <div key={name} className="border-b border-ink/12 py-3.5">
                <dt className="text-[1.15rem] font-medium uppercase tracking-[0.06em]">{name}</dt>
                <dd className="mt-0.5 text-ink/70">{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
