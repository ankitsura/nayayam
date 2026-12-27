import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { FIRM } from "@/data/firm";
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
    "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, constitutional law, general corporate, corporate compliance, company law, IPR, service law, labor law, real estate law and consumer disputes.",
  openGraph: {
    title: "Nayayam | Legal Practice in Chandigarh, India",
    description:
      "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, corporate advisory, legal research and statutory representation.",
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
        {children}
      </body>
    </html>
  );
}
