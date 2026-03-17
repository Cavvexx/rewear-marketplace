import * as React from "react"
import { cn } from "@/lib/utils"

export function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-lg border-2 border-black bg-white px-3 py-2 text-sm font-bold placeholder:text-gray-400 focus-visible:outline-none focus-visible:shadow-[4px_4px_0px_0px_#00f5d4] transition-all",
        className
      )}
      {...props}
    />
  )
}