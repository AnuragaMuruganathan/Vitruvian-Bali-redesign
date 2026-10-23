import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { contactEmail, nav, studios, type StudioId } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { BookButton } from "./Booking";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

const ids = Object.keys(studios) as StudioId[];

const linkCls =
  "text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-cream/75 transition-colors hover:text-cream";

/** Studios + contact + site footer. Rendered on every page so "#contact" always resolves. */
export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-cream">
      <div className="wrap grid gap-6 py-8 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-5">
        <Reveal className="lg:col-span-4">
          <h2 className="display text-[clamp(1.85rem,2.6vw,2.5rem)]">
            Visit <span className="text-mint">us</span>
          </h2>
          <p className="mt-2 text-cream/75">Two studios in Denpasar. Message us on WhatsApp.</p>
          <BookButton className="btn btn-light mt-4">
            <WhatsAppIcon className="size-5" /> Book on WhatsApp
          </BookButton>
        </Reveal>

        <div className="grid gap-1 sm:grid-cols-2 lg:col-span-8">
          {ids.map((id, i) => {
            const s = studios[id];
            return (
              <Reveal
                key={id}
                delay={0.1 * i}
                className="tile flex flex-col gap-2.5 border border-cream/15 px-4 py-3 transition-colors duration-500 hover:border-cream/35"
              >
                <div>
                  <h3 className="h-card text-[clamp(1.1rem,1.3vw,1.3rem)]">{s.name}</h3>
                  <p className="mt-1 flex gap-2 text-[0.9rem] leading-snug text-cream/75">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                    {s.address}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href={waLink(id, "Hi Vitruvian Bali!")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 flex-1 items-center justify-between gap-2 rounded-full bg-cream/8 px-4 transition-colors hover:bg-mint hover:text-ink"
                  >
                    <span className="flex items-center gap-2.5 whitespace-nowrap">
                      <WhatsAppIcon className="size-5" /> {s.phoneLabel}
                    </span>
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a
                    href={s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name} on Google Maps`}
                    title="Maps"
                    className="flex size-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-cream"
                  >
                    <MapPin className="size-4" aria-hidden />
                  </a>
                  <a
                    href={s.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${s.handle}`}
                    title="Instagram"
                    className="flex size-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-cream"
                  >
                    <InstagramIcon className="size-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="wrap flex flex-col gap-3 py-4 lg:flex-row lg:py-2.5 lg:items-center lg:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {nav.slice(0, -1).map((item) => (
              <Link key={item.href} href={item.href} className={linkCls}>
                {item.label}
              </Link>
            ))}
            <Link href="/privacy-policy" className={linkCls}>
              Policy
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem]">
            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-2 text-cream/80 transition-colors hover:text-cream"
            >
              <Mail className="size-3.5 text-mint" aria-hidden /> {contactEmail}
            </a>
            <p className="text-cream/60">© 2026 Vitruvian Bali</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
