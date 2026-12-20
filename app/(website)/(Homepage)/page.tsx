import BrandCore from "./_components/brand-core"
import Hero from "./_components/hero-section"
import MoreCollection from "./_components/more-collections"
import Newceramics from "./_components/new-ceramics"
import PopularProducts from "./_components/popular-products"

export default function Home() {
  return (
    <>
      <Hero />
      <BrandCore />
      <Newceramics />
      <PopularProducts />
      <MoreCollection />
    </>
  )
}
