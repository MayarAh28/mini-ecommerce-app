import Link from "next/link";
import { CartButton } from "../cart/CartButton";

export function Navbar() {
  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto h-16 flex items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold">
          Lucidly
        </Link>
        <CartButton />  
      </nav>
    </header>
  );
}
