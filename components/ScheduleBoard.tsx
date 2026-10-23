"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { schedule, studios, weekdayLabel, weekdays, type StudioId, type Weekday } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

const days = weekdays.filter((d) => d !== "sun");
const jsDayToKey: Weekday[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function ScheduleBoard() {
  const [studio, setStudio] = useState<StudioId>("sanur");
  const [today, setToday] = useState<Weekday | null>(null);
  const [day, setDay] = useState<Weekday>("mon");

  useEffect(() => {
    const key = jsDayToKey[new Date().getDay()];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the current weekday is only known in the browser
    setToday(key);
    if (key !== "sun") setDay(key);
  }, []);

  const slotLink = (d: Weekday, time: string, cls: string, who: string) =>
    waLink(
      studio,
      `Hi Vitruvian Bali! I'd like to book ${cls} with ${who} on ${weekdayLabel[d]} at ${time} at the ${studios[studio].name}.`,
    );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div role="radiogroup" aria-label="Studio" className="flex gap-1 self-start rounded-full bg-sand p-1">
          {(Object.keys(studios) as StudioId[]).map((id) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={studio === id}
              onClick={() => setStudio(id)}
              className="relative min-h-11 cursor-pointer rounded-full px-5 text-[0.875rem] font-semibold uppercase tracking-[0.12em]"
            >
              {studio === id && (
                <motion.span layoutId="studio-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              )}
              <span className={`relative ${studio === id ? "text-cream" : "text-ink/75"}`}>{studios[id].short}</span>
            </button>
          ))}
        </div>
        <p className="text-ink/70">Choose a class to book it on WhatsApp. Every class is 60 minutes, no group classes on Sunday.</p>
      </div>

      {/* Mobile and tablet: one day at a time */}
      <div className="lg:hidden">
        <div className="-mx-5 flex gap-1 overflow-x-auto overscroll-x-contain px-5 pb-1 [mask-image:linear-gradient(90deg,#000_85%,transparent)] [scrollbar-width:none] sm:-mx-8 sm:px-8">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              aria-pressed={day === d}
              className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-[0.875rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                day === d ? "border-ink bg-ink text-cream" : "border-ink/15"
              }`}
            >
              {weekdayLabel[d].slice(0, 3)}
              {today === d && <span className="ml-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />}
            </button>
          ))}
        </div>
        <ul className="mt-4 grid gap-1 sm:grid-cols-2">
          {(schedule[studio][day] ?? []).map(([time, cls, who]) => (
            <li key={time + cls}>
              <a
                href={slotLink(day, time, cls, who)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-paper p-4 transition-colors hover:bg-ink hover:text-cream"
              >
                <span className="w-14 text-[1.1rem] font-medium tabular-nums">{time}</span>
                <span className="flex-1">
                  <span className="block text-[1.1rem] font-medium uppercase tracking-[0.06em]">{cls}</span>
                  <span className="text-[0.95rem] opacity-70">with {who}</span>
                </span>
              </a>
            </li>
          ))}
          {!schedule[studio][day]?.length && <li className="rounded-2xl bg-paper p-4 text-ink/70">No group classes on this day.</li>}
        </ul>
      </div>

      {/* Desktop: the full week */}
      <div className="hidden grid-cols-6 gap-1 lg:grid">
        {days.map((d) => {
          const slots = schedule[studio][d] ?? [];
          return (
            <div key={d} className={`flex flex-col gap-1 rounded-[1.25rem] p-1 ${today === d ? "bg-mint/45" : "bg-sand/70"}`}>
              <h3 className="flex items-center justify-between px-2 pb-1 pt-2 text-[0.95rem] font-semibold uppercase tracking-[0.14em]">
                {weekdayLabel[d]}
                {today === d && <span className="text-[0.8125rem] text-accent-deep">Today</span>}
              </h3>
              {slots.map(([time, cls, who]) => (
                <a
                  key={time + cls}
                  href={slotLink(d, time, cls, who)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-paper p-3 transition-colors duration-300 hover:bg-ink hover:text-cream"
                >
                  <span className="flex items-center gap-1.5 text-[0.95rem] tabular-nums opacity-70">
                    <Clock className="size-3.5" aria-hidden /> {time}
                  </span>
                  <span className="mt-1 block text-[1.05rem] font-medium uppercase leading-tight tracking-[0.04em]">{cls}</span>
                  <span className="mt-0.5 block text-[0.95rem] opacity-70">{who}</span>
                </a>
              ))}
              {!slots.length && <p className="px-2 py-3 text-[0.95rem] text-ink/70">No group classes</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
