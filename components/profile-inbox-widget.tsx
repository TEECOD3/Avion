"use client"

import React from "react"
import Link from "next/link"
import { InboxMessage } from "@/data/inbox"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, ChevronDown } from "lucide-react"

import { EASE_OUT } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

type Props = {
  message: InboxMessage
  expanded: boolean
  onToggle: () => void
}

const CATEGORY_STYLES: Record<InboxMessage["category"], string> = {
  Delivery: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Studio News": "bg-indigo-50 text-dark-primary border-indigo-200",
  "Order Update": "bg-sky-50 text-sky-800 border-sky-200",
  Feedback: "bg-amber-50 text-amber-800 border-amber-200",
  Billing: "bg-slate-100 text-slate-700 border-slate-200",
  "Care Guide": "bg-stone-100 text-stone-700 border-stone-200",
}

const ProfileInboxwidget = ({ message, expanded, onToggle }: Props) => {
  return (
    <motion.div
      layout
      className={cn(
        "border transition-colors",
        message.unread
          ? "border-dark-primary/30 bg-light-gray/70"
          : "border-border-gray bg-white hover:bg-light-gray/40"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-4 lg:p-5 flex flex-col gap-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {message.unread && (
              <span
                className="size-2 rounded-full bg-dark-primary shrink-0"
                aria-label="Unread message"
              />
            )}
            <span
              className={cn(
                "text-[11px] font-medium px-2 py-0.5 border uppercase tracking-wider",
                CATEGORY_STYLES[message.category]
              )}
            >
              {message.category}
            </span>
            {message.orderRef && (
              <span className="text-xs text-light-text font-mono">
                #{message.orderRef}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-light-text">
            <span>{message.date}</span>
            <ChevronDown
              className={cn(
                "size-4 transition-transform duration-200",
                expanded && "rotate-180"
              )}
            />
          </div>
        </div>

        <h4
          className={cn(
            "text-sm lg:text-base font-clash-display text-dark-primary",
            message.unread && "font-semibold"
          )}
        >
          {message.subject}
        </h4>

        {!expanded && (
          <p className="text-muted-foreground text-sm line-clamp-2">
            {message.preview}
          </p>
        )}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="px-4 lg:px-5 pb-5 pt-1 border-t border-border-gray/70 space-y-4">
              <p className="text-sm leading-relaxed text-[#505977] pt-3">
                {message.body}
              </p>
              {message.ctaHref && message.ctaLabel && (
                <Link
                  href={message.ctaHref}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-primary underline underline-offset-4 hover:text-primary"
                >
                  <span>{message.ctaLabel}</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default ProfileInboxwidget
