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
    <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr] mt-1 gap-x-5 items-center py-4 border-b border-border-gray">
      <div className="flex gap-x-6 items-center">
        <Link
          href={`/product-listing/product/${product.id}`}
          className="h-[180px] lg:size-[140px] relative max-lg:w-full shrink-0 bg-light-gray overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            className="object-cover object-center hover:scale-105 transition-transform duration-300"
            fill
            sizes="150px"
          />
        </Link>
        <div className="lg:flex hidden flex-col gap-y-2 max-lg:w-full lg:max-w-[16rem] text-dark-primary">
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
            <span className="font-clash-display">£{product.price}</span>
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs text-light-text hover:text-destructive transition-colors"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-y-4 lg:flex-row lg:items-center lg:place-content-center">
        <div className="flex lg:hidden flex-col gap-y-2 max-lg:w-full text-dark-primary">
          <span className="text-lg font-clash-display">{product.name}</span>
          <p className="text-xs text-light-text line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-clash-display">£{product.price}</span>
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs text-light-text hover:text-destructive transition-colors"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
        <div className="max-lg:flex max-lg:flex-col flex w-full items-center gap-4 justify-end">
          <QuantityButton value={quantity} onChange={setQuantity} />
          <Button
            type="button"
            variant="blue"
            onClick={handleAdd}
            className="rounded-none text-white px-5 py-5 text-sm shrink-0"
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SavedItem
