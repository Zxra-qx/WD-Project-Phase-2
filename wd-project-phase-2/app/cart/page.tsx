/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This page displays the customer's shopping cart.
 * It receives product information from the shared cart context.
 * It processes quantity changes and product removal.
 * It calculates and displays the shopping cart subtotal.
 * The output is a shopping cart page with checkout navigation.
 */

"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";

export default function CartPage() {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        subtotal,
    } = useCart();

    return (
        <div className="mx-auto max-w-7xl px-6 py-10">

            <h1 className="mb-8 text-2xl font-bold">
                Shopping Cart
            </h1>

            {/* Empty cart */}
            {cart.length === 0 ? (
                <div className="border border-gray-200 p-8">
                    <p className="mb-4">
                        Your shopping cart is empty.
                    </p>

                    <Link
                        href="/products"
                        className="text-cyan-700 underline"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-3">

                    {/* Cart products */}
                    <div className="space-y-4 lg:col-span-2">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-5
                                    border border-gray-200 p-4
                                    sm:flex-row sm:items-center"
                            >
                                <div className="relative h-28 w-28
                                    shrink-0">
                                    {item.image && (
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="112px"
                                            className="object-contain"
                                        />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <Link
                                        href={`/products/${item.id}`}
                                        className="font-medium
                                            hover:text-cyan-700"
                                    >
                                        {item.name}
                                    </Link>

                                    <p className="mt-2 text-sm">
                                        ${item.price.toFixed(2)}
                                    </p>

                                    {/* Quantity controls */}
                                    <div className="mt-3 flex
                                        items-center gap-3">

                                        <button
                                            aria-label="Decrease quantity"
                                            disabled={item.quantity === 1}
                                            className="border px-3 py-1
                                                disabled:text-gray-400"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            aria-label="Increase quantity"
                                            className="border px-3 py-1"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                        className="mt-3 text-sm
                                            text-red-600 underline"
                                    >
                                        Remove
                                    </button>
                                </div>

                                <p className="font-semibold">
                                    ${(item.price * item.quantity)
                                        .toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Order summary */}
                    <div className="h-fit border border-gray-200 p-6">
                        <h2 className="mb-5 text-lg font-semibold">
                            Order Summary
                        </h2>

                        <div className="mb-5 flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-medium">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>

                        <Link
                            href="/checkout"
                            className="block bg-cyan-700 px-4 py-3
                                text-center text-sm text-white
                                hover:bg-cyan-800"
                        >
                            Proceed to Checkout
                        </Link>

                        <Link
                            href="/products"
                            className="mt-4 block text-center
                                text-sm text-cyan-700"
                        >
                            Continue Shopping
                        </Link>

                        <Button
                            className="mt-4 w-full"
                            onClick={() => {
                                cart.forEach((item) =>
                                    removeFromCart(item.id)
                                );
                            }}
                        >
                            Empty Cart
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}