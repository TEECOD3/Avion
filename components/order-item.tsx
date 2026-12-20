"use client"

import React, { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product, PRODUCTS } from "@/data/products"

import { takeOff } from "@/lib/motion/flight"
import { isPlainNavigation } from "@/lib/motion/flight-box"
import { cn } from "@/lib/utils"

type Props = {
  product?: Product
  status?: string
  orderNumber?: string
  orderDate?: string
  statusTone?: "success" | "info" | "muted"
}

export default function OrderItem({
  product = PRODUCTS[0],
  status = "Out for delivery",
  orderNumber = "AVN-8492",
  orderDate = "18 Dec 2026",
  statusTone = "info",
}: Props) {
  const thumbRef = useRef<HTMLAnchorElement>(null)

  const badgeStyle =
    statusTone === "success"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : statusTone === "muted"
        ? "bg-slate-100 text-slate-600 border-slate-200"
        : "bg-indigo-50 text-dark-primary border-indigo-200"

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_auto] mt-1 gap-4 items-center py-4 border-b border-border-gray">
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
            className="object-cover object-center hover:scale-105 transition-transform duration-500"
            fill
            sizes="140px"
          />
        </Link>
        <div className="flex flex-col gap-y-1.5 text-dark-primary min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "text-[11px] uppercase tracking-wider px-2 py-0.5 border font-medium",
                badgeStyle
              )}
            >
              {status}
            </span>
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
          className="font-clash-display text-sm text-dark-primary hover:underline underline-offset-4 border border-border-gray px-4 py-2 hover:bg-light-gray transition-colors"
        >
          View item
        </Link>
      </div>
    </div>
  )
}
