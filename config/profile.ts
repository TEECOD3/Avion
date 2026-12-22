export type ProfileLink = {
  label: string
  link: string
  description: string
  aliases?: string[]
}

export const Profilelinks: ProfileLink[] = [
  {
    label: "My Avion Account",
    link: "/profile",
    description: "Manage your Avion profile and shipping details",
    aliases: ["/profile/my-avion-account"],
  },
  {
    label: "Orders",
    link: "/profile/orders",
    description: "Track deliveries and review your order history",
  },
  {
    label: "Inbox",
    link: "/profile/inbox",
    description: "Delivery updates, studio previews, and workshop notes",
  },
  {
    label: "Saved Items",
    link: "/profile/saved-items",
    description: "Pieces you saved to your favourites",
  },
]

export const resolveProfileLink = (pathname: string): ProfileLink =>
  Profilelinks.find(
    (entry) => entry.link === pathname || entry.aliases?.includes(pathname)
  ) ?? Profilelinks[0]
