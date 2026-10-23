"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { MapPin, X } from "lucide-react";
import { studios, type StudioId } from "@/data/site";
import { bookMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

const BookingContext = createContext<(what?: string) => void>(() => {});

/** Provides a single studio-picker dialog; any BookButton opens it. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [what, setWhat] = useState("a class");

  const open = useCallback((next = "a class") => {
    setWhat(next);
    ref.current?.showModal();
  }, []);

  const close = () => ref.current?.close();

  return (
    <BookingContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="booking-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[var(--radius)] bg-cream p-0 text-ink shadow-[0_40px_120px_-20px_rgba(26,44,51,0.55)] backdrop:bg-ink-deep/60 backdrop:backdrop-blur-sm open:animate-[dialog-in_350ms_var(--ease-out-soft)]"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h2 id="booking-title" className="display text-[2rem]">
                Choose your studio
              </h2>
              <p className="mt-2 text-ink/70">We’ll open WhatsApp to book {what}.</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-mr-2 -mt-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-sand"
            >
              <X className="size-5" />
            </button>
          </div>
          <ul className="mt-6 grid gap-1">
            {(Object.keys(studios) as StudioId[]).map((id) => (
              <li key={id} className="min-w-0">
                <a
                  href={waLink(id, bookMessage(what, id))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="group flex items-center gap-4 rounded-2xl border border-ink/12 p-4 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-ink">
                    <WhatsAppIcon className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.25rem] font-medium uppercase tracking-[0.06em]">{studios[id].name}</span>
                    <span className="mt-0.5 flex items-start gap-1.5 text-[0.95rem] leading-snug opacity-70">
                      <MapPin className="mt-1 size-3.5 shrink-0" aria-hidden />
                      <span>{studios[id].address}</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}

export function BookButton({
  what,
  className = "btn btn-ink",
  children,
}: {
  what?: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(BookingContext);
  return (
    <button type="button" onClick={() => open(what)} className={className}>
      {children}
    </button>
  );
}
