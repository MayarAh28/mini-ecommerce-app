"use client";

import { cartCountAtom } from "@/store/cart";
import { useAtomValue } from "jotai";

export function CartButton() {
  const count = useAtomValue(cartCountAtom);

  return <button type="button">Cart ({count})</button>;
}
