import { BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { cn, widgetHoverMotion } from "@/lib/cn";
import { peopleToKnow } from "./discoverDemo";

export function DiscoverPeopleToKnow() {
  return (
    <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
      {peopleToKnow.map((person) => {
        const inner = (
          <>
            {"avatarSrc" in person && person.avatarSrc ? (
              <img
                src={person.avatarSrc}
                alt=""
                className="h-14 w-14 rounded-full object-cover ring-2 ring-white/10"
                width={56}
                height={56}
              />
            ) : (
              <div
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-2 ring-white/10",
                  "accent" in person ? person.accent : ""
                )}
                aria-hidden
              >
                {"initials" in person ? person.initials : ""}
              </div>
            )}
            <div className="mt-3 flex min-w-0 items-center justify-center gap-1">
              <p className="truncate text-[13px] font-semibold text-white">{person.name}</p>
              {person.verified ? (
                <BadgeCheck
                  className="h-3.5 w-3.5 shrink-0 text-mixr-accent"
                  aria-label="Verified"
                />
              ) : null}
            </div>
            <p className="mt-0.5 truncate text-center text-[11px] text-mixr-muted">{person.role}</p>
            <p className="mt-1 text-center text-[10px] font-medium text-mixr-accent">
              {person.mutual}
            </p>
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-mixr-accent py-2 text-[12px] font-semibold text-white transition hover:brightness-110"
            >
              Connect
            </button>
          </>
        );

        const shell = cn(
          "flex flex-col items-center rounded-card border border-mixr-border bg-mixr-surface px-3 py-4 text-center",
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
  );
}
