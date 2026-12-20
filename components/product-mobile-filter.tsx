"use client"

import { useSearchParams } from "next/navigation"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { icons } from "./custom-icons/Index"
import ProductFilter from "./product-filter"

const ProductMobileFilter = () => {
  const searchParams = useSearchParams()
  const activeCount =
    searchParams.getAll("category").length +
    searchParams.getAll("price").length +
    searchParams.getAll("designer").length

  return (
    <Sheet>
      <SheetTrigger className="lg:hidden flex items-center gap-x-2 border border-border-gray px-4 py-2 text-sm text-dark-primary hover:bg-light-gray">
        <icons.Filter className="size-4" color="#2A254B" />
        <span>Filters</span>
        {activeCount > 0 && (
          <span className="bg-dark-primary text-white text-xs rounded-full px-1.5 py-0.5 leading-none">
            {activeCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetHeader className="mb-6 text-left">
          <SheetTitle className="font-clash-display text-dark-primary">
            Filter products
          </SheetTitle>
        </SheetHeader>
        <ProductFilter idPrefix="mobile" />
      </SheetContent>
    </Sheet>
  )
}

export default ProductMobileFilter
