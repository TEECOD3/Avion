import React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RevealGroup } from "@/components/motion/reveal"
import OrderCancelled from "@/components/order-cancelled"
import OrderOngoing from "@/components/order-ongoing"

const ORDER_TABS = [
  { value: "ongoing", label: "Ongoing / Delivered", content: <OrderOngoing /> },
  { value: "cancelled", label: "Cancelled", content: <OrderCancelled /> },
]

const OrdersPage = () => {
  return (
    <RevealGroup>
      <Tabs defaultValue="ongoing" className="w-full">
        <div data-reveal>
          <TabsList className="w-full rounded-none sm:w-auto">
            {ORDER_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="w-full rounded-none px-6 font-clash-display sm:w-auto"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {ORDER_TABS.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-4">
            <RevealGroup delay={0.05}>{tab.content}</RevealGroup>
          </TabsContent>
        ))}
      </Tabs>
    </RevealGroup>
  )
}

export default OrdersPage
