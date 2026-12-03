import { Product } from "@/types/product";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/productt/${product.id}`}>
      <Card>
        <div>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <CardContent>
          <h2>{product.name}</h2>
          <p>${product.price}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
