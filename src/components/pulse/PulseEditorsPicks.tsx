import { cn, widgetHoverMotion } from "@/lib/cn";
import { editorsPicks } from "./pulseDemo";

export function PulseEditorsPicks() {
  return (
    <section className="mt-10" aria-labelledby="pulse-editors-heading">
      <div className="flex items-start justify-between gap-3">
        <h2
          id="pulse-editors-heading"
          className="text-[17px] font-semibold tracking-tight text-white sm:text-lg"
        >
          Editor&apos;s picks
        </h2>
        <a
          href="#"
          className="shrink-0 text-[13px] font-semibold text-mixr-accent transition hover:brightness-110"
        >
          See all
        </a>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {editorsPicks.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-card border border-mixr-border bg-mixr-surface px-3 py-2.5 transition",
                widgetHoverMotion
              )}
            >
              <img
                src={item.iconSrc}
                alt=""
                className="h-12 w-12 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10"
                width={48}
                height={48}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold leading-snug text-white group-hover:text-mixr-accent">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-mixr-muted">
                  {item.source} · {item.ago}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
