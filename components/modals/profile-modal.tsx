"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { INITIAL_INBOX_MESSAGES } from "@/data/inbox"
import { useDemoSession } from "@/stores/demo-session"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { icons } from "../custom-icons/Index"
import { Modal } from "../modal"
import ProfileAccount from "../profile-account"
import ProfileInboxwidget from "../profile-inbox-widget"

const ProfileModal = () => {
  const router = useRouter()
  const signedIn = useDemoSession((state) => state.signedIn)
  const [activeTab, setActiveTab] = useState("account")
  const [messages, setMessages] = useState(INITIAL_INBOX_MESSAGES.slice(0, 3))
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const isInbox = activeTab === "inbox"

  const onclose = () => {
    router.back()
  }

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
    )
  }

  return (
    <Modal open onClose={onclose} className="sm:max-w-[540px]">
      <div className="p-3">
        {!signedIn ? (
          <ProfileAccount />
        ) : (
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="w-full mt-4">
              <TabsTrigger
                value="account"
                className="w-full font-clash-display"
              >
                Account
              </TabsTrigger>
              <TabsTrigger
                value="inbox"
                className="w-full font-clash-display capitalize"
              >
                Inbox
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <div className="py-3 mt-3 flex flex-col gap-y-3">
                <ProfileAccount />
              </div>
            </TabsContent>
            <TabsContent value="inbox">
              <div className="py-3 mt-3 flex flex-col gap-y-3 max-h-[360px] overflow-y-auto styled-scrollbar pr-1">
                {messages.map((message) => (
                  <ProfileInboxwidget
                    key={message.id}
                    message={message}
                    expanded={expandedId === message.id}
                    onToggle={() => handleToggle(message.id)}
                  />
                ))}
              </div>
            </TabsContent>
            <Link
              href={isInbox ? "/profile/inbox" : "/profile/my-avion-account"}
              replace
              className="mt-4 cursor-pointer capitalize text-sm text-muted-foreground flex items-center hover:underline hover:underline-offset-4"
            >
              <span>{isInbox ? "View full inbox" : "View full profile"}</span>
              <icons.ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Tabs>
        )}
      </div>
    </Modal>
  )
}

export default ProfileModal
