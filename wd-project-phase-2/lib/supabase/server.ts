/*
 * Name: Nathan Foran
 * Date: December 8, 2026
 * Description:
 * This file creates a Supabase client for server-side operations.
 * It reads the user's authentication cookies from the incoming request.
 * It allows API routes to communicate with Supabase using the current user session.
 * The output is a reusable server-side Supabase client.
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
    const cookieStore = await cookies();

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        cookieStore.set(name, value, options);
                    });
                },
            },
        }
    );
}
