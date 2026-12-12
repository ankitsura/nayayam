import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { FIRM } from "@/data/firm";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Footer } from "@/components/footer/Footer";
import { BrandLogo } from "@/components/shared/OfficialAssetFrame";
import { BciDisclaimerModal } from "@/components/shared/BciDisclaimerModal";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(FIRM.website),
  title: {
    default: "Nayayam | Legal Practice in Chandigarh, India",
    template: "%s",
  },
  description:
    "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, legal research and advisory work before the Supreme Court of India and Punjab and Haryana High Court.",
  keywords: [
    "Nayayam",
    "Legal practice in Chandigarh",
    "Advocate Saksham Kaushik",
    "Punjab and Haryana High Court",
    "Supreme Court of India",
    "Constitutional litigation",
    "Civil litigation",
    "Government tenders",
    "Land and property disputes",
    "Public authority matters",
  ],
  openGraph: {
    title: "Nayayam | Legal Practice in Chandigarh, India",
    description:
      "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, legal research and advisory work before the Supreme Court of India and Punjab and Haryana High Court.",
    url: FIRM.website,
    siteName: `${FIRM.name} — ${FIRM.tagline}`,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-navy focus:text-ivory focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <SiteHeader logo={<BrandLogo variant="navbar" theme="dark" />} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer logo={<BrandLogo variant="footer" theme="dark" />} />

        <BciDisclaimerModal />
      </body>
    </html>
  );
}
