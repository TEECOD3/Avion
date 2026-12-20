import { Navbar } from "@/components/Layouts/main-navbar/site-navbar"
import { Footer } from "@/components/Layouts/site-footer"
import { PageShell } from "@/components/motion/primitives"
import NewsLetter from "@/components/news-letter"
import MainProvider from "@/components/Providers/main-provider"

export default function WebsiteLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode
  modal: React.ReactNode
}>) {
  return (
    <section>
      <MainProvider>
        {modal}
        <Navbar />
        <PageShell>{children}</PageShell>
        <NewsLetter />
        <Footer />
      </MainProvider>
    </section>
  )
}
