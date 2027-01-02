/*
 * Whether the site's ambient animation is running. The choice lives on
 * <html data-motion="on|off">, set before first paint in BaseLayout.
 */
const KEY = "motion"
const CHANGE = "motionchange"

export function motionOn() {
  return document.documentElement.dataset.motion !== "off"
}

function apply(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off"
  window.dispatchEvent(new Event(CHANGE))
}

function savedMotion() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function setMotion(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {
    // Storage is blocked, so the choice only lasts for this page
  }
  apply(on)
}

export function subscribeMotion(callback: () => void) {
  const system = window.matchMedia("(prefers-reduced-motion: reduce)")
  const followSystem = () => {
    if (!savedMotion() && system.matches === motionOn()) apply(!system.matches)
  }

  window.addEventListener(CHANGE, callback)
  system.addEventListener("change", followSystem)
  return () => {
    window.removeEventListener(CHANGE, callback)
    system.removeEventListener("change", followSystem)
  }
}
