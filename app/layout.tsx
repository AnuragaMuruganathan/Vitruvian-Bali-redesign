import type { Metadata, Viewport } from "next";
import { EB_Garamond } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  style: ["normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vitruvianbali.com"),
  title: {
    default: "Vitruvian Bali · The Best Pilates & Rehab Studio in Bali",
    template: "%s · Vitruvian Bali",
  },
  description:
    "STOTT PILATES® reformer classes, private sessions and instructor training in Sanur and Gatot Subroto, Bali. Book on WhatsApp.",
  openGraph: {
    type: "website",
    siteName: "Vitruvian Bali",
    images: [{ url: "/media/og.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#233a42",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={garamond.variable}>
      <body>
        {/* Without JavaScript the reveal animations never run, so show their content as-is. */}
        <noscript dangerouslySetInnerHTML={{ __html: "<style>[data-reveal]{opacity:1!important;transform:none!important}</style>" }} />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
