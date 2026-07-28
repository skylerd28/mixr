import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  LayoutGrid,
  Settings,
  Star,
} from "lucide-react";
import { cn } from "@/lib/cn";

const moreLinks = [
  { to: "/opportunities", label: "Opportunities", icon: Star },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function MobileMoreMenu({ variant = "default" }: { variant?: "default" | "overlay" }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative lg:hidden">
      <button
        type="button"
        className={cn(
          "rounded-lg p-2 transition",
          variant === "overlay"
            ? "border border-white/15 bg-black/35 text-neutral-200 backdrop-blur-sm hover:border-white/25 hover:bg-black/45 hover:text-white"
            : "text-mixr-nav-muted hover:bg-white/[0.06] hover:text-white",
          open && (variant === "overlay" ? "border-white/25 bg-black/45 text-white" : "bg-white/[0.06] text-white")
        )}
        aria-label="More pages"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <LayoutGrid className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 origin-top-right overflow-hidden rounded-xl border border-mixr-border bg-mixr-surface py-1 shadow-xl shadow-black/40"
        >
          {moreLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              role="menuitem"
              className="flex items-center gap-2.5 px-3 py-2.5 text-[13px] font-medium text-neutral-200 transition hover:bg-white/[0.06] hover:text-white"
              onClick={() => setOpen(false)}
            >
              <Icon className="h-4 w-4 shrink-0 text-mixr-accent" strokeWidth={1.75} aria-hidden />
              {label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
