import { cn, widgetHoverMotion } from "@/lib/cn";
import { deepDives } from "./pulseDemo";

export function PulseDeepDives() {
  return (
    <section className="mt-6 lg:mt-10" aria-labelledby="pulse-deep-dives-heading">
      <div className="flex items-start justify-between gap-3">
        <h2
          id="pulse-deep-dives-heading"
          className="text-[15px] font-semibold tracking-tight text-white lg:text-lg"
        >
          Industry deep dives
        </h2>
        <a
          href="#"
          className="shrink-0 text-[12px] font-semibold text-mixr-accent transition hover:brightness-110 lg:text-[13px]"
        >
          See all
        </a>
      </div>

      <ul className="mt-3 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:mt-4 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {deepDives.map((item) => (
          <li key={item.id} className="w-[72%] shrink-0 sm:w-[58%] lg:w-auto">
            <a
              href={item.href}
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-xl border border-mixr-border bg-mixr-surface lg:rounded-card",
                widgetHoverMotion
              )}
            >
              <div className="aspect-[16/9] overflow-hidden lg:aspect-[16/10]">
                <img
                  src={item.imageSrc}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-1 flex-col p-2.5 lg:p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-mixr-accent">
                  {item.category}
                </span>
                <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-white lg:mt-1.5">
                  {item.title}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
