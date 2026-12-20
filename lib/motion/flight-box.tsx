"use client"

import * as React from "react"

import { hasFlight, land, takeOff } from "./flight"

const STRICT_MODE_REMOUNT_MS = 50
const ENTRANCE_SETTLED_MS = 700

export interface FlightBoxProps extends React.HTMLAttributes<HTMLElement> {
  id: string
  arrives?: boolean
  returns?: boolean
  as?: "span" | "div"
}

export const isPlainNavigation = (click: React.MouseEvent): boolean =>
  !click.defaultPrevented &&
  click.button === 0 &&
  !click.metaKey &&
  !click.ctrlKey &&
  !click.shiftKey &&
  !click.altKey

export const FlightBox = React.forwardRef<HTMLElement, FlightBoxProps>(
  function FlightBox(
    {
      id,
      arrives = false,
      returns = false,
      as: Tag = "div",
      style,
      children,
      ...rest
    },
    forwardedRef
  ) {
    const ref = React.useRef<HTMLElement>(null)
    React.useImperativeHandle(forwardedRef, () => ref.current as HTMLElement)
    const [landing, setLanding] = React.useState(() => arrives && hasFlight(id))

    React.useLayoutEffect(() => {
      if (arrives && hasFlight(id)) {
        setLanding(true)
      }
    }, [arrives, id])

    React.useEffect(() => {
      const el = ref.current
      if (!landing || !el) return
      const frame = requestAnimationFrame(() => {
        if (!land(el, id, () => setLanding(false))) {
          setLanding(false)
        }
      })
      return () => cancelAnimationFrame(frame)
    }, [landing, id])

    React.useLayoutEffect(() => {
      const el = ref.current
      if (!returns || !el) return
      const mountedAt = performance.now()
      let frame = 0
      let seen = el.getBoundingClientRect()

      const remeasure = () => {
        frame = 0
        seen = el.getBoundingClientRect()
      }
      const queue = () => {
        frame ||= requestAnimationFrame(remeasure)
      }

      const settled = window.setTimeout(remeasure, ENTRANCE_SETTLED_MS)
      const onPopState = () => takeOff(el, id, seen)

      window.addEventListener("scroll", queue, { passive: true })
      window.addEventListener("resize", queue)
      window.addEventListener("popstate", onPopState)

      return () => {
        window.removeEventListener("scroll", queue)
        window.removeEventListener("resize", queue)
        window.removeEventListener("popstate", onPopState)
        window.clearTimeout(settled)
        cancelAnimationFrame(frame)
        if (
          performance.now() - mountedAt > STRICT_MODE_REMOUNT_MS &&
          !hasFlight(id)
        ) {
          takeOff(el, id)
        }
      }
    }, [returns, id])

    return React.createElement(
      Tag,
      {
        ...rest,
        ref,
        "data-flight": id,
        style: landing ? { ...style, visibility: "hidden" } : style,
      },
      children
    )
  }
)
