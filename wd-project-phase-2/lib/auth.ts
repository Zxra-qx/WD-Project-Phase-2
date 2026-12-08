/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This file contains reusable functions for checking user authentication and authorization.
 * It receives the current Supabase session and profile information as input.
 * The functions process the authenticated user's account and retrieve their assigned role.
 * The role is used to determine whether the user has regular or administrator permissions.
 * The output includes the current user, their role, and whether they are an administrator.
 */
import { createClient } from "./supabase/client";

export async function getCurrentUser() {
    const supabase = createClient();

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error) {
        return null;
    }

    return user;
}


export async function getCurrentUserRole() {
    const supabase = createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return null;
    }

    const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (error) {
        console.error(error);
        return null;
    }

    return data.role;
}


export async function currentUserIsAdmin() {
    const role =
        await getCurrentUserRole();

    return role === "admin";
}
