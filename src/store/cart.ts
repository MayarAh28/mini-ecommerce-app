import type { CartItem } from "@/types/cart";
import type { Product } from "@/types/product";
import { atom } from "jotai";

export const cartItemsAtom = atom<CartItem[]>([]);

export const cartCountAtom = atom((get) =>
  get(cartItemsAtom).reduce((count, item) => count + item.quantity, 0)
);

export const cartTotalAtom = atom((get) =>
  get(cartItemsAtom).reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  )
);

export const addToCartAtom = atom(null, (get, set, product: Product) => {
  const items = get(cartItemsAtom);

  const existing = items.find((item) => item.product.id === product.id);

  if (existing) {
    set(
      cartItemsAtom,
      items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    set(cartItemsAtom, [...items, { product, quantity: 1 }]);
  }
});

export const updateQuantityAtom = atom(
  null,
  (get, set, update: { productId: string; quantity: number }) => {
    const { productId, quantity } = update;
    const items = get(cartItemsAtom);

    set(
      cartItemsAtom,
      quantity < 1
        ? items.filter((item) => item.product.id !== productId)
        : items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          )
    );
  }
);

export const removeFromCartAtom = atom(null, (get, set, productId: string) => {
  set(
    cartItemsAtom,
    get(cartItemsAtom).filter((item) => item.product.id !== productId)
  );
});

export const clearCartAtom = atom(null, (_get, set) => {
  set(cartItemsAtom, []);
});
