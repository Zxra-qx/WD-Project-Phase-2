/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This file creates the Supabase client used throughout the web application.
 * It receives the Supabase project URL and publishable key from environment variables.
 * The client processes requests between the Next.js application and the Supabase database.
 * It is used by authentication and database components to communicate securely with Supabase.
 * The output is a reusable Supabase client that can be imported into other application files.
 */
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );
}
