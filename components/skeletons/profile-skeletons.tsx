import { Skeleton } from "@/components/ui/skeleton"

const ListBarSkeleton = () => (
  <div className="flex min-h-9 items-center justify-between border-b border-border-gray pb-3">
    <Skeleton className="h-4 w-32 rounded-none" />
    <Skeleton className="h-4 w-24 rounded-none" />
  </div>
)

const ProductRowSkeleton = ({
  withActions = false,
}: {
  withActions?: boolean
}) => (
  <div className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[1fr_auto]">
    <div className="flex items-center gap-x-5">
      <Skeleton className="size-[110px] shrink-0 rounded-none lg:size-[130px]" />
      <div className="flex w-full max-w-md flex-col gap-y-2.5">
        <Skeleton className="h-5 w-28 rounded-none" />
        <Skeleton className="h-5 w-3/4 rounded-none" />
        <Skeleton className="h-3 w-full rounded-none" />
        <Skeleton className="h-3 w-12 rounded-none" />
      </div>
    </div>
    {withActions ? (
      <div className="flex gap-3">
        <Skeleton className="h-11 w-32 rounded-none" />
        <Skeleton className="h-11 w-28 rounded-none" />
      </div>
    ) : (
      <Skeleton className="h-10 w-24 rounded-none" />
    )}
  </div>
)

export function InboxSkeleton() {
  return (
    <div className="space-y-4" role="status" aria-label="Loading inbox">
      <ListBarSkeleton />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 border border-border-gray p-4 lg:p-5"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-24 rounded-none" />
              <Skeleton className="h-3 w-20 rounded-none" />
            </div>
            <Skeleton className="h-4 w-2/3 rounded-none" />
            <Skeleton className="h-3 w-full rounded-none" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function OrdersSkeleton() {
  return (
    <div role="status" aria-label="Loading orders">
      <Skeleton className="h-10 w-full rounded-none sm:w-80" />
      <div className="mt-4 divide-y divide-border-gray">
        {Array.from({ length: 3 }).map((_, index) => (
          <ProductRowSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

export function SavedItemsSkeleton() {
  return (
    <div className="space-y-4" role="status" aria-label="Loading saved items">
      <ListBarSkeleton />
      <div className="divide-y divide-border-gray">
        {Array.from({ length: 2 }).map((_, index) => (
          <ProductRowSkeleton key={index} withActions />
        ))}
      </div>
    </div>
  )
}

export function AccountSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading account">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-[88px] rounded-none" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Skeleton className="h-36 rounded-none" />
        <Skeleton className="h-36 rounded-none" />
      </div>
      <Skeleton className="h-4 w-20 rounded-none" />
    </div>
  )
}
