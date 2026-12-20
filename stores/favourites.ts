import { Product } from "@/data/products"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface FavouritesState {
  items: Product[]
  toggleFavourite: (product: Product) => boolean
  addFavourite: (product: Product) => void
  removeFavourite: (productId: string) => void
  clearFavourites: () => void
}

export const useFavouritesStore = create<FavouritesState>()(
  persist(
    (set, get) => ({
      items: [],

      toggleFavourite: (product) => {
        const exists = get().items.some((item) => item.id === product.id)
        if (exists) {
          set((state) => ({
            items: state.items.filter((item) => item.id !== product.id),
          }))
          return false
        }
        set((state) => ({
          items: [product, ...state.items],
        }))
        return true
      },

      addFavourite: (product) =>
        set((state) => {
          if (state.items.some((item) => item.id === product.id)) {
            return state
          }
          return { items: [product, ...state.items] }
        }),

      removeFavourite: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),

      clearFavourites: () => set({ items: [] }),
    }),
    {
      name: "avion-favourites-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export const selectFavouritesCount = (state: FavouritesState) =>
  state.items.length
