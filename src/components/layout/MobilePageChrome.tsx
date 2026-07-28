import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { MobileMoreMenu } from "./MobileMoreMenu";

/**
 * Lightweight mobile header for pages without a dedicated top bar.
 * Hidden on desktop where the sidebar covers navigation.
 */
export function MobilePageChrome({
  title,
  backTo = "/home",
}: {
  title: string;
  backTo?: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-mixr-border bg-mixr-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-mixr-bg/75 lg:hidden">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <Link
          to={backTo}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-mixr-nav-muted transition hover:bg-white/[0.06] hover:text-white"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-[15px] font-semibold text-white">{title}</h1>
        <MobileMoreMenu />
      </div>
    </header>
  );
}
