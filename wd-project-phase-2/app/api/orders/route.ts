/*
 * Name: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This API route creates customer orders in the Supabase database.
 * It verifies the user's authentication and validates submitted items.
 * It calls a database function to create the order and its items.
 */

import { createClient } from "@/lib/supabase/server";

interface OrderRequestItem {
    product_id: string;
    quantity: number;
}

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
    try {
        const supabase = await createClient();

        // Verify the authenticated user
        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
            return Response.json(
                { error: "Please log in to place an order." },
                { status: 401 }
            );
        }

        // Read and validate the request body
        let body;

        try {
            body = await request.json();
        } catch {
            return Response.json(
                { error: "Invalid request data." },
                { status: 400 }
            );
        }

        const requestedItems = (body as { items?: unknown })?.items;

        if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
            return Response.json(
                { error: "Your order must contain at least one product." },
                { status: 400 }
            );
        }

        const items = requestedItems as OrderRequestItem[];

        for (const item of items) {
            if (
                !item ||
                typeof item !== "object" ||
                typeof item.product_id !== "string" ||
                !UUID_PATTERN.test(item.product_id) ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 99
            ) {
                return Response.json(
                    { error: "Invalid product or quantity." },
                    { status: 400 }
                );
            }
        }

        // Create the order using the database function
        const { data: orderId, error: orderError } = await supabase.rpc(
            "create_customer_order",
            {
                p_items: items,
            }
        );

        if (orderError || !orderId) {
            console.error("Order creation failed:", orderError);

            return Response.json(
                { error: "Unable to create your order." },
                { status: 500 }
            );
        }

        return Response.json(
            {
                message: "Order created successfully.",
                orderId,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Unexpected order error:", error);

        return Response.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        );
    }
}
