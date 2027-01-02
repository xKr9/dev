import * as React from "react"
import { cn } from "cn"

/* A flat label. No raised edge, so it doesn't look like something to press. */
function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center bg-vanilla px-2.5 pt-1 pb-1.5 font-label text-[1.375rem] leading-none text-cocoa",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
