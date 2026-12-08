/*
 * Original Author: Zara Qadri
 * Backend Integration: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This page displays the electronics product catalogue.
 * It retrieves product information through the products API.
 * It accepts search terms and category selections from users.
 * It filters products based on the user's selections.
 * The output is a responsive and searchable product catalogue.
 */

"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/product-api";
import { Product } from "@/types/products";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Products");

    const categories = [
        "All Products",
        "Laptops",
        "Phones",
        "Audio",
        "Monitors",
    ];

    // Retrieve products from the API
    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch {
                setError("Unable to load products.");
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    // Filter products by search term and category
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All Products" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row">

            {/* Category sidebar */}
            <aside className="w-full md:w-48 md:shrink-0">
                <h2 className="mb-4 font-semibold">
                    Categories
                </h2>

                <div className="flex flex-wrap gap-2 md:flex-col">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            aria-pressed={category === item}
                            className={`px-3 py-2 text-left text-sm ${
                                category === item
                                    ? "border-l-2 border-cyan-600 bg-cyan-50 font-medium text-cyan-700"
                                    : "text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </aside>

            {/* Product catalogue */}
            <section className="min-w-0 flex-1">
                <h1 className="mb-5 text-2xl font-bold">
                    {category}
                </h1>

                {/* Search bar */}
                <div className="mb-5 flex items-center gap-3 border border-gray-300 px-3 py-2">
                    Search:

                    <input
                        type="text"
                        aria-label="Search products"
                        placeholder="Search products..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="w-full py-1 text-sm outline-none"
                    />
                </div>

                {loading ? (
                    <p className="text-gray-500">
                        Loading products...
                    </p>
                ) : error ? (
                    <p className="text-red-600">
                        {error}
                    </p>
                ) : (
                    <>
                        <p className="mb-4 text-sm text-gray-500">
                            {filteredProducts.length} products found
                        </p>

                        {/* Display matching products */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="border border-gray-200 p-6 text-gray-500">
                                No products found.
                            </p>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}
