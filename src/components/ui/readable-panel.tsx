import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export default function ReadablePanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative z-10 rounded-2xl border border-border/50 bg-background/80 p-6 shadow-sm backdrop-blur-md md:p-10",
        className,
      )}
    >
      {children}
    </div>
  );
}