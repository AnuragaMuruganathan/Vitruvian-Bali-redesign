import Image from "next/image";
import Link from "next/link";

export function Logo({
  light = false,
  preload = false,
  className = "",
}: {
  light?: boolean;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" aria-label="Vitruvian Bali, home" className={`group flex items-center gap-3 ${className}`}>
      <Image
        src={light ? "/media/brand/emblem-light.png" : "/media/brand/emblem.png"}
        alt=""
        width={37}
        height={40}
        className="h-9 w-auto transition-transform duration-500 ease-out-soft group-hover:-rotate-6 lg:h-10"
        preload={preload}
      />
      <span className="flex flex-col leading-none">
        <span className="text-[1.15rem] font-medium tracking-[0.14em] lg:text-[1.3rem]">VITRUVIAN BALI</span>
        <span className="mt-1 hidden text-[0.75rem] font-semibold tracking-[0.14em] opacity-75 sm:block">
          PILATES &amp; INTEGRATED MOVEMENT
        </span>
      </span>
    </Link>
  );
}
