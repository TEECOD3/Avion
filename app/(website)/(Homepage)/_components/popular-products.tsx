import Link from "next/link"
import { getPopularProducts } from "@/data/products"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/motion/primitives"
import ProductCard from "@/components/product-card"

const PopularProducts = () => {
  const popular = getPopularProducts(4)

  return (
    <Reveal>
      <section className="container mx-auto pb-16">
        <div className="w-full">
          <h4 className="max-w-xl font-clash-display text-xl lg:text-header-2 text-dark-primary">
            Our popular products
          </h4>

          <div className="my-6 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6">
            {popular.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="w-full flex justify-center mt-4">
            <Link
              href="/product-listing?sort=popular"
              className={cn(
                buttonVariants({ variant: "gray" }),
                "rounded-none mx-auto max-sm:w-full !p-7 transition-transform active:scale-[0.98]"
              )}
            >
              View all products
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export default PopularProducts
