"use client"

import React, { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, PRODUCTS } from "@/data/products"
import { motion } from "framer-motion"
import { Trash2 } from "lucide-react"

import { takeOff } from "@/lib/motion/flight"
import { isPlainNavigation } from "@/lib/motion/flight-box"

import { AnimatedAmount } from "./motion/primitives"
import QuantityButton from "./quantity-buttons"

type Props = {
  product?: Product
  quantity?: number
  onQuantityChange?: (next: number) => void
  onRemove?: () => void
}

const CartBasketItem = ({
  product = PRODUCTS[0],
  quantity = 1,
  onQuantityChange,
  onRemove,
}: Props) => {
  const thumbRef = useRef<HTMLAnchorElement>(null)
  const lineTotal = product.price * quantity

  return (
    <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr] mt-1 gap-x-5 items-center">
      <div className="flex gap-x-6 lg:gap-x-8 items-center">
        <Link
          ref={thumbRef}
          href={`/product-listing/product/${product.id}`}
          onClick={(e) => {
            if (isPlainNavigation(e) && thumbRef.current) {
              takeOff(thumbRef.current, `product-${product.id}`)
            }
          }}
          className="h-[180px] lg:size-[140px] relative max-lg:w-full shrink-0 bg-white overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            className="object-cover object-center hover:scale-105 transition-transform duration-500"
            fill
            sizes="150px"
          />
        </Link>
        <div className="lg:flex hidden flex-col gap-y-2 max-lg:w-full lg:max-w-[18rem] text-dark-primary">
          <Link
            href={`/product-listing/product/${product.id}`}
            className="text-xl font-clash-display hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
          <p className="text-sm text-light-text line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center gap-x-4 pt-1">
            <span className="font-clash-display text-base">
              £{product.price}
            </span>
            {onRemove && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs text-light-text hover:text-destructive transition-colors"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-y-6 lg:flex-row lg:items-center lg:place-content-center">
        <div className="flex lg:hidden flex-col gap-y-2 max-lg:w-full text-dark-primary">
          <Link
            href={`/product-listing/product/${product.id}`}
            className="text-lg font-clash-display"
          >
            {product.name}
          </Link>
          <p className="text-xs text-light-text line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <AnimatedAmount value={lineTotal} className="font-clash-display" />
            {onRemove && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs text-light-text hover:text-destructive transition-colors"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </motion.button>
            )}
          </div>
        </div>
        <div className="max-lg:flex max-lg:flex-col-reverse flex w-full items-center">
          <div className="w-full">
            <QuantityButton value={quantity} onChange={onQuantityChange} />
          </div>
          <div className="font-clash-display lg:flex lg:justify-end w-full hidden text-dark-primary text-lg">
            <AnimatedAmount value={lineTotal} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartBasketItem
