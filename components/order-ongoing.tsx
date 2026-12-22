import { getProductById, PRODUCTS } from "@/data/products"

import OrderItem from "./order-item"

const OrderOngoing = () => {
  const ongoingOrders = [
    {
      product: getProductById("aarhus-oak-dining-table") ?? PRODUCTS[0],
      orderNumber: "AVN-8492",
      orderDate: "18 Dec 2026",
      status: "Out for delivery",
      statusTone: "brand" as const,
    },
    {
      product: getProductById("terracotta-ribbed-planter") ?? PRODUCTS[1],
      orderNumber: "AVN-8317",
      orderDate: "16 Dec 2026",
      status: "Delivered",
      statusTone: "success" as const,
    },
    {
      product: getProductById("the-dandy-chair") ?? PRODUCTS[2],
      orderNumber: "AVN-8240",
      orderDate: "28 Nov 2026",
      status: "Delivered",
      statusTone: "success" as const,
    },
  ]

  return (
    <div className="divide-y divide-border-gray">
      {ongoingOrders.map((order) => (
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

export default OrderOngoing
