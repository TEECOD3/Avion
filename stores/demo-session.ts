import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export const demoAccount = {
  name: "Avion Demo Shopper",
  email: "demo@avion.example",
  password: "AvionDemo123",
}

export const checkoutSignInPath = "/sign-in?next=/checkout"

interface DemoSession {
  signedIn: boolean
  signIn: (email: string, password: string) => boolean
  signOut: () => void
}

export const useDemoSession = create<DemoSession>()(
  persist(
    (set) => ({
      signedIn: false,
      signIn: (email, password) => {
        if (
          email.trim().toLowerCase() !== demoAccount.email ||
          password !== demoAccount.password
        ) {
          return false
        }

        set({ signedIn: true })
        return true
      },
      signOut: () => set({ signedIn: false }),
    }),
    {
      name: "avion-demo-session",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ signedIn }) => ({ signedIn }),
    }
  )
)
