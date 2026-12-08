/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This component displays individual product information.
 * It accepts a product object through its props.
 * It formats the product price and availability.
 * It displays the product image and navigation link.
 * The output is a reusable product card.
 */

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/products";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({
    product,
}: ProductCardProps) {
    return (
        <div className="flex flex-col border border-gray-200 bg-white p-4">

            {/* Product image */}
            <Link href={`/products/${product.id}`}>
                <div className="relative flex h-48 items-center justify-center bg-white">
                    {product.image ? (
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-contain"
                        />
                    ) : (
                        <span className="text-sm text-gray-400">
                            No image available
                        </span>
                    )}
                </div>
            </Link>

            {/* Product information */}
            <div className="flex flex-1 flex-col pt-4">
                <p className="mb-1 text-xs text-gray-500">
                    {product.category}
                </p>

                <Link
                    href={`/products/${product.id}`}
                    className="font-medium hover:text-cyan-700"
                >
                    {product.name}
                </Link>

                <p className="mt-2 text-sm text-gray-600">
                    {product.description}
                </p>

                <p className="mt-3 text-lg font-semibold">
                    ${product.price.toFixed(2)}
                </p>

                <p className={`mt-1 text-sm ${
                    product.available
                        ? "text-green-700"
                        : "text-red-600"
                }`}>
                    {product.available ? "In stock" : "Out of stock"}
                </p>

                <Link
                    href={`/products/${product.id}`}
                    className="mt-auto block pt-4"
                >
                    <span className="block bg-cyan-700 px-4 py-2 text-center text-sm text-white hover:bg-cyan-800">
                        View Product
                    </span>
                </Link>
            </div>
        </div>
    );
}