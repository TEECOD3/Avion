"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, PRODUCTS } from "@/data/products"
import { useCartStore } from "@/stores/cart"
import { Trash2 } from "lucide-react"

import QuantityButton from "./quantity-buttons"
import { Button } from "./ui/button"
import { useToast } from "./ui/use-toast"

type Props = {
  product?: Product
  onRemove?: () => void
}

const SavedItem = ({ product = PRODUCTS[0], onRemove }: Props) => {
  const addItem = useCartStore((state) => state.addItem)
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)

  const handleAdd = () => {
    addItem(product, quantity)
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your basket.`,
    })
  }

  return (
    <div
      data-reveal
      className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[1fr_auto]"
    >
      <div className="flex items-center gap-x-5">
        <Link
          href={`/product-listing/product/${product.id}`}
          className="relative size-[110px] shrink-0 overflow-hidden bg-light-gray lg:size-[130px]"
        >
          <Image
            src={product.image}
            alt={product.name}
            className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
            fill
            sizes="140px"
          />
        </Link>
        <div className="flex min-w-0 flex-col gap-y-1.5 text-dark-primary">
          <Link
            href={`/product-listing/product/${product.id}`}
            className="truncate font-clash-display text-lg underline-offset-4 hover:underline lg:text-xl"
          >
            {product.name}
          </Link>
          <p className="line-clamp-2 max-w-md text-xs text-light-text sm:text-sm">
            {product.description}
          </p>
          <div className="flex items-center gap-x-4 pt-0.5">
            <span className="font-clash-display text-sm">£{product.price}</span>
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs text-light-text transition-colors hover:text-destructive"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:justify-end">
        <QuantityButton value={quantity} onChange={setQuantity} />
        <Button
          type="button"
          variant="blue"
          onClick={handleAdd}
          className="h-auto shrink-0 rounded-none px-5 py-3 text-sm text-white"
        >
          Add to cart
        </Button>
      </div>
    </div>
  )
}

export default SavedItem
