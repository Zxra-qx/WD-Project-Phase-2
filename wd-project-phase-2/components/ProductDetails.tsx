/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This component displays individual product details.
 * It accepts product information through its props.
 * It displays the product image, price and availability.
 * It processes customer interactions with the shopping cart.
 * The output is an interactive product details interface.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/products";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";

interface ProductDetailsProps {
    product: Product;
}

export default function ProductDetails({
    product,
}: ProductDetailsProps) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    return (
        <div className="mx-auto max-w-7xl px-6 py-10">

            <Link
                href="/products"
                className="mb-6 inline-block text-sm text-cyan-700"
            >
                Back to Products
            </Link>

            <div className="grid gap-10 md:grid-cols-2">

                {/* Product image */}
                <div className="relative flex h-80 items-center justify-center border border-gray-200 md:h-96">
                    {product.image ? (
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-contain p-5"
                        />
                    ) : (
                        <p>No image available</p>
                    )}
                </div>

                {/* Product information */}
                <div>
                    <p className="mb-2 text-sm text-gray-500">
                        {product.category}
                    </p>

                    <h1 className="mb-4 text-3xl font-bold">
                        {product.name}
                    </h1>

                    <p className="mb-5 text-gray-600">
                        {product.description}
                    </p>

                    <p className="mb-3 text-2xl font-semibold">
                        ${product.price.toFixed(2)}
                    </p>

                    <p className={
                        product.available
                            ? "text-green-700"
                            : "text-red-600"
                    }>
                        {product.available
                            ? "In stock"
                            : "Out of stock"}
                    </p>

                    <p className="mt-4 text-sm text-gray-600">
                        Release date:{" "}
                        {product.release_date || "Not specified"}
                    </p>

                    {/* Add product to shopping cart */}
                    <Button
                        className="mt-6"
                        disabled={!product.available}
                        onClick={() => {
                            addToCart(product);
                            setAdded(true);
                        }}
                    >
                        Add to Cart
                    </Button>

                    {added && (
                        <div className="mt-4">
                            <p
                                role="status"
                                className="text-sm text-green-700"
                            >
                                Product added to cart.
                            </p>

                            <Link
                                href="/cart"
                                className="mt-2 inline-block text-sm text-cyan-700 underline"
                            >
                                View Shopping Cart
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}