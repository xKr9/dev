import { useSyncExternalStore } from "react"
import { Toggle } from "@/components/ui/toggle"
import { motionOn, setMotion, subscribeMotion } from "@/lib/motion"

export default function MotionToggle() {
  const on = useSyncExternalStore(subscribeMotion, motionOn, () => true)

  return (
    <Toggle
      size="icon"
      variant="flat"
      aria-label="Pause animations"
      title={on ? "Pause animations" : "Animations paused"}
      pressed={!on}
      onPressedChange={(paused) => setMotion(!paused)}
    >
      <svg
        viewBox="0 0 5 5"
        className="size-5"
        shapeRendering="crispEdges"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d={
            on ? "M0 0h2v5H0zM3 0h2v5H3z" : "M1 0h1v5H1zM2 1h1v3H2zM3 2h1v1H3z"
          }
        />
      </svg>
    </Toggle>
  )
}
