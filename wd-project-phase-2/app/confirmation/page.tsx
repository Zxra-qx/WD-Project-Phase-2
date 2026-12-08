/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This page displays the demonstration order confirmation.
 * It is accessed after the simulated checkout process.
 * It presents a confirmation message to the customer.
 * It provides navigation back to the product catalogue.
 * The output is a simple order confirmation page.
 */

import Link from "next/link";

export default function ConfirmationPage() {
    return (
        <div className="mx-auto max-w-2xl px-6 py-16">

            <div className="border border-gray-200 p-10 text-center">

                <h1 className="mb-4 text-2xl font-bold">
                    Order Confirmation
                </h1>

                <p className="mb-3 text-green-700">
                    Your demonstration checkout was completed
                    successfully.
                </p>

                <p className="mb-6 text-gray-600">
                    Thank you for shopping with us.
                    No payment has been collected.
                </p>

                <Link
                    href="/products"
                    className="inline-block bg-cyan-700
                        px-6 py-3 text-sm text-white
                        hover:bg-cyan-800"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}