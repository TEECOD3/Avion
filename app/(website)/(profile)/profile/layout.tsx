import ProfileHeader from "@/components/profile-header"
import ProfileNavMenu from "@/components/profile-nav-menu"

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-5xl py-10 lg:py-16">
        <ProfileHeader />
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border-gray pt-8 lg:mt-10 lg:grid-cols-[13rem_1fr] lg:gap-12 lg:pt-10">
          <aside className="relative w-full">
            <ProfileNavMenu />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  )
}
