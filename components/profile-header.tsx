"use client"

import React from "react"
import { usePathname } from "next/navigation"
import { demoAccount, useDemoSession } from "@/stores/demo-session"

import { Avatar, AvatarFallback } from "./ui/avatar"

const ProfileHeader = () => {
  const pathname = usePathname()
  const signedIn = useDemoSession((state) => state.signedIn)

  let currentHeaderDescription =
    "Manage your Avion profile and shipping details"
  let textdesc = "My Avion Account"

  switch (pathname) {
    case "/profile":
    case "/profile/my-avion-account":
      currentHeaderDescription =
        "Manage your Avion profile and shipping details"
      textdesc = "My Avion Account"
      break
    case "/profile/orders":
      currentHeaderDescription =
        "Track deliveries and review your order history"
      textdesc = "Orders"
      break
    case "/profile/inbox":
      currentHeaderDescription =
        "Delivery updates, studio previews, and workshop notes"
      textdesc = "Inbox"
      break
    case "/profile/saved-items":
      currentHeaderDescription = "Pieces you saved to your favourites"
      textdesc = "Saved Items"
      break
    default:
      break
  }

  return (
    <div className="flex gap-x-5 items-center">
      <Avatar className="size-14 border border-border-gray">
        <AvatarFallback className="bg-dark-primary text-white font-clash-display text-lg">
          {signedIn ? "AD" : "G"}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-y-1">
        <div className="flex flex-wrap items-center gap-x-2 text-dark-primary text-base font-clash-display font-medium lg:text-xl">
          <span>{signedIn ? demoAccount.name : "Guest"}</span>
          <span className="text-light-text">/</span>
          <span>{textdesc}</span>
        </div>
        <p className="text-muted-foreground text-sm">
          {currentHeaderDescription}
        </p>
      </div>
    </div>
  )
}

export default ProfileHeader
