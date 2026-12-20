"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useFavouritesStore } from "@/stores/favourites"
import { AnimatePresence, motion } from "framer-motion"
import { Heart } from "lucide-react"

import { EASE_OUT } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import SavedItem from "@/components/saved-item"

const SavedItemsPage = () => {
  const items = useFavouritesStore((state) => state.items)
  const removeFavourite = useFavouritesStore((state) => state.removeFavourite)
  const clearFavourites = useFavouritesStore((state) => state.clearFavourites)
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-light-gray animate-pulse" />
        <div className="h-32 bg-light-gray animate-pulse" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="py-16 flex flex-col items-center justify-center text-center border border-dashed border-border-dark bg-light-gray/50 px-6"
      >
        <Heart className="size-10 text-light-text mb-4" />
        <h4 className="font-clash-display text-xl text-dark-primary">
          No saved items yet
        </h4>
        <p className="text-sm text-light-text mt-2 max-w-sm">
          Tap the heart icon on any product or click &ldquo;Save to
          favourites&rdquo; to keep pieces you love here.
        </p>
        <Link
          href="/product-listing"
          className={cn(
            buttonVariants({ variant: "blue" }),
            "rounded-none text-white mt-6 px-8 py-6"
          )}
        >
          Browse collection
        </Link>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2">
        <span className="text-sm text-light-text">
          {items.length} saved {items.length === 1 ? "item" : "items"}
        </span>
        <Button
          type="button"
          variant="link"
          onClick={clearFavourites}
          className="text-sm text-light-text hover:text-dark-primary underline underline-offset-4 p-0 h-auto"
        >
          Clear all
        </Button>
      </div>
      <AnimatePresence initial={false}>
        {items.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -24, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <SavedItem
              product={product}
              onRemove={() => {
                removeFavourite(product.id)
                toast({
                  title: "Removed from favourites",
                  description: `${product.name} was removed from your saved items.`,
                })
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default SavedItemsPage
