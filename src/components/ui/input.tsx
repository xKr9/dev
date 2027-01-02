import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12.5 w-full min-w-0 bg-input px-4 text-foreground shadow-pixel placeholder:text-muted-foreground placeholder:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:text-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
