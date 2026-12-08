/*
 * Original Author: Zara Qadri
 * Backend Integration: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This page handles individual product routes.
 * It receives a product ID from the URL parameters.
 * It retrieves the matching product from the Supabase database.
 * It passes the product information to the details component.
 * The output is an individual product page.
 */

import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { mapProduct, DatabaseProduct } from "@/lib/product-api";
import ProductDetails from "@/components/ProductDetails";
import Link from "next/link";

interface PageProps {
    params: Promise<{ id: string }>;
}

async function ProductPageContent({ params }: PageProps) {
    const { id } = await params;
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .eq("available", true)
        .maybeSingle();

    const product = data
        ? mapProduct(data as DatabaseProduct)
        : null;

    if (error || !product) {
        return (
            <div className="p-10">
                <h1 className="text-2xl font-bold">
                    Product not found
                </h1>

                <Link href="/products" className="text-cyan-700">
                    Back to Products
                </Link>
            </div>
        );
    }

    return <ProductDetails product={product} />;
}

export default function ProductDetailsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<p className="p-6">Loading product...</p>}>
            <ProductPageContent params={params} />
        </Suspense>
    );
}
