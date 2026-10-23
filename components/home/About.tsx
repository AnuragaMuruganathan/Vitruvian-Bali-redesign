import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookButton } from "../Booking";
import { ParallaxImage } from "../ParallaxImage";
import { Reveal } from "../Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="screen section bg-cream">
      <div className="wrap">
        <div className="grid flex-1 gap-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          <Reveal className="flex flex-col justify-between gap-8 pb-4 sm:col-span-2 sm:pb-6 lg:col-span-5 lg:row-span-2 lg:pb-0 lg:pr-10">
            <div>
              <h2 id="about-title" className="display h-section">
                Every move matters,{" "}
                <span className="text-accent-deep">every goal achieved</span>
              </h2>
              <p className="lead mt-6 max-w-lg text-ink/75">
                Burn, strength, flow and classical sessions, guided by STOTT PILATES® certified instructors to sweat,
                sculpt, tone and stretch safely.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/schedule" className="btn btn-ink">
                  Class schedule
                </Link>
                <BookButton className="btn btn-line">Book a class</BookButton>
              </div>
            </div>
            <figure className="flex flex-col gap-2">
              <Image
                src="/media/brand/partnership-logos.png"
                alt="STOTT PILATES® Academy and Vitruvian Bali"
                width={704}
                height={90}
                className="h-auto w-full max-w-[22rem]"
              />
              <figcaption className="label text-[0.8125rem] text-ink/70">Official academy partner</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="relative min-h-[26rem] sm:row-span-2 lg:col-span-4 lg:min-h-0">
            <ParallaxImage
              src="/media/studio/reformer-row.jpg"
              alt="A full reformer class at Vitruvian Bali, rows of Merrithew reformers by tall windows"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              position="center 40%"
              className="tile absolute inset-0"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-2 text-[0.875rem] font-semibold uppercase tracking-[0.14em] backdrop-blur">
              Merrithew® equipment
            </span>
          </Reveal>

          <Reveal delay={0.2} className="tile flex min-h-[13rem] flex-col justify-between bg-ink p-6 text-cream lg:col-span-3 lg:min-h-0 lg:p-7">
            <p className="display text-[clamp(3.5rem,6vw,5.5rem)]">3–5</p>
            <p className="lead text-cream/80">people per class, so every rep gets an eye on it.</p>
          </Reveal>

          <Reveal delay={0.3} className="lg:col-span-3">
            <Link
              href="#contact"
              className="tile group flex h-full min-h-[13rem] flex-col justify-between bg-mint p-6 transition-colors duration-500 hover:bg-[#9be2d7] lg:p-7"
            >
              <span className="flex items-start justify-between">
                <span className="display text-[clamp(3.5rem,6vw,5.5rem)]">2</span>
                <ArrowUpRight className="size-7 transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="lead">
                studios in Bali
                <span className="mt-1 block text-[0.95rem] font-semibold uppercase tracking-[0.14em]">Sanur · Gatot Subroto</span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
