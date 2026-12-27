import Image from "next/image";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { OFFICIAL_ASSET_PATHS, resolvePublicAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant: "navbar" | "hero" | "footer";
  theme?: "light" | "dark";
  className?: string;
  logoOriginalUrl?: string;
  logoTransparentUrl?: string;
  firmName?: string;
  tagline?: string;
}

/**
 * Renders an uploaded Vercel Blob logo URL when assigned in the Admin Media
 * Manager, or a local file in /public/images/, or an explicit placeholder frame.
 */
export function BrandLogo({
  variant,
  theme = "dark",
  className,
  logoOriginalUrl,
  logoTransparentUrl,
  firmName = FIRM.name,
  tagline = FIRM.tagline,
}: BrandLogoProps) {
  const localTransparent = resolvePublicAsset(
    OFFICIAL_ASSET_PATHS.logoTransparent
  );
  const localOriginal = resolvePublicAsset(OFFICIAL_ASSET_PATHS.logoOriginal);

  const chosenAsset =
    theme === "light"
      ? logoTransparentUrl?.trim() ||
        logoOriginalUrl?.trim() ||
        localTransparent ||
        localOriginal
      : logoOriginalUrl?.trim() ||
        logoTransparentUrl?.trim() ||
        localOriginal ||
        localTransparent;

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
          alt={`${firmName} — ${tagline}`}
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
            {firmName}
          </span>
        </div>
        <span
          className={cn(
            "mt-1 text-[9px] font-medium uppercase tracking-[0.26em]",
            theme === "dark" ? "text-gold" : "text-gold-accessible"
          )}
        >
          {tagline}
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
        {firmName}
      </span>
      <span
        className={cn(
          "mt-1 text-[10px] font-medium uppercase tracking-[0.26em]",
          theme === "dark" ? "text-gold" : "text-gold-accessible"
        )}
      >
        {tagline}
      </span>
      <span
        className={cn(
          "mt-3 text-[10px] font-mono tracking-wide",
          theme === "dark" ? "text-ivory/60" : "text-muted"
        )}
      >
        [Logo Placeholder · Upload via Admin Media Manager or /public/images/]
      </span>
    </div>
  );
}

interface FounderPortraitProps {
  className?: string;
  priority?: boolean;
  portraitUrl?: string;
  founderName?: string;
  founderRole?: string;
  founderDesignation?: string;
  firmName?: string;
  location?: string;
}

/**
 * Renders the uploaded portrait URL from CMS/Vercel Blob or /public/images/saksham-kaushik.webp,
 * or an explicit editorial placeholder frame.
 */
export function FounderPortrait({
  className,
  priority = false,
  portraitUrl,
  founderName = FOUNDER.name,
  founderRole = FOUNDER.roleTitle,
  founderDesignation = FOUNDER.designation,
  firmName = FIRM.name,
  location = FIRM.headquarters,
}: FounderPortraitProps) {
  const localPortrait = resolvePublicAsset(
    OFFICIAL_ASSET_PATHS.founderPortrait
  );
  const resolvedSrc = portraitUrl?.trim() || localPortrait;

  if (resolvedSrc) {
    return (
      <div
        className={cn(
          "relative aspect-[4/5] w-full overflow-hidden border border-gold/30 bg-navy",
          className
        )}
      >
        <Image
          src={resolvedSrc}
          alt={`${founderName}, ${founderRole}`}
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
      aria-label={`Portrait placeholder for ${founderName}, ${founderRole}`}
    >
      <div
        className="pointer-events-none absolute inset-4 border border-gold/20"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-gold">
        <span>Founder Portrait</span>
        <span>{founderDesignation}</span>
      </div>

      <div className="relative z-10 my-auto text-center px-3">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-gold/40 bg-navy-elevated">
          <span className="font-serif text-2xl text-gold">SK</span>
        </div>
        <p className="font-serif text-2xl text-ivory tracking-wide">
          {founderName}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold">
          {founderRole}
        </p>
        <div className="mx-auto mt-6 max-w-[260px] border border-dashed border-gold/35 bg-navy-elevated/70 px-3 py-2.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/85">
            Authentic Photograph Pending
          </p>
          <p className="mt-1 font-mono text-[10px] text-ivory/65 break-all">
            Upload in /admin Media Manager
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-gold/20 pt-3 text-[10px] uppercase tracking-[0.18em] text-ivory/60">
        <span>{firmName}</span>
        <span>{location}</span>
      </div>
    </div>
  );
}
