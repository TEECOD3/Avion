import React from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProductById, getRelatedProducts, Product } from "@/data/products"

import { FlightBox } from "@/lib/motion/flight-box"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/motion/primitives"
import ProductCard from "@/components/product-card"
import ProductDetailDesc from "@/components/product-detail-description"
import BrandCore from "@/app/(website)/(Homepage)/_components/brand-core"

type Props = {
  params: {
    productid: string
  }
}

const ProductDetailPage = ({ params }: Props) => {
  const product = getProductById(params.productid)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product, 4)

  return (
    <article className="space-y-10 lg:space-y-16">
      <section className="w-full bg-light-gray min-h-[70vh]">
        <div className="flex flex-col max-lg:gap-y-8 md:flex-row">
          <FlightBox
            id={`product-${product.id}`}
            arrives
            returns
            className="h-96 md:h-[540px] lg:h-[740px] w-full relative bg-light-gray overflow-hidden"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </FlightBox>
          <div className="w-full lg:p-16 max-lg:container max-lg:mx-auto text-[#505977]">
            <div className="lg:p-8">
              <ProductDetailDesc product={product} />
            </div>
          </div>
        </div>
      </section>
      <ProductsMightLike products={relatedProducts} />
      <BrandCore className="!pb-32" />
    </article>
  )
}

export default ProductDetailPage

function ProductsMightLike({ products }: { products: Product[] }) {
  return (
    <Reveal>
      <section className="container mx-auto pb-10">
        <div className="w-full">
          <h4 className="max-w-xl font-clash-display text-xl lg:text-header-2 text-dark-primary">
            You might also like
          </h4>

          <div className="my-6 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
          <div className="w-full flex justify-center mt-4">
            <Link
              href="/product-listing"
              className={cn(
                buttonVariants({ variant: "gray" }),
                "rounded-none mx-auto max-sm:w-full !p-6 transition-transform active:scale-[0.98]"
              )}
            >
              View collection
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  )
}
