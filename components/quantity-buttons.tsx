"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"

import { icons } from "./custom-icons/Index"

type Props = {
  value?: number
  onChange?: (next: number) => void
}

const QuantityButton = ({ value, onChange }: Props) => {
  const [internalQty, setInternalQty] = useState(1)
  const qty = value ?? internalQty

  const update = (next: number) => {
    const safe = Math.max(1, next)
    if (onChange) {
      onChange(safe)
    } else {
      setInternalQty(safe)
    }
  }

  return (
    <div className="flex items-center justify-center max-w-[9.5rem] py-1 bg-white border border-border-gray">
      <motion.button
        type="button"
        whileTap={{ scale: 0.82 }}
        onClick={() => update(qty - 1)}
        aria-label="Decrease quantity"
        className="flex items-center justify-center flex-1 py-2 cursor-pointer hover:bg-light-gray transition-colors"
      >
        <icons.Minus className="size-4" />
      </motion.button>
      <input
        type="number"
        min={1}
        value={qty}
        onChange={(e) => {
          const parsed = parseInt(e.target.value, 10)
          if (!isNaN(parsed)) update(parsed)
        }}
        className="block text-base px-2 py-1 bg-white w-[40%] text-dark-primary text-center focus:outline-none border-none"
      />
      <motion.button
        type="button"
        whileTap={{ scale: 0.82 }}
        onClick={() => update(qty + 1)}
        aria-label="Increase quantity"
        className="flex items-center justify-center flex-1 py-2 cursor-pointer hover:bg-light-gray transition-colors"
      >
        <icons.Plus className="size-4" />
      </motion.button>
    </div>
  )
}

export default QuantityButton
