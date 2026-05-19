import { cn, widgetHoverMotion } from "@/lib/cn";
import { topHeadlines, topStory } from "./pulseDemo";

export function PulseHeroSection() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <a
        href={topStory.href}
        className={cn(
          "group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-card border border-mixr-border",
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
        <div className="relative p-4 sm:p-5">
          <span className="inline-block rounded bg-mixr-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {topStory.tag}
          </span>
          <h2 className="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
            {topStory.title}
          </h2>
          <p className="mt-2 line-clamp-2 max-w-2xl text-[13px] leading-relaxed text-neutral-200">
            {topStory.summary}
          </p>
          <p className="mt-2 text-[12px] font-medium text-mixr-accent">
            {topStory.source} · {topStory.ago}
          </p>
        </div>
      </a>

      <aside
        className={cn(
          "flex flex-col rounded-card border border-mixr-border bg-mixr-surface p-4",
          widgetHoverMotion
        )}
        aria-labelledby="pulse-headlines-heading"
      >
        <h2
          id="pulse-headlines-heading"
          className="text-[15px] font-semibold tracking-tight text-white"
        >
          Top headlines
        </h2>
        <ul className="mt-4 flex flex-1 flex-col gap-4">
          {topHeadlines.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="group flex gap-3">
                <img
                  src={item.iconSrc}
                  alt=""
                  className="h-11 w-11 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
                  width={44}
                  height={44}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium leading-snug text-white group-hover:text-mixr-accent">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] text-mixr-muted">{item.ago}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="mt-4 text-[12px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          View all headlines →
        </a>
      </aside>
    </div>
  );
}
