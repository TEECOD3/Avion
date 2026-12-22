import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1 whitespace-nowrap border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider",
  {
    variants: {
      tone: {
        brand: "border-indigo-200 bg-indigo-50 text-dark-primary",
        success: "border-emerald-200 bg-emerald-50 text-emerald-800",
        notice: "border-sky-200 bg-sky-50 text-sky-800",
        warning: "border-amber-200 bg-amber-50 text-amber-800",
        muted: "border-slate-200 bg-slate-100 text-slate-600",
        neutral: "border-stone-200 bg-stone-100 text-stone-700",
      },
    },
    defaultVariants: {
      tone: "brand",
    },
  }
)

export type StatusTone = NonNullable<
  VariantProps<typeof statusBadgeVariants>["tone"]
>

export default function StatusBadge({
  tone,
  className,
  children,
}: {
  tone?: StatusTone
  className?: string
  children: React.ReactNode
}) {
  return (
    <span className={cn(statusBadgeVariants({ tone }), className)}>
      {children}
    </span>
  )
}
