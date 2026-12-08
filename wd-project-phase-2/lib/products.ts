/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This file stores electronics product information.
 * It uses the Product interface to organize product data.
 * It contains product names, descriptions, prices and images.
 * The data is used throughout the product catalogue.
 * The output is an array of products displayed to customers.
 */

import { Product } from "@/types/products";

export const products: Product[] = [
    {
        id: 1,
        name: "Microsoft Surface Laptop 13.8-inch",
        description: "Snapdragon X2 Elite, 16GB RAM, 512GB SSD, 120Hz touchscreen and Windows 11 Home. Black.",
        price: 1999.99,
        category: "Laptops",
        image: "/images/Surface-Laptop.png",
        available: true,
        release_date: "",
    },
    {
        id: 2,
        name: "Apple iPhone 18 Pro 256GB",
        description: "Unlocked burgundy iPhone with an A20 Pro chip, 6.3-inch display and 48MP main camera.",
        price: 1749.99,
        category: "Phones",
        image: "/images/Iphone18pro.png",
        available: true,
        release_date: "",
    },
    {
        id: 3,
        name: "Apple AirPods 5",
        description: "Wireless earbuds with active noise cancellation, adaptive audio and USB-C charging case.",
        price: 179.99,
        category: "Audio",
        image: "/images/airpods5.png",
        available: true,
        release_date: "",
    },
    {
        id: 4,
        name: "MSI MAG 27-inch Curved Gaming Monitor",
        description: "1440p QHD curved gaming monitor with 180Hz refresh rate, Adaptive Sync and 0.5ms response time.",
        price: 249.99,
        category: "Monitors",
        image: "/images/MSI-Monitor.png",
        available: true,
        release_date: "",
    },
];