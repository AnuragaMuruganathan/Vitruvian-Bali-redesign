import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/site";
import { Reveal } from "../Reveal";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="section bg-mint">
      <div className="wrap flex flex-col gap-6 lg:gap-7">
        <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 id="team-title" className="display h-section">
              Meet your instructors
            </h2>
            <p className="lead mt-4 max-w-xl text-ink/80">
              Every instructor is STOTT PILATES® certified. Choose your level, from Junior to Specialist.
            </p>
          </div>
          <Link href="/private-class" className="btn btn-ink self-start lg:self-auto">
            Book a private session
          </Link>
        </Reveal>

        <ul className="grid grid-cols-2 gap-1 md:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.name} className="group">
              <Reveal delay={0.08 * i} className="tile flex h-full flex-col overflow-hidden bg-cream">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#84d5ce]">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.level} instructor`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
                  <p className="label text-[0.8125rem] text-accent-deep">{m.level}</p>
                  <h3 className="text-[1.05rem] font-medium uppercase leading-tight tracking-[0.05em]">{m.name}</h3>
                  <p className="text-[0.9rem] leading-snug text-ink/70">{m.focus}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
