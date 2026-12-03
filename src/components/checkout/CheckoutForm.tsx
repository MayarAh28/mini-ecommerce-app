"use client";

import { useRouter } from "next/navigation";
import { useAtomValue, useSetAtom } from "jotai";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { checkoutSchema, type CheckoutValues } from "@/lib/schemas/checkout";
import { cartItemsAtom, clearCartAtom } from "@/store/cart";
import Link from "next/link";

export function CheckoutForm() {
  const router = useRouter();
  const items = useAtomValue(cartItemsAtom);
  const clearCart = useSetAtom(clearCartAtom);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { fullName: "", email: "", address: "" },
  });

  async function onSubmit(values: CheckoutValues) {
    console.log("order placed:", { customer: values, items });

    router.push("/checkout/success");
    clearCart();
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <p>Your cart is empty.</p>
        <Link href="/" className={buttonVariants({ className: "mt-6" })}>
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 max-w-2xl mx-auto"
      noValidate
    >
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>

      <Field
        label="Full name"
        htmlFor="fullName"
        error={errors.fullName?.message}
      >
        <Input
          id="fullName"
          autoComplete="name"
          aria-invalid={!!errors.fullName}
          {...register("fullName")}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
      </Field>

      <Field label="Address" htmlFor="address" error={errors.address?.message}>
        <Textarea
          id="address"
          autoComplete="street-address"
          aria-invalid={!!errors.address}
          {...register("address")}
        />
      </Field>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Placing order..." : "Place order"}
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
