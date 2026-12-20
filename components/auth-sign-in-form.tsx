"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { demoAccount, useDemoSession } from "@/stores/demo-session"
import { zodResolver } from "@hookform/resolvers/zod"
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
        message: "Use the demo email and password shown above.",
      })
      return
    }

    router.replace(forCheckout ? "/checkout" : "/profile")
  }

  return (
    <div className="w-full space-y-4">
      <div className="space-y-2 rounded-md bg-light-gray p-4 text-sm">
        <h2 className="font-semibold text-dark-primary">Demo account</h2>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt>Email</dt>
          <dd className="break-all font-mono">{demoAccount.email}</dd>
          <dt>Password</dt>
          <dd className="font-mono">{demoAccount.password}</dd>
        </dl>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            form.reset({
              email: demoAccount.email,
              password: demoAccount.password,
            })
          }}
        >
          Fill demo details
        </Button>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 w-full"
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
                    placeholder="Enter your email"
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
                    placeholder="Enter your password"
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
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit">Sign in</Button>
            <Link
              href={forCheckout ? "/cart-basket" : "/"}
              className="text-sm underline underline-offset-4"
            >
              {forCheckout ? "Back to cart" : "Back to shop"}
            </Link>
          </div>
        </form>
      </Form>
    </div>
  )
}
