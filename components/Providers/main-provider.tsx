"use client"

import React, { ReactNode } from "react"
import { MotionConfig } from "framer-motion"

import { Toaster } from "@/components/ui/toaster"

import ModalsProvider from "./modals-provider"

type Props = {
  children: ReactNode
}

function MainProvider({ children }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <div>
        <ModalsProvider>{children}</ModalsProvider>
        <Toaster />
      </div>
    </MotionConfig>
  )
}

export default MainProvider
