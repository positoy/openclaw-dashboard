import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({ className, variant = "secondary", ...props }: React.ComponentProps<"span"> & { variant?: "secondary" | "outline" }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors",
        variant === "secondary" && "border-transparent bg-secondary text-secondary-foreground",
        variant === "outline" && "border-border bg-background text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
