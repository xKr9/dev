import { useAnimate } from "motion/react-mini"
import { useCallback, useLayoutEffect, useRef, useState } from "react"
import { motionOn } from "@/lib/motion"

/*
 * Opening a book grows its spine into the cover, then swings the pages open.
 * Closing shrinks the cover back into its slot. Only transform and opacity are
 * animated, so the browser can run it all off the main thread.
 */
const SWIFT = [0.22, 1, 0.36, 1] as const
const SIDE_BY_SIDE = "(width >= 59rem)" // Same as .page-plain in pixel.css

/** The transform that lays an element resting at `box` exactly over `target` */
const fit = (box: DOMRect, target: DOMRect) =>
  `translate(${target.x - box.x}px, ${target.y - box.y}px) scale(${target.width / box.width}, ${target.height / box.height})`

const swing = (degrees: number) => `perspective(2000px) rotateY(${degrees}deg)`

export function useBookTransition() {
  const [openId, setOpenId] = useState<number | null>(null)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const shownId = useRef<number | null>(null)
  const scrollBefore = useRef(0)
  const shelfScroll = useRef(0)
  const removeLeaving = useRef<(() => void) | null>(null)
  const running = useRef<ReturnType<typeof animate>[]>([])
  const landing = useRef(0)

  const show = useCallback((id: number | null) => {
    scrollBefore.current = window.scrollY
    setOpenId(id)
  }, [])

  const onLeave = useCallback((remove: () => void) => {
    removeLeaving.current = remove
  }, [])

  const finishLeaving = useCallback(() => {
    removeLeaving.current?.()
    removeLeaving.current = null
  }, [])

  useLayoutEffect(() => {
    const lastId = shownId.current
    shownId.current = openId
    if (lastId === openId) return

    const find = (selector: string) =>
      scope.current.querySelector<HTMLElement>(selector)!
    const play = (...args: Parameters<typeof animate>) => {
      const animation = animate(...args)
      running.current.push(animation)
      return animation
    }

    // Anything still moving from the last click gives way to this one
    running.current.forEach((animation) => animation.cancel())
    running.current = []

    // Turning to another book, perhaps while the shelf is still fading out
    if (lastId !== null && openId !== null) {
      finishLeaving()
      if (!motionOn()) return
      const from = openId > lastId ? 32 : -32
      play(
        "[data-part=pages]",
        { opacity: [0, 1], transform: [`translateX(${from}px)`, "none"] },
        { duration: 0.26, ease: SWIFT }
      )
      return
    }

    const opening = openId !== null
    const arriving = find(`[data-view=${opening ? "book" : "shelf"}]`)
    const leaving = find(`[data-view=${opening ? "shelf" : "book"}]`)
    arriving.removeAttribute("style")
    Object.assign(leaving.style, { position: "absolute", inset: "0 0 auto" })

    // Jump straight to where the new view should be seen, and move focus with it
    const spine = find(`#book-${openId ?? lastId}`)
    if (opening) shelfScroll.current = scrollBefore.current
    const land = () => {
      if (opening) {
        scope.current
          ?.closest("section")
          ?.scrollIntoView({ block: "start", behavior: "instant" })
      } else {
        window.scrollTo({ top: shelfScroll.current, behavior: "instant" })
        spine.scrollIntoView({ block: "nearest", behavior: "instant" })
      }
    }
    land()
    ;(opening ? find("[data-part=title]") : spine).focus({
      preventScroll: true,
    })
    // A page that was still gliding carries on for a frame, so land again after it
    cancelAnimationFrame(landing.current)
    landing.current = requestAnimationFrame(() => {
      landing.current = requestAnimationFrame(land)
    })

    if (!motionOn()) {
      finishLeaving()
      return
    }

    // Hold the old view still on screen while the page jumps underneath it
    const jump = window.scrollY - scrollBefore.current
    leaving.style.transform = `translateY(${jump}px)`

    const spot = spine.getBoundingClientRect()
    const cover = find("[data-part=cover]").getBoundingClientRect()
    const inSlot = fit(cover, spot)

    if (opening) {
      play(
        "[data-part=cover]",
        { transform: [inSlot, "none"] },
        { duration: 0.42, ease: SWIFT }
      )
      play(
        "[data-part=pages], [data-part=extra]",
        { opacity: [0, 1] },
        { duration: 0.16, delay: 0.12 }
      )
      const unfold = { duration: 0.4, delay: 0.12, ease: SWIFT }
      if (window.matchMedia(SIDE_BY_SIDE).matches) {
        play("[data-part=left]", { transform: [swing(55), swing(0)] }, unfold)
        play("[data-part=right]", { transform: [swing(-55), swing(0)] }, unfold)
      } else {
        play(
          "[data-part=pages]",
          { transform: ["translateY(28px)", "none"] },
          unfold
        )
      }
    } else {
      play(
        "[data-part=pages], [data-part=extra]",
        { opacity: [1, 0] },
        { duration: 0.07 }
      )
      play(
        "[data-part=cover]",
        { transform: ["none", inSlot] },
        { duration: 0.34, ease: SWIFT }
      )
      play(arriving, { opacity: [0, 1] }, { duration: 0.2 })
    }

    const mine = running.current
    play(
      leaving,
      { opacity: [1, 0] },
      opening ? { duration: 0.16 } : { duration: 0.1, delay: 0.26 }
    ).then(() => {
      if (running.current === mine) finishLeaving()
    })
  }, [openId, animate, scope, finishLeaving])

  return { openId, show, scope, onLeave }
}
