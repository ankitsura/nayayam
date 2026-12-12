import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 mb-4",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.22em]",
            isDark ? "text-gold" : "text-gold-accessible"
          )}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.14] tracking-[-0.01em]",
          isDark ? "text-ivory" : "text-navy"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-[1.0625rem] leading-[1.75]",
            isDark ? "text-ivory/75" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
