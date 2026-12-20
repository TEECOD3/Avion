"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"

import { springs } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

const FilterLinks = [
  {
    label: "All products",
    category: "",
    href: "/product-listing",
  },
  {
    label: "Plant pots",
    category: "plant-pots",
    href: "/product-listing?category=plant-pots",
  },
  {
    label: "Ceramics",
    category: "ceramics",
    href: "/product-listing?category=ceramics",
  },
  {
    label: "Tables",
    category: "tables",
    href: "/product-listing?category=tables",
  },
  {
    label: "Chairs",
    category: "chairs",
    href: "/product-listing?category=chairs",
  },
  {
    label: "Crockery",
    category: "crockery",
    href: "/product-listing?category=crockery",
  },
  {
    label: "Tableware",
    category: "tableware",
    href: "/product-listing?category=tableware",
  },
  {
    label: "Cutlery",
    category: "cutlery",
    href: "/product-listing?category=cutlery",
  },
]

const FilterNav = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const activeCategories = searchParams.getAll("category")

  return (
    <div className="text-light-text font-satoshi flex items-center gap-x-6 py-4 capitalize">
      {FilterLinks.map((link) => {
        const isActive =
          pathname === "/product-listing" &&
          (link.category === ""
            ? activeCategories.length === 0
            : activeCategories.includes(link.category))

        return (
          <Link
            key={link.label}
            href={link.href}
            className={cn(
              "relative py-1 cursor-pointer text-sm transition-colors hover:text-[#2A254B] whitespace-nowrap",
              isActive && "text-[#2A254B] font-semibold"
            )}
          >
            <span>{link.label}</span>
            {isActive && (
              <motion.span
                layoutId="avion-nav-indicator"
                transition={springs.pill}
                className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#2A254B]"
              />
            )}
          </Link>
        )
      })}
    </div>
  )
}

export default FilterNav
