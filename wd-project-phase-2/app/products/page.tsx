/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This page displays the electronics product catalogue.
 * It accepts search terms and category selections from users.
 * It uses React state to manage the selected filters.
 * It filters products based on the user's selections.
 * The output is a responsive and searchable product catalogue.
 */

"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function ProductsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Products");

    const categories = [
        "All Products",
        "Laptops",
        "Phones",
        "Audio",
        "Monitors",
    ];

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
            </section>
        </div>
    );
}