import * as React from "react";
import { cn } from "@/lib/utils";

function Field({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-2", className)} {...props} />;
}

function FieldLabel(props: React.ComponentProps<"label">) {
  return (
    <label
      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      {...props}
    />
  );
}

function FieldDescription(props: React.ComponentProps<"p">) {
  return <p className="text-sm text-muted-foreground" {...props} />;
}

export { Field, FieldLabel, FieldDescription };
