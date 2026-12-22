"use client"

import React from "react"
import Link from "next/link"
import { selectTotalItems, useCartStore } from "@/stores/cart"
import { demoAccount, useDemoSession } from "@/stores/demo-session"
import { selectFavouritesCount, useFavouritesStore } from "@/stores/favourites"
import { motion } from "framer-motion"
import {
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  UserRound,
} from "lucide-react"

import { springs } from "@/lib/motion/tokens"
import { useHydrated } from "@/hooks/use-hydrated"

import { icons } from "./custom-icons/Index"
import { RevealGroup } from "./motion/reveal"
import ProfileEmptyState from "./profile-empty-state"
import { AccountSkeleton } from "./skeletons/profile-skeletons"
import StatusBadge from "./status-badge"

const DETAIL_CARD = "flex flex-col border border-border-gray"
const DETAIL_CARD_HEADER =
  "flex min-h-12 items-center justify-between gap-3 border-b border-border-gray px-5 py-3"
const DETAIL_CARD_LABEL = "text-xs uppercase tracking-wider text-light-text"

const ACCOUNT_FACTS = [
  { icon: Mail, text: demoAccount.email },
  { icon: Package, text: "Member since March 2024" },
  { icon: Truck, text: "Free next-day delivery" },
]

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
        <section data-reveal className={DETAIL_CARD}>
          <header className={DETAIL_CARD_HEADER}>
            <h4 className={DETAIL_CARD_LABEL}>Account details</h4>
            <StatusBadge>
              <ShieldCheck className="size-3" />
              Avion Club
            </StatusBadge>
          </header>
          <div className="space-y-3 p-5">
            <p className="font-clash-display text-lg text-dark-primary">
              {demoAccount.name}
            </p>
            <ul className="space-y-2 text-sm text-[#505977]">
              {ACCOUNT_FACTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-light-text" />
                  <span className="min-w-0 break-words">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section data-reveal className={DETAIL_CARD}>
          <header className={DETAIL_CARD_HEADER}>
            <h4 className={DETAIL_CARD_LABEL}>Default shipping address</h4>
          </header>
          <div className="flex flex-1 items-start gap-4 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border-gray bg-light-gray">
              <MapPin className="size-4 text-dark-primary" />
            </span>
            <div className="space-y-1">
              <p className="font-clash-display text-lg text-dark-primary">
                No address saved yet
              </p>
              <p className="text-sm text-light-text">
                Your delivery address will appear here once it is saved to your
                account.
              </p>
            </div>
          </div>
        </section>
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
