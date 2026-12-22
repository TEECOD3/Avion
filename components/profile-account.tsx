"use client"

import React from "react"
import Link from "next/link"
import { selectTotalItems, useCartStore } from "@/stores/cart"
import { demoAccount, useDemoSession } from "@/stores/demo-session"
import { selectFavouritesCount, useFavouritesStore } from "@/stores/favourites"
import { motion } from "framer-motion"
import { Mail, MapPin, Package, ShieldCheck, UserRound } from "lucide-react"

import { springs } from "@/lib/motion/tokens"
import { useHydrated } from "@/hooks/use-hydrated"

import { icons } from "./custom-icons/Index"
import { RevealGroup } from "./motion/reveal"
import ProfileEmptyState from "./profile-empty-state"
import { AccountSkeleton } from "./skeletons/profile-skeletons"
import StatusBadge from "./status-badge"

const METRIC_CARD =
  "border border-border-gray bg-light-gray/60 p-4 transition-colors duration-300 hover:border-border-dark hover:bg-light-gray"

const ProfileAccount = () => {
  const cartCount = useCartStore(selectTotalItems)
  const savedCount = useFavouritesStore(selectFavouritesCount)
  const signedIn = useDemoSession((state) => state.signedIn)
  const signOut = useDemoSession((state) => state.signOut)
  const hydrated = useHydrated()

  if (!hydrated) {
    return <AccountSkeleton />
  }

  if (!signedIn) {
    return (
      <ProfileEmptyState
        icon={UserRound}
        title="You’re browsing as a guest"
        description="Sign in to track your orders, keep your saved pieces in one place and read delivery updates."
        actionLabel="Sign in to Avion"
        actionHref="/sign-in"
      />
    )
  }

  const metrics = [
    { label: "Active orders", value: 2, href: "/profile/orders" },
    { label: "Saved items", value: savedCount, href: "/profile/saved-items" },
    { label: "In basket", value: cartCount, href: "/cart-basket" },
  ]

  return (
    <RevealGroup className="space-y-6">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {metrics.map((metric) => (
          <Link
            key={metric.label}
            href={metric.href}
            data-reveal
            className={METRIC_CARD}
          >
            <span className="text-xs uppercase tracking-wider text-light-text">
              {metric.label}
            </span>
            <p className="mt-1 font-clash-display text-2xl text-dark-primary">
              {metric.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div data-reveal className="space-y-3 border border-border-gray p-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-clash-display text-base text-dark-primary">
              Account Details
            </h4>
            <StatusBadge>
              <ShieldCheck className="size-3" />
              Avion Club
            </StatusBadge>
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

        <div data-reveal className="space-y-3 border border-border-gray p-5">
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

      <div data-reveal>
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
    </RevealGroup>
  )
}

export default ProfileAccount
