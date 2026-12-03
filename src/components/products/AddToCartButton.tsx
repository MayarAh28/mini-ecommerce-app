"use client"

import { addToCartAtom } from "@/store/cart";
import { Product } from "@/types/product";
import { useSetAtom } from "jotai";
import { Button } from "../ui/button";

type AddToProdcutButtonProps = {
  product: Product;
};

export function AddToCartButton({ product }: AddToProdcutButtonProps) {
  const addToCart = useSetAtom(addToCartAtom);

  return (
    <Button size="lg" onClick={()=>addToCart(product)}>Add To Cart</Button>
  )
}
