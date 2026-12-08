/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This file defines the product data structure.
 * It specifies the required properties for each product.
 * It assigns TypeScript types to product information.
 * It allows components to use a consistent data structure.
 * The output is a reusable Product interface.
 */

export interface Product {
    id: string | number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    available: boolean;
    release_date: string;
}
