/*
 * Name: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This API route retrieves and creates products in the Supabase database.
 * It verifies administrator access before allowing product creation.
 */

import { createClient } from "@/lib/supabase/server";

export async function GET() {
    try {
        const supabase = await createClient();

        const { data, error } = await supabase
            .from("products")
            .select("*")
            .eq("available", true)
            .order("name");

        if (error) {
            return Response.json(
                { error: "Failed to retrieve products." },
                { status: 500 }
            );
        }

        return Response.json(data);
    } catch {
        return Response.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        );
    }
}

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
                { error: "Please log in." },
                { status: 401 }
            );
        }

        // Verify administrator access
        const { data: profile, error: profileError } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError || profile?.role !== "admin") {
            return Response.json(
                { error: "Administrator access required." },
                { status: 403 }
            );
        }

        // Read and validate the request body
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
            Object.keys(data).some(
                (key) => !allowedFields.includes(key)
            )
        ) {
            return Response.json(
                { error: "Invalid product fields." },
                { status: 400 }
            );
        }

        // Validate required fields
        if (
            typeof data.name !== "string" ||
            !data.name.trim()
        ) {
            return Response.json(
                { error: "Product name is required." },
                { status: 400 }
            );
        }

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

        // Validate optional text fields
        for (const field of [
            "description",
            "image_url",
            "category",
            "release_date",
        ] as const) {
            if (
                field in data &&
                data[field] !== null &&
                typeof data[field] !== "string"
            ) {
                return Response.json(
                    { error: `Invalid ${field}.` },
                    { status: 400 }
                );
            }
        }

        if (
            typeof data.release_date === "string" &&
            !/^\d{4}-\d{2}-\d{2}$/.test(data.release_date)
        ) {
            return Response.json(
                { error: "Invalid release date." },
                { status: 400 }
            );
        }

        if (
            "available" in data &&
            typeof data.available !== "boolean"
        ) {
            return Response.json(
                { error: "Invalid availability value." },
                { status: 400 }
            );
        }

        // Insert the new product
        const { data: product, error } = await supabase
            .from("products")
            .insert({
                name: data.name.trim(),
                price: data.price,
                description: data.description ?? null,
                image_url: data.image_url ?? null,
                category: data.category ?? null,
                release_date: data.release_date ?? null,
                ...( "available" in data
                    ? { available: data.available }
                    : {}
                ),
            })
            .select()
            .single();

        if (error) {
            console.error("Product creation failed:", error);

            return Response.json(
                { error: "Unable to create product." },
                { status: 500 }
            );
        }

        return Response.json(product, { status: 201 });

    } catch (error) {
        console.error("Unexpected product creation error:", error);

        return Response.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        );
    }
}
