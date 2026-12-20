"use client"

import React from "react"
import { usePathname } from "next/navigation"
import { demoAccount, useDemoSession } from "@/stores/demo-session"

import { Avatar, AvatarFallback } from "./ui/avatar"

type Props = {}

const ProfileHeader = (props: Props) => {
  const pathname = usePathname()
  const signedIn = useDemoSession((state) => state.signedIn)

  let currentHeaderDescription = "update your avion profile"
  let textdesc = "my avion account"

  switch (pathname) {
    case "/profile":
      currentHeaderDescription = "update your avion profile"
      textdesc = "my avion account"
      break
    case "/profile/orders":
      currentHeaderDescription = "your order history"
      textdesc = "orders"
      break
    case "/profile/inbox":
      currentHeaderDescription = "your lastest inbox messages"
      textdesc = "inbox"
      break
    case "/profile/saved-items":
      currentHeaderDescription = "your order history"
      textdesc = "saved items"
      break
    default:
      break
  }

  return (
    <div className="flex gap-x-6 items-center">
      <div className="">
        <Avatar className="size-14">
          <AvatarFallback>{signedIn ? "AD" : "G"}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex flex-col gap-y-1">
        <div className="space-x-2  text-black/80 capitalize text-base font-semibold  lg:text-xl">
          <span className="mr-1">{signedIn ? demoAccount.name : "Guest"}</span>/
          <span className="ml-1">{textdesc}</span>
        </div>
        <p className="text-muted-foreground capitalize">
          {currentHeaderDescription}
        </p>
      </div>
    </div>
  )
}

export default ProfileHeader
