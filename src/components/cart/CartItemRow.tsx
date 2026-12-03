"use client";

import { removeFromCartAtom, updateQuantityAtom } from "@/store/cart";
import { CartItem } from "@/types/cart";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { Button } from "../ui/button";

type CartItemRowProps = {
  item: CartItem;
};

export function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useSetAtom(updateQuantityAtom);
  const removeFromCart = useSetAtom(removeFromCartAtom);
  const { product, quantity } = item;

  return (
    <li className="flex gap-4 py-4">
      <div className="relative size-20 overflow-hidden rounded-md">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium">{product.name}</p>
            <p className="text-sm">${product.price}</p>
          </div>
          <Button size={"lg"} onClick={() => removeFromCart(product.id)}>
            Remove
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            className="size-8"
            onClick={() =>
              updateQuantity({ productId: product.id, quantity: quantity - 1 })
            }
          >
            -
          </Button>
          <span className="w-6 text-center">{quantity}</span>
          <Button
            size="icon"
            className="size-8"
            onClick={() =>
              updateQuantity({ productId: product.id, quantity: quantity + 1 })
            }
          >
            +
          </Button>
        </div>
      </div>
    </li>
  );
}
