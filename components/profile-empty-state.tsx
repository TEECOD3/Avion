"use client"

import * as React from "react"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { useReveal } from "@/components/motion/reveal"

export default function ProfileEmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  icon: LucideIcon
  title: string
  description: string
  actionLabel: string
  actionHref: string
}) {
  const ref = useReveal<HTMLDivElement>({ stagger: 0.08 })

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center border border-dashed border-border-dark bg-light-gray/50 px-6 py-16 text-center"
    >
      <span
        data-reveal
        className="mb-5 flex size-14 items-center justify-center rounded-full border border-border-gray bg-white"
      >
        <Icon className="size-6 text-dark-primary" />
      </span>
      <span data-reveal="mask" className="block overflow-hidden pb-0.5">
        <h4 className="font-clash-display text-xl text-dark-primary">
          {title}
        </h4>
      </span>
      <p data-reveal className="mt-2 max-w-sm text-sm text-light-text">
        {description}
      </p>
      <Link
        data-reveal
        href={actionHref}
        className={cn(
          buttonVariants({ variant: "blue" }),
          "mt-6 rounded-none px-8 py-6 text-white"
        )}
      >
        {actionLabel}
      </Link>
    </div>
  )
}
