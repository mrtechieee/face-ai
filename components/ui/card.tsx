import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-xl p-6",
                className
            )}
            {...props}
        />
    )
);
Card.displayName = "Card";

export { Card };
