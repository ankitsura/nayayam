import type { ReactNode } from "react";
import { getAllPracticeAreas, getSiteContent } from "@/lib/cms";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Footer } from "@/components/footer/Footer";
import { BrandLogo } from "@/components/shared/OfficialAssetFrame";
import { BciDisclaimerModal } from "@/components/shared/BciDisclaimerModal";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [site, practiceAreas] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
  ]);

  const { firm, media } = site;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-navy focus:text-ivory focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to main content
      </a>

      <SiteHeader
        logo={
          <BrandLogo
            variant="navbar"
            theme="dark"
            logoOriginalUrl={media.logoOriginalUrl}
            logoTransparentUrl={media.logoTransparentUrl}
            monogramUrl={media.monogramUrl}
            firmName={firm.name}
            tagline={firm.tagline}
          />
        }
        firmName={firm.name}
        tagline={firm.tagline}
        headquarters={firm.headquarters}
        officeFull={firm.officeAddress.full}
        phoneDisplay={firm.contact.phoneDisplay}
        phoneHref={firm.contact.phoneHref}
        email={firm.contact.email}
        emailHref={firm.contact.emailHref}
        navigation={firm.navigation}
        practiceAreas={practiceAreas.map((p) => ({
          slug: p.slug,
          index: p.index,
          title: p.title,
        }))}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer
        logo={
          <BrandLogo
            variant="footer"
            theme="dark"
            logoOriginalUrl={media.logoOriginalUrl}
            logoTransparentUrl={media.logoTransparentUrl}
            monogramUrl={media.monogramUrl}
            firmName={firm.name}
            tagline={firm.tagline}
          />
        }
        firm={firm}
        practiceAreas={practiceAreas}
      />

      <BciDisclaimerModal paragraphs={firm.disclaimerParagraphs} />
    </>
  );
}
