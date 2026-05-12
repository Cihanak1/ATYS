import * as React from "react"
import { cn } from "../../lib/utils"
export const Separator = ({className}: {className?: string}) => <div className={cn("shrink-0 bg-gray-200 dark:bg-zinc-800 h-[1px] w-full", className)} />