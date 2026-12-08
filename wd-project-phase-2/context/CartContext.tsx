/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This file manages the application's shopping cart.
 * It accepts products and quantities from customer interactions.
 * It processes adding, removing and updating products.
 * It calculates the total quantity and subtotal of the cart.
 * The output is shared shopping cart data across application pages.
 */

"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
} from "react";
import { Product } from "@/types/products";

interface CartItem extends Product {
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (id: string | number) => void;
    updateQuantity: (id: string | number, quantity: number) => void;
    clearCart: () => void;
    subtotal: number;
    totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(
    undefined
);

export function CartProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [cart, setCart] = useState<CartItem[]>([]);

    // Add a product to the cart
    function addToCart(product: Product) {
        if (!product.available) return;

        setCart((previousCart) => {
            const existingItem = previousCart.find(
                (item) => item.id === product.id
            );

            if (existingItem) {
                return previousCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousCart,
                { ...product, quantity: 1 },
            ];
        });
    }

    // Remove a product
    function removeFromCart(id: string | number) {
        setCart((previousCart) =>
            previousCart.filter((item) => item.id !== id)
        );
    }

    // Update product quantity
    function updateQuantity(id: string | number, quantity: number) {
        if (!Number.isInteger(quantity) || quantity < 1) return;

        setCart((previousCart) =>
            previousCart.map((item) =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    // Clear all cart items
    function clearCart() {
        setCart([]);
    }

    // Calculate subtotal and total quantity
    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                subtotal,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// Custom hook for accessing cart information
export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }

    return context;
}
