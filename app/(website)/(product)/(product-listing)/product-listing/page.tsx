import { Suspense } from "react"
import Image from "next/image"
import productheroimage from "@/public/assets/Images/10025.jpg"

import ProductFilter from "@/components/product-filter"
import ProductGrid from "@/components/product-grid"
import ProductMobileFilter from "@/components/product-mobile-filter"
import ProductSort from "@/components/product-sort"

const ProductListingPage = () => {
  return (
    <section>
      <div className="h-[20vh] sm:h-[25vh] lg:h-[30vh] w-full relative">
        <Image
          src={productheroimage}
          fill
          className="object-cover object-bottom brightness-50"
          alt="All Avion products hero banner"
          placeholder="blur"
          priority
        />
        <div className="absolute container inset-x-0 mx-auto bottom-10 lg:bottom-14 px-4 lg:px-8 font-clash-display text-white z-10 max-lg:text-center text-2xl lg:text-4xl">
          All Products
        </div>
      </div>

      <section className="my-12 lg:my-16 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[18rem_1fr]">
          <div className="hidden lg:block">
            <Suspense fallback={null}>
              <ProductFilter />
            </Suspense>
          </div>
          <div>
            <div className="w-full flex lg:justify-end justify-between items-center px-1 gap-4">
              <Suspense fallback={null}>
                <ProductMobileFilter />
                <ProductSort />
              </Suspense>
            </div>

            <Suspense
              fallback={
                <div className="my-6 grid grid-cols-2 lg:grid-cols-3 gap-5">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-[340px] bg-light-gray animate-pulse"
                    />
                  ))}
                </div>
              }
            >
              <ProductGrid />
            </Suspense>
          </div>
        </div>
      </section>
    </section>
  )
}

export default ProductListingPage
