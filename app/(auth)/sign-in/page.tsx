import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import SigninForm from "@/components/auth-sign-in-form"

type Props = {
  searchParams: { next?: string | string[] }
}

export const metadata = {
  title: "Sign in",
  description: "Sign in to Avion with the demo account.",
}

export default function SignInPage({ searchParams }: Props) {
  const forCheckout = searchParams.next === "/checkout"

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#faf9f6] px-6 text-dark-primary sm:px-10">
      <header className="flex min-h-[4.5rem] items-center justify-between gap-4 border-b border-dark-primary/10">
        <Link href="/" className="font-clash-display text-2xl leading-none">
          Avion
        </Link>
        <Link
          href={forCheckout ? "/cart-basket" : "/"}
          className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline hover:underline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {forCheckout ? "Back to cart" : "Back to shop"}
        </Link>
      </header>
      <div className="flex flex-1 items-start justify-center py-14 sm:py-20 lg:items-center">
        <div className="w-full max-w-[27rem]">
          <h1 className="text-balance font-clash-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            {forCheckout ? "Sign in to check out" : "Sign in to Avion"}
          </h1>
          <p className="mb-7 mt-3 max-w-[34ch] text-base leading-relaxed text-light-text">
            {forCheckout
              ? "Use the demo account to review your order. Your cart is saved."
              : "Use the demo account to explore your profile and try checkout."}
          </p>
          <SigninForm forCheckout={forCheckout} />
        </div>
      </div>
    </div>
  )
}
