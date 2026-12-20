import type { Transition, Variants } from "framer-motion"

export const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1]
export const EASE_IN: [number, number, number, number] = [0.5, 0, 0.75, 0]
export const EASE_EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const DURATION = {
  instant: 0.1,
  fast: 0.16,
  base: 0.26,
  slow: 0.42,
  slower: 0.65,
} as const

export const springs = {
  sheet: { type: "spring", stiffness: 380, damping: 36, mass: 0.9 },
  soft: { type: "spring", stiffness: 260, damping: 30 },
  pill: { type: "spring", stiffness: 520, damping: 40, mass: 0.7 },
  bouncy: { type: "spring", stiffness: 420, damping: 18 },
} satisfies Record<string, Transition>

export const press = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.96 },
  transition: springs.pill,
} as const

export const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: springs.soft },
  exit: { opacity: 0, y: 8, transition: { duration: 0.16, ease: EASE_IN } },
}

export const stagger = (gap = 0.045, delay = 0.04): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
  exit: { transition: { staggerChildren: gap / 2, staggerDirection: -1 } },
})

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: springs.soft },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.15 } },
}
