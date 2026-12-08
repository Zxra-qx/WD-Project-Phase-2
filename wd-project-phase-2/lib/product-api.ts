/*
 * Name: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This file retrieves product information from the products API.
 * It converts database product records into the frontend Product format.
 */

import { Product } from "@/types/products";

export interface DatabaseProduct {
    id: string;
    name: string;
    description: string | null;
    price: number;
    category: string | null;
    image_url: string | null;
    available: boolean;
    release_date: string | null;
}

export function mapProduct(product: DatabaseProduct): Product {
    return {
        id: product.id,
        name: product.name,
        description: product.description || "",
        price: Number(product.price),
        category: product.category || "",
        image: product.image_url || "",
        available: product.available,
        release_date: product.release_date || "",
    };
}

export function mapProducts(products: DatabaseProduct[]): Product[] {
    return products.map(mapProduct);
}

export async function getProducts(): Promise<Product[]> {
    const response = await fetch("/api/products");

    if (!response.ok) {
        throw new Error("Failed to retrieve products.");
    }

    const data: DatabaseProduct[] = await response.json();

    return mapProducts(data);
}
