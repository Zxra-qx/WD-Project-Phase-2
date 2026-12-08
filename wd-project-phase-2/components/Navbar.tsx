/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This component displays the website navigation.
 * It accepts user interactions through navigation links.
 * It uses Next.js routing to navigate between pages.
 * It uses React state to manage the mobile menu.
 * The output is a responsive navigation bar.
 */

"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="border-b-2 border-cyan-600 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                <Link href="/" className="text-xl font-bold">
                    Online Electronics Store
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-7 md:flex">
                    <Link href="/" className="hover:text-cyan-600">
                        Home
                    </Link>

                    <Link href="/login" className="hover:text-cyan-600">
                        Login
                    </Link>

                    <Link href="/signup" className="hover:text-cyan-600">
                        Sign Up
                    </Link>

                    <Link
                        href="/cart"
                        aria-label="Shopping cart"
                        className="hover:text-cyan-600"
                    >
                        Shopping Cart
                    </Link>
                </div>

                {/* Mobile menu */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "Close" : "Menu"}
                </button>
            </div>

            {menuOpen && (
                <div className="flex flex-col gap-4 px-6 pb-5 md:hidden">
                    <Link href="/" onClick={() => setMenuOpen(false)}>
                        Home
                    </Link>

                    <Link href="/login" onClick={() => setMenuOpen(false)}>
                        Login
                    </Link>

                    <Link href="/signup" onClick={() => setMenuOpen(false)}>
                        Sign Up
                    </Link>

                    <Link href="/cart" onClick={() => setMenuOpen(false)}>
                        Cart
                    </Link>
                </div>
            )}
        </nav>
    );
}