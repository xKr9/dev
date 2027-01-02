import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/* Raised pixel buttons. They need 4px of margin or gap for the outline. */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border-b-5 font-label leading-none font-normal whitespace-nowrap no-underline transition-[filter] duration-100 select-none hover:-translate-y-0.75 hover:brightness-112 active:translate-y-0.75 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-caramel bg-primary text-primary-foreground shadow-pixel",
        secondary:
          "border-lilac bg-secondary text-secondary-foreground shadow-pixel",
        accent: "border-mulberry bg-bubblegum text-ink shadow-pixel",
        outline: "border-ink bg-plum text-cream shadow-pixel",
        ghost: "border-transparent text-foreground hover:bg-muted",
        destructive: "border-ink bg-wine text-cream shadow-pixel",
        link: "border-transparent text-foreground underline underline-offset-4",
      },
      size: {
        default: "h-12 px-5.5 text-[1.6875rem]",
        sm: "h-11 px-4 text-[1.5rem]",
        lg: "border-b-6 px-6 py-3 text-[1.75rem] leading-[1.55]",
        icon: "h-12 w-13.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
