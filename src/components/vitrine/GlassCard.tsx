import { forwardRef, type HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/** Vitrine als Ersatz für die shadcn-Card, kompatibel mit CardHeader/CardContent */
export const GlassCard = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("vitrine text-card-foreground", className)} {...props} />
  ),
)
GlassCard.displayName = "GlassCard"
