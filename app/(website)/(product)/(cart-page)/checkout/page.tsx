"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { selectSubtotal, useCartStore } from "@/stores/cart"
import { checkoutSignInPath, useDemoSession } from "@/stores/demo-session"

import { Button } from "@/components/ui/button"
import CartEmptyBasket from "@/components/cart-empty-basket"

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
})

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const subtotal = useCartStore(selectSubtotal)
  const clearCart = useCartStore((state) => state.clearCart)
  const signedIn = useDemoSession((state) => state.signedIn)
  const [mounted, setMounted] = useState(false)
  const [orderTotal, setOrderTotal] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const needsSignIn = mounted && items.length > 0 && !signedIn

  useEffect(() => {
    if (needsSignIn) router.replace(checkoutSignInPath)
  }, [needsSignIn, router])

  const placeDemoOrder = () => {
    setOrderTotal(subtotal)
    clearCart()
  }

  if (mounted && items.length === 0 && orderTotal === null) {
    return (
      <section className="min-h-[70vh] bg-light-gray">
        <CartEmptyBasket />
      </section>
    )
  }

  return (
    <section className="min-h-[70vh] bg-light-gray">
      <div className="container mx-auto max-w-3xl py-8 lg:py-16">
        <h1 className="mb-6 font-clash-display text-3xl text-dark-primary">
          Checkout
        </h1>
        {!mounted ? (
          <p role="status">Loading your cart…</p>
        ) : needsSignIn ? (
          <p role="status">Opening sign-in…</p>
        ) : orderTotal !== null ? (
          <div className="space-y-4 bg-white p-6">
            <h2 className="font-clash-display text-2xl" role="status">
              Demo order placed
            </h2>
            <p>Order subtotal {currency.format(orderTotal)}.</p>
            <Button asChild className="rounded-none">
              <Link href="/product-listing">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-6 bg-white p-6">
            <h2 className="font-clash-display text-2xl">Order summary</h2>
            <ul className="divide-y divide-border-gray">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex justify-between gap-4 py-3"
                >
                  <div>
                    <p>{product.name}</p>
                    <p className="text-sm text-light-text">
                      Quantity {quantity}
                    </p>
                  </div>
                  <span>{currency.format(product.price * quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between gap-4 border-t border-border-gray pt-4 font-medium">
              <span>Subtotal</span>
              <span>{currency.format(subtotal)}</span>
            </div>
            <p className="text-sm text-light-text">
              This is a demo checkout. No payment will be collected.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/cart-basket"
                className="underline underline-offset-4"
              >
                Back to cart
              </Link>
              <Button
                type="button"
                className="rounded-none"
                onClick={placeDemoOrder}
              >
                Place demo order
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
