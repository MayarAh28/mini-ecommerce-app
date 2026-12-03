import Link from "next/link";

export default function NotFound(){
    return (
        <div className="py-16 text-center">
            <h1 className="text-3xl font-bold">Page not found</h1>
            <p>The product with this id not exist</p>
            <Link href="/" className="mt-6 underline">Back to producs</Link>
        </div>
    )
}