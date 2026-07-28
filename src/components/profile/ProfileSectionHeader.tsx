import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ProfileSectionHeader({
  title,
  titleClassName,
  action,
  className,
}: {
  title: string;
  titleClassName?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-3 flex items-center justify-between gap-3", className)}>
      <h2
        className={cn(
          "text-[15px] font-semibold tracking-tight text-white lg:text-base",
          titleClassName
        )}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
