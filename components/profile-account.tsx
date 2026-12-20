"use client"

import Link from "next/link"
import { demoAccount, useDemoSession } from "@/stores/demo-session"

import { icons } from "./custom-icons/Index"
import { Button } from "./ui/button"

export default function ProfileAccount() {
  const signedIn = useDemoSession((state) => state.signedIn)
  const signOut = useDemoSession((state) => state.signOut)

  if (!signedIn) {
    return (
      <Button asChild className="self-start">
        <Link href="/sign-in">Sign in to Avion</Link>
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-y-1 text-muted-foreground">
      <span className="font-semibold text-black">
        Welcome, {demoAccount.name}
      </span>
      <span className="text-sm">{demoAccount.email}</span>
      <Button
        type="button"
        variant="outline"
        className="mt-4 gap-2 self-start"
        onClick={signOut}
      >
        Sign out <icons.LogOut aria-hidden="true" className="size-4" />
      </Button>
    </div>
  )
}
