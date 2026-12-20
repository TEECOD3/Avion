import { gsap } from "gsap"
import { Flip } from "gsap/Flip"

if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip)
}

const DURATION = 0.65
const EASE = "power3.inOut"
const WAIT_FOR_LANDING_MS = 1400
const SETTLE_FRAMES = 60

interface Flight {
  id: string
  ghost: HTMLDivElement
  landing: boolean
  expiry: number
}

let flight: Flight | null = null
let layer: HTMLDivElement | null = null

const reduceMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const getLayer = (): HTMLDivElement => {
  if (!layer) {
    layer = document.createElement("div")
    layer.setAttribute("aria-hidden", "true")
    layer.style.cssText =
      "position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden"
    document.body.append(layer)
  }
  return layer
}

const cornerRadius = (el: HTMLElement): string => {
  const style = getComputedStyle(el)
  return [
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ]
    .map((value) => value || "0px")
    .join(" ")
}

export const cancelFlight = (): void => {
  if (!flight) return
  window.clearTimeout(flight.expiry)
  gsap.killTweensOf([
    flight.ghost,
    ...Array.from(flight.ghost.querySelectorAll("*")),
  ])
  flight.ghost.remove()
  flight = null
}

const expire = (): void => {
  if (!flight || flight.landing) return
  const { ghost } = flight
  flight = null
  gsap.to(ghost, {
    opacity: 0,
    duration: 0.22,
    onComplete: () => ghost.remove(),
  })
}

export const hasFlight = (id: string): boolean =>
  flight?.id === id && !flight.landing

export function takeOff(
  el: HTMLElement,
  id: string,
  from: DOMRect = el.getBoundingClientRect()
): void {
  if (
    typeof window === "undefined" ||
    reduceMotion() ||
    from.width === 0 ||
    from.height === 0 ||
    from.bottom < 0 ||
    from.top > window.innerHeight
  ) {
    return
  }

  cancelFlight()

  const ghost = document.createElement("div")
  ghost.dataset.flipId = id
  ghost.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;overflow:hidden;border-radius:${cornerRadius(el)};will-change:transform;box-shadow:0 20px 45px rgba(42,37,75,0.18)`

  const clone = el.cloneNode(true) as HTMLElement
  clone.style.cssText =
    "position:relative;width:100%;height:100%;transform:none;transition:none;visibility:visible;border-radius:0"

  // Strip interactive overlays (like heart / add-to-cart buttons) from the flying clone
  clone.querySelectorAll("button").forEach((btn) => btn.remove())

  const img = clone.querySelector("img")
  const originalImg = el.querySelector("img")
  if (img instanceof HTMLElement && originalImg) {
    img.style.transition = "none"
    img.style.transform = getComputedStyle(originalImg).transform
  }

  ghost.append(clone)
  getLayer().append(ghost)

  flight = {
    id,
    ghost,
    landing: false,
    expiry: window.setTimeout(expire, WAIT_FOR_LANDING_MS),
  }
}

const atRest = <T>(el: HTMLElement, measure: () => T): T => {
  const paused: Array<[HTMLElement, string]> = []
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    if (node.style.transform) {
      paused.push([node, node.style.transform])
      node.style.transform = "none"
    }
  }
  const result = measure()
  for (const [node, value] of paused) node.style.transform = value
  return result
}

const isOpaque = (el: HTMLElement): boolean => {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    if (node.style.opacity !== "" && Number(node.style.opacity) < 1) {
      return false
    }
  }
  return true
}

const whenSettled = (el: HTMLElement, done: () => void): void => {
  let frames = 0
  let last = el.getBoundingClientRect()
  const check = () => {
    const rect = el.getBoundingClientRect()
    const still =
      Math.abs(rect.top - last.top) < 0.5 &&
      Math.abs(rect.left - last.left) < 0.5 &&
      Math.abs(rect.width - last.width) < 0.5
    last = rect
    if ((still && isOpaque(el)) || frames++ >= SETTLE_FRAMES) {
      done()
    } else {
      requestAnimationFrame(check)
    }
  }
  requestAnimationFrame(check)
}

export function land(
  el: HTMLElement,
  id: string,
  onLanded: () => void
): boolean {
  const current = flight
  if (!current || current.id !== id || current.landing) return false

  window.clearTimeout(current.expiry)
  current.landing = true
  const { ghost } = current
  const img = ghost.querySelector("img")

  const timeline = gsap.timeline({
    onComplete: () =>
      whenSettled(el, () => {
        if (flight === current) flight = null
        ghost.remove()
        onLanded()
      }),
  })

  const fit = atRest(el, () =>
    Flip.fit(ghost, el, { duration: DURATION, ease: EASE, scale: false })
  )
  if (fit instanceof gsap.core.Tween) {
    timeline.add(fit, 0)
  }

  timeline.to(
    ghost,
    {
      borderRadius: cornerRadius(el),
      boxShadow: "0 0 0 rgba(42,37,75,0)",
      duration: DURATION,
      ease: EASE,
    },
    0
  )

  if (
    img instanceof HTMLElement &&
    img.style.transform &&
    img.style.transform !== "none"
  ) {
    timeline.to(img, { scale: 1, duration: DURATION, ease: EASE }, 0)
  }

  return true
}
