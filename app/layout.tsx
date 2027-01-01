import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { getSiteContent } from "@/lib/cms";
import { resolveSiteBaseOrigin } from "@/lib/seo";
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

export async function generateMetadata(): Promise<Metadata> {
  const { firm, founder } = await getSiteContent();
  const baseOrigin = resolveSiteBaseOrigin(firm.website);
  const brandLabel = firm.brandCase || firm.name;
  const location = firm.headquarters;
  const defaultTitle = [brandLabel, location ? `Legal Practice in ${location}` : ""]
    .filter(Boolean)
    .join(" | ");
  const description = [
    brandLabel && location ? `${brandLabel} is a legal practice in ${location}` : brandLabel,
    founder.name
      ? `founded by ${founder.designation || "Advocate"} ${founder.name}`
      : "",
    firm.heroSupportingText,
  ]
    .filter(Boolean)
    .join(" — ");

  return {
    metadataBase: new URL(baseOrigin),
    title: {
      default: defaultTitle || "Legal Practice",
      template: "%s",
    },
    description: description || firm.introBody,
    openGraph: {
      title: defaultTitle || "Legal Practice",
      description: description || firm.introBody,
      url: baseOrigin,
      ...(firm.name && firm.tagline
        ? { siteName: `${firm.name} — ${firm.tagline}` }
        : {}),
      locale: "en_IN",
      type: "website",
    },
  };
}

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
