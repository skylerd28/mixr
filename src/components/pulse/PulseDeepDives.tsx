import { cn, widgetHoverMotion } from "@/lib/cn";
import { deepDives } from "./pulseDemo";

export function PulseDeepDives() {
  return (
    <section className="mt-10" aria-labelledby="pulse-deep-dives-heading">
      <div className="flex items-start justify-between gap-3">
        <h2
          id="pulse-deep-dives-heading"
          className="text-[17px] font-semibold tracking-tight text-white sm:text-lg"
        >
          Industry deep dives
        </h2>
        <a
          href="#"
          className="shrink-0 text-[13px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          See all
        </a>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {deepDives.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-card border border-mixr-border bg-mixr-surface",
                widgetHoverMotion
              )}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.imageSrc}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-1 flex-col p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-mixr-accent">
                  {item.category}
                </span>
                <p className="mt-1.5 text-[13px] font-semibold leading-snug text-white">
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
