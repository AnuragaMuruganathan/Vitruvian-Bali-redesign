import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { classes, classPhotos, groupClass } from "@/data/site";
import { BookButton } from "../Booking";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../Reveal";

export function Classes() {
  return (
    <section id="classes" aria-labelledby="classes-title" className="screen section bg-ink text-cream">
      <div className="wrap flex flex-col gap-6 lg:gap-7">
        <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 id="classes-title" className="display h-section">
            Our <span className="text-mint">classes</span>
          </h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="lead text-cream/75">
              Reformer group classes · {groupClass.duration} · {groupClass.size}
            </p>
            <Link href="/schedule" className="btn btn-line text-cream">
              Full schedule
            </Link>
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="grid flex-1 grid-cols-2 gap-1 lg:grid-cols-4 lg:grid-rows-3"
        >
          {classes.map((c, i) => (
            <BookButton
              key={c.name}
              what={`a ${c.name} class`}
              className="group relative isolate flex min-h-[9rem] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl bg-cream/[0.06] p-4 text-left transition-colors duration-500 hover:bg-cream/[0.1] sm:p-5 lg:min-h-0 lg:p-6"
            >
              <Image
                src={classPhotos[i]}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="-z-10 scale-105 object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out-soft group-hover:scale-100 group-hover:opacity-30"
              />
              <ArrowUpRight
                className="absolute right-4 top-4 size-5 text-cream/60 transition-[transform,opacity,color] duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint lg:right-6 lg:top-6 lg:opacity-0 lg:group-hover:opacity-100"
                aria-hidden
              />
              <span className="block">
                <span className="h-card block pr-6 max-sm:text-[1.15rem]">{c.name}</span>
                <span className="mt-2 block text-[0.9rem] leading-snug text-cream/70 sm:line-clamp-2 sm:text-[1rem]">{c.line}</span>
              </span>
            </BookButton>
          ))}

          <div className="col-span-2 flex min-h-[7.5rem] flex-col justify-between gap-4 rounded-2xl bg-mint p-5 text-ink sm:flex-row sm:items-center lg:min-h-0 lg:p-6">
            <p className="display text-[clamp(2rem,3vw,2.75rem)]">
              <span className="mr-1 align-top text-[0.95rem] tracking-[0.12em]">IDR</span>
              {groupClass.price}
              <span className="ml-1 text-[1rem] font-normal normal-case tracking-normal">/ class</span>
            </p>
            <BookButton what="a group class" className="btn btn-ink w-full sm:w-auto">
              <WhatsAppIcon className="size-5" /> Book a class
            </BookButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
