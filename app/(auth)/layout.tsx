import Image from "next/image"
import Authimage from "@/public/assets/Images/10030.jpg"

export const metadata = {
  title: {
    default: "Auth",
    template: `%s | Auth`,
  },
  description: "Authentication for avion Ecommerce",
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="grid min-h-[100dvh] lg:grid-cols-2">
      <div className="relative top-0 hidden h-[100dvh] self-start bg-stone-200 lg:sticky lg:block">
        <Image
          src={Authimage}
          alt=""
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 50vw, 0px"
          priority
          placeholder="blur"
        />
      </div>
      <div className="min-w-0">{children}</div>
    </main>
  )
}
