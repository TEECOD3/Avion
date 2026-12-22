import * as React from "react"

import { cn } from "@/lib/utils"

export function ProfileListBar({
  summary,
  action,
}: {
  summary: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div
      data-reveal
      className="flex min-h-9 items-center justify-between gap-4 border-b border-border-gray pb-3"
    >
      <p className="text-sm text-light-text">{summary}</p>
      {action}
    </div>
  )
}

export function ProfileListAction({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "text-sm text-light-text underline underline-offset-4 transition-colors hover:text-dark-primary",
        className
      )}
      {...props}
    />
  )
}
