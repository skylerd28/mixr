import { Bell, MessageCircle, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import kendraProfilePic from "@brand/Kendra Profile Pic.JPG";

export function OpportunitiesTopBar() {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-mixr-border bg-mixr-bg/90 backdrop-blur-md",
        "supports-[backdrop-filter]:bg-mixr-bg/75"
      )}
    >
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[40px] min-w-0 flex-1 basis-[min(100%,20rem)] sm:basis-[min(100%,28rem)]">
          <label htmlFor="mixr-opportunities-search" className="sr-only">
            Search Mixr
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mixr-muted"
            strokeWidth={1.75}
            aria-hidden
          />
          <input
            id="mixr-opportunities-search"
            type="search"
            placeholder="Search MIXR (opportunities, artists, labels, brands...)"
            className={cn(
              "h-10 w-full rounded-lg border border-mixr-border bg-mixr-surface pl-10 pr-[4.25rem] text-[13px] text-white",
              "placeholder:text-mixr-muted outline-none ring-mixr-accent/40 focus:border-mixr-accent/50 focus:ring-2"
            )}
            autoComplete="off"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-white/10 bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-mixr-muted sm:inline">
            ⌘K
          </kbd>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg bg-mixr-accent px-3 py-2 text-[13px] font-semibold text-white",
              "shadow-sm shadow-black/30 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mixr-accent focus-visible:ring-offset-2 focus-visible:ring-offset-mixr-bg"
            )}
          >
            <Plus className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            Create Post
          </button>

          <Link
            to="/messages"
            className="rounded-lg p-2 text-mixr-nav-muted transition hover:bg-white/[0.06] hover:text-white"
            aria-label="Messages"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </Link>

          <button
            type="button"
            className="relative rounded-lg p-2 text-mixr-nav-muted transition hover:bg-white/[0.06] hover:text-white"
            aria-label="Notifications, 2 unread"
          >
            <Bell className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            <span className="absolute right-1 top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-mixr-accent px-1 text-[10px] font-bold leading-none text-white">
              2
            </span>
          </button>

          <button
            type="button"
            className="rounded-full p-0.5 ring-2 ring-transparent transition hover:ring-mixr-accent/40"
            aria-label="Account menu"
          >
            <img
              src={kendraProfilePic}
              alt=""
              className="h-9 w-9 rounded-full object-cover"
              width={36}
              height={36}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
