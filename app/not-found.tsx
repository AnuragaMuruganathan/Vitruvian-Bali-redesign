import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        title={
          <>
            Page <span className="text-accent-deep">not found</span>
          </>
        }
        line="This page doesn’t exist or has moved. Let’s get you back on the reformer."
        actions={
          <>
            <Link href="/" className="btn btn-ink">
              Home
            </Link>
            <Link href="/schedule" className="btn btn-line">
              Class schedule
            </Link>
          </>
        }
      />
      <div className="bg-cream pb-[var(--pad-y)]" />
    </>
  );
}
