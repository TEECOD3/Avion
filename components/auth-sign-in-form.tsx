"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { demoAccount, useDemoSession } from "@/stores/demo-session"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
})

export default function SigninForm({ forCheckout }: { forCheckout: boolean }) {
  const router = useRouter()
  const signIn = useDemoSession((state) => state.signIn)
  const [isPending, startTransition] = useTransition()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  function onSubmit({ email, password }: z.infer<typeof formSchema>) {
    if (!signIn(email, password)) {
      form.setError("root", {
        message:
          "Those details don’t match the demo account. Check the email and password and try again.",
      })
      return
    }

    startTransition(() => {
      router.replace(forCheckout ? "/checkout" : "/profile")
    })
  }

  return (
    <div className="space-y-5">
      <Button
        type="button"
        disabled={isPending}
        onClick={() => onSubmit(demoAccount)}
        className="h-auto min-h-14 w-full justify-between gap-3 whitespace-normal rounded-none bg-dark-primary px-5 py-3 text-left text-base text-white hover:bg-dark-primary/90"
      >
        {isPending ? "Signing in…" : "Continue as demo shopper"}
        <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
      </Button>

      <details className="group border-y border-dark-primary/10">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-medium hover:text-primary [&::-webkit-details-marker]:hidden">
          Sign in with demo credentials
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <div className="space-y-5 pb-5">
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border border-dark-primary/10 bg-white p-4 text-sm">
            <dt className="text-light-text">Email</dt>
            <dd className="break-all font-mono">{demoAccount.email}</dd>
            <dt className="text-light-text">Password</dt>
            <dd className="break-all font-mono">{demoAccount.password}</dd>
          </dl>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        autoComplete="username"
                        className="h-12 rounded-none focus-visible:ring-2 focus-visible:ring-primary"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        autoComplete="current-password"
                        className="h-12 rounded-none focus-visible:ring-2 focus-visible:ring-primary"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {form.formState.errors.root?.message && (
                <p role="alert" className="text-sm text-destructive">
                  {form.formState.errors.root.message}
                </p>
              )}
              <Button
                type="submit"
                variant="outline"
                disabled={isPending}
                className="h-11 w-full rounded-none border-dark-primary/20"
              >
                Sign in
              </Button>
            </form>
          </Form>
        </div>
      </details>
    </div>
  )
}
