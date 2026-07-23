import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 transition duration-500",
        hover &&
          "hover:-translate-y-1 hover:border-peak/40 hover:shadow-[0_20px_60px_rgba(132,255,61,0.08)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
