/*
 * Name: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This API route updates and deletes products in the Supabase database.
 * It verifies administrator access before allowing product changes.
 */

import { createClient } from "@/lib/supabase/server";

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getAdminClient() {
    const supabase = await createClient();

    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
        return {
            error: Response.json(
                { error: "Please log in." },
                { status: 401 }
            ),
        };
    }

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

    if (profileError || profile?.role !== "admin") {
        return {
            error: Response.json(
                { error: "Administrator access required." },
                { status: 403 }
            ),
        };
    }

    return { supabase };
}

type ProductUpdates = {
    name?: string;
    description?: string | null;
    price?: number;
    image_url?: string | null;
    category?: string | null;
    release_date?: string | null;
    available?: boolean;
};

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!UUID_PATTERN.test(id)) {
            return Response.json(
                { error: "Invalid product ID." },
                { status: 400 }
            );
        }

        const result = await getAdminClient();

        if ("error" in result) {
            return result.error;
        }

        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return Response.json(
                { error: "Invalid request data." },
                { status: 400 }
            );
        }

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body)
        ) {
            return Response.json(
                { error: "Invalid product data." },
                { status: 400 }
            );
        }

        const data = body as Record<string, unknown>;
        const allowedFields = [
            "name",
            "description",
            "price",
            "image_url",
            "category",
            "release_date",
            "available",
        ];

        if (
            Object.keys(data).length === 0 ||
            Object.keys(data).some(
                (key) => !allowedFields.includes(key)
            )
        ) {
            return Response.json(
                { error: "Invalid product fields." },
                { status: 400 }
            );
        }

        const updates: ProductUpdates = {};

        if ("name" in data) {
            if (
                typeof data.name !== "string" ||
                !data.name.trim()
            ) {
                return Response.json(
                    { error: "Product name is required." },
                    { status: 400 }
                );
            }

            updates.name = data.name.trim();
        }

        if ("price" in data) {
            if (
                typeof data.price !== "number" ||
                !Number.isFinite(data.price) ||
                data.price <= 0
            ) {
                return Response.json(
                    { error: "Invalid product price." },
                    { status: 400 }
                );
            }

            updates.price = data.price;
        }

        for (const field of [
            "description",
            "image_url",
            "category",
            "release_date",
        ] as const) {
            if (field in data) {
                const value = data[field];

                if (
                    value !== null &&
                    typeof value !== "string"
                ) {
                    return Response.json(
                        { error: `Invalid ${field}.` },
                        { status: 400 }
                    );
                }

                if (
                    field === "release_date" &&
                    typeof value === "string" &&
                    !/^\d{4}-\d{2}-\d{2}$/.test(value)
                ) {
                    return Response.json(
                        { error: "Invalid release date." },
                        { status: 400 }
                    );
                }

                updates[field] = value;
            }
        }

        if ("available" in data) {
            if (typeof data.available !== "boolean") {
                return Response.json(
                    { error: "Invalid availability value." },
                    { status: 400 }
                );
            }

            updates.available = data.available;
        }

        const { data: product, error } = await result.supabase
            .from("products")
            .update(updates)
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) {
            console.error("Product update failed:", error);

            return Response.json(
                { error: "Unable to update product." },
                { status: 500 }
            );
        }

        if (!product) {
            return Response.json(
                { error: "Product not found." },
                { status: 404 }
            );
        }

        return Response.json(product);

    } catch (error) {
        console.error("Unexpected product update error:", error);

        return Response.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!UUID_PATTERN.test(id)) {
            return Response.json(
                { error: "Invalid product ID." },
                { status: 400 }
            );
        }

        const result = await getAdminClient();

        if ("error" in result) {
            return result.error;
        }

        const { data: product, error } = await result.supabase
            .from("products")
            .delete()
            .eq("id", id)
            .select("id")
            .maybeSingle();

        if (error) {
            console.error("Product deletion failed:", error);

            return Response.json(
                { error: "Unable to delete product." },
                { status: 500 }
            );
        }

        if (!product) {
            return Response.json(
                { error: "Product not found." },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Product deleted successfully.",
            id: product.id,
        });

    } catch (error) {
        console.error("Unexpected product deletion error:", error);

        return Response.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        );
    }
}
