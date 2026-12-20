"use client"

import React, { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { filterAndSortProducts, PRODUCTS } from "@/data/products"
import { useSearchModal } from "@/stores/modals/search-modal"
import { AnimatePresence, motion } from "framer-motion"
import { Search, X } from "lucide-react"

import { takeOff } from "@/lib/motion/flight"
import { isPlainNavigation } from "@/lib/motion/flight-box"
import { EASE_OUT, springs } from "@/lib/motion/tokens"

import { Modal } from "../modal"
import { Input } from "../ui/input"

export default function SearchModal() {
  const open = useSearchModal((state) => state.isOpen)
  const onClose = useSearchModal((state) => state.close)
  const router = useRouter()
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    if (!query.trim()) {
      return PRODUCTS.slice(0, 8)
    }
    return filterAndSortProducts(PRODUCTS, { query, sort: "popular" })
  }, [query])

  const handleClose = () => {
    onClose()
  }

  const handleViewAll = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    handleClose()
    router.push(
      trimmed
        ? `/product-listing?q=${encodeURIComponent(trimmed)}`
        : "/product-listing"
    )
  }

  return (
    <Modal onClose={handleClose} open={open} className="sm:max-w-[540px]">
      <div className="p-3">
        <h1 className="text-xl font-medium font-clash-display text-dark-primary">
          Search for products
        </h1>
        <form onSubmit={handleViewAll} className="mt-4 relative">
          <Search className="size-4 text-light-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chairs, ceramics, oak tables, designers..."
            className="w-full pl-9 pr-9 py-2.5 rounded-none border border-border-gray focus:outline-none focus:border-dark-primary placeholder:text-muted-foreground/60 transition-colors"
            autoFocus
          />
          <AnimatePresence>
            {query && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={springs.pill}
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-light-text hover:text-dark-primary"
              >
                <X className="size-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </form>

        <div className="flex items-center justify-between mt-3 mb-2 text-xs text-light-text">
          <span>
            {query.trim()
              ? `${results.length} ${results.length === 1 ? "result" : "results"} found`
              : "Popular products"}
          </span>
          {query.trim() && results.length > 0 && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleViewAll}
              className="text-dark-primary underline underline-offset-2"
            >
              View all in shop
            </motion.button>
          )}
        </div>

        <div className="flex flex-col gap-y-2 overflow-y-auto max-h-[340px] styled-scrollbar pr-1">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="py-10 text-center text-sm text-light-text"
              >
                No products matching &ldquo;{query}&rdquo;. Try another keyword.
              </motion.div>
            ) : (
              results.slice(0, 15).map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(idx * 0.025, 0.2),
                    ease: EASE_OUT,
                  }}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <Link
                    href={`/product-listing/product/${product.id}`}
                    onClick={(e) => {
                      if (isPlainNavigation(e)) {
                        const thumb = e.currentTarget.querySelector(
                          "[data-search-thumb]"
                        ) as HTMLElement | null
                        if (thumb) takeOff(thumb, `product-${product.id}`)
                      }
                      handleClose()
                    }}
                    className="border border-border-gray p-2 flex gap-x-3 items-center hover:bg-light-gray hover:border-dark-primary/30 transition-colors cursor-pointer"
                  >
                    <div
                      data-search-thumb
                      className="relative w-14 h-14 shrink-0 bg-light-gray overflow-hidden"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-dark-primary text-sm font-medium truncate">
                          {product.name}
                        </span>
                        <span className="text-dark-primary text-sm font-clash-display shrink-0">
                          £{product.price}
                        </span>
                      </div>
                      <span className="text-muted-foreground line-clamp-1 text-xs mt-0.5">
                        {product.categoryLabel} · {product.designerName}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  )
}
