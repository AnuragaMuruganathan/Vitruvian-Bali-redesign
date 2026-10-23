import Link from "next/link";
import { courses } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { Carousel } from "../Carousel";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../Reveal";

export const trainingSlides = [
  { src: "/media/studio/hands-on.jpg", alt: "Instructor trainer correcting a student's form on the reformer" },
  { src: "/media/studio/training-1.jpg", alt: "Teacher training session with students on reformers" },
  { src: "/media/studio/training-2.jpg", alt: "Hands-on cueing during STOTT PILATES® instructor training" },
];

export const enquireHref = waLink("training", "Hi Vitruvian Bali! I'd like to know more about the STOTT PILATES® instructor courses.");

export function Training() {
  return (
    <section id="training" aria-labelledby="training-title" className="bg-cream py-8 lg:flex lg:min-h-[455px] lg:flex-col lg:justify-center lg:py-9">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="relative min-h-[18rem] lg:col-span-6 lg:min-h-0">
            <Carousel slides={trainingSlides} sizes="(min-width: 1024px) 50vw, 100vw" className="tile absolute inset-0" />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-6">
            <div>
              <h2 id="training-title" className="display text-[clamp(2rem,3vw,2.9rem)]">
                Become a <span className="text-accent-deep">certified</span> instructor
              </h2>
              <p className="mt-3 max-w-xl leading-snug text-ink/75">
                Official STOTT PILATES® Academy Partner. Train with Instructor Trainers on Merrithew® equipment.
              </p>
            </div>

            <ol className="border-t border-ink/12">
              {courses.map((c, i) => (
                <li key={c.code} className="grid grid-cols-[4.5rem_1fr] items-center gap-4 border-b border-ink/12 py-2 sm:grid-cols-[5rem_1fr]">
                  <span className="display text-[clamp(1.4rem,1.7vw,1.65rem)] text-accent-deep">
                    {c.code}
                  </span>
                  <div>
                    <h3 className="text-[1rem] font-medium uppercase tracking-[0.06em]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {c.name}
                    </h3>
                    <p className="text-[0.9rem] leading-snug text-ink/70">{c.line}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-3">
              <a href={enquireHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                <WhatsAppIcon className="size-5" /> Enquire
              </a>
              <Link href="/stott-pilates-training" className="btn btn-line">
                Course details
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
