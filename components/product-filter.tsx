"use client"

import React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { filteroptions } from "@/config/product"

import { Button } from "./ui/button"
import { Checkbox } from "./ui/checkbox"
import { Label } from "./ui/label"

type Props = {
  idPrefix?: string
}

const ProductFilter = ({ idPrefix = "desktop" }: Props) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const activeCount =
    searchParams.getAll("category").length +
    searchParams.getAll("price").length +
    searchParams.getAll("designer").length +
    (searchParams.get("q") ? 1 : 0)

  const handleToggle = (groupId: string, value: string, checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString())
    const current = params.getAll(groupId)

    params.delete(groupId)
    const next = checked
      ? Array.from(new Set([...current, value]))
      : current.filter((item) => item !== value)

    next.forEach((item) => params.append(groupId, item))

    const queryString = params.toString()
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
  }

  const handleClearAll = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete("category")
    params.delete("price")
    params.delete("designer")
    params.delete("q")
    const queryString = params.toString()
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
  }

  return (
    <div className="space-y-8 pr-6">
      {activeCount > 0 && (
        <div className="flex items-center justify-between pb-3 border-b border-border-gray">
          <span className="text-sm text-light-text">
            {activeCount} {activeCount === 1 ? "filter" : "filters"} active
          </span>
          <Button
            type="button"
            variant="link"
            onClick={handleClearAll}
            className="h-auto p-0 text-sm text-dark-primary underline underline-offset-4"
          >
            Clear all
          </Button>
        </div>
      )}

      {filteroptions.map((group) => {
        const selectedValues = searchParams.getAll(group.id)
        return (
          <div key={group.id} className="space-y-4">
            <h4 className="text-dark-primary font-clash-display text-base capitalize">
              {group.name}
            </h4>
            <div className="flex flex-col gap-y-3">
              {group.options.map((choice, choiceIdx) => {
                const isChecked = selectedValues.includes(choice.value)
                const inputId = `${idPrefix}-filter-${group.id}-${choiceIdx}`
                return (
                  <div
                    key={choice.value}
                    className="flex gap-x-2.5 items-center"
                  >
                    <Checkbox
                      id={inputId}
                      checked={isChecked}
                      onCheckedChange={(checked) =>
                        handleToggle(group.id, choice.value, checked === true)
                      }
                    />
                    <Label
                      className="text-dark-primary font-normal cursor-pointer select-none"
                      htmlFor={inputId}
                    >
                      {choice.label}
                    </Label>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductFilter
