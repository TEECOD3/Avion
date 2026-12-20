export type InboxCategory =
  | "Delivery"
  | "Studio News"
  | "Order Update"
  | "Feedback"
  | "Billing"
  | "Care Guide"

export interface InboxMessage {
  id: string
  date: string
  subject: string
  category: InboxCategory
  preview: string
  body: string
  unread: boolean
  orderRef?: string
  ctaLabel?: string
  ctaHref?: string
}

export const INITIAL_INBOX_MESSAGES: InboxMessage[] = [
  {
    id: "msg-1",
    date: "Today · 09:42",
    subject: "Out for white-glove delivery: Aarhus Solid Oak Dining Table",
    category: "Delivery",
    orderRef: "AVN-8492",
    unread: true,
    preview:
      "Your Aarhus Solid Oak Dining Table is scheduled for delivery tomorrow between 10:00 and 13:00.",
    body: "Good morning Temitope — our two-person white-glove team has loaded your Aarhus Solid Oak Dining Table (Order #AVN-8492) at our South London dispatch hub. They will call 30 minutes before arrival tomorrow between 10:00 and 13:00, assemble the table in your room of choice, and take away all recyclable packaging.",
    ctaLabel: "View product",
    ctaHref: "/product-listing/product/aarhus-oak-dining-table",
  },
  {
    id: "msg-2",
    date: "Yesterday · 16:15",
    subject: "Private preview: New South London Ceramics Studio drop",
    category: "Studio News",
    unread: true,
    preview:
      "As an Avion Club member, you have 48-hour early access to five wheel-thrown stoneware pieces.",
    body: "Our resident ceramicist Clara Lindqvist just unloaded the winter kiln — five small-batch stoneware pieces in cobalt reactive glaze and unglazed buff clay, including the Cobalt Fluted Stoneware Vase and Rustic Vase Set. Quantities are limited to 25 pieces per silhouette before the public release.",
    ctaLabel: "Explore ceramics",
    ctaHref: "/product-listing?category=ceramics",
  },
  {
    id: "msg-3",
    date: "16 Dec 2026",
    subject: "Delivered: Ribbed Terracotta Olive Planter",
    category: "Order Update",
    orderRef: "AVN-8317",
    unread: false,
    preview:
      "Your parcel for Order #AVN-8317 was delivered and signed for at the front porch.",
    body: "Your Ribbed Terracotta Olive Planter (Order #AVN-8317) was delivered safely on 16 Dec at 14:22. Remember to soak raw terracotta in cool water for 10 minutes before planting so the clay wall retains moisture evenly for your greenery.",
    ctaLabel: "View order item",
    ctaHref: "/product-listing/product/terracotta-ribbed-planter",
  },
  {
    id: "msg-4",
    date: "11 Dec 2026",
    subject: "How is The Dandy Chair settling into your space?",
    category: "Feedback",
    orderRef: "AVN-8240",
    unread: false,
    preview:
      "We'd love to hear your thoughts on your recent chair order — leave a note for 10% off your next piece.",
    body: "It's been two weeks since The Dandy Chair arrived. Every piece we make is refined from real customer feedback — let us know how the beech legs and contoured seat feel in daily use, and we'll send a 10% appreciation voucher valid across our entire catalogue.",
    ctaLabel: "View The Dandy Chair",
    ctaHref: "/product-listing/product/the-dandy-chair",
  },
  {
    id: "msg-5",
    date: "04 Dec 2026",
    subject: "Refund processed for Order #AVN-8104",
    category: "Billing",
    orderRef: "AVN-8104",
    unread: false,
    preview:
      "Your refund of £399 for The Lucy Lamp has been issued back to your original payment method.",
    body: "We've received your cancellation request for Order #AVN-8104 (The Lucy Lamp) before dispatch and issued a full refund of £399.00 back to your Visa ending in 4242. Depending on your bank, it will appear on your statement within 2–3 working days.",
    ctaLabel: "View lighting",
    ctaHref: "/product-listing?category=light-fittings",
  },
  {
    id: "msg-6",
    date: "27 Nov 2026",
    subject: "Workshop notes: Caring for oiled oak & speckled stoneware",
    category: "Care Guide",
    unread: false,
    preview:
      "Simple seasonal habits to keep solid white oak furniture and matte glazes looking timeless.",
    body: "Natural materials age gracefully when treated gently. Wipe oiled white oak with a slightly damp lint-free cloth and refresh once a year with natural hardwax oil. For matte stoneware plates and bowls, rinse dark sauces promptly and avoid abrasive scouring pads.",
    ctaLabel: "Browse all pieces",
    ctaHref: "/product-listing",
  },
]
