export const instant = false;

import { AddToCartButton } from "@/components/products/AddToCartButton";
import { getProductById } from "@/services/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <Link href="/" className="hover:underline text-sm">
        Back To Products
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <Image
            src={product?.image}
            alt={product?.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl">${product.price}</p>
          <p>{product.description}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
