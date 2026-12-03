import { Product } from "@/types/product";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <Card>
        <div className="relative aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <CardContent className="p-4">
          <h2 className="font-semibold">{product.name}</h2>
          <p className="text-gray-900">${product.price}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
