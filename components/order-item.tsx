"use client"

import React, { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, PRODUCTS } from "@/data/products"

import { takeOff } from "@/lib/motion/flight"
import { isPlainNavigation } from "@/lib/motion/flight-box"

import StatusBadge, { type StatusTone } from "./status-badge"

type Props = {
  product?: Product
  status?: string
  orderNumber?: string
  orderDate?: string
  statusTone?: StatusTone
}

export default function OrderItem({
  product = PRODUCTS[0],
  status = "Out for delivery",
  orderNumber = "AVN-8492",
  orderDate = "18 Dec 2026",
  statusTone = "brand",
}: Props) {
  const thumbRef = useRef<HTMLAnchorElement>(null)

  return (
    <div
      data-reveal
      className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[1fr_auto]"
    >
      <div className="flex gap-x-5 items-center">
        <Link
          ref={thumbRef}
          href={`/product-listing/product/${product.id}`}
          onClick={(e) => {
            if (isPlainNavigation(e) && thumbRef.current) {
              takeOff(thumbRef.current, `product-${product.id}`)
            }
          }}
          className="size-[110px] lg:size-[130px] relative shrink-0 bg-light-gray overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
            fill
            sizes="140px"
          />
        </Link>
        <div className="flex flex-col gap-y-1.5 text-dark-primary min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone={statusTone}>{status}</StatusBadge>
            <span className="text-xs text-light-text font-mono">
              #{orderNumber}
            </span>
            <span className="text-xs text-light-text">· {orderDate}</span>
          </div>
          <Link
            href={`/product-listing/product/${product.id}`}
            className="text-lg lg:text-xl font-clash-display hover:underline underline-offset-4 truncate"
          >
            {product.name}
          </Link>
          <p className="text-xs sm:text-sm text-light-text line-clamp-2 max-w-md">
            {product.description}
          </p>
          <span className="font-clash-display text-sm text-dark-primary pt-0.5">
            £{product.price}
          </span>
        </div>
      </div>

      <div className="flex sm:justify-end">
        <Link
          href={`/product-listing/product/${product.id}`}
          className="border border-border-gray px-5 py-2.5 font-clash-display text-sm text-dark-primary transition-colors duration-300 hover:border-dark-primary hover:bg-dark-primary hover:text-white"
        >
          View item
        </Link>
      </div>
    </div>
  )
}
