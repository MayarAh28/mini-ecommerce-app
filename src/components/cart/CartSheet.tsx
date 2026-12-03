"use client";

import { useState } from "react";
import Link from "next/link";
import { useAtomValue } from "jotai";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { cartCountAtom, cartItemsAtom, cartTotalAtom } from "@/store/cart";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartSheet() {
  const [open, setOpen] = useState(false);
  const items = useAtomValue(cartItemsAtom);
  const count = useAtomValue(cartCountAtom);
  const total = useAtomValue(cartTotalAtom);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(buttonVariants({ size: "icon" }), "relative")}
      >
        Cart
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {count}
          </span>
        )}
      </SheetTrigger>

      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>review you items</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <p className="px-4">your cart is empty</p>
        ) : (
          <ul className="flex-1 overflow-y-auto px-4">
            {items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <SheetFooter>
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className={buttonVariants()}
            >
              Checkout
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
