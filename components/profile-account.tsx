"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { selectTotalItems, useCartStore } from "@/stores/cart"
import { demoAccount, useDemoSession } from "@/stores/demo-session"
import { selectFavouritesCount, useFavouritesStore } from "@/stores/favourites"
import { motion } from "framer-motion"
import { Mail, MapPin, Package, ShieldCheck } from "lucide-react"

import { springs } from "@/lib/motion/tokens"

import { icons } from "./custom-icons/Index"
import { Button } from "./ui/button"

const ProfileAccount = () => {
  const cartCount = useCartStore(selectTotalItems)
  const savedCount = useFavouritesStore(selectFavouritesCount)
  const signedIn = useDemoSession((state) => state.signedIn)
  const signOut = useDemoSession((state) => state.signOut)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!signedIn) {
    return (
      <Button asChild>
        <Link href="/sign-in">Sign in to Avion</Link>
      </Button>
    )
  }

  return (
    <div className="space-y-6">
      {/* Quick summary metrics */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <Link
          href="/profile/orders"
          className="border border-border-gray bg-light-gray/60 hover:bg-light-gray p-4 transition-colors"
        >
          <span className="text-xs uppercase tracking-wider text-light-text">
            Active orders
          </span>
          <p className="font-clash-display text-2xl text-dark-primary mt-1">
            2
          </p>
        </Link>
        <Link
          href="/profile/saved-items"
          className="border border-border-gray bg-light-gray/60 hover:bg-light-gray p-4 transition-colors"
        >
          <span className="text-xs uppercase tracking-wider text-light-text">
            Saved items
          </span>
          <p className="font-clash-display text-2xl text-dark-primary mt-1">
            {mounted ? savedCount : 0}
          </p>
        </Link>
        <Link
          href="/cart-basket"
          className="border border-border-gray bg-light-gray/60 hover:bg-light-gray p-4 transition-colors"
        >
          <span className="text-xs uppercase tracking-wider text-light-text">
            In basket
          </span>
          <p className="font-clash-display text-2xl text-dark-primary mt-1">
            {mounted ? cartCount : 0}
          </p>
        </Link>
      </div>

      {/* Account & Shipping Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-border-gray p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-clash-display text-base text-dark-primary">
              Account Details
            </h4>
            <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider px-2 py-0.5 bg-indigo-50 text-dark-primary border border-indigo-200">
              <ShieldCheck className="size-3" />
              Avion Club
            </span>
          </div>
          <div className="space-y-1.5 text-sm text-[#505977]">
            <p className="font-medium text-dark-primary">{demoAccount.name}</p>
            <p className="flex items-center gap-2">
              <Mail className="size-3.5 text-light-text" />
              <span>{demoAccount.email}</span>
            </p>
            <p className="flex items-center gap-2 text-xs text-light-text pt-1">
              <Package className="size-3.5" />
              <span>Member since March 2024 · Free next-day delivery</span>
            </p>
          </div>
        </div>

        <div className="border border-border-gray p-5 space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-dark-primary" />
            <h4 className="font-clash-display text-base text-dark-primary">
              Default Shipping Address
            </h4>
          </div>
          <address className="not-italic text-sm text-[#505977] space-y-1 leading-relaxed">
            <p>No shipping address saved.</p>
          </address>
        </div>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        transition={springs.pill}
        onClick={signOut}
        className="font-medium inline-flex items-center gap-x-2 text-sm text-dark-primary hover:text-destructive transition-colors pt-2"
      >
        <span>Sign out</span>
        <icons.LogOut aria-hidden="true" className="size-4" />
      </motion.button>
    </div>
  )
}

export default ProfileAccount
