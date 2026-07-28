import { cn, widgetHoverMotion } from "@/lib/cn";
import { editorsPicks } from "./pulseDemo";

export function PulseEditorsPicks() {
  return (
    <section className="mt-6 lg:mt-10" aria-labelledby="pulse-editors-heading">
      <div className="flex items-start justify-between gap-3">
        <h2
          id="pulse-editors-heading"
          className="text-[15px] font-semibold tracking-tight text-white lg:text-lg"
        >
          Editor&apos;s picks
        </h2>
        <a
          href="#"
          className="shrink-0 text-[12px] font-semibold text-mixr-accent transition hover:brightness-110 lg:text-[13px]"
        >
          See all
        </a>
      </div>

      <ul className="mt-2 flex flex-col lg:mt-4 lg:gap-2">
        {editorsPicks.map((item, index) => (
          <li
            key={item.id}
            className={cn(index > 0 && "border-t border-mixr-border lg:border-0")}
          >
            <a
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 py-3 transition lg:gap-3 lg:rounded-card lg:border lg:border-mixr-border lg:bg-mixr-surface lg:px-3 lg:py-2.5",
                widgetHoverMotion
              )}
            >
              <img
                src={item.iconSrc}
                alt=""
                className="h-9 w-9 shrink-0 rounded-md object-cover ring-1 ring-inset ring-white/10 lg:h-12 lg:w-12"
                width={36}
                height={36}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold leading-snug text-white group-hover:text-mixr-accent lg:text-[13px]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-mixr-muted lg:text-[11px]">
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
