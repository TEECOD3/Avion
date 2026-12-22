"use client"

import * as React from "react"
import gsap from "gsap"
import { useIsomorphicLayoutEffect } from "react-use"

type RevealOptions = {
  replayKey?: unknown
  delay?: number
  stagger?: number
}

const GROUP_ATTRIBUTE = "data-reveal-group"
const REVEALED_ATTRIBUTE = "data-revealed"

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const collectItems = (root: HTMLElement, includeRevealed: boolean) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
    (item) =>
      item.parentElement?.closest(`[${GROUP_ATTRIBUTE}]`) === root &&
      (includeRevealed || !item.hasAttribute(REVEALED_ATTRIBUTE))
  )

export function useReveal<T extends HTMLElement>({
  replayKey,
  delay = 0,
  stagger = 0.06,
}: RevealOptions = {}) {
  const ref = React.useRef<T>(null)
  const hasPlayed = React.useRef(false)

  useIsomorphicLayoutEffect(() => {
    const root = ref.current
    if (!root) return

    root.setAttribute(GROUP_ATTRIBUTE, "")
    const items = collectItems(root, hasPlayed.current)
    hasPlayed.current = true
    items.forEach((item) => item.setAttribute(REVEALED_ATTRIBUTE, ""))

    if (items.length === 0 || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ delay })

      items.forEach((item, index) => {
        const position = index * stagger

        if (item.dataset.reveal === "mask") {
          timeline.fromTo(
            item.children,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.9,
              ease: "power4.out",
              clearProps: "transform",
            },
            position
          )
          return
        }

        timeline.fromTo(
          item,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          position
        )
      })
    }, root)

    return () => ctx.revert()
  }, [replayKey])

  return ref
}

export function RevealGroup({
  children,
  className,
  delay,
  stagger,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  stagger?: number
}) {
  const ref = useReveal<HTMLDivElement>({ delay, stagger })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
