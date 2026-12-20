"use client"

import React, { useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import newsletterBg from "@/public/assets/Images/Image.png"

import { cn } from "@/lib/utils"

import { Button } from "./ui/button"
import { Input } from "./ui/input"

const NewsLetter = () => {
  const pathname = usePathname()
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  if (pathname === "/cart-basket") return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <section className="relative py-20 flex items-center justify-center overflow-hidden">
      <Image
        src={newsletterBg}
        alt="Avion studio interior"
        fill
        placeholder="blur"
        className="object-cover object-center brightness-[0.45]"
      />
      <div className="relative z-10 container py-12 lg:py-16 bg-white/95 backdrop-blur-sm max-w-4xl mx-4">
        <div className="text-center w-full space-y-4">
          <p className="text-xl lg:text-3xl font-clash-display text-dark-primary">
            Join the club and get the benefits
          </p>
          <p className="max-w-xl mx-auto text-light-text text-sm lg:text-base">
            Sign up for our newsletter and receive exclusive offers on new
            ranges, sales, pop up stores and more
          </p>
        </div>

        {subscribed ? (
          <p className="mt-10 text-center text-dark-primary font-clash-display text-lg">
            Welcome to the Avion club — check your inbox for 10% off your first
            order.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex mt-12 max-w-xl mx-auto">
            <div className="bg-light-gray w-full flex items-center px-2">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-none outline-none text-dark-primary text-sm lg:text-base focus-visible:ring-0 bg-transparent"
                placeholder="your@email.com"
              />
            </div>
            <Button
              type="submit"
              variant="blue"
              className={cn(
                "rounded-none mx-auto w-[34%] text-white py-7 shrink-0"
              )}
            >
              Sign Up
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}

export default NewsLetter
