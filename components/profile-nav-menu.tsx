"use client"

import React, { useCallback, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import gsap from "gsap"
import { useIsomorphicLayoutEffect } from "react-use"

import { Profilelinks, resolveProfileLink } from "@/config/profile"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useReveal } from "@/components/motion/reveal"

const ProfileNavMenu = () => {
  const pathname = usePathname()
  const router = useRouter()
  const activeLink = resolveProfileLink(pathname).link
  const activeIndex = Profilelinks.findIndex(
    (entry) => entry.link === activeLink
  )

  const navRef = useReveal<HTMLElement>({ stagger: 0.05, delay: 0.1 })
  const highlightRef = useRef<HTMLSpanElement>(null)
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const placed = useRef(false)

  const glideTo = useCallback((index: number) => {
    const highlight = highlightRef.current
    const target = itemRefs.current[index]
    if (!highlight || !target || target.offsetHeight === 0) return

    const geometry = { y: target.offsetTop, height: target.offsetHeight }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!placed.current || reduce) {
      placed.current = true
      gsap.set(highlight, geometry)
      gsap.to(highlight, {
        opacity: 1,
        duration: 0.4,
        delay: reduce ? 0 : 0.35,
      })
      return
    }

    gsap.to(highlight, {
      ...geometry,
      opacity: 1,
      duration: 0.45,
      ease: "power3.out",
      overwrite: true,
    })
  }, [])

  useIsomorphicLayoutEffect(() => {
    glideTo(activeIndex)
  }, [activeIndex, glideTo])

  useEffect(() => {
    const onResize = () => glideTo(activeIndex)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [activeIndex, glideTo])

  return (
    <>
      <div className="lg:hidden">
        <Select
          value={activeLink}
          onValueChange={(value) => router.push(value)}
        >
          <SelectTrigger className="w-full rounded-none border-border-gray font-clash-display text-dark-primary">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none">
            {Profilelinks.map((entry) => (
              <SelectItem
                value={entry.link}
                key={entry.link}
                className="text-base"
              >
                {entry.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <nav
        ref={navRef}
        aria-label="Account"
        onMouseLeave={() => glideTo(activeIndex)}
        className="relative isolate hidden flex-col lg:flex"
      >
        <span
          ref={highlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 border-l-2 border-dark-primary bg-light-gray opacity-0"
        />
        {Profilelinks.map((entry, index) => {
          const active = entry.link === activeLink

          return (
            <Link
              key={entry.link}
              ref={(node) => {
                itemRefs.current[index] = node
              }}
              href={entry.link}
              data-reveal
              aria-current={active ? "page" : undefined}
              onMouseEnter={() => glideTo(index)}
              onFocus={() => glideTo(index)}
              className={cn(
                "px-4 py-3 text-sm transition-colors duration-300 focus-visible:outline-none",
                active
                  ? "font-medium text-dark-primary"
                  : "text-light-text hover:text-dark-primary focus-visible:text-dark-primary"
              )}
            >
              {entry.label}
            </Link>
          )
        })}
      </nav>
    </>
  )
}

export default ProfileNavMenu
