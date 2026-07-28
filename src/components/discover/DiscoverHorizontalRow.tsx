import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Edge-to-edge horizontal scroll on mobile; passes through on desktop. */
export function DiscoverHorizontalRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "lg:mx-0 lg:overflow-visible lg:px-0",
        className
      )}
    >
      {children}
    </div>
  );
}
