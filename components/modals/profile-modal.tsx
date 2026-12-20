"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useDemoSession } from "@/stores/demo-session"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { icons } from "../custom-icons/Index"
import { Modal } from "../modal"
import ProfileAccount from "../profile-account"
import ProfileInboxwidget from "../profile-inbox-widget"

const ProfileModal = () => {
  const router = useRouter()
  const signedIn = useDemoSession((state) => state.signedIn)
  const onclose = () => {
    router.back()
  }

  return (
    <Modal open onClose={onclose} className="sm:w-[500px]">
      <div className="p-3">
        {!signedIn ? (
          <ProfileAccount />
        ) : (
          <Tabs defaultValue="account" className="w-full">
            <TabsList className="w-full mt-4">
              <TabsTrigger
                value="account"
                className="w-full font-clash-display"
              >
                Account
              </TabsTrigger>
              <TabsTrigger
                value="password"
                className="w-full font-clash-display"
              >
                inbox
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <div className="py-3 mt-3 flex flex-col gap-y-3">
                <ProfileAccount />
              </div>
            </TabsContent>
            <TabsContent value="password">
              <div className="py-3 mt-3 flex flex-col gap-y-3">
                <ProfileInboxwidget />
                <ProfileInboxwidget />
              </div>
            </TabsContent>
            <Link
              href="/profile/my-avion-account"
              className="mt-4 cursor-pointer capitalize text-sm text-muted-foreground flex items-center hover:underline hover:underline-offset-4"
            >
              <span>view more</span> <icons.ArrowUpRight className="size-4" />
            </Link>
          </Tabs>
        )}
      </div>
    </Modal>
  )
}

export default ProfileModal
