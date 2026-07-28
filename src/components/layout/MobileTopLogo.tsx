import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/cn";
import mixrLogo from "@brand/Mixr Icon White.png";

function showOnRoute(pathname: string) {
  return (
    pathname === "/home" ||
    pathname === "/analytics" ||
    pathname === "/discover" ||
    pathname === "/messages" ||
    pathname === "/profile" ||
    pathname === "/edit" ||
    pathname.startsWith("/u/")
  );
}

/** Centered Mixr mark on mobile main tabs — desktop uses the sidebar logo. */
export function MobileTopLogo() {
  const { pathname } = useLocation();

  if (!showOnRoute(pathname)) return null;

  const isMessages = pathname === "/messages";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex items-center justify-center border-b border-mixr-border px-4 py-2.5 backdrop-blur-md lg:hidden",
        "pt-[max(0.625rem,env(safe-area-inset-top))]",
        isMessages
          ? "bg-mixr-off-black/90 supports-[backdrop-filter]:bg-mixr-off-black/75"
          : "bg-mixr-bg/90 supports-[backdrop-filter]:bg-mixr-bg/75"
      )}
    >
      <Link
        to="/home"
        className="flex items-center justify-center outline-none ring-offset-2 ring-offset-mixr-bg focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-mixr-accent"
        aria-label="Mixr home"
      >
        <img
          src={mixrLogo}
          alt="Mixr"
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      </Link>
    </header>
  );
}
