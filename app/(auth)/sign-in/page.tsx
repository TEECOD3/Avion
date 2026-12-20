import SigninForm from "@/components/auth-sign-in-form"
import { HandWave } from "@/components/custom-icons/wave"

type Props = {
  searchParams: { next?: string | string[] }
}

export const metadata = {
  title: "Sign in",
  description: "sign in your avion account",
}

const page = ({ searchParams }: Props) => {
  const forCheckout = searchParams.next === "/checkout"

  return (
    <>
      <div className="flex items-center justify-center h-full w-full min-h-[100dvh] ">
        <div className="flex flex-col gap-y-4 px-5">
          <header>
            <h1 className=" capitalize text-2xl lg:text-3xl font-medium font-clash-display tracking-tight flex gap-x-3">
              <span>Avion , Welcome back </span> <HandWave className="size-8" />
            </h1>
            <p className="text-muted-foreground text-sm">
              {forCheckout
                ? "Sign in to continue to checkout"
                : "Sign in to Avion"}
            </p>
          </header>
          <div className="max-w-6xl mx-auto w-[20rem] sm:w-[25rem]">
            <SigninForm forCheckout={forCheckout} />
          </div>
        </div>
      </div>
    </>
  )
}

export default page
