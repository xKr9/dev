import { usePresence } from "motion/react"
import { useLayoutEffect, type ReactNode } from "react"

interface Props {
  name: "shelf" | "book"
  /** Handed a function that takes this view off the page once it has animated out */
  onLeave: (remove: () => void) => void
  children: ReactNode
}

/** The shelf or the open book. useBookTransition animates one into the other. */
export default function SwapView({ name, onLeave, children }: Props) {
  const [present, remove] = usePresence()

  useLayoutEffect(() => {
    if (!present) onLeave(remove)
  }, [present, remove, onLeave])

  return (
    <div data-view={name} className="relative data-[view=book]:z-1">
      {children}
    </div>
  )
}
