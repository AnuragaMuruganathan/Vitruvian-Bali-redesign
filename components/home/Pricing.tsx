"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { groupPackages, prenatal, tiers } from "@/data/site";
import { BookButton } from "../Booking";
import { Reveal } from "../Reveal";

const tabs = [
  { id: "group", label: "Group", photo: "/media/studio/session-a.jpg", alt: "Group reformer class in progress", link: ["/schedule", "Class schedule"] },
  { id: "private", label: "Private", photo: "/media/studio/training-2.jpg", alt: "Instructor giving a client one-to-one, hands-on cues", link: ["/private-class", "All private options"] },
  { id: "duet", label: "Duet", photo: "/media/studio/klook-photo.jpg", alt: "Two clients training side by side on reformers", link: ["/private-class", "All duet options"] },
  { id: "natal", label: "Pre & Post Natal", photo: "/media/studio/hands-on.jpg", alt: "Instructor giving hands-on guidance", link: ["/private-class#pre-post-natal", "Pre & post natal details"] },
] as const;

type TabId = (typeof tabs)[number]["id"];

/** "1.15M" → 1150, "250K" → 250 (thousands of rupiah). */
const toK = (price: string) => parseFloat(price) * (price.endsWith("M") ? 1000 : 1);
const fromK = (k: number) => (k >= 1000 ? `${+(k / 1000).toFixed(2)}M` : `${k}K`);

function Price({ value, unit }: { value: string; unit?: string }) {
  return (
    <p className="display text-[clamp(1.75rem,3.2vw,3rem)]">
      <span className="mr-1 align-top text-[0.9rem] tracking-[0.12em]">IDR</span>
      {value}
      {unit && <span className="ml-1.5 text-[1rem] font-normal normal-case tracking-normal opacity-70">{unit}</span>}
    </p>
  );
}

function Packs({ packs }: { packs: [string, string][] }) {
  return (
    <dl className="divide-y divide-current/12 border-y border-current/12">
      {packs.map(([n, p]) => (
        <div key={n} className="flex items-baseline justify-between py-2">
          <dt className="opacity-70">{n} sessions</dt>
          <dd className="font-medium tabular-nums">IDR {p}</dd>
        </div>
      ))}
    </dl>
  );
}

function Card({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div
      className={`tile flex flex-col gap-4 p-4 transition-shadow sm:p-5 duration-500 hover:shadow-[0_24px_60px_-30px_rgba(35,58,66,0.45)] lg:p-6 ${
        accent ? "bg-ink text-cream" : "bg-paper"
      }`}
    >
      {children}
    </div>
  );
}

function Panel({ tab }: { tab: TabId }) {
  if (tab === "group") {
    return (
      <div className="grid grid-cols-2 gap-1">
        {groupPackages.map((p, i) => {
          const n = Number(p.label.split(" ")[0]);
          const per = Math.round(toK(p.price) / n);
          const saved = (toK(groupPackages[0].price) - per) * n;
          return (
            <Card key={p.label} accent={i === 3}>
              <h3 className="h-card">{p.label}</h3>
              <Price value={p.price} />
              <dl className="divide-y divide-current/12 border-y border-current/12 text-[0.95rem]">
                <div className="flex items-baseline justify-between py-2">
                  <dt className="opacity-70">Per class</dt>
                  <dd className="font-medium tabular-nums">{fromK(per)}</dd>
                </div>
                <div className="flex items-baseline justify-between py-2">
                  <dt className="opacity-70">{saved > 0 ? "You save" : "Booking"}</dt>
                  <dd className="font-medium tabular-nums">{saved > 0 ? fromK(saved) : "Drop in"}</dd>
                </div>
              </dl>
              <BookButton
                what={i === 0 ? "a group class" : `a ${p.label} package`}
                className={`btn mt-auto w-full ${i === 3 ? "btn-light" : "btn-ink"}`}
              >
                Book
              </BookButton>
            </Card>
          );
        })}
      </div>
    );
  }

  if (tab === "natal") {
    return (
      <div className="grid gap-1 sm:grid-cols-2">
        {prenatal.options.map((o) => (
          <Card key={o.tier}>
            <h3 className="h-card">{o.tier} instructor</h3>
            <Price value={o.single} unit={`/ ${prenatal.duration}`} />
            <Packs packs={o.packs} />
            <BookButton what={`a ${o.tier} Pre & Post Natal session`} className="btn btn-ink mt-auto w-full">
              Book
            </BookButton>
          </Card>
        ))}
        <p className="lead pt-3 text-ink/70 sm:col-span-2">{prenatal.line}</p>
      </div>
    );
  }

  const kind = tab === "private" ? "private" : "duet";
  return (
    <div className="grid gap-1 md:grid-cols-3">
      {tiers.map((t) => (
        <Card key={t.id} accent={t.id === "senior"}>
          <h3 className="h-card">{t.name}</h3>
          <p className="text-[1rem] leading-snug opacity-75">{t.line}</p>
          <Price value={t[kind].single} unit="/ 55 min" />
          <Packs packs={t[kind].packs} />
          <BookButton
            what={`a ${t.name} ${kind} session`}
            className={`btn mt-auto w-full ${t.id === "senior" ? "btn-light" : "btn-ink"}`}
          >
            Book
          </BookButton>
        </Card>
      ))}
    </div>
  );
}

export function Pricing() {
  const [tab, setTab] = useState<TabId>("group");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tabs.find((t) => t.id === tab)!;

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="screen section bg-cream">
      <div className="wrap flex flex-col gap-6 lg:gap-7">
        <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 id="pricing-title" className="display h-section">
              Pricing
            </h2>
            <p className="lead mt-4 max-w-xl text-ink/70">
              Class passes and private sessions with STOTT PILATES® certified instructors.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Pricing options"
            className="grid grid-cols-2 gap-1 rounded-[1.5rem] bg-sand p-1 sm:flex sm:self-start sm:rounded-full lg:self-auto"
          >
            {tabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="pricing-panel"
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className="relative min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 text-[0.875rem] font-semibold uppercase tracking-[0.08em] sm:px-5 sm:tracking-[0.12em]"
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="pricing-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className={`relative transition-colors duration-300 ${tab === t.id ? "text-cream" : "text-ink/75"}`}>
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid flex-1 gap-1 lg:grid-cols-12">
          <div className="tile relative hidden min-h-[20rem] overflow-hidden lg:col-span-4 lg:block xl:col-span-3">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.photo}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={current.photo} alt={current.alt} fill sizes="25vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <Link
              href={current.link[0]}
              className="absolute inset-x-4 bottom-4 flex min-h-11 items-center justify-between rounded-full bg-cream/92 px-5 text-[0.875rem] font-semibold uppercase tracking-[0.12em] backdrop-blur transition-colors hover:bg-cream"
            >
              {current.link[1]} <span aria-hidden>→</span>
            </Link>
          </div>

          <div id="pricing-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="lg:col-span-8 xl:col-span-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full [&>div]:h-full"
              >
                <Panel tab={tab} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
