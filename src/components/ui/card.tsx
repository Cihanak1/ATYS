import * as React from "react"
import { cn } from "../../lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-lg border bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm", className)} {...props} />
))
Card.displayName = "Card"
export { Card }