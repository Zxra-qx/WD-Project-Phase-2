/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This file defines the application homepage.
 * It imports the existing product catalogue page.
 * It reuses the catalogue without duplicating its code.
 * It allows customers to browse products immediately.
 * The output is the main electronics store page.
 */

import ProductsPage from "./products/page";

export default function Home() {
    return <ProductsPage />;
}