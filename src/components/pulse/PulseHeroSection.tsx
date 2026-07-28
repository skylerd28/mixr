import { cn, widgetHoverMotion } from "@/lib/cn";
import { topHeadlines, topStory } from "./pulseDemo";

export function PulseHeroSection() {
  return (
    <div className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-4">
      <a
        href={topStory.href}
        className={cn(
          "group relative flex min-h-[11rem] flex-col justify-end overflow-hidden rounded-xl lg:min-h-[220px] lg:rounded-card lg:border lg:border-mixr-border",
          widgetHoverMotion
        )}
      >
        <img
          src={topStory.imageSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-mixr-accent/10 mix-blend-multiply" aria-hidden />
        <div className="relative p-3.5 sm:p-5">
          <span className="inline-block rounded bg-mixr-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {topStory.tag}
          </span>
          <h2 className="mt-1.5 text-[15px] font-semibold leading-snug text-white sm:text-xl lg:mt-2 lg:text-lg">
            {topStory.title}
          </h2>
          <p className="mt-2 hidden max-w-2xl text-[13px] leading-relaxed text-neutral-200 line-clamp-2 lg:block">
            {topStory.summary}
          </p>
          <p className="mt-1.5 text-[11px] font-medium text-mixr-accent lg:mt-2 lg:text-[12px]">
            {topStory.source} · {topStory.ago}
          </p>
        </div>
      </a>

      <aside
        className={cn(
          "lg:flex lg:flex-col lg:rounded-card lg:border lg:border-mixr-border lg:bg-mixr-surface lg:p-4",
          widgetHoverMotion
        )}
        aria-labelledby="pulse-headlines-heading"
      >
        <h2
          id="pulse-headlines-heading"
          className="mb-0 hidden text-[15px] font-semibold tracking-tight text-white lg:block"
        >
          Top headlines
        </h2>
        <ul className="flex flex-col lg:mt-4 lg:gap-4">
          {topHeadlines.map((item, index) => (
            <li
              key={item.id}
              className={cn(
                index > 0 && "border-t border-mixr-border lg:border-0",
                "py-3 lg:py-0"
              )}
            >
              <a href={item.href} className="group flex gap-2.5 lg:gap-3">
                <img
                  src={item.iconSrc}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10 lg:h-11 lg:w-11"
                  width={36}
                  height={36}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium leading-snug text-white group-hover:text-mixr-accent lg:text-[13px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-mixr-muted lg:mt-1 lg:text-[11px]">
                    {item.ago}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="mt-2 hidden text-[12px] font-semibold text-mixr-accent transition hover:brightness-110 lg:inline-block lg:mt-4"
        >
          View all headlines →
        </a>
      </aside>
    </div>
  );
}
