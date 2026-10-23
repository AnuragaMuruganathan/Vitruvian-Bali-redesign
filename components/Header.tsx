"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, studios } from "@/data/site";
import { Logo } from "./Logo";
import { BookButton } from "./Booking";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { waLink } from "@/lib/whatsapp";

const sectionIds = ["classes", "pricing", "contact"];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((prev) => (prev === id ? null : prev));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      // The menu is a sibling of the header (a backdrop-filter on the header would trap its fixed position),
      // so trap focus across both.
      const focusables = [headerRef.current, document.getElementById("mobile-menu")]
        .flatMap((el) => (el ? [...el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")] : []))
        .filter((el) => el.checkVisibility());
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1120 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const transparent = isHome && !scrolled && !open;

  const isActive = (href: string) => {
    if (href.startsWith("/#") || href.startsWith("#")) {
      return isHome && activeSection === href.split("#")[1];
    }
    return pathname.startsWith(href);
  };

  return (
    <>
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ease-out-soft ${
        transparent
          ? "bg-transparent text-cream"
          : "bg-cream/92 text-ink shadow-[0_1px_0_rgba(35,58,66,0.1)] backdrop-blur-xl"
      }`}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo light={transparent} preload />

        <nav aria-label="Main" className="hidden items-center gap-1 nav:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="relative px-3 py-2 text-[0.9rem] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-100 xl:px-4"
                style={{ opacity: active ? 1 : 0.78 }}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-accent xl:inset-x-4"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <BookButton
            className={`btn hidden min-h-11 sm:inline-flex ${transparent ? "btn-light" : "btn-ink"}`}
          >
            Book
          </BookButton>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-ink/8 nav:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto overscroll-contain bg-cream text-ink nav:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex min-h-full flex-col py-6">
              <ul className="flex-1">
                {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-ink/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-3.5 text-[1.75rem] font-medium uppercase tracking-[0.06em]"
                    >
                      {item.label}
                      <span aria-hidden className="text-accent">
                        →
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <BookButton className="btn btn-ink mt-6 w-full sm:hidden">
                <WhatsAppIcon className="size-5" /> Book a class
              </BookButton>
              <div className="mt-6 grid gap-1 sm:grid-cols-2">
                {(Object.keys(studios) as (keyof typeof studios)[]).map((id) => (
                  <div key={id} className="flex items-center justify-between rounded-2xl bg-sand px-4 py-3">
                    <span className="text-[1.05rem] font-medium uppercase tracking-[0.08em]">{studios[id].short}</span>
                    <span className="flex gap-1">
                      <a
                        href={waLink(id, "Hi Vitruvian Bali!")}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${studios[id].name}`}
                        className="grid size-11 place-items-center rounded-full hover:bg-cream"
                      >
                        <WhatsAppIcon className="size-5" />
                      </a>
                      <a
                        href={studios[id].instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Instagram ${studios[id].handle}`}
                        className="grid size-11 place-items-center rounded-full hover:bg-cream"
                      >
                        <InstagramIcon className="size-5" />
                      </a>
                    </span>
                  </div>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
