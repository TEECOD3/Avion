"use client"

import React, { useState } from "react"
import { InboxMessage, INITIAL_INBOX_MESSAGES } from "@/data/inbox"

import { Button } from "@/components/ui/button"
import ProfileInboxwidget from "@/components/profile-inbox-widget"

const InboxPage = () => {
  const [messages, setMessages] = useState<InboxMessage[]>(
    INITIAL_INBOX_MESSAGES
  )
  const [expandedId, setExpandedId] = useState<string | null>(
    INITIAL_INBOX_MESSAGES[0]?.id ?? null
  )

  const unreadCount = messages.filter((m) => m.unread).length

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
    )
  }

  const handleMarkAllRead = () => {
    setMessages((prev) => prev.map((m) => ({ ...m, unread: false })))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-1">
        <p className="text-sm text-light-text">
          {unreadCount > 0
            ? `${unreadCount} unread ${unreadCount === 1 ? "message" : "messages"}`
            : "All caught up"}
        </p>
        {unreadCount > 0 && (
          <Button
            type="button"
            variant="link"
            onClick={handleMarkAllRead}
            className="text-sm text-dark-primary underline underline-offset-4 p-0 h-auto"
          >
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {messages.map((message) => (
          <ProfileInboxwidget
            key={message.id}
            message={message}
            expanded={expandedId === message.id}
            onToggle={() => handleToggle(message.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default InboxPage
