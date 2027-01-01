import Image from "next/image";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { resolveOfficialAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant: "navbar" | "hero" | "footer";
  theme?: "light" | "dark";
  className?: string;
  logoOriginalUrl?: string;
  logoTransparentUrl?: string;
  monogramUrl?: string;
  firmName?: string;
  tagline?: string;
}

const WATERMARK_CORNER_CLIP =
  "polygon(0% 0%, 100% 0%, 100% 89%, 86% 89%, 86% 100%, 0% 100%)";

/**
 * Renders the authentic uploaded NAYAYAM logo or monogram cleanly across
 * navbar, hero, and footer placements with proper proportions.
 */
export function BrandLogo({
  variant,
  theme = "dark",
  className,
  logoOriginalUrl,
  logoTransparentUrl,
  monogramUrl,
  firmName = FIRM.name,
  tagline = FIRM.tagline,
}: BrandLogoProps) {
  const localTransparent = resolveOfficialAsset("logoTransparent");
  const localOriginal = resolveOfficialAsset("logoOriginal");
  const localMonogram = resolveOfficialAsset("monogram");

  const chosenAsset =
    theme === "light"
      ? logoTransparentUrl?.trim() ||
        localTransparent ||
        logoOriginalUrl?.trim() ||
        localOriginal
      : logoOriginalUrl?.trim() ||
        localOriginal ||
        logoTransparentUrl?.trim() ||
        localTransparent;

  const chosenMonogram = monogramUrl?.trim() || localMonogram;

  if (variant === "navbar") {
    return (
      <div className={cn("inline-flex items-center gap-3.5", className)}>
        {chosenMonogram ? (
          <div className="relative h-11 w-9 shrink-0">
            <Image
              src={chosenMonogram}
              alt={`${firmName} Monogram`}
              fill
              sizes="44px"
              className="object-contain"
              priority
            />
          </div>
        ) : chosenAsset ? (
          <div
            className="relative h-12 w-11 shrink-0 overflow-hidden"
            aria-hidden="true"
          >
            <Image
              src={chosenAsset}
              alt=""
              width={78}
              height={78}
              className="absolute left-1/2 -translate-x-1/2 -top-[5px] h-[78px] w-[78px] max-w-none object-contain"
              priority
            />
          </div>
        ) : null}

        <div className="inline-flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-xl sm:text-2xl font-semibold tracking-[0.2em]",
              theme === "dark" ? "text-ivory" : "text-navy"
            )}
          >
            {firmName}
          </span>
          <span
            className={cn(
              "mt-1.5 text-[9px] font-medium uppercase tracking-[0.26em]",
              theme === "dark" ? "text-gold" : "text-gold-accessible"
            )}
          >
            {tagline}
          </span>
        </div>
      </div>
    );
  }

  if (chosenAsset) {
    const dimensions =
      variant === "hero"
        ? {
            width: 340,
            height: 340,
            cls: "h-44 w-44 sm:h-40 sm:w-40 md:h-52 md:w-52 lg:h-72 lg:w-72",
          }
        : {
            width: 200,
            height: 200,
            cls: "h-36 w-36 sm:h-40 sm:w-40",
          };
    const isLocalStaticAsset = chosenAsset.startsWith("/images/");

    return (
      <div className={cn("inline-flex items-center justify-center", className)}>
        <Image
          src={chosenAsset}
          alt={`${firmName} — ${tagline}`}
          width={dimensions.width}
          height={dimensions.height}
          style={
            isLocalStaticAsset ? undefined : { clipPath: WATERMARK_CORNER_CLIP }
          }
          className={cn("object-contain", dimensions.cls)}
          priority={variant === "hero"}
        />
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
  const localPortrait = resolveOfficialAsset("founderPortrait");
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
