"use client"

import React, { useState } from "react"
import { InboxMessage, INITIAL_INBOX_MESSAGES } from "@/data/inbox"

import { RevealGroup } from "@/components/motion/reveal"
import ProfileInboxwidget from "@/components/profile-inbox-widget"
import {
  ProfileListAction,
  ProfileListBar,
} from "@/components/profile-list-bar"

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
    <RevealGroup className="space-y-4">
      <ProfileListBar
        summary={
          unreadCount > 0
            ? `${unreadCount} unread ${unreadCount === 1 ? "message" : "messages"}`
            : "All caught up"
        }
        action={
          unreadCount > 0 && (
            <ProfileListAction onClick={handleMarkAllRead}>
              Mark all as read
            </ProfileListAction>
          )
        }
      />

      <div className="space-y-3">
        {messages.map((message) => (
          <div key={message.id} data-reveal>
            <ProfileInboxwidget
              message={message}
              expanded={expandedId === message.id}
              onToggle={() => handleToggle(message.id)}
            />
          </div>
        ))}
      </div>
    </RevealGroup>
  )
}

export default InboxPage
