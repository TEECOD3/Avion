"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, PRODUCTS } from "@/data/products"
import { useCartStore } from "@/stores/cart"
import { useFavouritesStore } from "@/stores/favourites"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Heart, ShoppingBag } from "lucide-react"

import { takeOff } from "@/lib/motion/flight"
import { FlightBox, isPlainNavigation } from "@/lib/motion/flight-box"
import { springs } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

import { useToast } from "./ui/use-toast"

type Props = {
  product?: Product
}

const ProductCard = ({ product = PRODUCTS[0] }: Props) => {
  const addItem = useCartStore((state) => state.addItem)
  const toggleFavourite = useFavouritesStore((state) => state.toggleFavourite)
  const isSavedInStore = useFavouritesStore((state) =>
    state.items.some((item) => item.id === product.id)
  )
  const { toast } = useToast()
  const boxRef = useRef<HTMLElement>(null)
  const [mounted, setMounted] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isSaved = mounted && isSavedInStore
  const flightId = `product-${product.id}`

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlainNavigation(e) && boxRef.current) {
      takeOff(boxRef.current, flightId)
    }
  }

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    setJustAdded(true)
    toast({
      title: "Added to cart",
      description: `${product.name} (£${product.price}) added to your basket.`,
    })
    setTimeout(() => setJustAdded(false), 1500)
  }

  const handleToggleFavourite = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleFavourite(product)
    if (added) setBurst((c) => c + 1)
    toast({
      title: added ? "Saved to favourites" : "Removed from favourites",
      description: added
        ? `${product.name} was added to your saved items.`
        : `${product.name} was removed from your saved items.`,
    })
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={springs.soft}
      className="w-full group relative"
    >
      <Link
        href={`/product-listing/product/${product.id}`}
        onClick={handleNavigate}
        className="w-full block"
      >
        <div className="w-full overflow-hidden">
          <FlightBox
            ref={boxRef}
            id={flightId}
            arrives
            className="relative block h-[220px] sm:h-[280px] lg:h-[360px] w-full overflow-hidden bg-light-gray"
          >
            <Image
              className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out group-hover:brightness-95"
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            {product.isNew && (
              <motion.span
                initial={{ opacity: 0, scale: 0.85, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ ...springs.bouncy, delay: 0.12 }}
                className="absolute top-3 left-3 bg-white/95 text-dark-primary text-[11px] uppercase tracking-wider px-2.5 py-1 font-medium shadow-sm backdrop-blur-sm"
              >
                New
              </motion.span>
            )}
          </FlightBox>

          <div className="mt-3 lg:mt-5 space-y-1.5 pb-4">
            <p className="text-base lg:text-lg font-clash-display text-dark-primary line-clamp-1 group-hover:underline underline-offset-4">
              {product.name}
            </p>
            <div className="flex items-center justify-between text-sm lg:text-base">
              <span className="text-dark-primary font-medium">
                £{product.price}
              </span>
              <span className="text-xs text-light-text hidden sm:inline">
                {product.categoryLabel}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Heart Save Button with burst ring */}
      <motion.button
        type="button"
        onClick={handleToggleFavourite}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.82 }}
        transition={springs.pill}
        aria-label={
          isSaved
            ? `Remove ${product.name} from favourites`
            : `Save ${product.name} to favourites`
        }
        className={cn(
          "absolute top-3 right-3 size-9 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-sm backdrop-blur-sm transition-opacity duration-200 z-10",
          isSaved
            ? "text-rose-600 opacity-100"
            : "text-dark-primary opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
        )}
      >
        <AnimatePresence>
          {burst > 0 && isSaved && (
            <motion.span
              key={burst}
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-rose-500"
              initial={{ scale: 0.7, opacity: 0.8 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              onAnimationComplete={() => setBurst(0)}
            />
          )}
        </AnimatePresence>
        <motion.span
          key={isSaved ? "saved" : "unsaved"}
          initial={isSaved ? { scale: 0.4 } : false}
          animate={{ scale: 1 }}
          transition={springs.bouncy}
          className="grid place-items-center"
        >
          <Heart
            className={cn("size-4", isSaved && "fill-rose-600 text-rose-600")}
          />
        </motion.span>
      </motion.button>

      {/* Quick Add to Cart Button */}
      <motion.button
        type="button"
        onClick={handleQuickAdd}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        transition={springs.pill}
        aria-label={`Add ${product.name} to cart`}
        className="absolute top-[174px] sm:top-[234px] lg:top-[314px] right-3 bg-white/95 hover:bg-dark-primary text-dark-primary hover:text-white px-3 py-2 text-xs font-medium flex items-center gap-1.5 shadow-sm backdrop-blur-sm transition-all duration-200 z-10 opacity-100 lg:opacity-0 lg:translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0"
      >
        <AnimatePresence mode="wait" initial={false}>
          {justAdded ? (
            <motion.span
              key="added"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={springs.bouncy}
              className="flex items-center gap-1.5"
            >
              <Check className="size-3.5" />
              <span>Added</span>
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={springs.pill}
              className="flex items-center gap-1.5"
            >
              <ShoppingBag className="size-3.5" />
              <span>Add to cart</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.article>
  )
}

export default ProductCard
