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
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-tight text-white lg:text-lg">
          {title}
        </h2>
        {description ? (
          <p className="mt-0.5 hidden text-[13px] leading-relaxed text-mixr-muted lg:block">
            {description}
          </p>
        ) : null}
      </div>
      <a
        href={seeAllHref}
        className="hidden shrink-0 text-[13px] font-semibold text-mixr-accent transition hover:brightness-110 lg:inline"
      >
        See all
      </a>
    </div>
  );
}
