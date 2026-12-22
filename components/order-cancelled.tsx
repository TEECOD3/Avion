import React from "react"
import { getProductById, PRODUCTS } from "@/data/products"

import OrderItem from "./order-item"

const OrderCancelled = () => {
  const cancelledOrders = [
    {
      product: getProductById("the-lucy-lamp") ?? PRODUCTS[2],
      orderNumber: "AVN-8104",
      orderDate: "04 Dec 2026",
      status: "Cancelled · Refunded",
      statusTone: "muted" as const,
    },
    {
      product: getProductById("speckled-stoneware-dinner-set") ?? PRODUCTS[3],
      orderNumber: "AVN-7965",
      orderDate: "14 Nov 2026",
      status: "Cancelled · Refunded",
      statusTone: "muted" as const,
    },
  ]

  return (
    <div className="divide-y divide-border-gray">
      {cancelledOrders.map((order) => (
        <OrderItem
          key={order.orderNumber}
          product={order.product}
          orderNumber={order.orderNumber}
          orderDate={order.orderDate}
          status={order.status}
          statusTone={order.statusTone}
        />
      ))}
    </div>
  )
}

export default OrderCancelled
