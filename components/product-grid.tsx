"use client"

import React, { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { filterAndSortProducts, PRODUCTS } from "@/data/products"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"

import { filteroptions } from "@/config/product"
import { EASE_OUT, springs } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

import { SearchError } from "./custom-icons/search-error"
import ProductCard from "./product-card"
import { buttonVariants } from "./ui/button"

const PAGE_SIZE = 12

function getOptionLabel(groupId: string, value: string): string {
  const group = filteroptions.find((g) => g.id === groupId)
  const option = group?.options.find((o) => o.value === value)
  return option?.label ?? value
}

const ProductGrid = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const categories = searchParams.getAll("category")
  const designers = searchParams.getAll("designer")
  const prices = searchParams.getAll("price")
  const query = searchParams.get("q") ?? ""
  const sort = searchParams.get("sort") ?? "date"

  const filterKey = searchParams.toString()

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [filterKey])

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        categories,
        designers,
        prices,
        query,
        sort,
      }),
    [categories, designers, prices, query, sort]
  )

  const displayedProducts = filteredProducts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProducts.length

  const activeChips: { group: string; value: string; label: string }[] = [
    ...categories.map((v) => ({
      group: "category",
      value: v,
      label: getOptionLabel("category", v),
    })),
    ...prices.map((v) => ({
      group: "price",
      value: v,
      label: getOptionLabel("price", v),
    })),
    ...designers.map((v) => ({
      group: "designer",
      value: v,
      label: getOptionLabel("designer", v),
    })),
    ...(query
      ? [{ group: "q", value: query, label: `Search: "${query}"` }]
      : []),
  ]

  const removeChip = (group: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (group === "q") {
      params.delete("q")
    } else {
      const remaining = params.getAll(group).filter((item) => item !== value)
      params.delete(group)
      remaining.forEach((item) => params.append(group, item))
    }
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-sm text-light-text normal-case">
          Showing{" "}
          <span className="font-medium text-dark-primary">
            {displayedProducts.length}
          </span>{" "}
          of{" "}
          <span className="font-medium text-dark-primary">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <AnimatePresence mode="popLayout">
            {activeChips.map((chip) => (
              <motion.button
                key={`${chip.group}-${chip.value}`}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                whileTap={{ scale: 0.93 }}
                transition={springs.pill}
                type="button"
                onClick={() => removeChip(chip.group, chip.value)}
                className="inline-flex items-center gap-1.5 bg-light-gray border border-border-gray px-3 py-1 text-xs text-dark-primary hover:bg-border-gray/60 transition-colors normal-case"
              >
                <span>{chip.label}</span>
                <X className="size-3" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="h-[50vh] flex items-center justify-center"
        >
          <div className="text-center normal-case">
            <h2 className="text-2xl text-dark-primary font-clash-display flex items-center justify-center gap-x-3">
              <span>No products found</span> <SearchError className="size-7" />
            </h2>
            <p className="text-muted-foreground mt-2">
              Try adjusting your filters or{" "}
              <Link
                href="/product-listing"
                scroll={false}
                className="text-dark-primary underline underline-offset-2 font-medium"
              >
                clear all filters
              </Link>
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="my-6 grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min((idx % PAGE_SIZE) * 0.035, 0.28),
                  ease: EASE_OUT,
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {hasMore && (
        <div className="w-full flex items-center justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={springs.pill}
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className={cn(
              buttonVariants({ variant: "gray" }),
              "bg-light-gray text-dark-primary max-w-max px-10 text-base hover:bg-light-text/20 mt-6 w-full p-6 transition duration-300 ease-out rounded-none"
            )}
          >
            Load more ({filteredProducts.length - visibleCount} remaining)
          </motion.button>
        </div>
      )}
    </>
  )
}

export default ProductGrid
