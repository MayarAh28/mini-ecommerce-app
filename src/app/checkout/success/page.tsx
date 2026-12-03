import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="mb-3 text-3xl font-bold">thank you</h1>
      <p className="mb-8 text-muted-foreground">
        your order has been placed succesfully
      </p>
      <Link href="/" className={buttonVariants()}>
        Back to shop
      </Link>
    </div>
  );
}
