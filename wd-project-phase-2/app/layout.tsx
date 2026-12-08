/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This file defines the main application layout.
 * It receives application pages through the children prop.
 * It provides shared shopping cart state across the website.
 * It displays the navigation bar and applies global styles.
 * The output is a consistent layout for all pages.
 */

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
    title: "Online Electronics Store",
    description: "Online Electronics Store",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen">
                <CartProvider>
                    <Navbar />
                    <main>{children}</main>
                </CartProvider>
            </body>
        </html>
    );
}