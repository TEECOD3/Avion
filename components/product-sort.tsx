"use client"

import React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { sortOptions } from "@/config/product"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ProductSort = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentSort = searchParams.get("sort") ?? "date"

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", value)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <Select value={currentSort} onValueChange={handleSortChange}>
      <SelectTrigger className="w-[190px]">
        <SelectValue placeholder="Sort By" />
      </SelectTrigger>
      <SelectContent>
        {sortOptions.map((sort) => (
          <SelectItem value={sort.value} key={sort.value}>
            {sort.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default ProductSort
