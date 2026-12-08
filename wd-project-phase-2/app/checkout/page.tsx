/*
 * Original Author: Zara Qadri
 * Backend Integration: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This page displays the simulated checkout form.
 * It accepts customer contact and address information.
 * It validates the required fields and displays the order subtotal.
 * It submits orders through the orders API without collecting payment.
 * The output is navigation to the order confirmation page.
 */

"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";
import FormInput from "@/components/FormInput";

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, subtotal, clearCart } = useCart();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Submit the order through the orders API
    async function handleCheckout(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");

        if (
            !name.trim() ||
            !email.trim() ||
            !address.trim() ||
            !city.trim() ||
            !postalCode.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        if (cart.length === 0) {
            setError("Your shopping cart is empty.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    items: cart.map((item) => ({
                        product_id: item.id,
                        quantity: item.quantity,
                    })),
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Unable to place your order."
                );
            }

            clearCart();
            router.push("/confirmation");

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to place your order. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    if (cart.length === 0 && !loading) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-10">
                <h1 className="mb-4 text-2xl font-bold">
                    Checkout
                </h1>

                <p>Your shopping cart is empty.</p>

                <Link
                    href="/products"
                    className="mt-4 inline-block text-cyan-700"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-6 py-10">

            <h1 className="mb-8 text-2xl font-bold">
                Checkout
            </h1>

            <div className="grid gap-8 md:grid-cols-3">

                {/* Customer information */}
                <form
                    onSubmit={handleCheckout}
                    className="space-y-5 md:col-span-2"
                >
                    <h2 className="text-lg font-semibold">
                        Customer Information
                    </h2>

                    <FormInput
                        label="Full Name"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        required
                    />

                    <FormInput
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />

                    <FormInput
                        label="Address"
                        value={address}
                        onChange={(event) =>
                            setAddress(event.target.value)
                        }
                        required
                    />

                    <FormInput
                        label="City"
                        value={city}
                        onChange={(event) =>
                            setCity(event.target.value)
                        }
                        required
                    />

                    <FormInput
                        label="Postal Code"
                        value={postalCode}
                        onChange={(event) =>
                            setPostalCode(event.target.value)
                        }
                        required
                    />

                    <p className="text-sm text-gray-500">
                        This is a simulated checkout.
                        No payment will be collected.
                    </p>

                    {error && (
                        <p
                            role="alert"
                            className="text-sm text-red-600"
                        >
                            {error}
                        </p>
                    )}

                    <Button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Processing..."
                            : "Place Order"}
                    </Button>
                </form>

                {/* Order summary */}
                <div className="h-fit border border-gray-200 p-6">
                    <h2 className="mb-5 text-lg font-semibold">
                        Order Summary
                    </h2>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="mb-4 flex justify-between
                                gap-3 text-sm"
                        >
                            <span>
                                {item.name} x {item.quantity}
                            </span>

                            <span>
                                ${(item.price * item.quantity)
                                    .toFixed(2)}
                            </span>
                        </div>
                    ))}

                    <div className="mt-5 flex justify-between
                        border-t border-gray-200 pt-4 font-semibold">
                        <span>Total</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}