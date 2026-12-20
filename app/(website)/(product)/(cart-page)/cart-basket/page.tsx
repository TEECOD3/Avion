"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { selectSubtotal, useCartStore } from "@/stores/cart"
import { AnimatePresence, motion } from "framer-motion"

import { EASE_OUT } from "@/lib/motion/tokens"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import CartBasketItem from "@/components/cart-basket-item"
import CartEmptyBasket from "@/components/cart-empty-basket"
import { AnimatedAmount } from "@/components/motion/primitives"

const CartBasketPage = () => {
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)
  const subtotal = useCartStore(selectSubtotal)
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <section className="bg-light-gray min-h-[70vh]">
        <div className="container mx-auto py-16">
          <div className="h-8 w-56 bg-border-gray/60 animate-pulse mb-10" />
          <div className="space-y-6">
            <div className="h-32 bg-white/70 animate-pulse" />
            <div className="h-32 bg-white/70 animate-pulse" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-light-gray min-h-[70vh]">
      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          <CartEmptyBasket />
        </motion.div>
      ) : (
        <div className="container mx-auto py-8 lg:py-16">
          <div>
            <div className="flex items-center justify-between">
              <h4 className="text-2xl md:text-3xl font-clash-display text-dark-primary">
                Your shopping cart
              </h4>
              <Button
                type="button"
                variant="link"
                onClick={clearCart}
                className="text-sm text-light-text hover:text-dark-primary underline underline-offset-4 p-0 h-auto"
              >
                Clear cart
              </Button>
            </div>
            <div className="hidden w-full lg:grid grid-cols-[3fr_1fr_1fr] mt-12 capitalize font-clash-display text-dark-primary">
              <span>product</span>
              <div className="flex justify-start">
                <span>quantity</span>
              </div>
              <div className="flex justify-end">
                <span>Total</span>
              </div>
            </div>

            <div className="h-[1px] bg-muted-foreground/30 my-4 w-full" />
          </div>

          <div className="space-y-8">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                >
                  <CartBasketItem
                    product={item.product}
                    quantity={item.quantity}
                    onQuantityChange={(next) =>
                      updateQuantity(item.product.id, next)
                    }
                    onRemove={() => {
                      removeItem(item.product.id)
                      toast({
                        title: "Removed from cart",
                        description: `${item.product.name} was removed from your basket.`,
                      })
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="h-[1px] bg-muted-foreground/30 my-6 w-full" />

          <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <Link
              href="/product-listing"
              className="text-sm text-dark-primary underline underline-offset-4 hover:text-primary"
            >
              Continue shopping
            </Link>

            <div className="flex flex-col items-end justify-center text-[#4E4D93] ml-auto">
              <div className="flex gap-x-3 font-clash-display items-center">
                <span className="text-xl capitalize">Subtotal</span>
                <AnimatedAmount
                  value={subtotal}
                  className="text-dark-primary text-2xl"
                />
              </div>
            </div>
          </div>
          <div className="w-full flex lg:justify-end my-8 lg:my-6">
            <Button
              asChild
              className="h-auto rounded-none bg-dark-primary px-10 py-4 text-white hover:bg-dark-primary/90 max-lg:w-full"
            >
              <Link href="/checkout">Go to checkout</Link>
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}

export default CartBasketPage
