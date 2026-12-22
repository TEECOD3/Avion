"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion"

import { EASE_OUT, springs } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

const PERSISTENT_SECTIONS = ["/profile"]

const transitionKeyFor = (pathname: string) =>
  PERSISTENT_SECTIONS.find(
    (section) => pathname === section || pathname.startsWith(`${section}/`)
  ) ?? pathname

/** Smoothly fades and lifts page content on route transitions (skips initial SSR load). */
export function PageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const transitionKey = transitionKeyFor(pathname)
  const first = React.useRef(true)
  const skip = first.current

  React.useEffect(() => {
    first.current = false
  }, [])

  return (
    <motion.main
      key={transitionKey}
      initial={skip ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: EASE_OUT }}
    >
      {children}
    </motion.main>
  )
}

/** Viewport scroll reveal for editorial sections. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Smoothly rolls numeric figures (like cart subtotals & line totals) between values. */
export function AnimatedAmount({
  value,
  format = (amount: number) => `£${Math.round(amount)}`,
  duration = 0.45,
  className,
}: {
  value: number
  format?: (amount: number) => string
  duration?: number
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const shown = React.useRef(value)
  const formatRef = React.useRef(format)
  formatRef.current = format
  const reduce = useReducedMotion()
  const initial = React.useRef(format(value)).current

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduce || shown.current === value) {
      shown.current = value
      node.textContent = formatRef.current(value)
      return
    }
    const controls = animate(shown.current, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        shown.current = latest
        node.textContent = formatRef.current(latest)
      },
      onComplete: () => {
        shown.current = value
        node.textContent = formatRef.current(value)
      },
    })
    return () => controls.stop()
  }, [value, duration, reduce])

  return (
    <span ref={ref} className={className}>
      {initial}
    </span>
  )
}

/** Animated counter badge that pops with a spring whenever its value changes. */
export function AnimatedBadge({
  count,
  className,
}: {
  count: number
  className?: string
}) {
  return (
    <AnimatePresence mode="popLayout">
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={springs.bouncy}
          className={cn(
            "absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full text-white text-[10px] font-medium flex items-center justify-center leading-none",
            className
          )}
        >
          {count > 99 ? "99+" : count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}
