import { BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { peopleToKnow } from "./discoverDemo";
import { DiscoverHorizontalRow } from "./DiscoverHorizontalRow";

export function DiscoverPeopleToKnow() {
  return (
    <DiscoverHorizontalRow>
      <div className="flex gap-2.5 lg:grid lg:grid-cols-2 lg:gap-3 xl:grid-cols-4">
        {peopleToKnow.map((person) => {
          const inner = (
            <>
              {"avatarSrc" in person && person.avatarSrc ? (
                <img
                  src={person.avatarSrc}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10 lg:h-14 lg:w-14"
                  width={56}
                  height={56}
                />
              ) : (
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-2 ring-white/10 lg:h-14 lg:w-14",
                    "accent" in person ? person.accent : ""
                  )}
                  aria-hidden
                >
                  {"initials" in person ? person.initials : ""}
                </div>
              )}
              <div className="mt-2 flex min-w-0 items-center justify-center gap-1 lg:mt-3">
                <p className="truncate text-[12px] font-semibold text-white lg:text-[13px]">
                  {person.name}
                </p>
                {person.verified ? (
                  <BadgeCheck
                    className="h-3 w-3 shrink-0 text-mixr-accent lg:h-3.5 lg:w-3.5"
                    aria-label="Verified"
                  />
                ) : null}
              </div>
              <p className="mt-0.5 truncate text-center text-[10px] text-mixr-muted lg:text-[11px]">
                {person.role}
              </p>
              <p className="mt-1 hidden text-center text-[10px] font-medium text-mixr-accent lg:block">
                {person.mutual}
              </p>
              <button
                type="button"
                className="mt-2 w-full rounded-lg bg-mixr-accent py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110 lg:mt-3 lg:py-2 lg:text-[12px]"
              >
                Connect
              </button>
            </>
          );

          const shell = cn(
            "flex w-[8.25rem] shrink-0 flex-col items-center rounded-xl border border-mixr-border bg-mixr-surface px-2.5 py-3 text-center lg:w-auto lg:rounded-card lg:px-3 lg:py-4",
            widgetHoverMotion,
            "profileHref" in person && person.profileHref
              ? "transition hover:border-white/15"
              : ""
          );

          if ("profileHref" in person && person.profileHref) {
            return (
              <Link key={person.id} to={person.profileHref} className={shell}>
                {inner}
              </Link>
            );
          }

          return (
            <article key={person.id} className={shell}>
              {inner}
            </article>
          );
        })}
      </div>
    </DiscoverHorizontalRow>
  );
}
