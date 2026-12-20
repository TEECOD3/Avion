"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { Product } from "@/data/products"
import { useCartStore } from "@/stores/cart"
import { useFavouritesStore } from "@/stores/favourites"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Heart } from "lucide-react"

import { EASE_OUT, springs, stagger, staggerItem } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

import { icons } from "./custom-icons/Index"
import { AnimatedAmount } from "./motion/primitives"
import { useToast } from "./ui/use-toast"

type Props = {
  product: Product
}

const ProductDetailDesc = ({ product }: Props) => {
  const addItem = useCartStore((state) => state.addItem)
  const toggleFavourite = useFavouritesStore((state) => state.toggleFavourite)
  const isSavedInStore = useFavouritesStore((state) =>
    state.items.some((item) => item.id === product.id)
  )
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const saved = mounted && isSavedInStore

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1)
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAddedToCart(true)
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} (£${product.price * quantity}) added to your basket.`,
    })
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleToggleFavourite = () => {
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
    <motion.div
      variants={stagger(0.06, 0.12)}
      initial="hidden"
      animate="show"
      className="flex flex-col max-lg:p-4 space-y-6"
    >
      <motion.div
        variants={staggerItem}
        className="flex items-center gap-2 text-xs uppercase tracking-wider text-light-text"
      >
        <Link
          href={`/product-listing?category=${product.category}`}
          className="hover:text-dark-primary underline-offset-4 hover:underline"
        >
          {product.categoryLabel}
        </Link>
        <span>·</span>
        <Link
          href={`/product-listing?designer=${product.designer}`}
          className="hover:text-dark-primary underline-offset-4 hover:underline"
        >
          By {product.designerName}
        </Link>
      </motion.div>

      <motion.div
        variants={staggerItem}
        className="text-dark-primary font-clash-display space-y-1"
      >
        <h3 className="text-2xl md:text-header-3 lg:text-header-1">
          {product.name}
        </h3>
        <h5 className="text-xl md:text-header-4 lg:text-header-3">
          £{product.price}
        </h5>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-3">
        <h5 className="text-dark-primary font-clash-display max-sm:text-base">
          Description
        </h5>
        <p className="max-sm:text-[14px] leading-relaxed">
          {product.description}
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm lg:text-base">
          {product.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        variants={staggerItem}
        className="font-clash-display capitalize"
      >
        <h4 className="body-medium font-clash-display mb-4 text-dark-primary">
          Dimensions
        </h4>
        <div className="flex w-full lg:max-w-[16rem] justify-between border-t border-border-gray pt-4">
          <div className="flex flex-col gap-y-1.5 body-small">
            <h5 className="text-dark-primary">Height</h5>
            <span>{product.dimensions.height}</span>
          </div>
          <div className="flex flex-col gap-y-1.5 body-small">
            <h5 className="text-dark-primary">Width</h5>
            <span>{product.dimensions.width}</span>
          </div>
          <div className="flex flex-col gap-y-1.5 body-small">
            <h5 className="text-dark-primary">Depth</h5>
            <span>{product.dimensions.depth}</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <h4 className="body-medium font-clash-display mb-3 text-dark-primary">
          Quantity
        </h4>
        <div className="flex items-center justify-center max-w-[10rem] py-1 bg-white border border-border-gray">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={handleDecrement}
            aria-label="Decrease quantity"
            className="flex items-center justify-center flex-1 py-2 cursor-pointer hover:bg-light-gray transition-colors"
          >
            <icons.Minus className="size-4" />
          </motion.button>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10)
              if (!isNaN(val) && val >= 1) setQuantity(val)
            }}
            className="block text-base px-2 py-1.5 bg-white w-[40%] text-dark-primary text-center focus:outline-none border-none"
          />
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={handleIncrement}
            aria-label="Increase quantity"
            className="flex items-center justify-center flex-1 py-2 cursor-pointer hover:bg-light-gray transition-colors"
          >
            <icons.Plus className="size-4" />
          </motion.button>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="flex flex-wrap gap-4 pt-2">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={springs.pill}
          onClick={handleAddToCart}
          className="inline-flex items-center justify-center gap-2 bg-dark-primary hover:bg-dark-primary/90 text-white text-sm font-medium rounded-none capitalize px-8 py-4 transition-colors min-w-[205px]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {addedToCart ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="inline-flex items-center gap-2"
              >
                <Check className="size-4" />
                <span>Added ({quantity}) to cart</span>
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="inline-flex items-center gap-1.5"
              >
                <span>Add to cart ·</span>
                <AnimatedAmount value={product.price * quantity} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={springs.pill}
          onClick={handleToggleFavourite}
          className={cn(
            "relative inline-flex items-center justify-center gap-2 text-sm font-medium rounded-none capitalize px-8 py-4 border border-border-gray transition-colors",
            saved
              ? "bg-dark-primary text-white hover:bg-dark-primary/90"
              : "text-dark-primary bg-white hover:bg-dark-primary hover:text-white"
          )}
        >
          <span className="relative grid place-items-center">
            <AnimatePresence>
              {burst > 0 && saved && (
                <motion.span
                  key={burst}
                  aria-hidden
                  className="pointer-events-none absolute -inset-2 rounded-full border-2 border-rose-400"
                  initial={{ scale: 0.6, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  onAnimationComplete={() => setBurst(0)}
                />
              )}
            </AnimatePresence>
            <motion.span
              key={saved ? "saved" : "unsaved"}
              initial={saved ? { scale: 0.4 } : false}
              animate={{ scale: 1 }}
              transition={springs.bouncy}
            >
              <Heart className={cn("size-4", saved && "fill-current")} />
            </motion.span>
          </span>
          <span>{saved ? "Saved to favourites" : "Save to favourites"}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export default ProductDetailDesc
