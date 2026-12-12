import Image from "next/image";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { OFFICIAL_ASSET_PATHS, resolvePublicAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant: "navbar" | "hero" | "footer";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Renders the authentic uploaded NAYAYAM logo when present in /public/images/.
 * When absent, displays a clearly identified placeholder frame (never substituting
 * a generic emblem) preserving the official name and tagline.
 */
export function BrandLogo({
  variant,
  theme = "dark",
  className,
}: BrandLogoProps) {
  const transparentLogo = resolvePublicAsset(
    OFFICIAL_ASSET_PATHS.logoTransparent
  );
  const originalLogo = resolvePublicAsset(OFFICIAL_ASSET_PATHS.logoOriginal);
  const chosenAsset =
    theme === "light"
      ? transparentLogo ?? originalLogo
      : originalLogo ?? transparentLogo;

  if (chosenAsset) {
    const dimensions =
      variant === "navbar"
        ? { width: 156, height: 44, cls: "h-10 w-auto" }
        : variant === "hero"
          ? { width: 220, height: 110, cls: "h-24 sm:h-28 w-auto" }
          : { width: 180, height: 80, cls: "h-16 w-auto" };

    return (
      <div className={cn("inline-flex items-center", className)}>
        <Image
          src={chosenAsset}
          alt={`${FIRM.name} — ${FIRM.tagline}`}
          width={dimensions.width}
          height={dimensions.height}
          className={cn("object-contain", dimensions.cls)}
          priority={variant !== "footer"}
        />
      </div>
    );
  }

  if (variant === "navbar") {
    return (
      <div className={cn("inline-flex flex-col leading-none", className)}>
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em]",
              theme === "dark" ? "text-ivory" : "text-navy"
            )}
          >
            {FIRM.name}
          </span>
          <span
            className={cn(
              "hidden xl:inline-block text-[9px] uppercase tracking-[0.14em] px-1.5 py-0.5 border",
              theme === "dark"
                ? "border-gold/35 text-gold/80"
                : "border-navy/20 text-muted"
            )}
            title="Awaiting /public/images/nayayam-logo-transparent.webp"
          >
            Logo Asset Pending
          </span>
        </div>
        <span
          className={cn(
            "mt-1 text-[9px] font-medium uppercase tracking-[0.26em]",
            theme === "dark" ? "text-gold" : "text-gold-accessible"
          )}
        >
          {FIRM.tagline}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex flex-col items-start border border-dashed px-5 py-4",
        theme === "dark"
          ? "border-gold/45 bg-navy-elevated/60 text-ivory"
          : "border-navy/25 bg-ivory-deep/70 text-navy",
        className
      )}
    >
      <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.2em]">
        {FIRM.name}
      </span>
      <span
        className={cn(
          "mt-1 text-[10px] font-medium uppercase tracking-[0.26em]",
          theme === "dark" ? "text-gold" : "text-gold-accessible"
        )}
      >
        {FIRM.tagline}
      </span>
      <span
        className={cn(
          "mt-3 text-[10px] font-mono tracking-wide",
          theme === "dark" ? "text-ivory/60" : "text-muted"
        )}
      >
        [Official Logo Placeholder · Add{" "}
        {theme === "dark"
          ? "nayayam-logo-original.webp"
          : "nayayam-logo-transparent.webp"}{" "}
        to /public/images/]
      </span>
    </div>
  );
}

interface FounderPortraitProps {
  className?: string;
  priority?: boolean;
}

/**
 * Renders the authentic uploaded portrait of Advocate Saksham Kaushik when
 * /public/images/saksham-kaushik.webp exists, or an explicit editorial
 * placeholder frame without fabricating any AI or stock photograph.
 */
export function FounderPortrait({
  className,
  priority = false,
}: FounderPortraitProps) {
  const portraitSrc = resolvePublicAsset(OFFICIAL_ASSET_PATHS.founderPortrait);

  if (portraitSrc) {
    return (
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden border border-gold/30 bg-navy",
          className
        )}
      >
        <Image
          src={portraitSrc}
          alt={`${FOUNDER.name}, ${FOUNDER.roleTitle}`}
          fill
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-cover object-top"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden border border-gold/40 bg-navy p-8 flex flex-col justify-between text-ivory",
        className
      )}
      role="img"
      aria-label={`Portrait placeholder for ${FOUNDER.name}, ${FOUNDER.roleTitle}`}
    >
      {/* Subtle architectural frame lines */}
      <div
        className="pointer-events-none absolute inset-4 border border-gold/20"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-gold">
        <span>Founder Portrait</span>
        <span>{FOUNDER.enrolmentNumber}</span>
      </div>

      <div className="relative z-10 my-auto text-center px-3">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-gold/40 bg-navy-elevated">
          <span className="font-serif text-2xl text-gold">SK</span>
        </div>
        <p className="font-serif text-2xl text-ivory tracking-wide">
          {FOUNDER.name}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold">
          {FOUNDER.roleTitle}
        </p>
        <div className="mx-auto mt-6 max-w-[260px] border border-dashed border-gold/35 bg-navy-elevated/70 px-3 py-2.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/85">
            Authentic Photograph Pending
          </p>
          <p className="mt-1 font-mono text-[10px] text-ivory/65 break-all">
            /public/images/saksham-kaushik.webp
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-gold/20 pt-3 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
        <span>{FIRM.name}</span>
        <span>{FIRM.headquarters}</span>
      </div>
    </div>
  );
}
