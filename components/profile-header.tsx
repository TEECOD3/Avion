"use client"

import React from "react"
import { usePathname } from "next/navigation"
import { demoAccount, useDemoSession } from "@/stores/demo-session"

import { resolveProfileLink } from "@/config/profile"
import { useHydrated } from "@/hooks/use-hydrated"
import { useReveal } from "@/components/motion/reveal"

import { Avatar, AvatarFallback } from "./ui/avatar"

const ProfileHeader = () => {
  const pathname = usePathname()
  const hydrated = useHydrated()
  const signedIn = useDemoSession((state) => state.signedIn)
  const current = resolveProfileLink(pathname)
  const isMember = hydrated && signedIn

  const identityRef = useReveal<HTMLDivElement>()
  const titleRef = useReveal<HTMLDivElement>({
    replayKey: current.link,
    delay: 0.08,
  })
  const descriptionRef = useReveal<HTMLDivElement>({
    replayKey: current.link,
    delay: 0.16,
  })

  return (
    <div ref={identityRef} className="flex items-center gap-x-5">
      <Avatar data-reveal className="size-14 border border-border-gray">
        <AvatarFallback className="bg-dark-primary font-clash-display text-lg text-white">
          {isMember ? "AD" : "G"}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-y-1">
        <div className="flex flex-wrap items-center gap-x-2 font-clash-display text-base font-medium text-dark-primary lg:text-xl">
          <span data-reveal="mask" className="block overflow-hidden">
            <span className="block">
              {isMember ? demoAccount.name : "Guest"}
            </span>
          </span>
          <span data-reveal className="text-light-text">
            /
          </span>
          <div ref={titleRef} className="contents">
            <span data-reveal="mask" className="block overflow-hidden">
              <span className="block">{current.label}</span>
            </span>
          </div>
        </div>
        <div ref={descriptionRef}>
          <span data-reveal="mask" className="block overflow-hidden">
            <p className="text-sm text-light-text">{current.description}</p>
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader
