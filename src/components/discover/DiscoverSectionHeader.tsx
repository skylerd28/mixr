import { cn } from "@/lib/cn";

type DiscoverSectionHeaderProps = {
  title: string;
  description?: string;
  seeAllHref?: string;
  className?: string;
};

export function DiscoverSectionHeader({
  title,
  description,
  seeAllHref = "#",
  className,
}: DiscoverSectionHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold tracking-tight text-white sm:text-lg">
          {title}
        </h2>
        {description ? (
          <p className="mt-0.5 text-[13px] leading-relaxed text-mixr-muted">{description}</p>
        ) : null}
      </div>
      <a
        href={seeAllHref}
        className="shrink-0 pt-0.5 text-[13px] font-semibold text-mixr-accent transition hover:brightness-110"
      >
        See all
      </a>
    </div>
  );
}
