"use client"

import React from "react"
import { useFavouritesStore } from "@/stores/favourites"
import { AnimatePresence, motion } from "framer-motion"
import { Heart } from "lucide-react"

import { EASE_OUT } from "@/lib/motion/tokens"
import { useHydrated } from "@/hooks/use-hydrated"
import { useToast } from "@/components/ui/use-toast"
import { RevealGroup } from "@/components/motion/reveal"
import ProfileEmptyState from "@/components/profile-empty-state"
import {
  ProfileListAction,
  ProfileListBar,
} from "@/components/profile-list-bar"
import SavedItem from "@/components/saved-item"
import { SavedItemsSkeleton } from "@/components/skeletons/profile-skeletons"

const SavedItemsPage = () => {
  const items = useFavouritesStore((state) => state.items)
  const removeFavourite = useFavouritesStore((state) => state.removeFavourite)
  const clearFavourites = useFavouritesStore((state) => state.clearFavourites)
  const { toast } = useToast()
  const hydrated = useHydrated()

  if (!hydrated) {
    return <SavedItemsSkeleton />
  }

  if (items.length === 0) {
    return (
      <ProfileEmptyState
        icon={Heart}
        title="No saved items yet"
        description="Tap the heart icon on any product or click “Save to favourites” to keep pieces you love here."
        actionLabel="Browse collection"
        actionHref="/product-listing"
      />
    )
  }

  return (
    <RevealGroup className="space-y-4">
      <ProfileListBar
        summary={`${items.length} saved ${items.length === 1 ? "item" : "items"}`}
        action={
          <ProfileListAction onClick={clearFavourites}>
            Clear all
          </ProfileListAction>
        }
      />
      <div className="divide-y divide-border-gray">
        <AnimatePresence initial={false}>
          {items.map((product) => (
            <motion.div
              key={product.id}
              layout
              exit={{ opacity: 0, x: -24, height: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="overflow-hidden"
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
    </RevealGroup>
  )
}

export default SavedItemsPage
