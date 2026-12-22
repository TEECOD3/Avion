"use client"

import React from "react"
import Link from "next/link"
import { InboxMessage } from "@/data/inbox"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, ChevronDown } from "lucide-react"

import { EASE_OUT } from "@/lib/motion/tokens"
import { cn } from "@/lib/utils"

import StatusBadge, { type StatusTone } from "./status-badge"

type Props = {
  message: InboxMessage
  expanded: boolean
  onToggle: () => void
}

const CATEGORY_TONES: Record<InboxMessage["category"], StatusTone> = {
  Delivery: "success",
  "Studio News": "brand",
  "Order Update": "notice",
  Feedback: "warning",
  Billing: "muted",
  "Care Guide": "neutral",
}

const ProfileInboxwidget = ({ message, expanded, onToggle }: Props) => {
  return (
    <motion.div
      layout
      className={cn(
        "border transition-colors duration-300",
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
            <StatusBadge tone={CATEGORY_TONES[message.category]}>
              {message.category}
            </StatusBadge>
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
                "size-4 transition-transform duration-300",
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
          <p className="text-light-text text-sm line-clamp-2">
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
            transition={{ duration: 0.32, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="px-4 lg:px-5 pb-5 pt-1 border-t border-border-gray/70 space-y-4">
              <p className="text-sm leading-relaxed text-[#505977] pt-3">
                {message.body}
              </p>
              {message.ctaHref && message.ctaLabel && (
                <Link
                  href={message.ctaHref}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-dark-primary underline underline-offset-4 hover:text-primary"
                >
                  <span>{message.ctaLabel}</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
