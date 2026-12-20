"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { selectTotalItems, useCartStore } from "@/stores/cart"
import { useDemoSession } from "@/stores/demo-session"
import { selectFavouritesCount, useFavouritesStore } from "@/stores/favourites"
import { useSearchModal } from "@/stores/modals/search-modal"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"

import { springs } from "@/lib/motion/tokens"
import { icons } from "@/components/custom-icons/Index"
import { AnimatedBadge } from "@/components/motion/primitives"

import FilterNav from "./filter-nav"

export const Navbar = () => {
  const openModal = useSearchModal((state) => state.open)
  const totalItems = useCartStore(selectTotalItems)
  const favouritesCount = useFavouritesStore(selectFavouritesCount)
  const [mounted, setMounted] = useState(false)
  const signedIn = useDemoSession((state) => state.signedIn)

  useEffect(() => {
    setMounted(true)
  }, [])

  const cartBadge = mounted ? totalItems : 0
  const favBadge = mounted ? favouritesCount : 0
  const accountPath = mounted && signedIn ? "/profile" : "/sign-in"
  const accountLabel = mounted && signedIn ? "My account" : "Sign in"

  return (
    <>
      <div className="w-full flex items-center justify-center h-[2.6rem] bg-dark-primary">
        <div className="text-white text-[10px] lg:text-base flex items-center font-light justify-center">
          <icons.Deliverywhite className="mr-1" />
          <span>
            Free delivery on all orders over £50 with code AVION50 at checkout
          </span>
        </div>
      </div>
      <nav className="container mx-auto flex w-full flex-col lg:px-4">
        <div className="flex w-full items-center justify-between py-4">
          <Link href="/">
            <motion.h1
              whileHover={{ opacity: 0.78 }}
              whileTap={{ scale: 0.96 }}
              transition={springs.pill}
              className="text-header-3 font-clash-display"
            >
              Avion
            </motion.h1>
          </Link>
          <div className="mx-auto hidden max-w-[65%] lg:block">
            <Suspense fallback={null}>
              <FilterNav />
            </Suspense>
          </div>

          <div className="hidden gap-x-4 lg:flex items-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              transition={springs.pill}
              onClick={() => openModal()}
              aria-label="Search products"
              className="p-1"
            >
              <icons.search className="cursor-pointer size-6" />
            </motion.button>

            <motion.div
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              transition={springs.pill}
            >
              <Link
                href="/profile/saved-items"
                className="relative block p-1"
                aria-label="Saved favourites"
              >
                <Heart className="cursor-pointer size-5 text-dark-primary stroke-[1.75]" />
                <AnimatedBadge count={favBadge} className="bg-rose-600" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              transition={springs.pill}
            >
              <Link
                href="/cart-basket"
                className="relative block p-1"
                aria-label="Cart"
              >
                <icons.cart className="cursor-pointer size-6" />
                <AnimatedBadge count={cartBadge} className="bg-dark-primary" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              transition={springs.pill}
            >
              <Link
                href={accountPath}
                className="block p-1"
                aria-label={accountLabel}
              >
                <icons.user className="size-4 cursor-pointer lg:size-6" />
              </Link>
            </motion.div>
          </div>

          <div className="flex gap-x-3 lg:hidden items-center">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              transition={springs.pill}
              onClick={() => openModal()}
              aria-label="Search products"
              className="p-1"
            >
              <icons.search className="cursor-pointer size-6" />
            </motion.button>
            <Link
              href="/profile/saved-items"
              className="relative p-1"
              aria-label="Saved favourites"
            >
              <Heart className="cursor-pointer size-5 text-dark-primary stroke-[1.75]" />
              <AnimatedBadge count={favBadge} className="bg-rose-600" />
            </Link>
            <Link
              href="/cart-basket"
              className="relative p-1"
              aria-label="Cart"
            >
              <icons.cart className="cursor-pointer size-6" />
              <AnimatedBadge count={cartBadge} className="bg-dark-primary" />
            </Link>
            <Link href={accountPath} className="p-1" aria-label={accountLabel}>
              <icons.user className="cursor-pointer size-6" />
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
